mod as_index;
#[cfg(target_os = "android")]
mod android_native;
#[cfg(desktop)]
mod desktop_menu;
#[cfg(desktop)]
mod export_pdf;
mod stronghold_kdf;
mod telegram_portal;
mod system_fonts;

#[cfg(any(target_os = "macos", target_os = "ios", target_os = "android"))]
use std::path::PathBuf;
use std::sync::Mutex;

use reqwest::header::{HeaderMap, HeaderValue, CONTENT_TYPE};
use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager, RunEvent};
#[cfg(target_os = "windows")]
use tauri::WindowEvent;
use url::Url;

const GEMINI_ORIGIN: &str = "https://generativelanguage.googleapis.com";

#[derive(Serialize)]
struct GeminiFetchResult {
    status: u16,
    body: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    content_type: Option<String>,
}

fn validate_gemini_path(path: &str) -> Result<(), String> {
    let pathname = path.split('?').next().unwrap_or(path);
    if !pathname.starts_with("/v1beta/") {
        return Err("Invalid Gemini API path".into());
    }
    Ok(())
}

#[tauri::command]
fn exit_app(app: AppHandle) {
    app.exit(0);
}

#[tauri::command]
async fn gemini_api_fetch(
    path: String,
    method: String,
    api_key: String,
    body: Option<String>,
) -> Result<GeminiFetchResult, String> {
    validate_gemini_path(&path)?;

    let url = format!("{}{}", GEMINI_ORIGIN, path);
    let client = reqwest::Client::new();
    let mut headers = HeaderMap::new();
    let key = api_key.trim();
    if !key.is_empty() {
        headers.insert(
            "x-goog-api-key",
            HeaderValue::from_str(key).map_err(|e| e.to_string())?,
        );
    }

    let method_upper = method.to_uppercase();
    let http_method =
        reqwest::Method::from_bytes(method_upper.as_bytes()).map_err(|e| e.to_string())?;

    let mut request = client.request(http_method, &url).headers(headers);
    if let Some(payload) = body {
        request = request
            .header(CONTENT_TYPE, "application/json")
            .body(payload);
    }

    let response = request.send().await.map_err(|e| e.to_string())?;
    let status = response.status().as_u16();
    let content_type = response
        .headers()
        .get(CONTENT_TYPE)
        .and_then(|value| value.to_str().ok())
        .map(str::to_owned);
    let body = response.text().await.map_err(|e| e.to_string())?;

    Ok(GeminiFetchResult {
        status,
        body,
        content_type,
    })
}

struct PendingOpenPaths(Mutex<Vec<String>>);

impl PendingOpenPaths {
    fn extend_unique(&self, paths: &[String]) {
        if let Ok(mut guard) = self.0.lock() {
            for p in paths {
                if !guard.iter().any(|x| x == p) {
                    guard.push(p.clone());
                }
            }
        }
    }

    fn take_all(&self) -> Vec<String> {
        self.0
            .lock()
            .map(|mut g| std::mem::take(&mut *g))
            .unwrap_or_default()
    }

    fn snapshot(&self) -> Vec<String> {
        self.0.lock().map(|g| g.clone()).unwrap_or_default()
    }
}

/// Android share-sheet payload (chat share_target intake).
#[cfg(target_os = "android")]
#[derive(Clone, Serialize, Default)]
#[serde(rename_all = "camelCase")]
struct AndroidSharePayload {
    title: String,
    text: String,
    urls: Vec<String>,
    /// `sendSelf` | `chooseGroup` | `choose` (from activity-alias).
    #[serde(default)]
    mode: String,
}

#[cfg(target_os = "android")]
struct PendingAndroidShare(Mutex<Option<AndroidSharePayload>>);

#[cfg(target_os = "android")]
impl PendingAndroidShare {
    fn push(&self, payload: AndroidSharePayload) {
        if let Ok(mut guard) = self.0.lock() {
            *guard = Some(payload);
        }
    }

    fn take(&self) -> Option<AndroidSharePayload> {
        self.0.lock().ok().and_then(|mut g| g.take())
    }
}

#[cfg(target_os = "android")]
fn percent_decode_utf8(input: &str) -> Option<String> {
    let bytes = input.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' && i + 2 < bytes.len() {
            let h = (bytes[i + 1] as char).to_digit(16)?;
            let l = (bytes[i + 2] as char).to_digit(16)?;
            out.push((h * 16 + l) as u8);
            i += 3;
            continue;
        }
        out.push(bytes[i]);
        i += 1;
    }
    String::from_utf8(out).ok()
}

