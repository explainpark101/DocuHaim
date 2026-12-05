/**
 * Perf / architecture checklist for Haim Editor (manual + CI smoke).
 *
 * --- Dual-pane stutter inventory (known causes → mitigations) ---
 *
 * 1. Markdown serialize on every React render / sync tick
 *    Cause: getCachedMarkdown used getJSON + JSON.stringify equality.
 *    Fix: cache by immutable `editor.state.doc` identity (markdownCache).
 *
 * 2. Scroll sync ResizeObserver storms while typing
 *    Cause: RO on .ProseMirror fired every keystroke → remasure all
 *    [data-line] + follower scrollTop writes.
 *    Fix: while focused or content-sync suppress, only invalidate cache;
 *    remasure/resync on scrollend (scrollend + debounce fallback).
 *    Guidance: modern-web-guidance `defer-work-until-scroll-ends`.
 *
 * 2b. Tall last fence / code-block scroll sawtooth
 *    Cause: last [data-line] marker mapped each CM line's within-fraction
 *    across the full WYSIWYG block height (and reverse onto the first CM
 *    line only). Echo cleared after the first settle event; 1px dir flips
 *    switched top/bottom pad anchors → sustained WYSIWYG shake.
 *    Fix: lerp across line0…lineEnd0; keep echo for TTL; dir hysteresis.
 *
 * 2c. Image load / RO mid-scroll shake
 *    Cause: wheel leaves both panes unfocused so layout resync ran during
 *    scroll; dirty marker generation flipped to ratio scroll; follower
 *    settle stole the driver; tiny layout writes re-entered sync.
 *    Fix: scrollingActive defers layout until scrollend; stale marker cache
 *    on scroll frames; driver lock until scrollend+echo TTL; layout write
 *    deadband; overflow-anchor:none on dual scrollers.
 *
 * 2d. Wiki-image insert jumps WYSIWYG to top + stalls typing
 *    Cause: chain().focus().insertContentAt scrollIntoView; layout resync
 *    with stale markers planned nextTop≈0; TipTap→CM serialize on the
 *    keystroke task after upload.
 *    Fix: PM insert without scrollIntoView + scroller pin; layout anti-jump
 *    to top; yieldToMain + async worker/WASM line-diff CM replace.
 *
 * 3. Double-rAF sync lock on every scroll frame
 *    Cause: releaseSyncLock nested two rAFs + timeout per sync.
 *    Fix: single rAF + short timeout.
 *
 * 4. HaimSourceLine full-doc serialize on every TipTap doc change
 *    Cause: decorations remapped (N+1 serialize) even while typing; also
 *    ran in WYSIWYG-only mode.
 *    Fix: gate with isSourceLineEnabled (dual + scroll sync only);
 *    shouldUpdate=false while WYSIWYG focused (map decorations only);
 *    dual idle flush calls updateDecorations once (no 120ms second timer);
 *    incremental remap via PM child identity.
 *
 * 5. Dual content sync TipTap ↔ CM full replace
 *    Cause: full CM replace + TipTap setContent on the keystroke task.
 *    Fix: one idle flush; prefix/suffix ChangeSet; source focus patches
 *    changed blocks only; full setContent after blur/idle; pointer selection
 *    defers CM writes; covering replaces do not use selection.map.
 *    Large dirty spans use a worker line diff (JS fallback in tests).
 *
 * 6. Parent `value` echo rewriting live doc mid-keystroke
 *    Fix: lastEmitted echo skip + isLocalInputDebounceActive window.
 *    Source focus skips replaceCmDocPreservingView. Vault markdown scrub
 *    is cached by doc identity + meta prefix and skipped unless a panel
 *    that needs it is open.
 *
 * 7. Line-number gutters / drag-handle / find-replace
 *    Fix: lazy Suspense; gutters skip caret-only updates; prose gutter
 *    measures on scrollend/idle, yields past 50ms, renders viewport rows.
 *
 * 8. Scroll frames
 *    Fix: rAF uses marker cache only. Dirty generation uses ratio scroll.
 *    scrollend measures viewport blocks and estimates the rest.
 *
 * 9. LLM Assist toggle
 *    Fix: `open` is a separate context so the editor tree does not render.
 *    No selection interval, no capture scroll setState, no full-note slice.
 *
 * --- Architecture checklist ---
 *
 * - NoteEditorSurface must lazy-import only the selected engine.
 * - Dual mode mounts HaimSourcePane only when viewMode === dual.
 * - useHaimDualSync: last-edit author drives TipTap↔CM (default source/CM; 150ms debounce, 0 = immediate); origin tags + lastPushed skip feedback.
 * - Source focus never full-setContent; block patch, abort if the CM snapshot moved.
 * - CM replace is prefix/suffix (or worker hunks). Pointer drags defer the write.
 * - HaimEditor skips parent `value` echo (lastEmitted) + local-input debounce window.
 * - Follower rewrite skipped while focused; focusing the follower flushes last-edit author once.
 * - getCachedMarkdown / getCachedVaultMarkdown skip work when PM doc identity unchanged.
 * - Scroll sync: rAF uses last marker cache (stale OK); scrollend remasures;
 *   layout deferred while scrolling/focused; driver lock + layout deadband.
 * - HaimSourceLine only when dual + scroll sync enabled; idle flush remaps once.
 * - LLM Assist open does not render the editor tree.
 * - vite manualChunks: vendor-tiptap separate from vendor-md-editor.
 * - Frozen panes use MarkdownPreviewSurface with engineHint="legacy" (no TipTap)
 *   when demoted, even if the note editor type is Haim.
 *
 * --- Manual review (double pane) ---
 *
 * 1. Open a large note in double mode with scroll sync on.
 * 2. Type rapidly in WYSIWYG — follower CM should update after debounce;
 *    typing pane must not jump; no sustained main-thread stutter.
 * 3. Type in source — same for TipTap follower.
 * 4. Scroll either pane — follower tracks smoothly; Performance panel:
 *    scroll handlers stay light (no full marker remasure every frame).
 * 5. Toggle scroll sync off — [data-line] mapping stops (source-line gate).
 * 6. Toggle view to WYSIWYG-only — dual sync / scroll hooks idle.
 * 7. Run unit tests: haimDoubleScrollSyncCore, markdownCache, haimDualSyncApply,
 *    haimSourceLineMap.
 */

