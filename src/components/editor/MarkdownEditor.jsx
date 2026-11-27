import { ensureMdEditorConfig } from '@/config/mdEditorConfig';
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router';
import {
  createScopedPreviewHeadingId,
  mdEditorIdFromReactId,
} from '@/utils/mdEditorInstanceId';
import { bindCatalogClickScrollFix } from '@/utils/catalogClickScrollFix';
// import 'md-editor-rt/lib/style.css';
import "@/styles/md-editor-rt/style.css";
import KO_KR from '@vavt/cm-extension/dist/locale/ko-KR';
import LlmAssistToolbar from '@/components/LlmAssistToolbar';
import ChecklistProgressSidebar from '@/components/ChecklistProgressSidebar';
import ChecklistProgressToolbar from '@/components/ChecklistProgressToolbar';
import ExportPDF from '@/components/ExportPDF';
import MarkdownPageBreakToolbar from '@/components/MarkdownPageBreakToolbar';
import MarkdownHeadingRemapToolbar from '@/components/MarkdownHeadingRemapToolbar';
import HeadingRemapModal from '@/components/modals/HeadingRemapModal';
import TocResizeHandle from '@/components/TocResizeHandle';
import TocTitleWrapToolbar from '@/components/TocTitleWrapToolbar';
import EditorAutocompleteToolbar from '@/components/EditorAutocompleteToolbar';
import MirrorEditToolbar from '@/components/MirrorEditToolbar';
import ImageToolbar from '@/components/ImageToolbar';
import MdEditorToolbarTooltips from '@/components/MdEditorToolbarTooltips';
import PreviewFootnoteTooltips from '@/components/PreviewFootnoteTooltips';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import ImageLinkModal from '@/components/modals/ImageLinkModal';
import FootnoteComposeModal from '@/components/modals/FootnoteComposeModal';
import ImageClipCropModal from '@/components/modals/ImageClipCropModal';
import WhiteboardCreateModal from '@/components/modals/WhiteboardCreateModal';
import { MD_EDITOR_CODE_THEME } from '@/utils/mdEditorCodeTheme';
import { MD_EDITOR_CUSTOM_ICONS } from '@/utils/mdEditorCustomIcons';
import {
  EDITOR_ACTION_COMMANDS,
  registerEditorActions,
} from '@/utils/advancedSearch/editorActions';
import { subscribeOpenAdvancedSearch, requestOpenAdvancedSearch } from '@/utils/advancedSearch/openRequest';
import { registerFootnoteInsertHandlers } from '@/utils/advancedSearch/footnoteInsert';
import {
  insertExistingFootnoteRef,
  insertNewFootnote,
} from '@/utils/footnoteInsertApply';
import { openExportPdfSurface } from '@/utils/workspaceTabs/openExportPdfSurface';
import { useWorkspaceTabsCtxOptional } from '@/App/hooks/useWorkspaceTabsCtx';
import { EditorView, drawSelection, keymap } from '@codemirror/view';
import { EditorSelection, EditorState, Prec } from '@codemirror/state';
import { closeCompletion, completionStatus } from '@codemirror/autocomplete';
import { useBase64ImageFold } from '@/hooks/useBase64ImageFold';
import { useEditorAutocomplete } from '@/hooks/useEditorAutocomplete';
import { useMirrorEdit } from '@/hooks/useMirrorEdit';
import {
  applyBase64ImageFoldEnabled,
  base64ImageFoldExtension,
} from '@/utils/base64ImageFoldExtension';
import {
  applyMermaidBase64FoldEnabled,
  mermaidBase64FoldExtension,
} from '@/utils/mermaidBase64FoldExtension';
import { loadBase64ImageFoldEnabled } from '@/utils/base64ImageFoldSettings';
import { loadEditorAutocompleteEnabled } from '@/utils/editorAutocompleteSettings';
import { isSafariBrowser } from '@/utils/isSafariBrowser';
import {
  markMirrorEditCaretFromEditor,
  markMirrorEditCaretFromPreview,
  moveCaretSkippingImages,
  runMotionSkippingImages,
} from '@/utils/previewImageCaretSync';
import { insertPreviewHardBreak } from '@/utils/previewHardBreak';
import {
  addCursorAbove,
  addCursorBelow,
  cursorCharLeft,
  cursorCharRight,
  cursorGroupLeft,
  cursorGroupRight,
  cursorLineDown,
  cursorLineUp,
  cursorSyntaxLeft,
  cursorSyntaxRight,
  insertNewline,
  redo,
  selectGroupLeft,
  selectGroupRight,
  selectSyntaxLeft,
  selectSyntaxRight,
  undo,
} from '@codemirror/commands';
import { insertNewlineContinueMarkupCommand } from '@codemirror/lang-markdown';
import {
  INSERT_LINE_ABOVE_KEYMAP,
  insertLineAboveInEditorView,
  isInsertLineAboveKeyEvent,
} from '@/utils/cmInsertLineAbove';
import { CODE_FENCE_TOGGLE_COMMENT_KEYMAP } from '@/components/haimEditor/cmCodeFenceToggleComment';
import { loadAltVimNavigationEnabled } from '@/utils/altVimNavigationSettings';
import {
  highlightSelectionMatches,
  openSearchPanel,
  selectNextOccurrence,
} from '@codemirror/search';
import { Loader2 } from 'lucide-react';
import { applyAppMarkdownItPluginsFromList } from '@/utils/appMarkdownItPlugins';
import { TableEditModal } from '@/components/haimTable/TableEditModal';
import { HaimTableBoxResizeLayer } from '@/components/haimTable/HaimTableBoxResizeLayer';
import { PreviewTableContextMenu } from '@/components/haimTable/PreviewTableContextMenu';
import { useHaimTableEdit } from '@/hooks/useHaimTableEdit';
import { findHaimTableBlockAt } from '@/utils/haimTable';
import {
  createNoteCoverFoldExtension,
  setNoteCoverFoldDocKey,
} from '@/utils/noteCover/noteCoverFoldExtension';
import { getNoteCoverFoldKeyFromFile } from '@/utils/noteCover/noteCoverFoldStateDb';
import {
  hydrateNoteCoverPreviewsInRoot,
  teardownNoteCoverPreviewsInRoot,
} from '@/utils/noteCover/hydrateNoteCoverPreview';
import {
  enhancePreviewHeadingFolds,
  previewNeedsHeadingFoldEnhance,
} from '@/utils/previewHeadingFold';
import {
  getHeadingFoldCollapsedIds,
  getHeadingFoldKeyFromFile,
  saveHeadingFoldCollapsedIds,
} from '@/utils/headingFoldStateDb';
import {
  formatNoteCoverIssues,
  parseNoteCover,
} from '@/utils/noteCover';
import { useAlertModal } from '@/contexts/AlertModalContext';
import { chatSavedNoteLinkTo } from '@/utils/chatWithMyself';
import { resolvePreviewHref } from '@/utils/appHref';
import { scrollPreviewToDocumentHash } from '@/utils/noteDocumentHashLink';
import { bindPreviewFootnoteClick } from '@/utils/previewFootnoteScroll';
import {
  FOOTNOTE_DISPLAY_MODE_CHANGED_EVENT,
} from '@/utils/previewFootnotesSettings';
import { parseDocumentSettingsMeta } from '@/utils/documentSettingsMeta';
import { printFontCssVarValue } from '@/utils/fontFallback';
import { collectClipboardImageFiles } from '@/utils/clipboardImageFiles';
import WikiImageSizeModal from '@/components/modals/WikiImageSizeModal';
import { useResizablePanelWidth } from '@/hooks/useResizablePanelWidth';
import { useTocTitleWrap } from '@/hooks/useTocTitleWrap';
import {
  getMarkdownImageOccurrenceInContainer,
  getResizableImageAttrsFromElement,
  getWikiImageOccurrenceInContainer,
  replaceMarkdownImageWithWikiPath,
  updateMarkdownImageSizeInMarkdown,
  updateWikiImagePathInMarkdown,
  updateWikiImageSizeInMarkdown,
} from '@/utils/wikiImageSyntax';
import { isDataImageUri, prepareMarkdownImageForWikiConvert } from '@/utils/markdownImageExport';
import { resolveImgbbFetchSrc, uploadImageToImgbb } from '@/utils/imgbbUpload';
import { upsertRemoteImageComment } from '@/utils/remoteImageComment';
import {
  convertAllMarkdownImagesToWiki,
  hasStandardMarkdownImages,
} from '@/utils/convertMarkdownImagesToWiki';
import {
  clearPreviewSelectionMirror,
  findDataLineElement,
  isPointInLivePreviewSelection,
  isPointInMirroredPreviewSelection,
  mirrorCurrentPreviewSelection,
  restoreMirroredPreviewSelection,
  syncPreviewSelectionToEditor,
} from '@/utils/previewSelectionSync';
import { useWikiImageHydration } from '@/hooks/useWikiImageHydration';
import { useLazyMermaidRender } from '@/hooks/useLazyMermaidRender';
import { useLlmAssistSessionOptional } from '@/contexts/LlmAssistSessionContext';
import { activateLlmAssistOrCaptureSelection } from '@/utils/llm/activateLlmAssistOrCaptureSelection';
import {
  attachPreviewMirrorEdit,
  abandonDetachedPreviewMirrorEdit,
  beginPreviewMirrorEditSession,
  cancelPreviewMirrorEdit,
  commitPreviewMirrorEdit,
  isMdEditorPreviewOnlyUi,
  isMirrorEditActiveIn,
  isMirrorEditTarget,
} from '@/utils/previewMirrorEdit';
import {
  attachMdEditorSourceFocusTracking,
  clearMdEditorSourceFocus,
} from '@/utils/mdEditorSourceFocus';
import {
  notifyMirrorEditCaretUpdate,
  registerMirrorEditCaretHandler,
} from '@/utils/mirrorEditCaretBridge';
import { cmEditorGlyphRepaintFix } from '@/utils/cmEditorGlyphRepaintFix';
import { createMirrorEditPreviewRemirror } from '@/utils/mirrorEditPreviewRemirror';
import { createPreviewScrollFollow } from '@/utils/previewScrollFollow';
import { findPreviewScrollContainer } from '@/utils/previewSelectionSync';
import {
  editorScrollMemoryKeyFromFile,
  recallEditorScroll,
  rememberEditorScroll,
} from '@/utils/editorScrollMemory';
import { usePerFileEditorUndoHistory } from '@/hooks/usePerFileEditorUndoHistory';
import {
  toggleListTypeBetweenUlAndOl,
  toggleTaskCheckboxBetweenChecked,
} from '@/utils/editorMarkdownStyle';
import { handleMdEditorSelectionWrapKeydown } from '@/utils/mdEditorSelectionWrap';
import { MARKDOWN_FORMAT_KEYBINDINGS } from '@/utils/cmMarkdownFormatKeymap';

const MD_EDITOR_TOC_WIDTH_KEY = 's3haim_md_editor_toc_width';
const MD_EDITOR_TOC_DEFAULT_WIDTH = 360;

/** Windows: Ctrl, Mac: Cmd — build mod+… combo string (keydown path). */
function getKeyComboFromEvent(e) {
  const isMac = typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
  const parts = [];
  if (isMac ? e.metaKey : e.ctrlKey) parts.push('mod');
  if (e.altKey) parts.push('alt');
  if (e.shiftKey) parts.push('shift');
  const key = (e.key || '').toLowerCase();
  if (!key || key === 'shift' || key === 'control' || key === 'alt' || key === 'meta') {
    return null;
  }
  parts.push(key);
  if (parts.length <= 1) return null;
  return parts.join('+');
}

/** Normalize snippet shortcut so ctrl/meta both match as mod. */
function normalizeShortcutForMatch(shortcut) {
  if (!shortcut || typeof shortcut !== 'string') return '';
  return shortcut
    .toLowerCase()
    .replace(/\bctrl\b/g, 'mod')
    .replace(/\bmeta\b/g, 'mod')
    .trim();
}

const markdownContinueMarkup = insertNewlineContinueMarkupCommand({ nonTightLists: false });

/** Remove blank line inserted before a new list item (loose-list continuation). */
function collapseEmptyLineBeforeListItem(view) {
  if (!view?.state) return;
  const { state } = view;
  const pos = state.selection?.main?.head;
  if (typeof pos !== 'number') return;
  const line = state.doc.lineAt(pos);
  if (!/^(\s*)([-+*]|\d+[.)]|\[[ xX]\])/.test(line.text)) return;
  if (line.number < 2) return;
  const prevLine = state.doc.line(line.number - 1);
  if (prevLine.text.trim() !== '') return;
  const removed = line.from - prevLine.from;
  view.dispatch({
    changes: { from: prevLine.from, to: line.from, insert: '' },
    selection: EditorSelection.cursor(pos - removed),
  });
}