#[cfg(target_os = "android")]
fn decode_data_text_plain(url: &str) -> Option<String> {
    let trimmed = url.trim();
    let rest = trimmed.strip_prefix("data:text/plain")?;
    let comma = rest.find(',')?;
    let meta = &rest[..comma];
    let data = &rest[comma + 1..];
    if meta.contains(";base64") {
        return None;
    }
    // tao percent-encodes EXTRA_TEXT into data:text/plain,<encoded>
    let decoded = percent_decode_utf8(data)?;
    if decoded.is_empty() {
        None
    } else {
        Some(decoded)
    }
}

#[cfg(target_os = "android")]
fn normalize_android_share_mode(mode: &str) -> String {
    match mode.trim() {
        "sendSelf" | "chooseGroup" | "choose" => mode.trim().to_string(),
        _ => "choose".to_string(),
    }
}

#[cfg(target_os = "android")]
fn push_android_share(app: &AppHandle, mut payload: AndroidSharePayload) {
    if payload.text.is_empty() {
        for url in &payload.urls {
            if let Some(text) = decode_data_text_plain(url) {
                payload.text = text;
                break;
            }
        }
    }
    payload.urls.retain(|u| {
        let t = u.trim();
        !t.is_empty() && !t.starts_with("data:text/plain")
    });
    payload.mode = normalize_android_share_mode(&payload.mode);
    if payload.title.is_empty() && payload.text.is_empty() && payload.urls.is_empty() {
        return;
    }
    if let Some(state) = app.try_state::<PendingAndroidShare>() {
        state.push(payload.clone());
    }
    let _ = app.emit("android-share-target", payload);
}

/// Build a share payload from MainActivity pending extras (+ optional Opened URLs).
#[cfg(target_os = "android")]
fn android_share_from_activity_extras(opened_urls: Vec<String>) -> Option<AndroidSharePayload> {
    let title = android_native::take_pending_share_title();
    let text = android_native::take_pending_share_text();
    let mode = android_native::take_pending_share_mode();
    let mut urls: Vec<String> = android_native::take_pending_share_uris()
        .split('\n')
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.to_string())
        .collect();
    for url in opened_urls {
        let trimmed = url.trim().to_string();
        if !trimmed.is_empty() && !urls.iter().any(|u| u == &trimmed) {
            urls.push(trimmed);
        }
    }
    if title.is_empty() && text.is_empty() && urls.is_empty() {
        return None;
    }
    Some(AndroidSharePayload {
        title,
        text,
        urls,
        mode: normalize_android_share_mode(&mode),
    })
}

fn path_from_url_or_raw(s: &str) -> Option<String> {
    let trimmed = s.trim();
    if trimmed.is_empty() {
        return None;
    }
    if let Ok(url) = Url::parse(trimmed) {
        if url.scheme() == "file" {
            return url
                .to_file_path()
                .ok()
                .map(|p| p.to_string_lossy().into_owned());
        }
        // Keep content:// (Android) and other URI schemes for the frontend / reader.
        if url.scheme() == "content" || url.scheme() == "http" || url.scheme() == "https" {
            return Some(trimmed.to_string());
        }
    }
    Some(trimmed.to_string())
}

fn looks_like_markdown_path(p: &str) -> bool {
    let lower = p.to_ascii_lowercase();
    let path_only = lower.split('?').next().unwrap_or(&lower);
    path_only.ends_with(".md")
        || path_only.ends_with(".markdown")
        || lower.contains("text/markdown")
        || lower.contains("text%2fmarkdown")
}

fn strip_wrapping_quotes(s: &str) -> &str {
    let t = s.trim();
    let bytes = t.as_bytes();
    if bytes.len() >= 2 {
        let first = bytes[0];
        let last = bytes[bytes.len() - 1];
        if (first == b'"' && last == b'"') || (first == b'\'' && last == b'\'') {
            return &t[1..t.len() - 1];
        }
    }
    t
}

fn resolve_open_path(raw: &str, cwd: &str) -> String {
    if raw.starts_with("content:") {
        return raw.to_string();
    }
    let path = std::path::Path::new(raw);
    if path.is_absolute() {
        return raw.to_string();
    }
    let base = if cwd.trim().is_empty() {
        std::env::current_dir().unwrap_or_else(|_| std::path::PathBuf::from("."))
    } else {
        std::path::PathBuf::from(cwd)
    };
    base.join(path).to_string_lossy().into_owned()
}