export const HAIM_PERF_CHECKLIST = [
  'lazy-engine-isolation',
  'dual-lazy-cm',
  'dual-debounce-origin',
  'markdown-serialize-cache',
  'markdown-cache-doc-identity',
  'scroll-sync-defer-layout-while-typing',
  'scroll-sync-scrollend-flush',
  'scroll-sync-single-raf-lock',
  'scroll-sync-tall-fence-line-span',
  'scroll-sync-echo-ttl-keep',
  'scroll-sync-dir-hysteresis',
  'scroll-sync-defer-while-scrolling',
  'scroll-sync-stale-markers-on-frame',
  'scroll-sync-driver-lock',
  'scroll-sync-layout-write-deadband',
  'source-line-dual-only',
  'source-line-defer-while-focused',
  'source-line-incremental-remap',
  'source-line-single-flush',
  'dual-source-no-full-setcontent',
  'dual-cm-prefix-suffix',
  'dual-selection-not-from-top',
  'scroll-cache-only-on-frame',
  'scroll-estimate-offscreen',
  'dual-pane-contain',
  'vault-markdown-cached',
  'llm-assist-open-split',
  'prose-gutter-debounce-while-focused',
  'vendor-tiptap-chunk',
  'freeze-demote-preview-surface',
  'composer-lean-extensions',
  'lazy-drag-handle',
  'lazy-find-replace',
  'note-only-lowlight',
] as const;

/** Manual dual-pane review steps (also listed in file header). */
export const HAIM_DUAL_PERF_MANUAL_REVIEW = [
  'type-wysiwyg-no-jump',
  'type-source-no-jump',
  'type-source-no-stall',
  'source-selection-not-from-top',
  'llm-assist-toggle-no-editor-stall',
  'scroll-either-pane-smooth',
  'scroll-sync-off-skips-source-line',
  'wysiwyg-only-idle-dual-hooks',
  'unit-tests-core-cache-dual',
] as const;