function markdownEnterSingleNewline(view) {
  if (markdownContinueMarkup(view)) {
    collapseEmptyLineBeforeListItem(view);
    return true;
  }
  // Preview Mirror Edit: keep a real <br> in the same block (not a blank gap line).
  if (insertPreviewHardBreak(view)) return true;
  return insertNewline(view);
}

const MARKDOWN_SINGLE_NEWLINE_ENTER_KEYMAP = Prec.highest(
  keymap.of([{ key: 'Enter', run: markdownEnterSingleNewline }]),
);

function runAltVimNavigation(view, command) {
  if (!loadAltVimNavigationEnabled()) return false;
  return command(view);
}

const ALT_VIM_NAVIGATION_KEY_BINDINGS = [
  {
    key: 'Alt-h',
    preventDefault: true,
    run: (view) => runAltVimNavigation(view, cursorCharLeft),
  },
  {
    key: 'Alt-j',
    preventDefault: true,
    run: (view) => runAltVimNavigation(view, cursorLineDown),
  },
  {
    key: 'Alt-k',
    preventDefault: true,
    run: (view) => runAltVimNavigation(view, cursorLineUp),
  },
  {
    key: 'Alt-l',
    preventDefault: true,
    run: (view) => runAltVimNavigation(view, cursorCharRight),
  },
];

await ensureMdEditorConfig();
const { MdEditor, config } = await import('md-editor-rt');

config({
  editorConfig: {
    languageUserDefined: {
      'ko-KR': KO_KR,
    },
    // Non-Safari: near-instant preview for Mirror Edit / dual-pane sync.
    // Safari: restore library default ? renderDelay 0 makes typing very laggy.
    renderDelay: isSafariBrowser() ? 500 : 0,
  },
  codeMirrorExtensions(extensions, { keyBindings }) {
    const nextExtensions = [...extensions].filter(
      (item) =>
        item.type !== 'keymap'
        && item.type !== 'linkShortener'
        && item.type !== 'lineNumbers',
    );

    const baseKeyBindings = (keyBindings || []).filter((binding) => {
      const key = String(binding?.key || '').toLowerCase();
      const mac = String(binding?.mac || '').toLowerCase();
      return (
        // searchKeymap Mod-f — replaced by explicit Ctrl/Cmd-f → openSearchPanel
        key !== 'mod-f' &&
        key !== 'ctrl-d' &&
        key !== 'mod-d' &&
        mac !== 'cmd-d' &&
        key !== 'ctrl-b' &&
        key !== 'mod-b' &&
        mac !== 'cmd-b' &&
        key !== 'ctrl-u' &&
        key !== 'mod-u' &&
        mac !== 'cmd-u' &&
        key !== 'ctrl-o' &&
        key !== 'mod-o' &&
        mac !== 'cmd-o' &&
        key !== 'ctrl-arrowup' &&
        key !== 'mod-arrowup' &&
        mac !== 'cmd-arrowup' &&
        key !== 'ctrl-arrowdown' &&
        key !== 'mod-arrowdown' &&
        mac !== 'cmd-arrowdown' &&
        !/^ctrl-[0-9]$/.test(key) &&
        !/^mod-[0-9]$/.test(key) &&
        !/^cmd-[0-9]$/.test(mac)
      );
    });

    const multiCursorKeyBindings = [
      {
        key: 'ArrowLeft',
        run: (view) => moveCaretSkippingImages(view, -1),
      },
      {
        key: 'ArrowRight',
        run: (view) => moveCaretSkippingImages(view, 1),
      },
      // Ctrl/Alt+Arrow: CM group & syntax motion ? keep image markup atomic.
      {
        key: 'Ctrl-ArrowLeft',
        mac: 'Alt-ArrowLeft',
        run: (view) => runMotionSkippingImages(view, -1, cursorGroupLeft),
        shift: (view) => runMotionSkippingImages(view, -1, selectGroupLeft),
      },
      {
        key: 'Ctrl-ArrowRight',
        mac: 'Alt-ArrowRight',
        run: (view) => runMotionSkippingImages(view, 1, cursorGroupRight),
        shift: (view) => runMotionSkippingImages(view, 1, selectGroupRight),
      },
      {
        key: 'Alt-ArrowLeft',
        mac: 'Ctrl-ArrowLeft',
        run: (view) => runMotionSkippingImages(view, -1, cursorSyntaxLeft),
        shift: (view) => runMotionSkippingImages(view, -1, selectSyntaxLeft),
      },
      {
        key: 'Alt-ArrowRight',
        mac: 'Ctrl-ArrowRight',
        run: (view) => runMotionSkippingImages(view, 1, cursorSyntaxRight),
        shift: (view) => runMotionSkippingImages(view, 1, selectSyntaxRight),
      },
      ...ALT_VIM_NAVIGATION_KEY_BINDINGS,
      {
        key: 'Alt--',
        preventDefault: true,
        run: toggleListTypeBetweenUlAndOl,
      },
      {
        key: 'Ctrl-Tab',
        run: toggleTaskCheckboxBetweenChecked,
      },
      // Explicit find: md-editor-rt's Ctrl-f binding only wires Shift (prettier),
      // and Windows Mod-f from searchKeymap can lose to capture-phase app handlers.
      {
        key: 'Ctrl-f',
        mac: 'Cmd-f',
        preventDefault: true,
        run: openSearchPanel,
      },
      {
        key: 'Ctrl-d',
        mac: 'Cmd-d',
        preventDefault: true,
        run: (view) => {
          selectNextOccurrence(view);
          return true;
        },
      },
      ...MARKDOWN_FORMAT_KEYBINDINGS,
      { key: 'Mod-Alt-ArrowUp', run: addCursorAbove },
      { key: 'Mod-Alt-ArrowDown', run: addCursorBelow },
      ...baseKeyBindings,
    ];

    if (!nextExtensions.some((item) => item.type === 'drawSelection')) {
      nextExtensions.push({
        type: 'drawSelection',
        extension: drawSelection(),
      });
    }

    nextExtensions.push({
      type: 'cmGlyphRepaintFix',
      extension: cmEditorGlyphRepaintFix(),
    });

    nextExtensions.push(
      {
        type: 'markdownSingleNewlineEnter',
        extension: MARKDOWN_SINGLE_NEWLINE_ENTER_KEYMAP,
      },
      {
        type: 'insertLineAbove',
        extension: INSERT_LINE_ABOVE_KEYMAP,
      },
      {
        type: 'codeFenceToggleComment',
        extension: CODE_FENCE_TOGGLE_COMMENT_KEYMAP,
      },
      {
        type: 'lineNumbers',
        extension: createNoteCoverFoldExtension(),
      },
      {
        type: 'allowMultipleSelections',
        extension: EditorState.allowMultipleSelections.of(true),
      },
      {
        type: 'clickAddsSelectionRange',
        extension: EditorView.clickAddsSelectionRange.of((event) => {
          const isMac = /Mac|iPod|iPhone|iPad/.test(navigator.platform);
          return event.altKey || (isMac ? event.metaKey : event.ctrlKey);
        }),
      },
      {
        type: 'multiCursorPreview',
        // min 2: single-char matches wrap hundreds of spans and can stall CM paints.
        extension: highlightSelectionMatches({
          minSelectionLength: 2,
          maxMatches: 200,
        }),
      },
      {
        type: 'keymap',
        extension: keymap.of(multiCursorKeyBindings),
      },
      {
        type: 'base64ImageFold',
        extension: base64ImageFoldExtension(loadBase64ImageFoldEnabled()),
      },
      {
        type: 'mermaidBase64Fold',
        extension: mermaidBase64FoldExtension(loadBase64ImageFoldEnabled()),
      },
      {
        // md-editor-rt re-injects built-in completions; close them when preference is off.
        type: 'autocompleteGate',
        extension: EditorView.updateListener.of((update) => {
          notifyMirrorEditCaretUpdate(update);
          if (loadEditorAutocompleteEnabled()) return;
          if (completionStatus(update.state) === 'active') {
            closeCompletion(update.view);
          }
        }),
      },
    );

    return nextExtensions;
  },
  // Must use shared merge (includes mermaid fence). A hand-rolled list here
  // overwrote mdEditorConfig and dropped mermaid → plain code blocks.
  markdownItPlugins(plugins) {
    return applyAppMarkdownItPluginsFromList(plugins);
  },
});