/// Markdown paths from a process argv. Skips flags and the executable path.
fn markdown_paths_from_args(argv: &[String], cwd: &str) -> Vec<String> {
    let mut out = Vec::new();
    for arg in argv {
        let trimmed = strip_wrapping_quotes(arg.trim());
        if trimmed.is_empty() || trimmed.starts_with('-') {
            continue;
        }
        let Some(raw) = path_from_url_or_raw(trimmed) else {
            continue;
        };
        if !looks_like_markdown_path(&raw) {
            continue;
        }
        let resolved = resolve_open_path(&raw, cwd);
        if !out.iter().any(|p| p == &resolved) {
            out.push(resolved);
        }
    }
    out
}

fn collect_cli_file_args() -> Vec<String> {
    let cwd = std::env::current_dir()
        .map(|p| p.to_string_lossy().into_owned())
        .unwrap_or_default();
    // args() includes argv[0]. markdown_paths_from_args drops non-markdown entries.
    let args: Vec<String> = std::env::args().collect();
    markdown_paths_from_args(&args, &cwd)
}

/// Read bytes for an OS-open path (absolute file path or Android content:// URI).
#[tauri::command]
fn read_open_uri(path: String) -> Result<Vec<u8>, String> {
    let trimmed = path.trim();
    if trimmed.is_empty() {
        return Err("empty path".into());
    }
    if trimmed.starts_with("content:") {
        #[cfg(target_os = "android")]
        {
            return read_android_content_uri(trimmed);
        }
        #[cfg(not(target_os = "android"))]
        {
            return Err("content:// URIs are only supported on Android".into());
        }
    }
    let file_path = path_from_url_or_raw(trimmed).unwrap_or_else(|| trimmed.to_string());
    std::fs::read(&file_path).map_err(|e| format!("failed to read {file_path}: {e}"))
}

#[cfg(target_os = "android")]
fn read_android_content_uri(uri: &str) -> Result<Vec<u8>, String> {
    use jni::objects::JValue;

    android_native::with_main_activity(|env, activity| {
        let uri_jstr = env.new_string(uri).map_err(|e| e.to_string())?;
        let uri_class = env
            .find_class("android/net/Uri")
            .map_err(|e| e.to_string())?;
        let parsed_uri = env
            .call_static_method(
                uri_class,
                "parse",
                "(Ljava/lang/String;)Landroid/net/Uri;",
                &[JValue::Object(&uri_jstr)],
            )
            .map_err(|e| e.to_string())?
            .l()
            .map_err(|e| e.to_string())?;

        let resolver = env
            .call_method(
                activity,
                "getContentResolver",
                "()Landroid/content/ContentResolver;",
                &[],
            )
            .map_err(|e| e.to_string())?
            .l()
            .map_err(|e| e.to_string())?;

        let input_stream = env
            .call_method(
                &resolver,
                "openInputStream",
                "(Landroid/net/Uri;)Ljava/io/InputStream;",
                &[JValue::Object(&parsed_uri)],
            )
            .map_err(|e| e.to_string())?
            .l()
            .map_err(|e| e.to_string())?;

        if input_stream.is_null() {
            return Err(format!("openInputStream returned null for {uri}"));
        }

        // Cap so a shared video cannot OOM-kill the process while copying into JS.
        const MAX_CONTENT_URI_BYTES: usize = 24 * 1024 * 1024;
        let mut out = Vec::new();
        let buf = env.new_byte_array(8192).map_err(|e| e.to_string())?;
        loop {
            if out.len() >= MAX_CONTENT_URI_BYTES {
                let _ = env.call_method(&input_stream, "close", "()V", &[]);
                return Err(format!(
                    "content URI exceeds {MAX_CONTENT_URI_BYTES} bytes"
                ));
            }
            // Drop per-read local refs. A long stream otherwise overflows the
            // JNI local table and aborts the VM.
            let n = env
                .with_local_frame(16, |env| {
                    env.call_method(&input_stream, "read", "([B)I", &[(&buf).into()])?
                        .i()
                })
                .map_err(|e| e.to_string())?;
            if n <= 0 {
                break;
            }
            let mut chunk = vec![0i8; n as usize];
            env.get_byte_array_region(&buf, 0, &mut chunk)
                .map_err(|e| e.to_string())?;
            out.extend(chunk.into_iter().map(|b| b as u8));
        }
        let _ = env.call_method(&input_stream, "close", "()V", &[]);
        Ok(out)
    })
}

