//! Silent WebView → PDF export (no print dialog).
//!
//! - Windows: WebView2 `ICoreWebView2_7::PrintToPdf`
//! - macOS / Linux: native paths below; on failure the frontend falls back to `window.print()`
//!
//! Paper size comes from the frontend print layout (inches). CSS `@page` owns margins
//! (WebView2 margins stay 0 to avoid double inset).

use serde::Deserialize;
use std::path::{Path, PathBuf};
use std::time::Duration;
use tauri::{AppHandle, Manager, WebviewWindow};

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ExportWebviewPdfArgs {
  /// Absolute destination path (`.pdf`).
  pub path: String,
  pub page_width_in: f64,
  pub page_height_in: f64,
  pub margin_top_in: f64,
  pub margin_right_in: f64,
  pub margin_bottom_in: f64,
  pub margin_left_in: f64,
  #[serde(default = "default_true")]
  pub print_backgrounds: bool,
}

fn default_true() -> bool {
  true
}

fn absolute_pdf_path(raw: &str) -> Result<PathBuf, String> {
  let path = PathBuf::from(raw);
  if path.as_os_str().is_empty() {
    return Err("PDF path is empty".into());
  }
  let abs = if path.is_absolute() {
    path
  } else {
    std::path::absolute(&path).map_err(|e| format!("Invalid PDF path: {e}"))?
  };
  if abs
    .extension()
    .and_then(|e| e.to_str())
    .map(|e| e.eq_ignore_ascii_case("pdf"))
    != Some(true)
  {
    return Err("PDF path must end with .pdf".into());
  }
  if let Some(parent) = abs.parent() {
    if !parent.as_os_str().is_empty() && !parent.exists() {
      std::fs::create_dir_all(parent)
        .map_err(|e| format!("Could not create PDF directory: {e}"))?;
    }
  }
  Ok(abs)
}

fn resolve_window(app: &AppHandle, label: Option<String>) -> Result<WebviewWindow, String> {
  if let Some(label) = label {
    return app
      .get_webview_window(&label)
      .ok_or_else(|| format!("Webview window `{label}` not found"));
  }
  app
    .get_webview_window("main")
    .or_else(|| app.webview_windows().into_values().next())
    .ok_or_else(|| "No webview window available for PDF export".into())
}

/// Write the current webview document to `path` as PDF.
#[tauri::command]
pub async fn export_webview_pdf(
  app: AppHandle,
  args: ExportWebviewPdfArgs,
  window_label: Option<String>,
) -> Result<(), String> {
  let dest = absolute_pdf_path(&args.path)?;
  let window = resolve_window(&app, window_label)?;

  // Write to a sibling temp file, then rename (atomic-ish replace).
  let tmp = {
    let file_name = dest
      .file_name()
      .and_then(|n| n.to_str())
      .unwrap_or("export.pdf");
    dest.with_file_name(format!(".{file_name}.docuhaim.tmp.pdf"))
  };
  let _ = std::fs::remove_file(&tmp);

  #[cfg(target_os = "windows")]
  {
    write_pdf_windows(&window, &tmp, &args).await?;
  }
  #[cfg(target_os = "macos")]
  {
    write_pdf_macos(&window, &tmp).await?;
  }
  #[cfg(target_os = "linux")]
  {
    write_pdf_linux(&window, &tmp, &args).await?;
  }
  #[cfg(not(any(target_os = "windows", target_os = "macos", target_os = "linux")))]
  {
    let _ = (&window, &tmp, &args);
    return Err("Silent PDF export is not supported on this platform".into());
  }

  if !tmp.is_file() {
    return Err("PDF export finished but no file was written".into());
  }
  let meta = std::fs::metadata(&tmp).map_err(|e| format!("PDF metadata failed: {e}"))?;
  if meta.len() == 0 {
    let _ = std::fs::remove_file(&tmp);
    return Err("PDF export produced an empty file".into());
  }

  if dest.exists() {
    std::fs::remove_file(&dest).map_err(|e| format!("Could not replace existing PDF: {e}"))?;
  }
  std::fs::rename(&tmp, &dest).map_err(|e| {
    let _ = std::fs::remove_file(&tmp);
    format!("Could not move PDF into place: {e}")
  })?;
  Ok(())
}