export default function MarkdownEditor({
  value,
  onChange,
  onSave,
  theme = 'light',
  currentFile = null,
  previewOnly = false,
  isMobileLayout = false,
  onUploadImage,
  isUploadingEditorImage = false,
  uploadImagePercent = 0,
  onCancelUploadImage,
  onResolveWikiImageUrl,
  snippetConfig = { snippets: [] },
  llmProviderProfiles: _llmProviderProfiles = [],
  getImgbbApiKey,
  onOpenViewPath,
  onRequestConvertAllImagesToWiki,
  onRegisterConvertAllImagesToWiki,
  isActiveFile = true,
  /** Focused / interactive surface. Visible but unfocused panes stay mounted and pause heavy work. */
  isSurfaceLive = true,
}) {
  const llmAssist = useLlmAssistSessionOptional();
  const navigate = useNavigate();
  const tabsCtx = useWorkspaceTabsCtxOptional();
  const { showAlert } = useAlertModal();
  // Unique per keep-alive mount so catalog getElementById / preview-wrapper
  // selectors do not hit a hidden sibling tab (default id is shared).
  const reactId = useId();
  const editorId = useMemo(() => mdEditorIdFromReactId(reactId), [reactId]);
  const buildPreviewHeadingId = useMemo(
    () => createScopedPreviewHeadingId(editorId),
    [editorId],
  );
  const editorRef = useRef(null);
  const containerRef = useRef(null);
  const userInputAtRef = useRef(0);
  const userInputFileKeyRef = useRef('');
  const userInputFileKey = `${currentFile?.type || ''}:${currentFile?.id || ''}`;
  if (userInputFileKeyRef.current !== userInputFileKey) {
    userInputFileKeyRef.current = userInputFileKey;
    userInputAtRef.current = 0;
  }
  const previewScrollFollowRef = useRef(null);
  const mirrorEditRemirrorRef = useRef(null);
  const snippetConfigRef = useRef(snippetConfig);
  const valueRef = useRef(value);
  const currentFileRef = useRef(currentFile);
  const themeRef = useRef(theme);
  const coverIssuesAlertSigRef = useRef('');

  useEffect(() => {
    valueRef.current = value;
    currentFileRef.current = currentFile;
    themeRef.current = theme;
  }, [value, currentFile, theme]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;
    const markUserEdit = () => {
      userInputAtRef.current = Date.now();
    };
    root.addEventListener('beforeinput', markUserEdit, true);
    return () => root.removeEventListener('beforeinput', markUserEdit, true);
  }, []);

  useEffect(() => {
    if (!isSurfaceLive) return undefined;
    const { issues } = parseNoteCover(value ?? '');
    if (!issues.length) {
      coverIssuesAlertSigRef.current = '';
      return undefined;
    }
    const sig = formatNoteCoverIssues(issues);
    if (sig === coverIssuesAlertSigRef.current) return undefined;
    coverIssuesAlertSigRef.current = sig;
    showAlert({
      title: 'Cover syntax error',
      message: `note-cover has invalid syntax.\n\n${sig}`,
    });
    return undefined;
  }, [value, showAlert, isSurfaceLive]);

  const navigateToExportPdf = useCallback((options = {}) => {
    const content = valueRef.current ?? '';
    const file = currentFileRef.current;
    openExportPdfSurface({
      currentFile: file,
      editorContent: content,
      theme: themeRef.current === 'dark' ? 'dark' : 'light',
      navigate,
      openCoverEdit: Boolean(options.openCoverEdit),
      ...(options.paginationMode === 'flow' || options.paginationMode === 'pagedjs'
        ? { paginationMode: options.paginationMode }
        : {}),
      openInFocusedPane: (tabId) =>
        Boolean(tabsCtx?.workspaceTabsEnabled && tabsCtx.openExportPdfInFocusedPane?.(tabId)),
    });
  }, [navigate, tabsCtx]);
  const { onChange: onChangeWithUndoHistory } = usePerFileEditorUndoHistory({
    currentFile,
    value,
    onChange,
    editorRef,
    enabled: !previewOnly,
    isUserEdit: () => Date.now() - userInputAtRef.current < 1000,
  });

  const haimTableEdit = useHaimTableEdit({
    getMarkdown: () => valueRef.current ?? '',
    setMarkdown: (next) => {
      if (typeof onChange === 'function') onChange(next);
    },
  });
  const openHaimTableEditRef = useRef(haimTableEdit.openAtOffset);
  const openHaimTablePreviewRef = useRef(haimTableEdit.openPreviewTable);
  useEffect(() => {
    openHaimTableEditRef.current = haimTableEdit.openAtOffset;
    openHaimTablePreviewRef.current = haimTableEdit.openPreviewTable;
  }, [haimTableEdit.openAtOffset, haimTableEdit.openPreviewTable]);
  const handleToolbarImageUploadRef = useRef(null);
  const [headingRemapOpen, setHeadingRemapOpen] = useState(false);
  /** Snapshot of CM selection when opening heading remap ({ from, to, text } or null). */
  const [headingRemapSelection, setHeadingRemapSelection] = useState(null);
  const openHeadingRemapRef = useRef(() => {});
  const [checklistProgressOpen, setChecklistProgressOpen] = useState(false);
  const [wikiImageModalState, setWikiImageModalState] = useState(null);
  const [previewFootnotesRenderKey, setPreviewFootnotesRenderKey] = useState(0);
  const [imageLinkModalOpen, setImageLinkModalOpen] = useState(false);
  const [footnoteComposeOpen, setFootnoteComposeOpen] = useState(false);
  const footnoteInsertRangeRef = useRef({ from: 0, to: 0 });
  const onChangeWithUndoHistoryRef = useRef(onChangeWithUndoHistory);
  useEffect(() => {
    onChangeWithUndoHistoryRef.current = onChangeWithUndoHistory;
  }, [onChangeWithUndoHistory]);
  const [clipCropFile, setClipCropFile] = useState(null);
  const [whiteboardOpen, setWhiteboardOpen] = useState(false);
  const [freeTransformState, setFreeTransformState] = useState(null);
  const [freeTransformConfirmOpen, setFreeTransformConfirmOpen] = useState(false);
  const [freeTransformOverlayRect, setFreeTransformOverlayRect] = useState(null);
  const [coverExportConfirmOpen, setCoverExportConfirmOpen] = useState(false);
  const [catalogEl, setCatalogEl] = useState(null);
  const [catalogHandleBox, setCatalogHandleBox] = useState(null);
  const activeTransformRef = useRef(null);
  const [wrapTitles, setWrapTitles] = useTocTitleWrap();
  const [foldBase64Images] = useBase64ImageFold();
  const [autocompleteEnabled, setAutocompleteEnabled] = useEditorAutocomplete();
  const [mirrorEditPref, setMirrorEditEnabled] = useMirrorEdit();
  // Safari: skip Mirror Edit (unstable). Dual-pane scroll still uses previewScrollFollow.
  const safariMdEditor = useMemo(() => isSafariBrowser(), []);
  const mirrorEditEnabled = safariMdEditor ? false : mirrorEditPref;

  /** Selection before Advanced Search steals focus (so bold/etc still apply to the prior range). */
  const asSelectionSnapshotRef = useRef(null);

  useEffect(() => {
    if (previewOnly) return undefined;

    const snapshotSelection = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (!view) return;
      asSelectionSnapshotRef.current = view.state.selection;
    };

    const onKeyDown = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      if (e.key.toLowerCase() !== 'k') return;
      snapshotSelection();
    };

    window.addEventListener('keydown', onKeyDown, true);
    const unsubOpen = subscribeOpenAdvancedSearch(snapshotSelection);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      unsubOpen();
    };
  }, [previewOnly]);

  // Expose toolbar actions to Advanced Search (Cmd/Ctrl+K) while this editor is live.
  useEffect(() => {
    if (previewOnly || !isSurfaceLive) return undefined;

    const getApi = () => editorRef.current?.value ?? editorRef.current;

    const restoreSelectionIfNeeded = () => {
      const api = getApi();
      const view = api?.getEditorView?.();
      const snap = asSelectionSnapshotRef.current;
      if (!view || !snap) return;
      view.dispatch({ selection: snap, scrollIntoView: true });
    };

    const runDirective = (direct) => {
      const api = getApi();
      if (!api) return;
      restoreSelectionIfNeeded();
      api.focus?.();
      if (typeof api.execCommand === 'function') {
        api.execCommand(direct);
      }
    };

    const insertPgbr = () => {
      const api = getApi();
      if (!api) return;
      const insertion = '\n\n<pgbr/>\n\n';
      if (typeof api.insert === 'function') {
        api.insert(() => ({
          targetValue: insertion,
          select: false,
          deviationStart: 0,
          deviationEnd: 0,
        }));
        api.focus?.();
        return;
      }
      const view = api.getEditorView?.();
      if (!view) return;
      view.dispatch(view.state.replaceSelection(insertion));
      view.focus?.();
    };

    const openExport = (options = {}) => {
      navigateToExportPdf(options);
    };

    /** @type {Record<string, () => void>} */
    const handlers = {};
    for (const cmd of EDITOR_ACTION_COMMANDS) {
      if (cmd.directive) {
        handlers[cmd.id] = () => runDirective(cmd.directive);
      }
    }
    handlers['editor-revoke'] = () => {
      restoreSelectionIfNeeded();
      const view = getApi()?.getEditorView?.();
      if (!view) return;
      view.focus();
      undo(view);
    };
    handlers['editor-next'] = () => {
      restoreSelectionIfNeeded();
      const view = getApi()?.getEditorView?.();
      if (!view) return;
      view.focus();
      redo(view);
    };
    handlers['editor-llm-assist'] = () => activateLlmAssistOrCaptureSelection(llmAssist);
    handlers['editor-export-pdf'] = () => openExport({ paginationMode: 'flow' });
    handlers['editor-export-pdf-pagedjs'] = () => openExport({ paginationMode: 'flow' });
    handlers['editor-pgbr'] = () => {
      restoreSelectionIfNeeded();
      insertPgbr();
    };
    handlers['editor-heading-remap'] = () => {
      restoreSelectionIfNeeded();
      openHeadingRemapRef.current();
    };
    handlers['editor-checklist-progress'] = () => setChecklistProgressOpen(true);
    handlers['editor-table-edit'] = () => {
      restoreSelectionIfNeeded();
      const view = getApi()?.getEditorView?.();
      if (!view) return;
      const { from, to } = view.state.selection.main;
      const opened = openHaimTableEditRef.current(from, to);
      if (!opened) {
        showAlert({
          title: 'No table',
          message: 'No haim-table found at the cursor or selection position.',
        });
      }
    };
    handlers['editor-image-upload'] = () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.multiple = true;
      input.onchange = () => {
        const files = Array.from(input.files || []);
        if (files.length) void handleToolbarImageUploadRef.current?.(files);
      };
      input.click();
    };
    handlers['editor-image-clip'] = () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = () => {
        const file = input.files?.[0];
        if (file) setClipCropFile(file);
      };
      input.click();
    };
    handlers['editor-create-whiteboard'] = () => {
      if (typeof onUploadImage !== 'function' || isUploadingEditorImage) return;
      setWhiteboardOpen(true);
    };
    handlers['editor-convert-all-images-to-wiki'] = () => {
      if (typeof onRequestConvertAllImagesToWiki === 'function') {
        onRequestConvertAllImagesToWiki();
      }
    };
    handlers['editor-catalog'] = () => {
      const root = containerRef.current;
      if (!root) return;
      const byAria = root.querySelector(
        [
          '.md-editor-toolbar-item[aria-label="카탈로그"]',
          '.md-editor-toolbar-item[aria-label="catalog"]',
          '.md-editor-toolbar-item[aria-label="目录"]',
          '.md-editor-toolbar-item[data-md-tip="카탈로그"]',
          '.md-editor-toolbar-item[data-md-tip="catalog"]',
          '.md-editor-toolbar-item[data-md-tip="目录"]',
        ].join(', '),
      );
      if (byAria instanceof HTMLElement) {
        byAria.click();
        return;
      }
      const items = root.querySelectorAll('.md-editor-toolbar-item');
      for (const el of items) {
        const tip =
          el.getAttribute('aria-label') ||
          el.getAttribute('data-md-tip') ||
          el.getAttribute('title') ||
          '';
        if (/카탈로그|catalog|目录|목차/i.test(tip)) {
          if (el instanceof HTMLElement) el.click();
          break;
        }
      }
    };
    handlers['editor-insert-footnote'] = () => {
      requestOpenAdvancedSearch({ mode: 'footnote-insert' });
    };
    handlers['editor-insert-circle-number'] = (payload) => {
      const glyph = typeof payload === 'string' ? payload : '';
      if (!glyph) {
        requestOpenAdvancedSearch({ mode: 'circle-number' });
        return;
      }

      restoreSelectionIfNeeded();
      const api = getApi();
      const view = api?.getEditorView?.();
      if (!view) return;

      view.dispatch(view.state.replaceSelection(glyph));
      view.focus?.();
    };

    // Advanced Search snippet insertion: host passes snippet body as payload.
    handlers['editor-insert-snippet'] = (payload) => {
      const body = typeof payload === 'string' ? payload : '';
      if (!body) return;

      restoreSelectionIfNeeded();
      const api = getApi();
      const view = api?.getEditorView?.();
      if (!view) return;

      view.dispatch(view.state.replaceSelection(body));
      view.focus?.();
    };

    handlers['editor-version-history'] = () => {
      if (!currentFile?.id || !currentFile?.type) return;
      void import('@/utils/versionHistory/openRequest').then(
        ({ openNoteVersionHistory }) => {
          openNoteVersionHistory({
            path: currentFile.id,
            storageType: currentFile.type,
            currentText: typeof value === 'string' ? value : undefined,
          });
        },
      );
    };

    return registerEditorActions(handlers);
  }, [previewOnly, isSurfaceLive, navigateToExportPdf, showAlert, onRequestConvertAllImagesToWiki, llmAssist, currentFile, value]);

  // Register active markdown editor with the global LLM Assist host.
  // Keep bridge while this file is active (including frozen settle before demote).
  const registerBridge = llmAssist?.registerEditorBridge;
  useEffect(() => {
    if (previewOnly || !isActiveFile || !registerBridge) return undefined;
    const getEditorApi = () => {
      const current = editorRef.current;
      if (!current) return null;
      if (typeof current.getEditorView === 'function' || typeof current.getSelectedText === 'function') {
        return current;
      }
      const nested = current.value;
      if (
        nested
        && (typeof nested.getEditorView === 'function' || typeof nested.getSelectedText === 'function')
      ) {
        return nested;
      }
      return null;
    };
    return registerBridge({
      editorRef,
      getEditorApi,
      hasKeyboardFocus: () => Boolean(getEditorApi()?.getEditorView?.()?.hasFocus),
      onChange: onChangeWithUndoHistory,
      getMarkdown: () => {
        const api = getEditorApi();
        const view = api?.getEditorView?.();
        return view?.state?.doc?.toString?.() ?? valueRef.current ?? '';
      },
      documentKey:
        currentFile?.type && currentFile?.id
          ? `${currentFile.type}:${currentFile.id}`
          : undefined,
    });
  }, [
    previewOnly,
    isActiveFile,
    registerBridge,
    onChangeWithUndoHistory,
    currentFile?.type,
    currentFile?.id,
  ]);

  useEffect(() => {
    if (previewOnly || !isSurfaceLive) return undefined;

    const getView = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      return api?.getEditorView?.() ?? null;
    };

    const restoreSelection = () => {
      const view = getView();
      const snap = asSelectionSnapshotRef.current;
      if (!view || !snap) return;
      view.dispatch({ selection: snap, scrollIntoView: true });
    };

    const applyDoc = (next, caret) => {
      const view = getView();
      if (view) {
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: next },
          selection: { anchor: caret },
          scrollIntoView: true,
        });
        view.focus?.();
      }
      onChangeWithUndoHistoryRef.current?.(next);
    };

    return registerFootnoteInsertHandlers({
      getMarkdown: () => getView()?.state.doc.toString() ?? valueRef.current ?? '',
      insertExisting: (label) => {
        restoreSelection();
        const view = getView();
        const markdown = view?.state.doc.toString() ?? valueRef.current ?? '';
        const sel = view?.state.selection.main;
        const result = insertExistingFootnoteRef(
          markdown,
          sel?.from ?? 0,
          sel?.to ?? 0,
          label,
        );
        applyDoc(result.next, result.caret);
      },
      openCompose: () => {
        restoreSelection();
        const view = getView();
        const sel = view?.state.selection.main;
        footnoteInsertRangeRef.current = {
          from: sel?.from ?? 0,
          to: sel?.to ?? 0,
        };
        setFootnoteComposeOpen(true);
      },
    });
  }, [previewOnly, isSurfaceLive]);

  const {
    width: catalogWidth,
    isResizing: catalogResizing,
    handleProps: catalogResizeHandleProps,
  } = useResizablePanelWidth({
    storageKey: MD_EDITOR_TOC_WIDTH_KEY,
    defaultWidth: MD_EDITOR_TOC_DEFAULT_WIDTH,
    minWidth: 160,
    collapseBelowWidth: 80,
    maxWidth: 640,
    edge: 'right',
    onCollapseBelowMin: () => {
      const api = editorRef.current?.value ?? editorRef.current;
      api?.toggleCatalog?.(false);
    },
  });

  const documentSettings = useMemo(() => {
    const { meta } = parseDocumentSettingsMeta(value ?? '');
    return meta;
  }, [value]);

  // Match export PDF: only set --print-font-* when a family is chosen.
  // Empty values must stay unset so CSS can fall back to --font-*-builtin (Paperozi/A2z).
  const documentFontStyleVars = useMemo(() => {
    const fonts = documentSettings?.fonts;
    if (!fonts) return {};
    /** @type {Record<string, string>} */
    const vars = {};
    const body = printFontCssVarValue(fonts.body);
    const heading = printFontCssVarValue(fonts.heading);
    const bold = printFontCssVarValue(fonts.bold);
    const code = printFontCssVarValue(fonts.code, 'mono');
    if (body) vars['--print-font-body'] = body;
    if (heading) vars['--print-font-heading'] = heading;
    if (bold) vars['--print-font-bold'] = bold;
    if (code) vars['--print-font-code'] = code;
    return vars;
  }, [documentSettings]);

  useEffect(() => {
    snippetConfigRef.current = snippetConfig || { snippets: [] };
  }, [snippetConfig]);

  useEffect(() => {
    if (!isSurfaceLive) return undefined;
    const apply = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (!view) return false;
      applyBase64ImageFoldEnabled(view, foldBase64Images);
      applyMermaidBase64FoldEnabled(view, foldBase64Images);
      return true;
    };
    if (apply()) return undefined;
    const t1 = window.setTimeout(apply, 50);
    const t2 = window.setTimeout(apply, 250);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [foldBase64Images, isSurfaceLive]);

  useEffect(() => {
    if (!isSurfaceLive) {
      setCatalogEl(null);
      return undefined;
    }
    const root = containerRef.current;
    if (!root) return undefined;

    const syncCatalog = () => {
      const next = root.querySelector(
        '.md-editor-catalog-fixed, .md-editor-catalog-flat',
      );
      setCatalogEl((prev) => (prev === next ? prev : next));
    };
    syncCatalog();

    const mo = new MutationObserver(syncCatalog);
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [isSurfaceLive]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    root.style.setProperty('--md-catalog-width', `${catalogWidth}px`);
  }, [catalogWidth]);

  // MdEditor reconcile wipes foreign catalog children, so overlay the handle on document.body.
  useLayoutEffect(() => {
    if (!isSurfaceLive || !catalogEl) {
      setCatalogHandleBox(null);
      return undefined;
    }

    const updateBox = () => {
      const catRect = catalogEl.getBoundingClientRect();
      if (catRect.width <= 0 || catRect.height <= 0) {
        setCatalogHandleBox(null);
        return;
      }
      setCatalogHandleBox({
        top: catRect.top,
        left: catRect.left,
        height: catRect.height,
      });
    };

    updateBox();
    const ro = new ResizeObserver(updateBox);
    ro.observe(catalogEl);
    const root = containerRef.current;
    if (root) ro.observe(root);
    window.addEventListener('resize', updateBox);
    window.addEventListener('scroll', updateBox, true);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateBox);
      window.removeEventListener('scroll', updateBox, true);
    };
  }, [catalogEl, catalogWidth, isSurfaceLive]);

  // Replace md-editor-rt catalog offsetTop scroll (breaks with keep-alive id
  // collisions and preview containment/transforms) with getBoundingClientRect.
  useEffect(() => {
    if (!isSurfaceLive || !catalogEl) return undefined;
    return bindCatalogClickScrollFix(catalogEl, {
      getEditorRoot: () => containerRef.current,
      mdHeadingId: (args) => buildPreviewHeadingId(args),
    });
  }, [catalogEl, buildPreviewHeadingId, isSurfaceLive]);

  useWikiImageHydration(
    containerRef,
    value,
    onResolveWikiImageUrl,
    currentFile?.id ?? null,
    { enabled: isSurfaceLive },
  );
  useLazyMermaidRender(containerRef, { layoutKey: theme, enabled: isSurfaceLive });

  // Auto-mount note-cover CoverSlide in preview; re-run when preview DOM settles/recreates.
  // Teardown on every cleanup so md-editor-rt DOM replace cannot leave orphan createRoots
  // (orphan roots cause removeChild NotFoundError when CoverSlide updates).
  useEffect(() => {
    if (!isSurfaceLive) return undefined;
    const root = containerRef.current;
    if (!root || !value) return undefined;

    let rafId = 0;
    let hydrating = false;
    const runCoverHydration = () => {
      if (hydrating) return;
      hydrating = true;
      try {
        hydrateNoteCoverPreviewsInRoot(root, value, onResolveWikiImageUrl, {
          load: true,
        });
      } finally {
        queueMicrotask(() => {
          hydrating = false;
        });
      }
    };
    const scheduleIfNeeded = () => {
      if (hydrating) return;
      const hosts = root.querySelectorAll('[data-note-cover-mount]');
      if (!hosts.length) return;
      const needs =
        root.querySelector('.md-note-cover-placeholder--pending')
        || [...hosts].some((host) => host.childNodes.length === 0);
      if (!needs) return;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        runCoverHydration();
      });
    };

    const delays = [0, 80, 280, 600, 1100, 2000];
    const timers = delays.map((delay) => setTimeout(runCoverHydration, delay));

    const preview = root.querySelector('.md-editor-preview') || root;
    const mutationObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(scheduleIfNeeded)
        : null;
    mutationObserver?.observe(preview, {
      childList: true,
      subtree: true,
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      timers.forEach((t) => clearTimeout(t));
      mutationObserver?.disconnect();
      teardownNoteCoverPreviewsInRoot(root);
    };
  }, [value, onResolveWikiImageUrl, currentFile?.id, isSurfaceLive]);

  // Persist / restore note-cover fold per document (IndexedDB).
  useEffect(() => {
    if (previewOnly) return undefined;
    const key = getNoteCoverFoldKeyFromFile(currentFile);
    const apply = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (!view) return false;
      setNoteCoverFoldDocKey(view, key);
      return true;
    };
    if (apply()) return undefined;
    const timers = [50, 200, 500, 1000].map((delay) => setTimeout(apply, delay));
    return () => timers.forEach((t) => clearTimeout(t));
  }, [currentFile?.id, currentFile?.type, previewOnly]);

  // Reset source-Editor focus history when switching documents (same CM view may be reused).
  useEffect(() => {
    if (previewOnly) return undefined;
    const api = editorRef.current?.value ?? editorRef.current;
    const view = api?.getEditorView?.();
    clearMdEditorSourceFocus(view);
    return undefined;
  }, [currentFile?.id, previewOnly]);

  // Track last source-Editor focus position for LLM apply (even after panel steals focus).
  useEffect(() => {
    if (previewOnly) return undefined;

    const documentKey =
      currentFile?.type && currentFile?.id
        ? `${currentFile.type}:${currentFile.id}`
        : null;

    let detach = null;
    let attachedView = null;

    const tryAttach = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (!view || view === attachedView) return Boolean(view);
      detach?.();
      attachedView = view;
      detach = attachMdEditorSourceFocusTracking(view, documentKey);
      return true;
    };

    if (tryAttach()) {
      return () => {
        detach?.();
      };
    }

    const timers = [50, 200, 500, 1000].map((delay) => setTimeout(tryAttach, delay));
    return () => {
      timers.forEach((t) => clearTimeout(t));
      detach?.();
    };
  }, [previewOnly, currentFile?.id, currentFile?.type]);

  // Preview heading fold chevrons (persist collapsed ids per document).
  // Do not depend on `value` ? tearing down on every keystroke flashes chevrons.
  useEffect(() => {
    if (!isSurfaceLive) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const docKey = getHeadingFoldKeyFromFile(currentFile);
    const collapsedRef = { current: /** @type {string[]} */ ([]) };
    let cancelled = false;
    /** @type {(() => void) | null} */
    let cleanupEnhance = null;
    /** @type {MutationObserver | null} */
    let mutationObserver = null;
    /** @type {ReturnType<typeof setTimeout>[]} */
    let timers = [];

    const getPreview = () => container.querySelector('.md-editor-preview');

    const applyEnhance = () => {
      if (cancelled) return;
      const preview = getPreview();
      if (!preview) return;
      // Preview HTML rebuild drops old chevrons with the nodes. Only bind headings
      // that lack the enhance marker ? never strip live chevrons (avoids flicker
      // and MutationObserver loops from inserting buttons).
      if (!previewNeedsHeadingFoldEnhance(preview)) return;

      const nextCleanup = enhancePreviewHeadingFolds(preview, {
        collapsedIds: collapsedRef.current,
        onCollapsedChange: (ids) => {
          collapsedRef.current = ids;
          if (docKey) void saveHeadingFoldCollapsedIds(docKey, ids);
        },
      });
      const prevCleanup = cleanupEnhance;
      cleanupEnhance = () => {
        prevCleanup?.();
        nextCleanup();
      };
    };

    const ensureObserver = (preview) => {
      if (!preview || mutationObserver || typeof MutationObserver === 'undefined') return;
      mutationObserver = new MutationObserver(applyEnhance);
      mutationObserver.observe(preview, {
        childList: true,
        subtree: true,
      });
    };

    const boot = async () => {
      if (docKey) {
        const saved = await getHeadingFoldCollapsedIds(docKey);
        if (cancelled) return;
        if (saved) collapsedRef.current = saved;
      }
      if (cancelled) return;

      ensureObserver(getPreview());
      applyEnhance();

      // Preview root / headings may appear slightly after mount.
      timers = [80, 250, 600].map((delay) =>
        setTimeout(() => {
          if (cancelled) return;
          ensureObserver(getPreview());
          applyEnhance();
        }, delay),
      );
    };

    void boot();

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      mutationObserver?.disconnect();
      mutationObserver = null;
      cleanupEnhance?.();
      cleanupEnhance = null;
    };
  }, [currentFile?.id, currentFile?.type, isSurfaceLive]);

  useEffect(() => {
    if (!previewOnly) return;
    const api = editorRef.current?.value ?? editorRef.current;
    api?.togglePreviewOnly?.(true);
  }, [previewOnly]);

  // Mobile: opening a note starts in toolbar Preview Only with Mirror Edit off.
  // Do not lock the `previewOnly` prop ? user can still toggle either control.
  useEffect(() => {
    if (!isMobileLayout || previewOnly) return undefined;
    if (!currentFile?.id) return undefined;

    setMirrorEditEnabled(false);

    const applyPreviewOnly = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      api?.togglePreviewOnly?.(true);
    };
    applyPreviewOnly();
    const timers = [80, 240, 600].map((ms) => setTimeout(applyPreviewOnly, ms));
    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [isMobileLayout, previewOnly, currentFile?.id, setMirrorEditEnabled]);

  // Preview selection ? CodeMirror selection + mirrored highlight/caret on both panes.
  useEffect(() => {
    if (previewOnly || safariMdEditor || !isSurfaceLive) return undefined;
    const root = containerRef.current;
    if (!root) return undefined;

    const getPreviewRoot = () => root.querySelector('.md-editor-preview');
    const mirrorEditOn = () => mirrorEditEnabled;
    let pointerDown = null;

    const shouldIgnoreTarget = (target) => {
      if (!(target instanceof Element)) return false;
      if (isMirrorEditTarget(target)) return true;
      return Boolean(
        target.closest(
          'a, button, input, textarea, select, .md-editor-code-action, [data-transform-handle]',
        ),
      );
    };

    const syncFromPreview = (eventTarget) => {
      const previewRoot = getPreviewRoot();
      if (!previewRoot) return;
      if (isMirrorEditActiveIn(previewRoot)) return;

      // Mirror Edit OFF: preview may keep a non-collapsed selection for copy,
      // but must not drive the markdown caret or steal focus for typing.
      if (!mirrorEditOn()) {
        const sel = window.getSelection?.();
        if (
          sel?.rangeCount
          && previewRoot.contains(sel.getRangeAt(0).commonAncestorContainer)
          && !sel.getRangeAt(0).collapsed
        ) {
          mirrorCurrentPreviewSelection(previewRoot, { allowCollapsed: false });
        } else {
          clearPreviewSelectionMirror(previewRoot);
        }
        return;
      }

      const sel = window.getSelection?.();
      if (!sel || sel.rangeCount === 0) {
        // Empty table cells often cannot host a native selection ? still map by target.
        if (!(eventTarget instanceof Element) || !eventTarget.closest('td, th')) return;
      } else {
        const range = sel.getRangeAt(0);
        if (
          !previewRoot.contains(range.commonAncestorContainer)
          && !(eventTarget instanceof Element && eventTarget.closest('td, th'))
        ) {
          return;
        }
      }

      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (!view) return;

      if (sel?.rangeCount && previewRoot.contains(sel.getRangeAt(0).commonAncestorContainer)) {
        mirrorCurrentPreviewSelection(previewRoot, { allowCollapsed: true });
      }
      syncPreviewSelectionToEditor(view, previewRoot, {
        focus: true,
        target: eventTarget,
      });
      markMirrorEditCaretFromPreview();
      mirrorEditRemirrorRef.current?.schedule({ withRetries: true });
    };

    const isContextMenuMouseDown = (e) => (
      e.button === 2 || (e.button === 0 && e.ctrlKey)
    );

    const restorePreviewSelectionForContextMenu = (e, previewRoot) => {
      if (isPointInLivePreviewSelection(previewRoot, e.clientX, e.clientY)) return true;
      if (!isPointInMirroredPreviewSelection(e.clientX, e.clientY)) return false;
      return restoreMirroredPreviewSelection(previewRoot);
    };

    const onMouseDown = (e) => {
      const previewRoot = getPreviewRoot();
      if (!previewRoot) return;
      const target = e.target;
      if (!(target instanceof Node)) return;

      if (previewRoot.contains(target) && isContextMenuMouseDown(e)) {
        restorePreviewSelectionForContextMenu(e, previewRoot);
        return;
      }

      if (previewRoot.contains(target)) {
        pointerDown = { x: e.clientX, y: e.clientY };
        if (!isMirrorEditTarget(target) && !mirrorEditOn()) {
          clearPreviewSelectionMirror(previewRoot);
        }
        return;
      }

      pointerDown = null;
      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (view?.dom.contains(target)) {
        if (isContextMenuMouseDown(e)) return;
        markMirrorEditCaretFromEditor();
        if (!mirrorEditOn()) clearPreviewSelectionMirror(previewRoot);
      }
    };

    const onContextMenuCapture = (e) => {
      const previewRoot = getPreviewRoot();
      if (!previewRoot || !(e.target instanceof Node) || !previewRoot.contains(e.target)) return;
      restorePreviewSelectionForContextMenu(e, previewRoot);
    };

    const onMouseUp = (e) => {
      if (isContextMenuMouseDown(e)) return;
      const previewRoot = getPreviewRoot();
      if (!previewRoot || !(e.target instanceof Node) || !previewRoot.contains(e.target)) return;
      if (shouldIgnoreTarget(e.target)) return;

      // Toolbar preview-only: source CM is width 0% ? never focus it (breaks Hangul IME).
      if (isMdEditorPreviewOnlyUi(root)) {
        const dragged = Boolean(
          pointerDown
          && Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y) > 6,
        );
        pointerDown = null;
        if (!mirrorEditOn() || dragged) return;
        const api = editorRef.current?.value ?? editorRef.current;
        const view = api?.getEditorView?.();
        const block =
          e.target instanceof Element
            ? findDataLineElement(e.target, previewRoot)
            : null;
        if (view && block) {
          markMirrorEditCaretFromPreview();
          beginPreviewMirrorEditSession(block, view, previewRoot, e.clientX, e.clientY);
        }
        return;
      }

      pointerDown = null;
      requestAnimationFrame(() => syncFromPreview(e.target));
    };

    const onTouchEnd = (e) => {
      const previewRoot = getPreviewRoot();
      if (!previewRoot || !(e.target instanceof Node) || !previewRoot.contains(e.target)) return;
      if (shouldIgnoreTarget(e.target)) return;

      if (isMdEditorPreviewOnlyUi(root)) {
        if (!mirrorEditOn()) return;
        const api = editorRef.current?.value ?? editorRef.current;
        const view = api?.getEditorView?.();
        const touch = e.changedTouches?.[0];
        const block =
          e.target instanceof Element
            ? findDataLineElement(e.target, previewRoot)
            : null;
        if (view && block && touch) {
          markMirrorEditCaretFromPreview();
          beginPreviewMirrorEditSession(
            block,
            view,
            previewRoot,
            touch.clientX,
            touch.clientY,
          );
        }
        return;
      }

      requestAnimationFrame(() => syncFromPreview(e.target));
    };

    // Mirror Edit ON only: if focus/selection is still on the preview, move editing
    // into CodeMirror. Skip while composing (Korean IME). In preview-only UI, never
    // steal focus to the zero-width source pane ? contentEditable handles input instead.
    const onKeyDownCapture = (e) => {
      if (!mirrorEditOn()) return;
      if (e.isComposing || e.keyCode === 229 || e.key === 'Process') return;
      if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S' || e.code === 'KeyS')) {
        return;
      }
      if (isMirrorEditTarget(e.target)) return;
      const previewRoot = getPreviewRoot();
      if (!previewRoot) return;
      if (isMirrorEditActiveIn(previewRoot)) return;
      if (isMdEditorPreviewOnlyUi(root)) return;

      const target = e.target;
      const focusInPreview =
        target instanceof Node && previewRoot.contains(target);
      const sel = window.getSelection?.();
      const selInPreview =
        sel?.rangeCount > 0
        && previewRoot.contains(sel.getRangeAt(0).commonAncestorContainer);

      if (!focusInPreview && !selInPreview) return;

      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (!view) return;
      if (view.hasFocus) return;

      if (selInPreview) {
        mirrorCurrentPreviewSelection(previewRoot, { allowCollapsed: true });
        syncPreviewSelectionToEditor(view, previewRoot, { focus: true });
        mirrorEditRemirrorRef.current?.schedule({ withRetries: true });
      } else {
        view.focus();
      }
    };

    root.addEventListener('mousedown', onMouseDown, true);
    root.addEventListener('contextmenu', onContextMenuCapture, true);
    root.addEventListener('mouseup', onMouseUp);
    root.addEventListener('touchend', onTouchEnd, { passive: true });
    root.addEventListener('keydown', onKeyDownCapture, true);
    return () => {
      clearPreviewSelectionMirror(getPreviewRoot());
      root.removeEventListener('mousedown', onMouseDown, true);
      root.removeEventListener('contextmenu', onContextMenuCapture, true);
      root.removeEventListener('mouseup', onMouseUp);
      root.removeEventListener('touchend', onTouchEnd);
      root.removeEventListener('keydown', onKeyDownCapture, true);
    };
  }, [previewOnly, mirrorEditEnabled, safariMdEditor, isSurfaceLive]);

  // Dual-pane: bidirectional scroll sync + preview follow for editor caret.
  // Mirror Edit: also remirror caret/selection overlays onto the preview.
  // Safari: keep data-line scroll sync; skip Mirror Edit remirror only.
  useEffect(() => {
    if (previewOnly || !isSurfaceLive) {
      previewScrollFollowRef.current?.stop();
      previewScrollFollowRef.current = null;
      mirrorEditRemirrorRef.current?.stop();
      mirrorEditRemirrorRef.current = null;
      markMirrorEditCaretFromEditor();
      return undefined;
    }

    const root = containerRef.current;
    const getPreviewRoot = () =>
      (root ?? containerRef.current)?.querySelector('.md-editor-preview');
    const getView = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      return api?.getEditorView?.();
    };

    previewScrollFollowRef.current?.stop();
    const scrollFollow = createPreviewScrollFollow({ getPreviewRoot, getView });
    previewScrollFollowRef.current = scrollFollow;

    mirrorEditRemirrorRef.current?.stop();
    mirrorEditRemirrorRef.current = null;
    if (mirrorEditEnabled) {
      mirrorEditRemirrorRef.current = createMirrorEditPreviewRemirror({
        getPreviewRoot,
        getView,
      });
    } else {
      markMirrorEditCaretFromEditor();
    }

    const unregisterCaret = registerMirrorEditCaretHandler((view, update) => {
      const own = getView();
      if (!own || view !== own) return;
      scrollFollow.schedule({ withRetries: update.docChanged });
      if (mirrorEditEnabled) {
        mirrorEditRemirrorRef.current?.schedule({ withRetries: update.docChanged });
      }
    });

    return () => {
      unregisterCaret();
      mirrorEditRemirrorRef.current?.stop();
      mirrorEditRemirrorRef.current = null;
      previewScrollFollowRef.current?.stop();
      previewScrollFollowRef.current = null;
    };
  }, [previewOnly, mirrorEditEnabled, isSurfaceLive]);

  // Remember CM + preview scroll per file so split-pane remount / focus keeps place.
  useEffect(() => {
    if (previewOnly || !isSurfaceLive) return undefined;
    const key = editorScrollMemoryKeyFromFile(currentFile);
    if (!key) return undefined;

    const root = containerRef.current;
    let saveTimer = 0;
    let restoreGen = 0;
    /** Last DOM-read snapshot while live — used on freeze cleanup (DOM may already be 0). */
    let lastKnownSnap = recallEditorScroll(key);

    const getView = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      return api?.getEditorView?.() ?? null;
    };

    const readSnapshot = () => {
      const view = getView();
      if (!view?.scrollDOM) return null;
      const previewRoot = root?.querySelector('.md-editor-preview');
      const preview = previewRoot ? findPreviewScrollContainer(previewRoot) : null;
      return {
        editorTop: view.scrollDOM.scrollTop,
        editorLeft: view.scrollDOM.scrollLeft,
        previewTop: preview?.scrollTop ?? 0,
        previewLeft: preview?.scrollLeft ?? 0,
      };
    };

    const applySnapshot = (snap) => {
      const view = getView();
      if (!view?.scrollDOM) return false;
      view.scrollDOM.scrollTop = snap.editorTop;
      view.scrollDOM.scrollLeft = snap.editorLeft;
      const previewRoot = root?.querySelector('.md-editor-preview');
      const preview = previewRoot ? findPreviewScrollContainer(previewRoot) : null;
      if (preview) {
        preview.scrollTop = snap.previewTop;
        preview.scrollLeft = snap.previewLeft;
      }
      return true;
    };

    const persistFromDom = () => {
      const snap = readSnapshot();
      if (!snap) return;
      lastKnownSnap = snap;
      rememberEditorScroll(key, snap);
    };

    /** Freeze/unmount: prefer last known live scroll — DOM may already be reset to 0. */
    const persistLastKnown = () => {
      if (lastKnownSnap) {
        rememberEditorScroll(key, lastKnownSnap);
        return;
      }
      persistFromDom();
    };

    const schedulePersist = () => {
      if (saveTimer) window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        saveTimer = 0;
        persistFromDom();
      }, 80);
    };

    const snap = recallEditorScroll(key);
    if (snap) {
      lastKnownSnap = snap;
      const gen = ++restoreGen;
      const attempt = (triesLeft) => {
        if (restoreGen !== gen) return;
        if (applySnapshot(snap)) {
          lastKnownSnap = snap;
          rememberEditorScroll(key, snap);
          return;
        }
        if (triesLeft <= 0) return;
        window.setTimeout(() => attempt(triesLeft - 1), 50);
      };
      attempt(40);
    }

    const onScroll = () => schedulePersist();
    root?.addEventListener('scroll', onScroll, true);

    return () => {
      restoreGen += 1;
      if (saveTimer) window.clearTimeout(saveTimer);
      root?.removeEventListener('scroll', onScroll, true);
      persistLastKnown();
    };
  }, [previewOnly, currentFile?.type, currentFile?.id, isSurfaceLive]);

  // Mirror Edit: double-click preview block ? contentEditable in place.
  useEffect(() => {
    if (previewOnly || safariMdEditor || !mirrorEditEnabled || !isSurfaceLive) {
      cancelPreviewMirrorEdit();
      return undefined;
    }
    const root = containerRef.current;
    if (!root) return undefined;

    return attachPreviewMirrorEdit(root, {
      getPreviewRoot: () => root.querySelector('.md-editor-preview'),
      getView: () => {
        const api = editorRef.current?.value ?? editorRef.current;
        return api?.getEditorView?.();
      },
      isEnabled: () => mirrorEditEnabled && isSurfaceLive,
    });
  }, [previewOnly, mirrorEditEnabled, safariMdEditor, isSurfaceLive]);

  useEffect(() => {
    const root = containerRef.current;
    const previewRoot = root?.querySelector('.md-editor-preview');
    abandonDetachedPreviewMirrorEdit();
    if (!previewRoot) return;

    // Preview HTML rebuilds with `value`; re-follow caret after DOM settles.
    previewScrollFollowRef.current?.schedule({ withRetries: true });

    if (safariMdEditor) return;

    if (mirrorEditEnabled && !isMirrorEditActiveIn(previewRoot)) {
      mirrorEditRemirrorRef.current?.schedule({ withRetries: true });
      return;
    }

    if (!mirrorEditEnabled) clearPreviewSelectionMirror(previewRoot);
  }, [value, currentFile?.id, mirrorEditEnabled, safariMdEditor]);

  useEffect(() => {
    if (previewOnly || !isSurfaceLive) return undefined;
    const registerPasteHandler = () => {
      const api = editorRef.current?.value ?? editorRef.current;
      if (!api?.domEventHandlers) return false;
      api.domEventHandlers({
        paste: (e, view) => {
          const clipboardData = e.clipboardData;
          if (!clipboardData || !view) return;

          const imageFiles = collectClipboardImageFiles(clipboardData);

          if (imageFiles.length && typeof onUploadImage === 'function') {
            if (isUploadingEditorImage) {
              e.preventDefault();
              return false;
            }
            e.preventDefault();
            const pasteView = view;
            onUploadImage(imageFiles).then((paths) => {
              if (!paths?.length) return;
              const markdown = paths.map((p) => `![[${p}]]`).join('\n');
              const api2 = editorRef.current?.value ?? editorRef.current;
              const v = api2?.getEditorView?.() ?? pasteView;
              if (v) v.dispatch(v.state.replaceSelection(markdown));
            });
            return false;
          }

          const text = clipboardData.getData('text/plain') ?? '';
          if (text) {
            e.preventDefault();
            view.dispatch(view.state.replaceSelection(text));
            return false;
          }
        },
        keydown: (e, view) => {
          if (!view) return;

          if (handleMdEditorSelectionWrapKeydown(e, view)) {
            e.preventDefault();
            e.stopPropagation();
            // CodeMirror: handled event must return true so later handlers / default are skipped
            return true;
          }

          // Prefer CodeMirror keymap (INSERT_LINE_ABOVE_KEYMAP); keep DOM fallback.
          if (isInsertLineAboveKeyEvent(e)) {
            e.preventDefault();
            e.stopPropagation();
            insertLineAboveInEditorView(view);
            return true;
          }

          const keyCombo = getKeyComboFromEvent(e);
          if (!keyCombo) return;

          if (keyCombo === 'mod+s') return;

          const config = snippetConfigRef.current;
          const snippets = config?.snippets || [];
          const normalizedCombo = normalizeShortcutForMatch(keyCombo);
          const entry = snippets.find(
            (s) => normalizeShortcutForMatch(s.prefix) === normalizedCombo && (s.body || '').trim(),
          );
          if (entry) {
            e.preventDefault();
            e.stopPropagation();
            view.dispatch(view.state.replaceSelection(entry.body));
            return false;
          }
        },
      });
      return true;
    };
    if (!registerPasteHandler()) {
      const id = setTimeout(registerPasteHandler, 100);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [previewOnly, onUploadImage, isUploadingEditorImage, isSurfaceLive]);

  // ??? ???? ??? ?? ???(cmd+[, cmd+] ?)?? ?? ??: document ??? ??? ??
  useEffect(() => {
    if (previewOnly) return;
    const handleKeyDownCapture = (e) => {
      const keyCombo = getKeyComboFromEvent(e);
      if (!keyCombo || keyCombo === 'mod+s') return;
      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      if (!view) return;
      const container = containerRef.current;
      const target = e.target;
      if (!container?.contains(target) && !view.dom?.contains(target)) return;

      const config = snippetConfigRef.current;
      const snippets = config?.snippets || [];
      const normalizedCombo = normalizeShortcutForMatch(keyCombo);
      const entry = snippets.find(
        (s) => normalizeShortcutForMatch(s.prefix) === normalizedCombo && (s.body || '').trim(),
      );
      if (!entry) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation?.();
      view.dispatch(view.state.replaceSelection(entry.body));
    };
    document.addEventListener('keydown', handleKeyDownCapture, true);
    return () => document.removeEventListener('keydown', handleKeyDownCapture, true);
  }, [previewOnly, snippetConfig]);

  useEffect(() => {
    if (typeof onSave !== 'function') return undefined;
    const handleKeyDown = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      if (e.key !== 's' && e.key !== 'S' && e.code !== 'KeyS') return;

      const root = containerRef.current;
      if (!root) return;

      const target = e.target;
      const inEditor = target instanceof Node && root.contains(target);
      const previewRoot = root.querySelector('.md-editor-preview');
      const sel = window.getSelection?.();
      const selInPreview = Boolean(
        previewRoot
        && sel?.rangeCount
        && previewRoot.contains(sel.getRangeAt(0).commonAncestorContainer),
      );
      if (!inEditor && !selInPreview && !isMirrorEditActiveIn(previewRoot)) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation?.();

      const api = editorRef.current?.value ?? editorRef.current;
      const view = api?.getEditorView?.();
      commitPreviewMirrorEdit(view);
      onSave();
    };
    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  }, [onSave]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const onContextMenu = (event) => {
      const previewRoot = root.querySelector('.md-editor-preview');

      // Preview tables: PreviewTableContextMenu owns the menu.
      const table = event.target?.closest?.('table');
      if (table && previewRoot && previewRoot.contains(table)) return;

      if (
        previewRoot
        && (isPointInLivePreviewSelection(previewRoot, event.clientX, event.clientY)
          || isPointInMirroredPreviewSelection(event.clientX, event.clientY))
      ) {
        return;
      }

      // Editor (CodeMirror) selection in a GFM / haim-table block
      const cm = event.target?.closest?.('.cm-editor');
      if (cm && root.contains(cm)) {
        const api = editorRef.current?.value ?? editorRef.current;
        const view = api?.getEditorView?.();
        if (view) {
          const { from, to } = view.state.selection.main;
          const md = valueRef.current ?? '';
          const block = findHaimTableBlockAt(md, from, to);
          if (block) {
            event.preventDefault();
            openHaimTableEditRef.current(from, to);
            return;
          }
        }
      }

      const img = event.target?.closest?.('img[data-wiki-path], img[data-md-src]');
      if (!img || !root.contains(img)) return;
      const attrs = getResizableImageAttrsFromElement(img);
      if (!attrs.kind || !attrs.key) return;
      event.preventDefault();
      const occurrence =
        attrs.kind === 'wiki'
          ? getWikiImageOccurrenceInContainer(root, img, attrs.key)
          : getMarkdownImageOccurrenceInContainer(root, img, attrs.key);
      setWikiImageModalState({
        kind: attrs.kind,
        key: attrs.key,
        width: attrs.width,
        height: attrs.height,
        occurrence,
        imageSrc: img.currentSrc || img.src || '',
      });
    };
    root.addEventListener('contextmenu', onContextMenu);
    return () => root.removeEventListener('contextmenu', onContextMenu);
  }, [showAlert]);

  // Double-click preview table ? table editor (mirror-edit already ignores tables).
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;

    const onDblClick = (event) => {
      if (
        event.target?.closest?.(
          '[data-haim-table-resize-handle], [data-haim-table-resize-overlay]',
        )
      ) {
        return;
      }
      const previewRoot = root.querySelector('.md-editor-preview');
      const table = event.target?.closest?.('table');
      if (!table || !previewRoot || !previewRoot.contains(table)) return;

      event.preventDefault();
      event.stopPropagation();
      const opened = openHaimTablePreviewRef.current(table, previewRoot);
      if (!opened) {
        showAlert({
          title: 'No table',
          message: 'No haim-table found at this position. Click inside a table cell and try again.',
        });
      }
    };

    root.addEventListener('dblclick', onDblClick, true);
    return () => root.removeEventListener('dblclick', onDblClick, true);
  }, [showAlert]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;
    return bindPreviewFootnoteClick(root);
  }, []);

  useEffect(() => {
    const onFootnotesSourcesChanged = () => {
      setPreviewFootnotesRenderKey((k) => k + 1);
    };
    window.addEventListener(FOOTNOTE_DISPLAY_MODE_CHANGED_EVENT, onFootnotesSourcesChanged);
    return () => {
      window.removeEventListener(FOOTNOTE_DISPLAY_MODE_CHANGED_EVENT, onFootnotesSourcesChanged);
    };
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;
    const onCoverPlaceholderActivate = (coverPlaceholder) => {
      // Auto-loaded cover (or empty): open Export cover editor confirm.
      if (
        coverPlaceholder.classList.contains('md-note-cover-placeholder--ready')
        || coverPlaceholder.classList.contains('md-note-cover-placeholder--empty')
        || coverPlaceholder.classList.contains('md-note-cover-placeholder--pending')
      ) {
        setCoverExportConfirmOpen(true);
      }
    };

    const onClick = (event) => {
      const coverPlaceholder = event.target?.closest?.('[data-note-cover-placeholder]');
      if (coverPlaceholder && root.contains(coverPlaceholder)) {
        event.preventDefault();
        event.stopPropagation();
        onCoverPlaceholderActivate(coverPlaceholder);
        return;
      }

      const card = event.target?.closest?.('[data-chat-saved-note]');
      if (card && root.contains(card)) {
        event.preventDefault();
        event.stopPropagation();
        navigate(
          chatSavedNoteLinkTo({
            id: card.getAttribute('data-chat-id') || '',
            href: card.getAttribute('data-chat-href') || card.getAttribute('href') || '',
          }),
        );
        return;
      }

      const anchor = event.target?.closest?.('a[href]');
      if (!anchor || !root.contains(anchor)) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof event.button === 'number' && event.button !== 0) return;
      // Footnote in-preview nav is handled by bindPreviewFootnoteClick (capture).
      if (anchor.hasAttribute('data-md-footnote-to')) return;

      const href = anchor.getAttribute('href') || '';
      const resolved = resolvePreviewHref(href, {
        currentViewPath: currentFile?.type ? currentFile.id : null,
      });
      if (resolved.kind === 'hash') {
        event.preventDefault();
        event.stopPropagation();
        scrollPreviewToDocumentHash(href, root);
        return;
      }
      if (resolved.kind !== 'app') return;

      event.preventDefault();
      event.stopPropagation();
      if (resolved.viewPath && typeof onOpenViewPath === 'function') {
        onOpenViewPath(resolved.viewPath);
        return;
      }
      const search = resolved.search || '';
      const hash = resolved.hash || '';
      navigate(`${resolved.pathname || '/'}${search}${hash}`);
    };

    const onKeyDown = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const coverPlaceholder = event.target?.closest?.('[data-note-cover-placeholder]');
      if (!coverPlaceholder || !root.contains(coverPlaceholder)) return;
      event.preventDefault();
      event.stopPropagation();
      onCoverPlaceholderActivate(coverPlaceholder);
    };

    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKeyDown);
    return () => {
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKeyDown);
    };
  }, [navigate, currentFile?.id, currentFile?.type, onOpenViewPath]);

  const handleApplyWikiImageSize = useCallback(
    ({ width, height }) => {
      const modal = wikiImageModalState;
      if (!modal?.key || typeof onChangeWithUndoHistory !== 'function') return;
      const next =
        modal.kind === 'wiki'
          ? updateWikiImageSizeInMarkdown(value, {
              path: modal.key,
              occurrence: modal.occurrence ?? 0,
              width,
              height,
            })
          : updateMarkdownImageSizeInMarkdown(value, {
              src: modal.key,
              occurrence: modal.occurrence ?? 0,
              width,
              height,
            });
      if (next.updated && next.markdown !== value) {
        onChangeWithUndoHistory(next.markdown);
      }
    },
    [wikiImageModalState, onChangeWithUndoHistory, value],
  );

  const handleCropWikiImage = useCallback(
    async ({ file }) => {
      const modal = wikiImageModalState;
      if (!modal?.key || typeof onUploadImage !== 'function') {
        throw new Error('Upload handler not available.');
      }
      const paths = await onUploadImage([file]);
      const nextPath = paths?.[0];
      if (!nextPath) {
        throw new Error('Upload succeeded but no path was returned.');
      }
      if (typeof onChangeWithUndoHistory !== 'function') return;
      const next =
        modal.kind === 'wiki'
          ? updateWikiImagePathInMarkdown(value, {
              path: modal.key,
              occurrence: modal.occurrence ?? 0,
              nextPath,
            })
          : replaceMarkdownImageWithWikiPath(value, {
              src: modal.key,
              occurrence: modal.occurrence ?? 0,
              nextPath,
            });
      if (next.updated && next.markdown !== value) {
        onChangeWithUndoHistory(next.markdown);
      }
    },
    [onChangeWithUndoHistory, onUploadImage, value, wikiImageModalState],
  );

  const handleConvertMarkdownToWiki = useCallback(
    async ({ width, height }) => {
      const modal = wikiImageModalState;
      if (!modal?.key || modal.kind !== 'markdown') {
        throw new Error('Cannot convert: not a markdown image.');
      }
      if (typeof onChangeWithUndoHistory !== 'function') {
        throw new Error('Cannot apply change.');
      }
      const prepared = await prepareMarkdownImageForWikiConvert({
        markdownSrc: modal.key,
        displaySrc: modal.imageSrc,
        currentNotePath: currentFile?.id ?? null,
      });
      let nextPath = '';
      if (prepared.mode === 'path') {
        nextPath = prepared.path;
      } else {
        if (typeof onUploadImage !== 'function') {
          throw new Error('Upload handler not available.');
        }
        const paths = await onUploadImage([prepared.file]);
        nextPath = paths?.[0] || '';
        if (!nextPath) {
          throw new Error('Upload succeeded but no path was returned.');
        }
      }
      const next = replaceMarkdownImageWithWikiPath(value, {
        src: modal.key,
        occurrence: modal.occurrence ?? 0,
        nextPath,
        width,
        height,
      });
      if (next.updated && next.markdown !== value) {
        onChangeWithUndoHistory(next.markdown);
      }
    },
    [currentFile?.id, onChangeWithUndoHistory, onUploadImage, value, wikiImageModalState],
  );

  const handleConvertToImgbb = useCallback(
    async ({ width, height }) => {
      const modal = wikiImageModalState;
      if (!modal?.key || !modal?.kind) {
        throw new Error('Cannot convert: image target is missing.');
      }
      if (typeof onChangeWithUndoHistory !== 'function') {
        throw new Error('Cannot apply change.');
      }
      const apiKey =
        typeof getImgbbApiKey === 'function'
          ? String((await Promise.resolve(getImgbbApiKey())) || '').trim()
          : '';
      if (!apiKey) {
        throw new Error('ImgBB API key is missing. Please add it in settings.');
      }
      const fetchSrc = resolveImgbbFetchSrc({
        path: modal.key,
        imageSrc: modal.imageSrc,
      });
      if (!fetchSrc) {
        throw new Error('Cannot determine image source URL for upload.');
      }
      const uploaded = await uploadImageToImgbb({
        apiKey,
        image: fetchSrc,
        name: isDataImageUri(modal.key) ? 'image' : undefined,
      });
      const nextUrl = uploaded.url;
      const occurrence = modal.occurrence ?? 0;
      let nextMarkdown = value;
      const sized =
        modal.kind === 'wiki'
          ? updateWikiImageSizeInMarkdown(nextMarkdown, {
              path: modal.key,
              occurrence,
              width,
              height,
            })
          : updateMarkdownImageSizeInMarkdown(nextMarkdown, {
              src: modal.key,
              occurrence,
              width,
              height,
            });
      if (sized.updated) nextMarkdown = sized.markdown;
      const sidecar = await upsertRemoteImageComment(
        nextMarkdown,
        {
          kind: modal.kind === 'wiki' ? 'wiki' : 'markdown',
          key: modal.key,
          occurrence,
        },
        nextUrl,
      );
      if (!sidecar.updated && nextMarkdown === value) {
        throw new Error('ImgBB upload succeeded but markdown could not be updated.');
      }
      onChangeWithUndoHistory(sidecar.markdown);
    },
    [getImgbbApiKey, onChangeWithUndoHistory, value, wikiImageModalState],
  );

  useEffect(() => {
    if (typeof onRegisterConvertAllImagesToWiki !== 'function') return undefined;
    onRegisterConvertAllImagesToWiki(async () => {
      if (previewOnly) {
        throw new Error('Cannot convert images in preview-only mode.');
      }
      if (typeof onChangeWithUndoHistory !== 'function') {
        throw new Error('Cannot apply change.');
      }
      if (!hasStandardMarkdownImages(value)) {
        return { markdown: value, converted: 0, failed: [] };
      }
      const result = await convertAllMarkdownImagesToWiki(value, {
        currentNotePath: currentFile?.id ?? null,
        uploadFiles: async (files) => {
          if (typeof onUploadImage !== 'function') {
            throw new Error('Upload handler not available.');
          }
          return onUploadImage(files);
        },
      });
      if (result.markdown !== value) {
        onChangeWithUndoHistory(result.markdown);
      }
      return result;
    });
    return () => onRegisterConvertAllImagesToWiki(null);
  }, [
    currentFile?.id,
    onChangeWithUndoHistory,
    onRegisterConvertAllImagesToWiki,
    onUploadImage,
    previewOnly,
    value,
  ]);

  const findResizableImageElement = useCallback((target) => {
    const root = containerRef.current;
    if (!root || !target?.kind || !target?.key) return null;
    const selector =
      target.kind === 'wiki' ? 'img[data-wiki-path]' : 'img[data-md-src]';
    const images = [...root.querySelectorAll(selector)];
    const matched = images.filter((img) => {
      const key =
        target.kind === 'wiki'
          ? img.getAttribute('data-wiki-path')
          : img.getAttribute('data-md-src');
      return key === target.key;
    });
    return matched[target.occurrence ?? 0] ?? null;
  }, []);

  const applyTransformSizeToMarkdown = useCallback(
    ({ kind, key, occurrence, widthPx, heightPx }) => {
      if (!key || typeof onChangeWithUndoHistory !== 'function') return false;
      const width = Number.isFinite(widthPx) ? `${Math.round(widthPx)}px` : null;
      const height = Number.isFinite(heightPx) ? `${Math.round(heightPx)}px` : null;
      const next =
        kind === 'wiki'
          ? updateWikiImageSizeInMarkdown(value, { path: key, occurrence, width, height })
          : updateMarkdownImageSizeInMarkdown(value, { src: key, occurrence, width, height });
      if (next.updated && next.markdown !== value) {
        onChangeWithUndoHistory(next.markdown);
        return true;
      }
      return false;
    },
    [onChangeWithUndoHistory, value],
  );

  const startFreeTransform = useCallback(() => {
    const modal = wikiImageModalState;
    if (!modal?.kind || !modal?.key) return;
    const img = findResizableImageElement(modal);
    if (!img) return;
    const rect = img.getBoundingClientRect();
    const widthPx = Math.max(24, Math.round(rect.width));
    const heightPx = Math.max(24, Math.round(rect.height));
    const next = {
      kind: modal.kind,
      key: modal.key,
      occurrence: modal.occurrence ?? 0,
      widthPx,
      heightPx,
      originalWidthPx: widthPx,
      originalHeightPx: heightPx,
    };
    img.style.width = `${widthPx}px`;
    img.style.height = `${heightPx}px`;
    activeTransformRef.current = next;
    setFreeTransformState(next);
    setFreeTransformConfirmOpen(false);
  }, [findResizableImageElement, wikiImageModalState]);

  useEffect(() => {
    if (!freeTransformState) {
      setFreeTransformOverlayRect(null);
      return undefined;
    }
    const img = findResizableImageElement(freeTransformState);
    if (!img) {
      setFreeTransformState(null);
      setFreeTransformOverlayRect(null);
      return undefined;
    }
    let rafId = 0;
    const updateRect = () => {
      const rect = img.getBoundingClientRect();
      setFreeTransformOverlayRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      });
      rafId = requestAnimationFrame(updateRect);
    };
    rafId = requestAnimationFrame(updateRect);
    return () => cancelAnimationFrame(rafId);
  }, [freeTransformState, findResizableImageElement]);

  useEffect(() => {
    if (!freeTransformState) return undefined;
    const target = findResizableImageElement(freeTransformState);
    if (!target) return undefined;

    const onPointerDown = (event) => {
      const handle = event.target?.closest?.('[data-transform-handle]');
      if (!handle) return;
      event.preventDefault();
      const dir = handle.getAttribute('data-transform-handle');
      if (!dir) return;
      const isTouchResize = event.pointerType === 'touch';
      const start = activeTransformRef.current || freeTransformState;
      const startX = event.clientX;
      const startY = event.clientY;
      const baseRatio =
        start.heightPx > 0 ? start.widthPx / start.heightPx : 1;

      const onMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        let width = start.widthPx;
        let height = start.heightPx;
        if (dir.includes('e')) width = start.widthPx + dx;
        if (dir.includes('w')) width = start.widthPx - dx;
        if (dir.includes('s')) height = start.heightPx + dy;
        if (dir.includes('n')) height = start.heightPx - dy;
        width = Math.max(24, width);
        height = Math.max(24, height);

        const keepAspect = isTouchResize || moveEvent.shiftKey;
        if (keepAspect) {
          const widthChangeRate = Math.abs((width - start.widthPx) / Math.max(1, start.widthPx));
          const heightChangeRate = Math.abs((height - start.heightPx) / Math.max(1, start.heightPx));
          if (widthChangeRate >= heightChangeRate) {
            height = Math.max(24, width / Math.max(0.0001, baseRatio));
          } else {
            width = Math.max(24, height * baseRatio);
          }
        }

        width = Math.max(24, Math.round(width));
        height = Math.max(24, Math.round(height));
        target.style.width = `${width}px`;
        target.style.height = `${height}px`;
        const next = { ...(activeTransformRef.current || start), widthPx: width, heightPx: height };
        activeTransformRef.current = next;
        setFreeTransformState(next);
      };
      const onUp = () => {
        document.removeEventListener('pointermove', onMove, true);
        document.removeEventListener('pointerup', onUp, true);
      };
      document.addEventListener('pointermove', onMove, true);
      document.addEventListener('pointerup', onUp, true);
    };

    const onKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        setFreeTransformConfirmOpen(true);
      }
    };
    const onPointerDownOutside = (event) => {
      const clickedHandle = event.target?.closest?.('[data-transform-handle]');
      const clickedImage = event.target?.closest?.('img[data-wiki-path], img[data-md-src]');
      if (clickedHandle || clickedImage === target) return;
      setFreeTransformConfirmOpen(true);
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointerdown', onPointerDownOutside, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('pointerdown', onPointerDownOutside, true);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [freeTransformState, findResizableImageElement]);

  const handleConfirmTransformApply = useCallback(() => {
    const active = activeTransformRef.current || freeTransformState;
    if (!active) return;
    applyTransformSizeToMarkdown(active);
    setFreeTransformState(null);
    activeTransformRef.current = null;
    setFreeTransformConfirmOpen(false);
  }, [applyTransformSizeToMarkdown, freeTransformState]);

  const handleConfirmTransformReset = useCallback(() => {
    const active = activeTransformRef.current || freeTransformState;
    if (!active) return;
    const img = findResizableImageElement(active);
    if (img) {
      img.style.width = `${active.originalWidthPx}px`;
      img.style.height = `${active.originalHeightPx}px`;
    }
    setFreeTransformState(null);
    activeTransformRef.current = null;
    setFreeTransformConfirmOpen(false);
  }, [findResizableImageElement, freeTransformState]);

  const insertMarkdownAtCursor = useCallback((markdown) => {
    const text = String(markdown || '');
    if (!text) return;
    const api = editorRef.current?.value ?? editorRef.current;
    if (typeof api?.insert === 'function') {
      api.insert(() => ({
        targetValue: text,
        select: false,
        deviationStart: 0,
        deviationEnd: 0,
      }));
      api.focus?.();
      return;
    }
    const view = api?.getEditorView?.();
    if (!view) return;
    view.dispatch(view.state.replaceSelection(text));
    view.focus?.();
  }, []);

  const handleToolbarImageUpload = useCallback(async (files) => {
    if (!files?.length || typeof onUploadImage !== 'function') return;
    if (isUploadingEditorImage) return;
    const paths = await onUploadImage(files);
    if (!paths?.length) return;
    insertMarkdownAtCursor(`${paths.map((p) => `![[${p}]]`).join('\n')}\n`);
  }, [insertMarkdownAtCursor, isUploadingEditorImage, onUploadImage]);
  useEffect(() => {
    handleToolbarImageUploadRef.current = handleToolbarImageUpload;
  }, [handleToolbarImageUpload]);

  const handleToolbarImageClipConfirm = useCallback(async (file) => {
    if (!file || typeof onUploadImage !== 'function') {
      throw new Error('Upload handler not available.');
    }
    const paths = await onUploadImage([file]);
    const nextPath = paths?.[0];
    if (!nextPath) {
      throw new Error('Upload succeeded but no path was returned.');
    }
    insertMarkdownAtCursor(`![[${nextPath}]]\n`);
    setClipCropFile(null);
  }, [insertMarkdownAtCursor, onUploadImage]);

  const openHeadingRemap = useCallback(() => {
    const api = editorRef.current?.value ?? editorRef.current;
    const view = api?.getEditorView?.();
    let snapshot = null;
    if (view) {
      const { from, to } = view.state.selection.main;
      if (from !== to) {
        snapshot = {
          from,
          to,
          text: view.state.doc.sliceString(from, to),
        };
      }
    }
    setHeadingRemapSelection(snapshot);
    setHeadingRemapOpen(true);
  }, []);
  useEffect(() => {
    openHeadingRemapRef.current = openHeadingRemap;
  }, [openHeadingRemap]);

  const defToolbars = useMemo(() => [
    <ExportPDF
      key="export-pdf"
      value={value}
      theme={theme}
      currentFile={currentFile}
      language="ko-KR"
    />,
    <MarkdownPageBreakToolbar key="insert-pgbr" editorRef={editorRef} />,
    <MarkdownHeadingRemapToolbar
      key="heading-remap"
      onOpen={openHeadingRemap}
    />,
    <LlmAssistToolbar
      key="llm-assist"
      onToggle={() => {
        activateLlmAssistOrCaptureSelection(llmAssist);
      }}
    />,
    <ChecklistProgressToolbar
      key="checklist-progress"
      onOpen={() => {
        setChecklistProgressOpen(true);
      }}
    />,
    <TocTitleWrapToolbar
      key="toc-title-wrap"
      checked={wrapTitles}
      onChange={setWrapTitles}
      theme={theme}
    />,
    <EditorAutocompleteToolbar
      key="editor-autocomplete"
      checked={autocompleteEnabled}
      onChange={setAutocompleteEnabled}
      theme={theme}
    />,
    // Keep index 8 stable for `toolbars` (9 = ImageToolbar). Safari hides Mirror Edit.
    safariMdEditor ? null : (
      <MirrorEditToolbar
        key="mirror-edit"
        checked={mirrorEditEnabled}
        onChange={setMirrorEditEnabled}
        theme={theme}
      />
    ),
    <ImageToolbar
      key="image-toolbar"
      disabled={typeof onUploadImage !== 'function'}
      onRequestLink={() => setImageLinkModalOpen(true)}
      onRequestUpload={(files) => {
        void handleToolbarImageUpload(files);
      }}
      onRequestClip={(file) => setClipCropFile(file)}
      onRequestWhiteboard={() => {
        if (typeof onUploadImage === 'function') setWhiteboardOpen(true);
      }}
    />,
  ], [
    value,
    theme,
    currentFile,
    wrapTitles,
    setWrapTitles,
    autocompleteEnabled,
    setAutocompleteEnabled,
    safariMdEditor,
    mirrorEditEnabled,
    setMirrorEditEnabled,
    onUploadImage,
    handleToolbarImageUpload,
    openHeadingRemap,
    llmAssist,
  ]);

  const toolbars = useMemo(() => [
    'bold', 'underline', 'italic', '-',
    'strikeThrough', 'sub', 'sup', 'quote', 'unorderedList', 'orderedList', 'task', '-',
    // 9 = ImageToolbar (replaces built-in `image` / Cropper.js 1 clip)
    // 8 = MirrorEditToolbar (hidden on Safari)
    'codeRow', 'code', 'link', 9, 'table', 'mermaid', 'katex', 1, 2, 3, 4, '-',
    'revoke', 'next', 0, '=',
    6, 7, ...(safariMdEditor ? [] : [8]), 'pageFullscreen', 'fullscreen', 'previewOnly', 'preview',  'htmlPreview', 
    ...(catalogEl ? [5] : []),
    'catalog',
  ], [catalogEl, safariMdEditor]);

  const onUploadImg = useMemo(() => {
    if (typeof onUploadImage !== 'function') return undefined;
    return async (files, callback) => {
      if (isUploadingEditorImage) return;
      const paths = await onUploadImage(files);
      if (paths?.length) callback(paths.map((p) => `![[${p}]]`));
    };
  }, [onUploadImage, isUploadingEditorImage]);

  return (
    <div
      ref={containerRef}
      className={`h-full w-full flex flex-col relative${wrapTitles ? ' toc-titles-wrap' : ''}`}
      style={{
        '--md-catalog-width': `${catalogWidth}px`,
        ...documentFontStyleVars,
      }}
      {...(!isSurfaceLive ? { inert: true } : {})}
    >
      {documentSettings?.webfontCss ? (
        <style data-s3haim-document-webfonts="1">{documentSettings.webfontCss}</style>
      ) : null}
      {catalogHandleBox &&
        createPortal(
          <TocResizeHandle
            handleProps={catalogResizeHandleProps}
            isResizing={catalogResizing}
            visibleOnHover
            label="TOC resize handle"
            style={{
              position: 'fixed',
              top: catalogHandleBox.top,
              left: catalogHandleBox.left,
              height: catalogHandleBox.height,
              bottom: 'auto',
              zIndex: 10003,
            }}
          />,
          document.body,
        )}
      {isUploadingEditorImage && (
        <div
          className="absolute top-0 left-0 right-0 bottom-0 z-10 flex items-center justify-center gap-2 py-2 text-sm bg-blue-300/40 dark:bg-blue-800/50 text-blue-700 dark:text-blue-300 border-b border-blue-500/20"
          aria-live="polite"
        >
          <Loader2 size={16} className="animate-spin shrink-0" />
          <span>Uploading image... {Math.max(0, Math.min(100, Math.round(uploadImagePercent)))}%</span>
          {typeof onCancelUploadImage === 'function' && (
            <button
              type="button"
              onClick={onCancelUploadImage}
              className="ml-2 rounded-md border border-blue-600/50 bg-white/80 px-2 py-1 text-xs font-medium text-blue-800 hover:bg-white dark:border-blue-300/40 dark:bg-blue-950/60 dark:text-blue-100 dark:hover:bg-blue-950"
            >
              Cancel
            </button>
          )}
        </div>
      )}
      <div className="relative flex min-h-0 min-w-0 flex-1">
        <div className="relative min-h-0 min-w-0 flex-1">
          <MdEditor
            key={`footnotes-${previewFootnotesRenderKey}`}
            ref={editorRef}
            id={editorId}
            modelValue={value}
            onChange={onChangeWithUndoHistory}
            mdHeadingId={buildPreviewHeadingId}
            className="h-full! max-h-dvh"
            theme={theme}
            language="ko-KR"
            codeTheme={MD_EDITOR_CODE_THEME}
            customIcon={MD_EDITOR_CUSTOM_ICONS}
            previewOnly={previewOnly}
            noMermaid
            autoDetectCode={true}
            // Built-in scrollAuto uses stale data-line maps + height ratios; images break it.
            // previewScrollFollow: image-aware bidirectional scroll + caret follow.
            scrollAuto={false}
            footers={['markdownTotal']}
            toolbars={toolbars}
            defToolbars={defToolbars}
            onUploadImg={onUploadImg}
          />
        </div>
        <ChecklistProgressSidebar
          open={checklistProgressOpen}
          onOpenChange={setChecklistProgressOpen}
          markdown={value ?? ''}
          onMarkdownChange={onChangeWithUndoHistory}
        />
      </div>
      <MdEditorToolbarTooltips containerRef={containerRef} enabled={isSurfaceLive} />
      <PreviewFootnoteTooltips containerRef={containerRef} enabled={isSurfaceLive} />
      <WikiImageSizeModal
        key={
          wikiImageModalState
            ? `${wikiImageModalState.kind}|${wikiImageModalState.key}|${wikiImageModalState.width ?? ''}|${wikiImageModalState.height ?? ''}|${wikiImageModalState.occurrence ?? 0}`
            : 'wiki-image-size-modal'
        }
        isOpen={Boolean(wikiImageModalState)}
        onClose={() => setWikiImageModalState(null)}
        path={wikiImageModalState?.key ?? ''}
        kind={wikiImageModalState?.kind ?? 'wiki'}
        initialWidth={wikiImageModalState?.width ?? ''}
        initialHeight={wikiImageModalState?.height ?? ''}
        imageSrc={wikiImageModalState?.imageSrc ?? ''}
        onApply={handleApplyWikiImageSize}
        onStartFreeTransform={startFreeTransform}
        onCrop={handleCropWikiImage}
        onConvertToWiki={handleConvertMarkdownToWiki}
        onConvertToImgbb={handleConvertToImgbb}
      />
      <ImageLinkModal
        isOpen={imageLinkModalOpen}
        onClose={() => setImageLinkModalOpen(false)}
        onConfirm={({ desc, url }) => {
          const alt = desc || '';
          insertMarkdownAtCursor(`![${alt}](${url})\n`);
        }}
      />
      <FootnoteComposeModal
        isOpen={footnoteComposeOpen}
        onClose={() => setFootnoteComposeOpen(false)}
        onConfirm={({ line1, line2 }) => {
          const api = editorRef.current?.value ?? editorRef.current;
          const view = api?.getEditorView?.();
          const markdown = view?.state.doc.toString() ?? valueRef.current ?? '';
          const { from, to } = footnoteInsertRangeRef.current;
          const result = insertNewFootnote(markdown, from, to, line1, line2);
          if (view) {
            view.dispatch({
              changes: { from: 0, to: view.state.doc.length, insert: result.next },
              selection: { anchor: result.caret },
              scrollIntoView: true,
            });
            view.focus?.();
          }
          onChangeWithUndoHistoryRef.current?.(result.next);
        }}
      />
      <ImageClipCropModal
        isOpen={Boolean(clipCropFile)}
        file={clipCropFile}
        onClose={() => setClipCropFile(null)}
        onConfirm={handleToolbarImageClipConfirm}
      />
      <WhiteboardCreateModal
        isOpen={whiteboardOpen}
        onClose={() => setWhiteboardOpen(false)}
        disabled={typeof onUploadImage !== 'function' || isUploadingEditorImage}
        onConfirm={async (file) => {
          await handleToolbarImageUpload([file]);
        }}
      />
      <TableEditModal
        isOpen={haimTableEdit.isOpen}
        initialMeta={haimTableEdit.editState?.meta ?? null}
        initialGrid={haimTableEdit.editState?.grid ?? { rows: [['']], aligns: [null] }}
        onClose={haimTableEdit.close}
        onSave={haimTableEdit.apply}
      />
      <PreviewTableContextMenu
        containerRef={containerRef}
        getMarkdown={() => valueRef.current ?? ''}
        setMarkdown={(next) => {
          if (typeof onChangeWithUndoHistory === 'function') onChangeWithUndoHistory(next);
          else if (typeof onChange === 'function') onChange(next);
        }}
        onEditTable={(table, previewRoot) => openHaimTablePreviewRef.current(table, previewRoot)}
        onEditFailed={() => {
          showAlert({
            title: '? ??',
            message: '? ?? ???? ?? ?? ?????. ??? ??? ??? ??? ???.',
          });
        }}
      />
      <HaimTableBoxResizeLayer
        containerRef={containerRef}
        getMarkdown={() => valueRef.current ?? ''}
        setMarkdown={(next) => {
          if (typeof onChangeWithUndoHistory === 'function') onChangeWithUndoHistory(next);
        }}
        enabled={!haimTableEdit.isOpen}
      />
      {freeTransformState && freeTransformOverlayRect && (
        <div
          className="fixed z-70 pointer-events-none border-2 border-blue-500"
          style={{
            left: `${freeTransformOverlayRect.left}px`,
            top: `${freeTransformOverlayRect.top}px`,
            width: `${freeTransformOverlayRect.width}px`,
            height: `${freeTransformOverlayRect.height}px`,
          }}
        >
          {['nw', 'ne', 'sw', 'se'].map((dir) => (
            <button
              key={dir}
              type="button"
              data-transform-handle={dir}
              className="absolute pointer-events-auto h-3 w-3 rounded-full bg-blue-600 border border-white"
              style={{
                left: dir.includes('w') ? '-7px' : 'auto',
                right: dir.includes('e') ? '-7px' : 'auto',
                top: dir.includes('n') ? '-7px' : 'auto',
                bottom: dir.includes('s') ? '-7px' : 'auto',
                cursor:
                  dir === 'nw' || dir === 'se' ? 'nwse-resize' : 'nesw-resize',
              }}
              aria-label={`transform-${dir}`}
            />
          ))}
        </div>
      )}
      {freeTransformState && (
        <button
          type="button"
          onClick={() => setFreeTransformConfirmOpen(true)}
          className="fixed z-70 bottom-4 left-1/2 -translate-x-1/2 max-w-[min(92vw,680px)] rounded-lg border border-blue-300/60 bg-blue-950/85 px-3 py-2 text-left text-[11px] leading-4 text-blue-50 shadow-lg backdrop-blur-sm"
        >
          <span className="block font-semibold mb-1">Free transform guide</span>
          <span className="block">- Shift + drag: keep aspect ratio / plain drag: ignore ratio</span>
          <span className="block">- Touch drag: keeps aspect ratio</span>
          <span className="block">- Click elsewhere (including this banner): confirm transform</span>
        </button>
      )}
      <ConfirmModal
        isOpen={coverExportConfirmOpen}
        title="Cover export"
        message="You need to open the Export PDF page to export the cover. Continue?"
        confirmLabel="Continue"
        cancelLabel="Cancel"
        onConfirm={() => {
          setCoverExportConfirmOpen(false);
          navigateToExportPdf({ openCoverEdit: true });
        }}
        onCancel={() => setCoverExportConfirmOpen(false)}
      />
      <ConfirmModal
        isOpen={freeTransformConfirmOpen}
        title="Save transform"
        message="How would you like to handle the current transform?"
        confirmLabel="Apply"
        cancelLabel="Keep editing"
        discardLabel="Reset transform"
        onConfirm={handleConfirmTransformApply}
        onCancel={() => setFreeTransformConfirmOpen(false)}
        onDiscard={handleConfirmTransformReset}
      />
      <HeadingRemapModal
        isOpen={headingRemapOpen}
        markdown={value}
        selectedMarkdown={headingRemapSelection?.text ?? ''}
        onClose={() => {
          setHeadingRemapOpen(false);
          setHeadingRemapSelection(null);
        }}
        onApply={(next, scope) => {
          if (scope === 'selection' && headingRemapSelection) {
            const { from, to } = headingRemapSelection;
            const base = valueRef.current ?? value;
            const spliced = `${base.slice(0, from)}${next}${base.slice(to)}`;
            if (spliced !== base) onChangeWithUndoHistory(spliced);
          } else if (next !== value) {
            onChangeWithUndoHistory(next);
          }
          setHeadingRemapOpen(false);
          setHeadingRemapSelection(null);
        }}
      />
    </div>
  );
}