/// Queue + emit paths from OS "open with" / file association.
fn push_paths(app: &AppHandle, paths: Vec<String>) {
    if paths.is_empty() {
        return;
    }
    if let Some(state) = app.try_state::<PendingOpenPaths>() {
        state.extend_unique(&paths);
    }
    let _ = app.emit("desktop-open-files", paths);
}

/// Bring the already-running main window forward after a second launch.
#[cfg(desktop)]
fn focus_running_main_window(app: &AppHandle) {
    let Some(window) = app.get_webview_window("main") else {
        return;
    };
    let _ = window.unminimize();
    let _ = window.show();
    let _ = window.set_focus();
}

/// Windows/Linux file association starts a new process. Hand its markdown args
/// to this instance and focus it. macOS usually delivers files via RunEvent::Opened.
#[cfg(desktop)]
fn on_second_instance(app: &AppHandle, argv: Vec<String>, cwd: String) {
    focus_running_main_window(app);
    let paths = markdown_paths_from_args(&argv, &cwd);
    if !paths.is_empty() {
        push_paths(app, paths);
    }
}

#[tauri::command]
fn take_pending_open_paths(state: tauri::State<'_, PendingOpenPaths>) -> Vec<String> {
    state.take_all()
}

#[cfg(target_os = "android")]
#[tauri::command]
fn take_pending_android_share(
    state: tauri::State<'_, PendingAndroidShare>,
) -> Option<AndroidSharePayload> {
    if let Some(payload) = state.take() {
        return Some(payload);
    }
    // Recover when Opened has not pushed yet (text-only or race). Consuming the
    // share flag prevents a later Opened from treating stream URIs as file opens.
    if android_native::consume_last_intent_was_share() {
        if let Some(payload) = android_share_from_activity_extras(Vec::new()) {
            return Some(payload);
        }
    }
    None
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let pending = PendingOpenPaths(Mutex::new(collect_cli_file_args()));

    // Must be the first plugin so a second process exits before it creates a window.
    let mut builder = tauri::Builder::default();
    #[cfg(desktop)]
    {
        builder = builder.plugin(tauri_plugin_single_instance::init(|app, argv, cwd| {
            on_second_instance(app, argv, cwd);
        }));
    }
    builder = builder
        .plugin(tauri_plugin_upload::init())
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_notification::init());

    #[cfg(not(mobile))]
    {
        builder = builder.plugin(tauri_plugin_biometry::init());
        builder = builder
            .plugin(tauri_plugin_updater::Builder::new().build())
            .plugin(tauri_plugin_process::init());
    }

    #[cfg(mobile)]
    {
        builder = builder.plugin(tauri_plugin_biometric::init());
    }

    // Native File/Window menu APIs are desktop-only (`tauri::menu` is #[cfg(desktop)]).
    #[cfg(desktop)]
    {
        builder = builder
            .manage(pending)
            .manage(as_index::AsIndexState::new())
            .invoke_handler(tauri::generate_handler![
                take_pending_open_paths,
                read_open_uri,
                gemini_api_fetch,
                telegram_portal::telegram_portal_send_code,
                telegram_portal::telegram_portal_confirm_code,
                exit_app,
                system_fonts::list_system_font_families,
                desktop_menu::sync_desktop_menu_ui,
                export_pdf::export_webview_pdf,
                as_index::commands::as_index_open,
                as_index::commands::as_index_open_from_file,
                as_index::commands::as_index_open_from_directory,
                as_index::commands::as_index_materialize_snapshot_to_directory,
                as_index::commands::as_index_migrate_gzip_to_directory,
                as_index::commands::as_index_unpack_snapshot_files,
                as_index::commands::as_index_close,
                as_index::commands::as_index_upsert_batch,
                as_index::commands::as_index_remove,
                as_index::commands::as_index_commit,
                as_index::commands::as_index_export_snapshot,
                as_index::commands::as_index_search,
                as_index::commands::as_index_cancel,
            ])
            .on_menu_event(desktop_menu::on_desktop_menu_event);
    }

    #[cfg(all(mobile, not(target_os = "android")))]
    {
        builder = builder
            .manage(pending)
            .manage(as_index::AsIndexState::new())
            .invoke_handler(tauri::generate_handler![
                take_pending_open_paths,
                read_open_uri,
                gemini_api_fetch,
                telegram_portal::telegram_portal_send_code,
                telegram_portal::telegram_portal_confirm_code,
                exit_app,
                system_fonts::list_system_font_families,
                as_index::commands::as_index_open,
                as_index::commands::as_index_open_from_file,
                as_index::commands::as_index_open_from_directory,
                as_index::commands::as_index_materialize_snapshot_to_directory,
                as_index::commands::as_index_migrate_gzip_to_directory,
                as_index::commands::as_index_unpack_snapshot_files,
                as_index::commands::as_index_close,
                as_index::commands::as_index_upsert_batch,
                as_index::commands::as_index_remove,
                as_index::commands::as_index_commit,
                as_index::commands::as_index_export_snapshot,
                as_index::commands::as_index_search,
                as_index::commands::as_index_cancel,
            ]);
    }

    #[cfg(target_os = "android")]
    {
        builder = builder
            .manage(pending)
            .manage(PendingAndroidShare(Mutex::new(None)))
            .manage(as_index::AsIndexState::new())
            .invoke_handler(tauri::generate_handler![
                take_pending_open_paths,
                take_pending_android_share,
                read_open_uri,
                gemini_api_fetch,
                telegram_portal::telegram_portal_send_code,
                telegram_portal::telegram_portal_confirm_code,
                exit_app,
                system_fonts::list_system_font_families,
                as_index::commands::as_index_open,
                as_index::commands::as_index_open_from_file,
                as_index::commands::as_index_open_from_directory,
                as_index::commands::as_index_materialize_snapshot_to_directory,
                as_index::commands::as_index_migrate_gzip_to_directory,
                as_index::commands::as_index_unpack_snapshot_files,
                as_index::commands::as_index_close,
                as_index::commands::as_index_upsert_batch,
                as_index::commands::as_index_remove,
                as_index::commands::as_index_commit,
                as_index::commands::as_index_export_snapshot,
                as_index::commands::as_index_search,
                as_index::commands::as_index_cancel,
                android_native::android_set_system_status_bar_visible,
                android_native::android_is_system_status_bar_visible,
                android_native::android_primary_abi,
                android_native::android_open_external_url,
                android_native::android_install_apk,
                android_native::android_download_apk,
                android_native::android_download_and_install_apk,
                android_native::android_ensure_storage_permission,
                android_native::android_save_file_to_downloads,
            ]);
    }

    builder
        .setup(|app| {
            // Windows: borderless custom titlebar (also set in tauri.windows.conf.json).
            // macOS keeps decorations so Overlay traffic lights remain available.
            #[cfg(target_os = "windows")]
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.set_decorations(false);
            }

            #[cfg(desktop)]
            {
                if let Err(err) = desktop_menu::install_desktop_menu(app) {
                    eprintln!("desktop menu install failed: {err}");
                }
            }

            let data_dir = app.path().app_local_data_dir().map_err(|e| e.to_string())?;
            std::fs::create_dir_all(&data_dir).map_err(|e| e.to_string())?;
            let salt_path = data_dir.join("stronghold-salt.txt");
            let salt_path_for_hash = salt_path.clone();
            app.handle().plugin(
                tauri_plugin_stronghold::Builder::new(move |password| {
                    stronghold_kdf::hash_password(password, &salt_path_for_hash)
                })
                .build(),
            )?;
            if let Some(state) = app.try_state::<PendingOpenPaths>() {
                let paths = state.snapshot();
                if !paths.is_empty() {
                    let handle = app.handle().clone();
                    // Defer emit until the webview is ready to listen.
                    std::thread::spawn(move || {
                        std::thread::sleep(std::time::Duration::from_millis(800));
                        let _ = handle.emit("desktop-open-files", paths);
                    });
                }
            }
            #[cfg(target_os = "android")]
            if let Some(state) = app.try_state::<PendingAndroidShare>() {
                if let Some(payload) = state.take() {
                    let handle = app.handle().clone();
                    std::thread::spawn(move || {
                        std::thread::sleep(std::time::Duration::from_millis(800));
                        // Re-queue so take_pending_android_share still works if the
                        // deferred emit races the frontend listener.
                        if let Some(pending) = handle.try_state::<PendingAndroidShare>() {
                            pending.push(payload.clone());
                        }
                        let _ = handle.emit("android-share-target", payload);
                    });
                }
            }
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building DocuHaim")
        .run(|app_handle, event| {
            match event {
                // File associations / Android share: macOS / iOS / Android deliver URLs here.
                #[cfg(any(target_os = "macos", target_os = "ios", target_os = "android"))]
                RunEvent::Opened { urls } => {
                    #[cfg(target_os = "android")]
                    {
                        let was_share = android_native::consume_last_intent_was_share();
                        if was_share {
                            let share_urls: Vec<String> =
                                urls.iter().map(|u| u.as_str().to_string()).collect();
                            if let Some(payload) = android_share_from_activity_extras(share_urls)
                            {
                                push_android_share(app_handle, payload);
                            }
                        } else {
                            // Markdown file association only. Do not treat leftover
                            // share EXTRA_STREAM content:// URIs as open-file (race
                            // after take_pending_android_share already consumed share).
                            let paths: Vec<String> = urls
                                .iter()
                                .filter_map(|u| {
                                    if u.scheme() == "file" {
                                        u.to_file_path().ok().map(|p: PathBuf| {
                                            p.to_string_lossy().into_owned()
                                        })
                                    } else {
                                        path_from_url_or_raw(u.as_str())
                                    }
                                })
                                .filter(|p| looks_like_markdown_path(p))
                                .collect();
                            push_paths(app_handle, paths);
                        }
                    }
                    #[cfg(not(target_os = "android"))]
                    {
                        let paths: Vec<String> = urls
                            .iter()
                            .filter_map(|u| {
                                if u.scheme() == "file" {
                                    u.to_file_path()
                                        .ok()
                                        .map(|p: PathBuf| p.to_string_lossy().into_owned())
                                } else {
                                    path_from_url_or_raw(u.as_str())
                                }
                            })
                            .filter(|p| looks_like_markdown_path(p) || p.starts_with("content:"))
                            .collect();
                        push_paths(app_handle, paths);
                    }
                }
                #[cfg(target_os = "macos")]
                RunEvent::Reopen {
                    has_visible_windows,
                    ..
                } => {
                    if !has_visible_windows {
                        if let Some(window) = app_handle.get_webview_window("main") {
                            let _ = window.show();
                            let _ = window.set_focus();
                        }
                    }
                }
                // Windows: closing the main window must kill the process. WebView2
                // beforeunload can leave a headless runtime after the HWND is gone.
                #[cfg(target_os = "windows")]
                RunEvent::WindowEvent {
                    label,
                    event: WindowEvent::Destroyed,
                    ..
                } => {
                    if label == "main" {
                        app_handle.exit(0);
                    }
                }
                _ => {}
            }
        });
}