#[cfg(target_os = "windows")]
async fn write_pdf_windows(
  window: &WebviewWindow,
  tmp: &Path,
  args: &ExportWebviewPdfArgs,
) -> Result<(), String> {
  use std::sync::mpsc;
  use webview2_com::{
    Microsoft::Web::WebView2::Win32::{
      ICoreWebView2Environment6, ICoreWebView2PrintSettings, ICoreWebView2_7,
    },
    PrintToPdfCompletedHandler,
  };
  use windows::core::{Interface, HSTRING};

  let tmp_w = HSTRING::from(tmp.as_os_str());
  let page_w = args.page_width_in.max(1.0);
  let page_h = args.page_height_in.max(1.0);
  let print_bg = args.print_backgrounds;
  // Keep unused margin fields documented: CSS @page owns them.
  let _ = (
    args.margin_top_in,
    args.margin_right_in,
    args.margin_bottom_in,
    args.margin_left_in,
  );
  let (tx, rx) = mpsc::channel::<Result<(), String>>();

  window
    .with_webview(move |wv| {
      // Safety: WebView2 COM calls must run on the UI thread (with_webview).
      unsafe {
        let send_err = |err: String| {
          let _ = tx.send(Err(err));
        };
        let env6: ICoreWebView2Environment6 = match wv.environment().cast() {
          Ok(v) => v,
          Err(e) => {
            send_err(format!("WebView2 environment cast failed: {e}"));
            return;
          }
        };
        let settings: ICoreWebView2PrintSettings = match env6.CreatePrintSettings() {
          Ok(v) => v,
          Err(e) => {
            send_err(format!("CreatePrintSettings failed: {e}"));
            return;
          }
        };
        if let Err(e) = settings.SetPageWidth(page_w) {
          send_err(format!("SetPageWidth failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetPageHeight(page_h) {
          send_err(format!("SetPageHeight failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetMarginTop(0.0) {
          send_err(format!("SetMarginTop failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetMarginBottom(0.0) {
          send_err(format!("SetMarginBottom failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetMarginLeft(0.0) {
          send_err(format!("SetMarginLeft failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetMarginRight(0.0) {
          send_err(format!("SetMarginRight failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetScaleFactor(1.0) {
          send_err(format!("SetScaleFactor failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetShouldPrintBackgrounds(print_bg) {
          send_err(format!("SetShouldPrintBackgrounds failed: {e}"));
          return;
        }
        if let Err(e) = settings.SetShouldPrintHeaderAndFooter(false) {
          send_err(format!("SetShouldPrintHeaderAndFooter failed: {e}"));
          return;
        }

        let core7: ICoreWebView2_7 = match wv
          .controller()
          .CoreWebView2()
          .and_then(|core| core.cast())
        {
          Ok(v) => v,
          Err(e) => {
            send_err(format!("ICoreWebView2_7 cast failed: {e}"));
            return;
          }
        };

        let tx_done = tx.clone();
        let handler = PrintToPdfCompletedHandler::create(Box::new(move |hr, ok: bool| {
          let _ = tx_done.send(if hr.is_ok() && ok {
            Ok(())
          } else {
            Err(format!("PrintToPdf failed (hr={hr:?}, ok={ok})"))
          });
          Ok(())
        }));
        if let Err(e) = core7.PrintToPdf(&tmp_w, &settings, &handler) {
          let _ = tx.send(Err(format!("PrintToPdf start failed: {e}")));
        }
      }
    })
    .map_err(|e| format!("with_webview failed: {e}"))?;

  tauri::async_runtime::spawn_blocking(move || {
    rx.recv_timeout(Duration::from_secs(180))
      .unwrap_or_else(|_| Err("PDF export timed out".into()))
  })
  .await
  .map_err(|e| format!("PDF export wait failed: {e}"))?
}

#[cfg(target_os = "macos")]
async fn write_pdf_macos(window: &WebviewWindow, tmp: &Path) -> Result<(), String> {
  use block2::RcBlock;
  use objc2::MainThreadMarker;
  use objc2_foundation::{NSData, NSError};
  use objc2_web_kit::{WKPDFConfiguration, WKWebView};
  use std::sync::{mpsc, Arc, Mutex};

  let dest = tmp.to_path_buf();
  let (tx, rx) = mpsc::channel::<Result<(), String>>();
  let tx = Arc::new(Mutex::new(Some(tx)));

  window
    .with_webview(move |wv| {
      // Safety: WKWebView APIs must run on the AppKit main thread.
      // `with_webview` dispatches onto that thread; MainThreadMarker proves it
      // for objc2-web-kit 0.3 (`WKPDFConfiguration::new(mtm)`).
      unsafe {
        let view: &WKWebView = &*wv.inner().cast();
        let mtm = MainThreadMarker::new().expect("PDF export requires AppKit main thread");
        let config = WKPDFConfiguration::new(mtm);
        let tx_done = Arc::clone(&tx);
        let block = RcBlock::new(move |data: *mut NSData, error: *mut NSError| {
          let send = |r: Result<(), String>| {
            if let Ok(mut guard) = tx_done.lock() {
              if let Some(sender) = guard.take() {
                let _ = sender.send(r);
              }
            }
          };
          if !error.is_null() {
            send(Err("WKWebView createPDF failed".into()));
            return;
          }
          if data.is_null() {
            send(Err("WKWebView createPDF returned no data".into()));
            return;
          }
          let ns_data: &NSData = &*data;
          let bytes = ns_data.as_bytes_unchecked();
          if bytes.is_empty() {
            send(Err("WKWebView createPDF returned empty data".into()));
            return;
          }
          match std::fs::write(&dest, bytes) {
            Ok(()) => send(Ok(())),
            Err(e) => send(Err(format!("Could not write PDF: {e}"))),
          }
        });
        view.createPDFWithConfiguration_completionHandler(Some(&config), &block);
      }
    })
    .map_err(|e| format!("with_webview failed: {e}"))?;

  tauri::async_runtime::spawn_blocking(move || {
    rx.recv_timeout(Duration::from_secs(180))
      .unwrap_or_else(|_| Err("PDF export timed out".into()))
  })
  .await
  .map_err(|e| format!("PDF export wait failed: {e}"))?
}

#[cfg(target_os = "linux")]
async fn write_pdf_linux(
  window: &WebviewWindow,
  tmp: &Path,
  args: &ExportWebviewPdfArgs,
) -> Result<(), String> {
  use gtk::prelude::*;
  use std::sync::mpsc;
  use webkit2gtk::prelude::*;
  use webkit2gtk::PrintOperation;

  let uri = url::Url::from_file_path(tmp)
    .map_err(|_| "Could not build file:// URI for PDF path".to_string())?
    .to_string();
  let page_w_mm = args.page_width_in.max(1.0) * 25.4;
  let page_h_mm = args.page_height_in.max(1.0) * 25.4;
  let (tx, rx) = mpsc::channel::<Result<(), String>>();

  window
    .with_webview(move |wv| {
      let webview = wv.inner();
      let print_settings = gtk::PrintSettings::new();
      print_settings.set_printer("Print to File");
      print_settings.set(gtk::PRINT_SETTINGS_OUTPUT_FILE_FORMAT, "pdf");
      print_settings.set(gtk::PRINT_SETTINGS_OUTPUT_URI, &uri);
      print_settings.set_quality(gtk::PrintQuality::High);

      let page_setup = gtk::PageSetup::new();
      let paper = gtk::PaperSize::new_custom(
        "docuhaim",
        "DocuHaim",
        page_w_mm,
        page_h_mm,
        gtk::Unit::Mm,
      );
      page_setup.set_paper_size(&paper);
      page_setup.set_top_margin(0.0, gtk::Unit::Inch);
      page_setup.set_bottom_margin(0.0, gtk::Unit::Inch);
      page_setup.set_left_margin(0.0, gtk::Unit::Inch);
      page_setup.set_right_margin(0.0, gtk::Unit::Inch);

      let op = PrintOperation::new(&webview);
      op.set_print_settings(Some(&print_settings));
      op.set_page_setup(Some(&page_setup));

      let tx_finished = tx.clone();
      op.connect_finished(move |_| {
        let _ = tx_finished.send(Ok(()));
      });
      let tx_failed = tx;
      op.connect_failed(move |_, err| {
        let _ = tx_failed.send(Err(format!("WebKit print failed: {err}")));
      });
      op.print();
    })
    .map_err(|e| format!("with_webview failed: {e}"))?;

  tauri::async_runtime::spawn_blocking(move || {
    rx.recv_timeout(Duration::from_secs(180))
      .unwrap_or_else(|_| Err("PDF export timed out".into()))
  })
  .await
  .map_err(|e| format!("PDF export wait failed: {e}"))?
}