#[cfg(test)]
mod open_path_tests {
    use super::markdown_paths_from_args;

    #[test]
    fn keeps_absolute_markdown_and_skips_exe_and_flags() {
        let dir = std::env::temp_dir();
        let note = dir.join("note.md").to_string_lossy().into_owned();
        let readme = dir.join("readme.markdown").to_string_lossy().into_owned();
        let argv = vec![
            "docuhaim.exe".to_string(),
            note.clone(),
            "--flag".to_string(),
            readme.clone(),
        ];
        let got = markdown_paths_from_args(&argv, &dir.to_string_lossy());
        assert_eq!(got, vec![note, readme]);
    }

    #[test]
    fn resolves_relative_markdown_against_cwd() {
        let argv = vec!["notes/chapter.md".to_string()];
        let got = markdown_paths_from_args(&argv, "/tmp/docs");
        let expected = std::path::Path::new("/tmp/docs")
            .join("notes/chapter.md")
            .to_string_lossy()
            .into_owned();
        assert_eq!(got, vec![expected]);
    }

    #[test]
    fn accepts_quoted_relative_markdown_path() {
        let argv = vec![r#""notes/open.md""#.to_string()];
        let got = markdown_paths_from_args(&argv, "/tmp/docs");
        let expected = std::path::Path::new("/tmp/docs")
            .join("notes/open.md")
            .to_string_lossy()
            .into_owned();
        assert_eq!(got, vec![expected]);
    }

    #[cfg(windows)]
    #[test]
    fn accepts_windows_file_url() {
        let argv = vec!["file:///D:/vault/other.md".to_string()];
        let got = markdown_paths_from_args(&argv, r"D:\vault");
        assert!(got
            .iter()
            .any(|p| p.replace('\\', "/").ends_with("D:/vault/other.md")));
    }
}
