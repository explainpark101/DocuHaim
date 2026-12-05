import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { openSearchPanel, SearchQuery, setSearchQuery } from '@codemirror/search';
import { useEditor, EditorContent, EditorContext } from '@tiptap/react';
import { Loader2 } from 'lucide-react';
import type { NoteEditorProps } from '@/editor/contracts/noteEditorTypes';
import { createHaimExtensions } from '@/components/haimEditor/createHaimExtensions';
import {
  editorToVaultMarkdown,
  markdownToEditorContent,
  setEditorMarkdown,
} from '@/components/haimEditor/markdownIo';
import { protectCustomMarkdown } from '@/components/haimEditor/protectCustomMarkdown';
import { invalidateMarkdownCache } from '@/components/haimEditor/markdownCache';
import HaimToolbar from '@/components/haimEditor/HaimToolbar';
import HaimSourcePane from '@/components/haimEditor/HaimSourcePane';
import HaimTocPanel from '@/components/haimEditor/HaimTocPanel';
import ChecklistProgressSidebar from '@/components/ChecklistProgressSidebar';
import HaimLinkHoverHint from '@/components/haimEditor/HaimLinkHoverHint';
import { getHaimSelectedPlainText } from '@/components/haimEditor/getHaimSelectedPlainText';
import {
  getHaimHeadingRemapSelection,
  type HaimHeadingRemapRange,
} from '@/components/haimEditor/getHaimHeadingRemapSelection';
import {
  useHaimDualSync,
} from '@/components/haimEditor/useHaimDualSync';
import { preferHaimSourceSurface } from '@/components/haimEditor/preferHaimSourceSurface';
import {
  bumpHaimScrollSuppressUntil,
  HAIM_IMAGE_INSERT_SCROLL_SUPPRESS_MS,
  insertHaimWikiImagesPreservingScroll,
} from '@/components/haimEditor/haimInsertWikiImages';
import { yieldToMain } from '@/components/haimEditor/yieldToMain';
import {
  queryHaimSourceFormatState,
  type HaimToolbarToggleState,
} from '@/components/haimEditor/haimSourceFormatState';
import {
  runHaimFormatCommand,
  type HaimFormatCommand,
} from '@/components/haimEditor/runHaimFormatCommand';
import {
  isLocalInputDebounceActive,
  replaceCmDocPreservingView,
  replaceTipTapPreservingView,
} from '@/components/haimEditor/haimDualSyncApply';
import { shouldRewriteCmFromParentValue } from '@/components/haimEditor/haimTipTapBlockPatch';
import {
  shouldApplyExternalVaultMarkdown,
  shouldEmitVaultMarkdown,
} from '@/components/haimEditor/haimExternalValueSync';
import { useHaimDoubleScrollSync } from '@/components/haimEditor/useHaimDoubleScrollSync';
import { useHaimEditorScrollMemory } from '@/components/haimEditor/useHaimEditorScrollMemory';
import { bindHaimContentVisibilityHold } from '@/components/haimEditor/haimContentVisibilityHold';
import {
  registerHaimAnnotateUpload,
  normalizeUploadResult,
} from '@/utils/haimImageAnnotateUpload';
import { registerHaimOpenViewPath } from '@/utils/haimOpenViewPath';
import DocuhaimNoteLinkModal from '@/components/haimEditor/DocuhaimNoteLinkModal';
import HaimUrlLinkModal from '@/components/haimEditor/HaimUrlLinkModal';
import {
  escapeMarkdownLinkLabel,
  resolveHaimInsertRange,
  type HaimInsertPlacement,
  type HaimInsertRange,
} from '@/utils/haimEditorInsertRange';
import {
  applyHaimLlmAssistResult,
  cmFocusMemory,
  readHaimLlmAssistSelection,
  tipTapFocusMemory,
  type HaimLlmAssistFocusMemory,
} from '@/utils/haimLlmAssistSelection';
import { buildDocuhaimHref } from '@/utils/docuhaimLink';
import {
  HAIM_VIEW_MODE_CHANGED_EVENT,
  HAIM_VIEW_MODE_DOUBLE,
  HAIM_VIEW_MODE_SOURCE,
  HAIM_VIEW_MODE_WYSIWYG,
  isHaimViewMode,
  loadHaimViewMode,
  type HaimViewMode,
} from '@/utils/haimViewModeSettings';
import {
  HAIM_VIEW_MODE_FILE_CHANGED_EVENT,
  ensureHaimViewModeFileStoreHydrated,
  getHaimViewModeFileKeyFromFile,
  loadHaimViewModeForFile,
  peekHaimViewModeForFile,
  resolveHaimViewModeForFile,
  saveHaimViewModeForFile,
} from '@/utils/haimViewModeFileStore';
import {
  HAIM_DOUBLE_SCROLL_SYNC_CHANGED_EVENT,
  loadHaimDoubleScrollSyncEnabled,
  saveHaimDoubleScrollSyncEnabled,
} from '@/utils/haimDoubleScrollSyncSettings';
import {
  HAIM_DUAL_SYNC_DEBOUNCE_CHANGED_EVENT,
  loadHaimDualSyncDebounceMs,
} from '@/utils/haimDualSyncDebounceSettings';
import {
  HAIM_TOC_LAYOUT_CHANGED_EVENT,
  loadHaimTocLayout,
  type HaimTocLayout,
} from '@/utils/haimTocLayoutSettings';
import {
  parseDocumentSettingsMeta,
  resolveDocumentTaskCheckbox,
} from '@/utils/documentSettingsMeta';
import {
  HAIM_TYPOGRAPHY_CHANGED_EVENT,
  loadHaimTypographyGlobal,
  resolveHaimTypographyRules,
  type HaimTypographyOverrides,
  type HaimTypographyRules,
} from '@/utils/haimTypographySettings';
import { useLlmAssistSessionOptional } from '@/contexts/LlmAssistSessionContext';
import { activateLlmAssistOrCaptureSelection } from '@/utils/llm/activateLlmAssistOrCaptureSelection';
import { registerEditorActions } from '@/utils/advancedSearch/editorActions';
import type { HaimSlashAppActions } from '@/components/haimEditor/slashCommands/haimSlashCommandItems';
import { openExportPdfSurface } from '@/utils/workspaceTabs/openExportPdfSurface';
import type { ExportPdfPaginationMode } from '@/utils/exportPdf/exportPdfPaginationModeSettings';
import { useWorkspaceTabsCtxOptional } from '@/App/hooks/useWorkspaceTabsCtx';
import { useNavigate } from 'react-router';
import type { EditorView as CmEditorView } from '@codemirror/view';
import { EditorSelection } from '@codemirror/state';
import { NodeSelection } from '@tiptap/pm/state';
import HeadingRemapModal, {
  type HeadingRemapScope,
} from '@/components/modals/HeadingRemapModal';
import ImageLinkModal from '@/components/modals/ImageLinkModal';
import ImageClipCropModal from '@/components/modals/ImageClipCropModal';
import QrCodeCreateModal from '@/components/modals/QrCodeCreateModal';
import WhiteboardCreateModal from '@/components/modals/WhiteboardCreateModal';
import HaimImageLightbox, {
  type HaimImageLightboxSaveMode,
} from '@/components/haimEditor/HaimImageLightbox';
import { uploadHaimAnnotatedImage } from '@/utils/haimImageAnnotateUpload';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import { TableEditModal } from '@/components/haimTable/TableEditModal';
import { PreviewTableContextMenu } from '@/components/haimTable/PreviewTableContextMenu';
import { HaimTableBoxResizeLayer } from '@/components/haimTable/HaimTableBoxResizeLayer';
import { useWikiImageHydration } from '@/hooks/useWikiImageHydration';
import { collectClipboardImageFiles } from '@/utils/clipboardImageFiles';
import { useBase64ImageFold } from '@/hooks/useBase64ImageFold';
import { getNoteCoverFoldKeyFromFile } from '@/utils/noteCover/noteCoverFoldStateDb';
import {
  createEmptyHaimTableRaw,
  parseHaimTableRawText,
  serializeHaimTableRawText,
} from '@/components/haimEditor/haimTableRawText';
import {
  HAIM_TABLE_EDIT_REQUEST_EVENT,
  type HaimTableEditRequestDetail,
} from '@/components/haimEditor/haimTableEditEvents';
import {
  findHaimTableBlockAt,
  findHaimTableBlocks,
  resolveHaimTableBlockFromPreview,
  upsertHaimTableBlock,
  type HaimTableBlock,
  type HaimTableGrid,
  type HaimTableMeta,
} from '@/utils/haimTable';
import '@/styles/haim-editor/style.css';
import '@/styles/haim-editor/code-hljs-themes.css';
import '@/styles/editor-image-align.css';
import '@/styles/md-editor-rt/note-cover-placeholder.css';
import '@/styles/md-editor-rt/chat-saved-note.css';
import 'katex/dist/katex.min.css';
import { chatSavedNoteLinkTo } from '@/utils/chatWithMyself/format.js';

const HaimFindReplaceBar = lazy(
  () => import('@/components/haimEditor/HaimFindReplaceBar'),
);
const HaimDragHandleLayer = lazy(
  () => import('@/components/haimEditor/HaimDragHandleLayer'),
);
const HaimProseLineNumberGutter = lazy(
  () => import('@/components/haimEditor/HaimProseLineNumberGutter'),
);

type HaimTableEditSession =
  | { mode: 'node'; pos: number; meta: HaimTableMeta; grid: HaimTableGrid }
  | { mode: 'md'; block: HaimTableBlock; meta: HaimTableMeta; grid: HaimTableGrid }
  | { mode: 'insert'; meta: HaimTableMeta; grid: HaimTableGrid };

/**
 * TipTap-based Haim Editor.
 * Default: WYSIWYG. Toolbar 3-way: wysiwyg | double | source.
 */
export default function HaimEditor({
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
  isActiveFile = true,
  isSurfaceLive = true,
  onRequestConvertAllImagesToWiki,
  onRegisterConvertAllImagesToWiki,
  onOpenViewPath,
}: NoteEditorProps) {
  const metaPrefixRef = useRef('');
  /**
   * Gate expensive HaimSourceLine mapping: only dual + scroll sync.
   * Ref so createHaimExtensions stays stable across mode toggles.
   */
  const sourceLineEnabledRef = useRef(false);
  const cmViewRef = useRef<CmEditorView | null>(null);
  const readSourceTogglesRef = useRef<(() => HaimToolbarToggleState | null) | null>(
    null,
  );
  const notifySourceTogglesRef = useRef<(() => void) | null>(null);
  const wysiwygScrollRef = useRef<HTMLDivElement | null>(null);
  const valueRef = useRef(value);
  const onChangeRef = useRef(onChange);
  /**
   * Last markdown we pushed via onChange. Null until the first real emit or
   * external apply — do not seed this with `value`, or a fetched body is
   * treated as an echo and never written into an editor created empty.
   */
  const lastEmittedMdRef = useRef<string | null>(null);
  /** True after the user edits this file (so a real clear may emit ""). */
  const userEditedRef = useRef(false);
  /** False until the open note body has been applied — blocks mount-time "". */
  const vaultReadyRef = useRef(false);
  const prevFileIdRef = useRef(currentFile?.id);
  /** Date.now of last TipTap/CM local edit schedule (dual-sync). */
  const localInputAtRef = useRef(0);
  valueRef.current = value;
  onChangeRef.current = onChange;

  const [viewMode, setViewMode] = useState<HaimViewMode>(() => loadHaimViewMode());
  const [scrollSyncEnabled, setScrollSyncEnabled] = useState(() =>
    loadHaimDoubleScrollSyncEnabled(),
  );
  const [dualSyncDebounceMs, setDualSyncDebounceMs] = useState(() =>
    loadHaimDualSyncDebounceMs(),
  );
  const dualSyncDebounceMsRef = useRef(dualSyncDebounceMs);
  dualSyncDebounceMsRef.current = dualSyncDebounceMs;
  const [foldBase64Images] = useBase64ImageFold();
  const noteCoverFoldDocKey = getNoteCoverFoldKeyFromFile(currentFile);
  const [tocOpen, setTocOpen] = useState(false);
  const [checklistProgressOpen, setChecklistProgressOpen] = useState(false);
  const [tocLayout, setTocLayout] = useState<HaimTocLayout>(() => loadHaimTocLayout());
  const [globalTypography, setGlobalTypography] = useState<HaimTypographyRules>(() =>
    loadHaimTypographyGlobal(),
  );
  const [cmRevision, setCmRevision] = useState(0);
  const [headingRemapOpen, setHeadingRemapOpen] = useState(false);
  const [headingRemapSelection, setHeadingRemapSelection] = useState('');
  const headingRemapRangeRef = useRef<HaimHeadingRemapRange | null>(null);
  const [imageLinkOpen, setImageLinkOpen] = useState(false);
  const [urlLinkOpen, setUrlLinkOpen] = useState(false);
  const [urlLinkInitialText, setUrlLinkInitialText] = useState('');
  const [urlLinkInitialUrl, setUrlLinkInitialUrl] = useState('');
  const [docuhaimLinkOpen, setDocuhaimLinkOpen] = useState(false);
  const [docuhaimLinkInitialText, setDocuhaimLinkInitialText] = useState('');
  const lastFocusedRangeRef = useRef<HaimInsertRange | null>(null);
  const everFocusedRef = useRef(false);
  /** Last TipTap or source-CM focus range for LLM Assist after panel steals focus. */
  const llmFocusMemoryRef = useRef<HaimLlmAssistFocusMemory | null>(null);
  const cmSelectionListenersRef = useRef(new Set<() => void>());
  /** Stable identity so hover re-registration does not look like a new editor. */
  const llmAssistEditorRef = useRef<{
    focus: () => void;
    insert: (payload: unknown) => void;
    getSelectedText: () => string;
  } | null>(null);
  const [qrCodeOpen, setQrCodeOpen] = useState(false);
  const [qrCodeInitialText, setQrCodeInitialText] = useState('');
  const [whiteboardOpen, setWhiteboardOpen] = useState(false);
  const [whiteboardLightbox, setWhiteboardLightbox] = useState<{
    src: string;
    wikiPath: string;
  } | null>(null);
  const [clipCropFile, setClipCropFile] = useState<File | null>(null);
  const [findReplaceOpen, setFindReplaceOpen] = useState(false);
  const openFindRef = useRef<(force?: boolean) => void>(() => {});
  const [invisibleCharsVisible, setInvisibleCharsVisible] = useState(false);
  const [coverExportConfirmOpen, setCoverExportConfirmOpen] = useState(false);
  const [localImageUploading, setLocalImageUploading] = useState(false);
  const imageUploadingRef = useRef(false);
  const [tableEdit, setTableEdit] = useState<HaimTableEditSession | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const showImageUploadOverlay =
    Boolean(isUploadingEditorImage) || localImageUploading;
  const uploadPercentLabel = Math.max(
    0,
    Math.min(100, Math.round(Number(uploadImagePercent) || 0)),
  );

  const effectiveMode: HaimViewMode = viewMode;
  const showSource =
    !previewOnly &&
    (effectiveMode === HAIM_VIEW_MODE_DOUBLE ||
      effectiveMode === HAIM_VIEW_MODE_SOURCE);
  const showWysiwyg =
    previewOnly ||
    effectiveMode === HAIM_VIEW_MODE_WYSIWYG ||
    effectiveMode === HAIM_VIEW_MODE_DOUBLE;
  const doublePane = showSource && showWysiwyg;
  openFindRef.current = (force?: boolean) => {
    const cm = cmViewRef.current;
    const sourceOnly = showSource && !showWysiwyg && cm != null && cm.dom.isConnected;
    const next = typeof force === 'boolean' ? force : !findReplaceOpen;
    if (sourceOnly && next) {
      openSearchPanel(cm);
      setFindReplaceOpen(false);
      return;
    }
    if (!next && showSource && cm != null && cm.dom.isConnected) {
      cm.dispatch({
        effects: setSearchQuery.of(new SearchQuery({ search: '' })),
      });
    }
    setFindReplaceOpen(next);
  };
  sourceLineEnabledRef.current = Boolean(
    doublePane && scrollSyncEnabled && !previewOnly && isSurfaceLive,
  );
  /** Narrow / mobile: stack source above WYSIWYG instead of hiding double mode. */
  const stackDouble = Boolean(doublePane && isMobileLayout);

  const llmAssist = useLlmAssistSessionOptional();
  const navigate = useNavigate();
  const tabsCtx = useWorkspaceTabsCtxOptional();

  useEffect(() => {
    void ensureHaimViewModeFileStoreHydrated();
  }, []);

  useEffect(() => {
    if (previewOnly) return;
    const key = getHaimViewModeFileKeyFromFile(currentFile);
    let cancelled = false;
    const peek = peekHaimViewModeForFile(key);
    if (peek !== undefined) {
      setViewMode(resolveHaimViewModeForFile(peek));
      return undefined;
    }
    if (!key) {
      setViewMode(loadHaimViewMode());
      return undefined;
    }
    void loadHaimViewModeForFile(key).then((stored) => {
      if (cancelled) return;
      const latest = peekHaimViewModeForFile(key);
      if (latest) {
        setViewMode(latest);
        return;
      }
      setViewMode(resolveHaimViewModeForFile(stored));
    });
    return () => {
      cancelled = true;
    };
  }, [currentFile?.id, currentFile?.type, previewOnly]);

  const handleViewModeChange = useCallback(
    (mode: HaimViewMode) => {
      setViewMode(mode);
      if (previewOnly) return;
      const key = getHaimViewModeFileKeyFromFile(currentFile);
      if (key) void saveHaimViewModeForFile(key, mode);
    },
    [currentFile, previewOnly],
  );

  useEffect(() => {
    const onEvt = () => {
      const key = getHaimViewModeFileKeyFromFile(currentFile);
      const stored = peekHaimViewModeForFile(key);
      if (stored) return;
      if (stored === undefined) {
        void loadHaimViewModeForFile(key).then((mode) => {
          if (mode) return;
          setViewMode(loadHaimViewMode());
        });
        return;
      }
      setViewMode(loadHaimViewMode());
    };
    window.addEventListener(HAIM_VIEW_MODE_CHANGED_EVENT, onEvt);
    return () => window.removeEventListener(HAIM_VIEW_MODE_CHANGED_EVENT, onEvt);
  }, [currentFile]);

  useEffect(() => {
    const onEvt = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string; mode?: HaimViewMode }>)
        .detail;
      const key = getHaimViewModeFileKeyFromFile(currentFile);
      if (!key || detail?.key !== key) return;
      if (isHaimViewMode(detail.mode)) setViewMode(detail.mode);
    };
    window.addEventListener(HAIM_VIEW_MODE_FILE_CHANGED_EVENT, onEvt);
    return () =>
      window.removeEventListener(HAIM_VIEW_MODE_FILE_CHANGED_EVENT, onEvt);
  }, [currentFile]);

  useEffect(() => {
    const onEvt = () => setScrollSyncEnabled(loadHaimDoubleScrollSyncEnabled());
    window.addEventListener(HAIM_DOUBLE_SCROLL_SYNC_CHANGED_EVENT, onEvt);
    return () =>
      window.removeEventListener(HAIM_DOUBLE_SCROLL_SYNC_CHANGED_EVENT, onEvt);
  }, []);

  useEffect(() => {
    const onEvt = () => setDualSyncDebounceMs(loadHaimDualSyncDebounceMs());
    window.addEventListener(HAIM_DUAL_SYNC_DEBOUNCE_CHANGED_EVENT, onEvt);
    return () =>
      window.removeEventListener(HAIM_DUAL_SYNC_DEBOUNCE_CHANGED_EVENT, onEvt);
  }, []);

  useEffect(() => {
    const onEvt = () => setTocLayout(loadHaimTocLayout());
    window.addEventListener(HAIM_TOC_LAYOUT_CHANGED_EVENT, onEvt);
    return () => window.removeEventListener(HAIM_TOC_LAYOUT_CHANGED_EVENT, onEvt);
  }, []);

  useEffect(() => {
    const onEvt = () => setGlobalTypography(loadHaimTypographyGlobal());
    window.addEventListener(HAIM_TYPOGRAPHY_CHANGED_EVENT, onEvt);
    return () => window.removeEventListener(HAIM_TYPOGRAPHY_CHANGED_EVENT, onEvt);
  }, []);

  const docTypographyKey = useMemo(() => {
    const { meta } = parseDocumentSettingsMeta(value || '');
    return JSON.stringify(meta?.haimTypography ?? null);
  }, [value]);

  const resolvedTypography = useMemo(() => {
    let overrides: HaimTypographyOverrides | null = null;
    try {
      overrides = JSON.parse(docTypographyKey) as HaimTypographyOverrides | null;
    } catch {
      overrides = null;
    }
    return resolveHaimTypographyRules(globalTypography, overrides);
  }, [globalTypography, docTypographyKey]);

  const resolveWikiUrlRef = useRef<
    ((path: string) => Promise<string | null>) | null
  >(null);

  const extensions = useMemo(
    () =>
      createHaimExtensions({
        placeholder: previewOnly ? '' : '내용을 입력하세요…',
        profile: 'note',
        getMetaPrefix: () => metaPrefixRef.current,
        isSourceLineEnabled: () => sourceLineEnabledRef.current,
        typographyRules: resolvedTypography,
        getNoteCoverMarkdown: () =>
          metaPrefixRef.current || valueRef.current || '',
        getNoteCoverPresignedUrl: (path: string) => {
          const resolve = resolveWikiUrlRef.current;
          return resolve ? resolve(path) : Promise.resolve(null);
        },
      }),
    // Typography updates apply via setHaimTypographyRules (no editor remount).
    // eslint-disable-next-line react-hooks/exhaustive-deps -- previewOnly only
    [previewOnly],
  );

  // TipTap is created once, from options at that moment. Until onCreate,
  // keep the seed aligned with the latest parent value so a fetch that
  // lands before mount is the first document, not the empty loading render.
  const editorSeedLockedRef = useRef(false);
  const editorSeedRef = useRef<ReturnType<typeof markdownToEditorContent> | null>(null);
  const editorSeedValueRef = useRef<string | null>(null);
  const incomingSeed = value || '';
  if (!editorSeedLockedRef.current && editorSeedValueRef.current !== incomingSeed) {
    editorSeedValueRef.current = incomingSeed;
    editorSeedRef.current = markdownToEditorContent(incomingSeed);
  }
  const initial = editorSeedRef.current ?? markdownToEditorContent('');
  // Seed meta before TipTap mounts so noteCover node view can parse cover JSON.
  if (!editorSeedLockedRef.current) {
    metaPrefixRef.current = initial.prefix;
  }

  const editor = useEditor(
    {
      extensions,
      content: initial.content,
      contentType: 'markdown',
      editable: !previewOnly && isSurfaceLive,
      immediatelyRender: false,
      editorProps: {
        attributes: {
          class: `haim-editor-prose prose dark:prose-invert max-w-none focus:outline-none min-h-[12rem] py-2 pl-10 pr-3 ${
            theme === 'dark' ? 'haim-editor--dark' : ''
          }`,
        },
      },
      onCreate: ({ editor: ed }) => {
        editorSeedLockedRef.current = true;
        metaPrefixRef.current = initial.prefix;
        if ((value || '') !== joinCheck(initial.prefix, initial.content)) {
          setEditorMarkdown(ed, value || '', metaPrefixRef, { emitUpdate: false });
        }
        // Rebuild data-line after metaPrefix is known (initial create may race).
        try {
          ed.commands.updateDecorations('haimSourceLine');
        } catch {
          // ignore if command unavailable
        }
      },
    },
    [extensions],
  );
  const editorInstanceRef = useRef(editor);
  editorInstanceRef.current = editor;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const markUserEdit = () => {
      userEditedRef.current = true;
    };
    root.addEventListener('beforeinput', markUserEdit, true);
    return () => root.removeEventListener('beforeinput', markUserEdit, true);
  }, [editor]);

  useEffect(() => {
    if (!editor) return;
    editor.commands.setHaimTypographyRules(resolvedTypography);
  }, [editor, resolvedTypography]);

  const docTaskCheckbox = useMemo(
    () => resolveDocumentTaskCheckbox(value || ''),
    [value],
  );

  useEffect(() => {
    if (!editor) return;
    editor.commands.setHaimTaskCheckboxPreferredKind(docTaskCheckbox);
  }, [editor, docTaskCheckbox]);

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!previewOnly && isSurfaceLive);
  }, [editor, previewOnly, isSurfaceLive]);

  // Rebuild / clear [data-line] when dual scroll-sync gate changes.
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    try {
      editor.commands.updateDecorations('haimSourceLine');
    } catch {
      // ignore if command unavailable
    }
  }, [editor, doublePane, scrollSyncEnabled, previewOnly, isSurfaceLive]);

  // Flush deferred source-line remap on blur so scroll sync sees fresh data-line.
  useEffect(() => {
    if (!editor || editor.isDestroyed) return undefined;
    if (!doublePane || !scrollSyncEnabled || previewOnly || !isSurfaceLive) {
      return undefined;
    }
    const flushSourceLines = () => {
      try {
        editor.commands.updateDecorations('haimSourceLine');
      } catch {
        // ignore
      }
    };
    editor.on('blur', flushSourceLines);
    return () => {
      editor.off('blur', flushSourceLines);
    };
  }, [editor, doublePane, scrollSyncEnabled, previewOnly, isSurfaceLive]);

  const emitVault = useCallback((md: string) => {
    const parent = valueRef.current ?? '';
    const live = editorInstanceRef.current;
    const docStillHasText = Boolean(
      live && !live.isDestroyed && live.state.doc.textContent.length > 0,
    );
    // Serializer sometimes returns "" while the doc still has the note.
    if (md === '' && parent !== '' && docStillHasText) return;
    if (
      !shouldEmitVaultMarkdown({
        markdown: md,
        parentMarkdown: parent,
        userEdited: userEditedRef.current,
      })
    ) {
      // Equal echo: remember it. Empty clobber: keep the loaded body.
      if (md === parent) lastEmittedMdRef.current = md;
      return;
    }
    lastEmittedMdRef.current = md;
    valueRef.current = md;
    onChangeRef.current(md);
  }, []);

  const suppressScrollSyncUntilRef = useRef(0);
  const blockDragActiveRef = useRef(false);

  const {
    notifyCmDocChanged,
    flush,
    originRef,
    lastAuthorRef,
    cancelPending,
    pushEditorMarkdownToCmNow,
    pushCmMarkdownToEditorNow,
  } = useHaimDualSync({
    editor,
    cmViewRef,
    metaPrefixRef,
    enabled: Boolean(editor) && isSurfaceLive && !previewOnly,
    debounceMs: dualSyncDebounceMs,
    onVaultChange: emitVault,
    wysiwygScrollRef,
    suppressScrollSyncUntilRef,
    blockDragActiveRef,
    localInputAtRef,
    vaultReadyRef,
  });

  useHaimEditorScrollMemory({
    editor,
    currentFile,
    enabled: Boolean(editor) && isSurfaceLive,
    showWysiwyg,
    showSource,
    wysiwygScrollRef,
    cmViewRef,
    rootRef,
    suppressScrollSyncUntilRef,
  });

  useEffect(() => {
    if (!showWysiwyg || !editor) return undefined;
    const root = rootRef.current;
    const scroller = wysiwygScrollRef.current;
    if (!root || !scroller) return undefined;
    return bindHaimContentVisibilityHold({
      root,
      scroller,
      suppressScrollSyncUntilRef,
    });
  }, [showWysiwyg, editor, suppressScrollSyncUntilRef]);

  // Apply parent `value` only for true external changes (file switch, LLM, etc.).
  // Never re-apply our own onChange echo — that races ahead of in-flight typing
  // (especially list Enter/indent) and resets WYSIWYG scroll / caret.
  useEffect(() => {
    if (!editor) return;
    if (blockDragActiveRef.current) return;
    const next = value || '';
    const fileChanged = prevFileIdRef.current !== currentFile?.id;
    prevFileIdRef.current = currentFile?.id;
    if (fileChanged) {
      userEditedRef.current = false;
      vaultReadyRef.current = false;
    }
    const markVaultReady = () => {
      vaultReadyRef.current = true;
    };

    const current = editorToVaultMarkdown(editor, metaPrefixRef.current);
    const localInputActive = isLocalInputDebounceActive(
      Date.now(),
      localInputAtRef.current,
      dualSyncDebounceMsRef.current,
    );
    if (
      !shouldApplyExternalVaultMarkdown({
        externalValue: next,
        liveMarkdown: current,
        lastEmittedMd: lastEmittedMdRef.current,
        fileChanged,
        userEdited: userEditedRef.current,
        localInputActive,
      })
    ) {
      // Live doc already matches, or the user is mid-keystroke. A fetched
      // body that the doc does not show yet must not mark the vault ready.
      if (current === next || userEditedRef.current) {
        if (current === next) lastEmittedMdRef.current = next;
        markVaultReady();
      }
      return;
    }

    cancelPending();
    userEditedRef.current = false;
    lastEmittedMdRef.current = next;

    originRef.current = 'external';
    try {
      replaceTipTapPreservingView(
        editor,
        next,
        metaPrefixRef,
        wysiwygScrollRef.current,
      );
      try {
        editor.commands.updateDecorations('haimSourceLine');
      } catch {
        // ignore
      }
      const cm = cmViewRef.current;
      if (
        cm &&
        shouldRewriteCmFromParentValue({
          fileChanged,
          authorIsSource: lastAuthorRef.current === 'cm',
          sourceFocused: cm.hasFocus,
        })
      ) {
        replaceCmDocPreservingView(cm, next);
      }
    } finally {
      markVaultReady();
      // Clear after microtask so nested TipTap txs still see external origin.
      void Promise.resolve().then(() => {
        if (originRef.current === 'external') originRef.current = null;
      });
    }
    // cancelPending / originRef are stable refs from dual-sync; omit from deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional
  }, [editor, value, currentFile?.id]);

  useHaimDoubleScrollSync({
    enabled: Boolean(doublePane && scrollSyncEnabled && isSurfaceLive),
    wysiwygScrollRef,
    cmViewRef,
    cmRevision,
    suppressScrollSyncUntilRef,
    readSourceLineEntries: () => {
      const storage = (
        editor?.storage as {
          haimSourceLine?: {
            lastEntries?: Array<{
              line0: number;
              blockNewlines: number;
              pos: number;
            }>;
          };
        }
      )?.haimSourceLine;
      return storage?.lastEntries ?? [];
    },
    blockElementAt: (pos) => {
      if (!editor || editor.isDestroyed) return null;
      const dom = editor.view.nodeDOM(pos);
      return dom instanceof HTMLElement ? dom : null;
    },
  });

  const resolveWikiUrl = useCallback(
    async (path: string): Promise<string | null> => {
      if (!onResolveWikiImageUrl) return null;
      try {
        const result = await onResolveWikiImageUrl(path);
        return typeof result === 'string' ? result : null;
      } catch {
        return null;
      }
    },
    [onResolveWikiImageUrl],
  );
  resolveWikiUrlRef.current = resolveWikiUrl;

  useWikiImageHydration(
    wysiwygScrollRef,
    value || '',
    onResolveWikiImageUrl ? resolveWikiUrl : null,
    currentFile?.path ?? currentFile?.id ?? null,
    {
      enabled: Boolean(
        showWysiwyg && isSurfaceLive && onResolveWikiImageUrl,
      ),
      echoMarkdownRef: lastEmittedMdRef,
    },
  );

  // Refresh note-cover node views when vault meta (cover JSON) changes.
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const storage = (
      editor.storage as { noteCover?: { revision: number } }
    ).noteCover;
    if (storage) storage.revision += 1;
    try {
      editor.view.dispatch(editor.state.tr.setMeta('noteCoverMeta', Date.now()));
    } catch {
      // Editor view may not be ready yet.
    }
  }, [value, editor]);

  useEffect(() => {
    const root = wysiwygScrollRef.current;
    if (!root || !showWysiwyg) return undefined;
    const activateCover = (target: EventTarget | null) => {
      const el =
        target instanceof Element
          ? target.closest('[data-note-cover-placeholder]')
          : null;
      if (!el || !root.contains(el)) return false;
      setCoverExportConfirmOpen(true);
      return true;
    };
    const activateChatSavedNote = (target: EventTarget | null) => {
      const el =
        target instanceof Element
          ? target.closest('[data-chat-saved-note]')
          : null;
      if (!el || !root.contains(el)) return false;
      const to = chatSavedNoteLinkTo({
        id: el.getAttribute('data-chat-id') || '',
        href:
          el.getAttribute('data-chat-href') ||
          el.getAttribute('href') ||
          '',
      });
      // exactOptionalPropertyTypes: omit hash when absent (never pass undefined).
      navigate(
        typeof to === 'string'
          ? to
          : to.hash
            ? { pathname: to.pathname, hash: to.hash }
            : { pathname: to.pathname },
      );
      return true;
    };
    const onClick = (e: MouseEvent) => {
      if (activateCover(e.target) || activateChatSavedNote(e.target)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (activateCover(e.target) || activateChatSavedNote(e.target)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKeyDown);
    return () => {
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKeyDown);
    };
  }, [showWysiwyg, editor, navigate]);

  useEffect(() => {
    return () => {
      flush();
    };
  }, [flush]);

  useEffect(() => {
    if (!editor || previewOnly) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        flush();
        onSave?.();
      }
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'f') {
        const cm = cmViewRef.current;
        const target = e.target;
        const sourceEvent =
          showSource &&
          cm != null &&
          (cm.hasFocus || (target instanceof Node && cm.dom.contains(target)));
        // Capture-phase preventDefault makes CodeMirror ignore the key
        // (eventBelongsToEditor bails on defaultPrevented). Open its panel here.
        if (sourceEvent && cm) {
          e.preventDefault();
          openSearchPanel(cm);
          setFindReplaceOpen(false);
          return;
        }
        e.preventDefault();
        setFindReplaceOpen(true);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [editor, previewOnly, flush, onSave, showSource]);

  const registerBridge = llmAssist?.registerEditorBridge;
  useEffect(() => {
    if (previewOnly || !isActiveFile || !registerBridge || !editor) return undefined;
    const documentKey =
      currentFile?.type && currentFile?.id
        ? `${currentFile.type}:${currentFile.id}`
        : undefined;

    const preferSourceNow = () =>
      preferHaimSourceSurface({
        cm: cmViewRef.current,
        tipTapFocused: Boolean(editor.isFocused),
        lastAuthor: lastAuthorRef.current,
        effectiveMode,
        showSource,
        showWysiwyg,
      });

    const readSelection = () => {
      const snap = readHaimLlmAssistSelection(editor, {
        cm: cmViewRef.current,
        preferSource: preferSourceNow(),
        sourceVisible: showSource,
        focusMemory: llmFocusMemoryRef.current,
      });
      return { text: snap.text, from: snap.from, to: snap.to };
    };

    llmAssistEditorRef.current = {
      focus: () => {
        if (preferSourceNow() && cmViewRef.current) {
          cmViewRef.current.focus();
          return;
        }
        editor.commands.focus();
      },
      insert: (payload: unknown) => {
        if (typeof payload === 'string') {
          editor.commands.insertContent(payload, {
            contentType: 'markdown',
          } as never);
        }
      },
      getSelectedText: () => readSelection().text,
    };

    return registerBridge({
      editorRef: llmAssistEditorRef,
      hasKeyboardFocus: () =>
        Boolean(editor.isFocused || cmViewRef.current?.hasFocus),
      getEditorApi: () => {
        const cm = cmViewRef.current;
        return {
          getEditorView: () => (preferSourceNow() ? cm : null),
          getSelectedText: () => readSelection().text,
        };
      },
      getSelection: readSelection,
      applyResult: (result, options) =>
        applyHaimLlmAssistResult({
          editor,
          cm: cmViewRef.current,
          result,
          forceAppendAtEnd: Boolean(options?.forceAppendAtEnd),
          preferSource: preferSourceNow(),
          sourceVisible: showSource,
          focusMemory: llmFocusMemoryRef.current,
        }),
      subscribeSelection: (onChange) => {
        const emit = () => onChange(readSelection());
        const onTipTap = () => {
          if (editor.isFocused) {
            llmFocusMemoryRef.current = tipTapFocusMemory(editor);
          }
          emit();
        };
        editor.on('selectionUpdate', onTipTap);
        editor.on('focus', onTipTap);
        emit();

        const onCm = () => {
          const cm = cmViewRef.current;
          if (!cm?.hasFocus) return;
          const next = cmFocusMemory(cm);
          llmFocusMemoryRef.current = next;
          emit();
        };
        cmSelectionListenersRef.current.add(onCm);

        return () => {
          editor.off('selectionUpdate', onTipTap);
          editor.off('focus', onTipTap);
          cmSelectionListenersRef.current.delete(onCm);
        };
      },
      onChange: (next: string) => {
        originRef.current = 'external';
        setEditorMarkdown(editor, next, metaPrefixRef, { emitUpdate: false });
        emitVault(next);
        originRef.current = null;
      },
      getMarkdown: () => editorToVaultMarkdown(editor, metaPrefixRef.current),
      ...(documentKey ? { documentKey } : {}),
    });
  }, [
    editor,
    previewOnly,
    isActiveFile,
    registerBridge,
    currentFile?.id,
    currentFile?.type,
    emitVault,
    originRef,
    effectiveMode,
    showSource,
    showWysiwyg,
    lastAuthorRef,
  ]);

  const navigateToExportPdf = useCallback(
    (options: { openCoverEdit?: boolean; paginationMode?: ExportPdfPaginationMode } = {}) => {
      if (!editor) return;
      openExportPdfSurface({
        currentFile: currentFile
          ? {
              id: currentFile.id ?? null,
              type: currentFile.type ?? null,
              name: currentFile.name ?? undefined,
            }
          : null,
        editorContent: editorToVaultMarkdown(editor, metaPrefixRef.current),
        theme: theme === 'dark' ? 'dark' : 'light',
        navigate,
        openCoverEdit: Boolean(options.openCoverEdit),
        ...(options.paginationMode ? { paginationMode: options.paginationMode } : {}),
        openInFocusedPane: (tabId) =>
          Boolean(
            tabsCtx?.workspaceTabsEnabled &&
              tabsCtx.openExportPdfInFocusedPane?.(tabId),
          ),
      });
    },
    [editor, currentFile, theme, navigate, tabsCtx],
  );

  const shouldPreferSource = useCallback(() => {
    return preferHaimSourceSurface({
      cm: cmViewRef.current,
      tipTapFocused: Boolean(editor?.isFocused),
      lastAuthor: lastAuthorRef.current,
      effectiveMode,
      showSource,
      showWysiwyg,
    });
  }, [editor, effectiveMode, showSource, showWysiwyg, lastAuthorRef]);

  const runFormatCommand = useCallback(
    (command: HaimFormatCommand) => {
      if (!editor) return;
      runHaimFormatCommand(command, {
        editor,
        cm: cmViewRef.current,
        preferSource: shouldPreferSource(),
      });
    },
    [editor, shouldPreferSource],
  );

  const openHeadingRemap = useCallback(() => {
    if (!editor) return;
    const cm = cmViewRef.current;
    const preferSource = preferHaimSourceSurface({
      cm,
      tipTapFocused: Boolean(editor.isFocused),
      lastAuthor: lastAuthorRef.current,
      effectiveMode,
      showSource,
      showWysiwyg,
    });
    const snap = getHaimHeadingRemapSelection(editor, cm, {
      sourceVisible: showSource,
      preferSource,
    });
    if (snap) {
      headingRemapRangeRef.current = snap.range;
      setHeadingRemapSelection(snap.markdown);
    } else {
      headingRemapRangeRef.current = null;
      setHeadingRemapSelection('');
    }
    setHeadingRemapOpen(true);
  }, [editor, effectiveMode, showSource, showWysiwyg, lastAuthorRef]);

  const openQrCodeCreate = useCallback(() => {
    if (typeof onUploadImage !== 'function' || showImageUploadOverlay) return;
    setQrCodeInitialText(
      getHaimSelectedPlainText(editor, cmViewRef.current, {
        sourceVisible: showSource,
      }),
    );
    setQrCodeOpen(true);
  }, [editor, onUploadImage, showImageUploadOverlay, showSource]);

  const openHaimTableEditor = useCallback(
    (detail: HaimTableEditRequestDetail) => {
      if (typeof detail.pos === 'number') {
        const parsed = parseHaimTableRawText(detail.text);
        if (!parsed) return;
        setTableEdit({
          mode: 'node',
          pos: detail.pos,
          meta: parsed.meta,
          grid: parsed.grid,
        });
        return;
      }
      const empty = createEmptyHaimTableRaw();
      setTableEdit({ mode: 'insert', meta: empty.meta, grid: empty.grid });
    },
    [],
  );

  const openHaimTableFromPreview = useCallback(
    (tableEl: HTMLTableElement, previewRoot: Element) => {
      if (!editor) return false;
      const md = editorToVaultMarkdown(editor, metaPrefixRef.current);
      const block = resolveHaimTableBlockFromPreview(md, tableEl, previewRoot);
      if (!block) return false;
      setTableEdit({
        mode: 'md',
        block,
        meta: block.meta ?? createEmptyHaimTableRaw().meta,
        grid: block.grid,
      });
      return true;
    },
    [editor],
  );

  const openHaimTableFromSelection = useCallback(() => {
    if (!editor) return;
    // Prefer CodeMirror selection when source pane is active
    const cm = cmViewRef.current;
    if (shouldPreferSource() && cm) {
      const md = cm.state.doc.toString();
      const { from, to } = cm.state.selection.main;
      const block = findHaimTableBlockAt(md, from, to);
      if (block) {
        setTableEdit({
          mode: 'md',
          block,
          meta: block.meta ?? createEmptyHaimTableRaw().meta,
          grid: block.grid,
        });
        return;
      }
      const empty = createEmptyHaimTableRaw();
      setTableEdit({ mode: 'insert', meta: empty.meta, grid: empty.grid });
      return;
    }

    // TipTap: selected / parent rawMarkdownBlock
    const { selection } = editor.state;
    const tryNode = (
      pos: number,
      node: { type: { name: string }; attrs: Record<string, unknown> } | null,
    ) => {
      if (!node || node.type.name !== 'rawMarkdownBlock') return false;
      if (String(node.attrs.kind || '') !== 'haim-table') return false;
      const parsed = parseHaimTableRawText(String(node.attrs.text || ''));
      if (!parsed) return false;
      setTableEdit({
        mode: 'node',
        pos,
        meta: parsed.meta,
        grid: parsed.grid,
      });
      return true;
    };

    if (selection instanceof NodeSelection) {
      if (tryNode(selection.from, selection.node as never)) return;
    }

    const selNode = selection.$from.nodeAfter ?? selection.$from.nodeBefore;
    const selPos =
      selection.$from.nodeAfter != null
        ? selection.$from.pos
        : selection.$from.pos - (selection.$from.nodeBefore?.nodeSize ?? 0);
    if (selNode && tryNode(selPos, selNode as never)) return;

    for (let d = selection.$from.depth; d > 0; d -= 1) {
      const node = selection.$from.node(d);
      if (tryNode(selection.$from.before(d), node as never)) return;
    }

    // Fallback: first haim-table in doc, or insert new
    const md = editorToVaultMarkdown(editor, metaPrefixRef.current);
    const blocks = findHaimTableBlocks(md);
    if (blocks[0]) {
      const block = blocks[0];
      setTableEdit({
        mode: 'md',
        block,
        meta: block.meta ?? createEmptyHaimTableRaw().meta,
        grid: block.grid,
      });
      return;
    }
    const empty = createEmptyHaimTableRaw();
    setTableEdit({ mode: 'insert', meta: empty.meta, grid: empty.grid });
  }, [editor, shouldPreferSource]);

  const applyHaimTableEdit = useCallback(
    (meta: HaimTableMeta, grid: HaimTableGrid) => {
      if (!editor || !tableEdit) return;
      const text = serializeHaimTableRawText(meta, grid);

      if (tableEdit.mode === 'node') {
        const node = editor.state.doc.nodeAt(tableEdit.pos);
        if (node?.type.name === 'rawMarkdownBlock') {
          editor
            .chain()
            .focus()
            .command(({ tr, dispatch }) => {
              tr.setNodeMarkup(tableEdit.pos, undefined, {
                ...node.attrs,
                text,
                kind: 'haim-table',
              });
              dispatch?.(tr);
              return true;
            })
            .run();
          invalidateMarkdownCache(editor);
          pushEditorMarkdownToCmNow();
        }
      } else if (tableEdit.mode === 'md') {
        const md = editorToVaultMarkdown(editor, metaPrefixRef.current);
        const next = upsertHaimTableBlock(md, tableEdit.block, meta, grid);
        originRef.current = 'external';
        setEditorMarkdown(editor, next, metaPrefixRef, { emitUpdate: false });
        emitVault(next);
        pushEditorMarkdownToCmNow();
        originRef.current = null;
      } else {
        editor
          .chain()
          .focus()
          .insertContent({
            type: 'rawMarkdownBlock',
            attrs: { text, kind: 'haim-table' },
          })
          .run();
        invalidateMarkdownCache(editor);
        pushEditorMarkdownToCmNow();
      }
      setTableEdit(null);
    },
    [editor, tableEdit, emitVault, originRef, pushEditorMarkdownToCmNow],
  );

  const applyHeadingRemap = useCallback(
    (nextMarkdown: string, scope: HeadingRemapScope) => {
      if (!editor) return;
      const range = headingRemapRangeRef.current;
      if (scope === 'selection' && range) {
        if (range.kind === 'cm') {
          const cm = cmViewRef.current;
          const docText =
            cm?.state.doc.toString() ??
            editorToVaultMarkdown(editor, metaPrefixRef.current);
          const spliced = `${docText.slice(0, range.from)}${nextMarkdown}${docText.slice(range.to)}`;
          if (spliced !== docText) {
            originRef.current = 'external';
            setEditorMarkdown(editor, spliced, metaPrefixRef, { emitUpdate: false });
            emitVault(spliced);
            if (cm) replaceCmDocPreservingView(cm, spliced);
            originRef.current = null;
          }
        } else {
          const { from, to } = range;
          editor
            .chain()
            .focus()
            .deleteRange({ from, to })
            .insertContentAt(from, protectCustomMarkdown(nextMarkdown), {
              contentType: 'markdown',
            } as never)
            .run();
          invalidateMarkdownCache(editor);
          pushEditorMarkdownToCmNow();
        }
      } else {
        setEditorMarkdown(editor, nextMarkdown, metaPrefixRef, { emitUpdate: true });
        emitVault(nextMarkdown);
      }
      setHeadingRemapOpen(false);
      setHeadingRemapSelection('');
      headingRemapRangeRef.current = null;
    },
    [editor, emitVault, pushEditorMarkdownToCmNow],
  );

  /**
   * Upload files as wiki images and insert at the selection captured
   * when the upload started (paste / toolbar), not after async wait.
   */
  const handleUploadFiles = useCallback(
    async (files: File[]): Promise<string[]> => {
      if (!onUploadImage || !files.length || !editor) return [];
      if (imageUploadingRef.current || isUploadingEditorImage) return [];

      // Snapshot cursor/selection BEFORE await — paste-time position.
      const cmAtStart = cmViewRef.current;
      const preferSource = preferHaimSourceSurface({
        cm: cmAtStart,
        tipTapFocused: Boolean(editor.isFocused),
        lastAuthor: lastAuthorRef.current,
        effectiveMode,
        showSource,
        showWysiwyg,
      });
      const insertTarget = preferSource && cmAtStart
        ? {
            surface: 'cm' as const,
            from: cmAtStart.state.selection.main.from,
            to: cmAtStart.state.selection.main.to,
          }
        : {
            surface: 'tiptap' as const,
            from: editor.state.selection.from,
            to: editor.state.selection.to,
          };

      imageUploadingRef.current = true;
      setLocalImageUploading(true);
      try {
        const result = await onUploadImage(files);
        const paths = Array.isArray(result)
          ? result.map((p) => String(p || '').trim()).filter(Boolean)
          : typeof result === 'string' && result.trim()
            ? [result.trim()]
            : [];
        if (!paths.length) return [];

        cancelPending();
        bumpHaimScrollSuppressUntil(
          suppressScrollSyncUntilRef,
          HAIM_IMAGE_INSERT_SCROLL_SUPPRESS_MS,
        );
        const markup = `${paths.map((p) => `![[${p}]]`).join('\n\n')}\n\n`;

        if (insertTarget.surface === 'cm') {
          const cm = cmViewRef.current;
          if (!cm) return paths;
          const docLen = cm.state.doc.length;
          const from = Math.max(0, Math.min(insertTarget.from, docLen));
          const to = Math.max(from, Math.min(insertTarget.to, docLen));
          originRef.current = 'external';
          cm.dispatch({
            changes: { from, to, insert: markup },
            selection: EditorSelection.cursor(from + markup.length),
            scrollIntoView: false,
          });
          await yieldToMain();
          pushCmMarkdownToEditorNow();
          originRef.current = null;
        } else {
          originRef.current = 'external';
          const size = editor.state.doc.content.size;
          const from = Math.max(0, Math.min(insertTarget.from, size));
          const to = Math.max(from, Math.min(insertTarget.to, size));
          insertHaimWikiImagesPreservingScroll({
            editor,
            from,
            to,
            images: paths.map((path) => ({ path, alt: path })),
            wysiwygScrollEl: wysiwygScrollRef.current,
          });
          invalidateMarkdownCache(editor);
          // Yield + worker/WASM CM replace so image insert does not stall typing.
          await pushEditorMarkdownToCmNow();
          originRef.current = null;
        }
        return paths;
      } catch {
        // parent alerts
        return [];
      } finally {
        imageUploadingRef.current = false;
        setLocalImageUploading(false);
      }
    },
    [
      onUploadImage,
      editor,
      isUploadingEditorImage,
      cancelPending,
      effectiveMode,
      showSource,
      showWysiwyg,
      originRef,
      lastAuthorRef,
      pushCmMarkdownToEditorNow,
      pushEditorMarkdownToCmNow,
      suppressScrollSyncUntilRef,
    ],
  );

  // Bridge for lightbox annotate save (wiki / stock image node views).
  useEffect(() => {
    if (previewOnly || typeof onUploadImage !== 'function') {
      registerHaimAnnotateUpload(null);
      return () => registerHaimAnnotateUpload(null);
    }
    registerHaimAnnotateUpload(async (files) => {
      const result = await onUploadImage(files);
      return normalizeUploadResult(result);
    });
    return () => registerHaimAnnotateUpload(null);
  }, [onUploadImage, previewOnly]);

  // Bridge for docuhaim:// / HaimLink in-app note open.
  useEffect(() => {
    if (typeof onOpenViewPath !== 'function') {
      registerHaimOpenViewPath(null);
      return () => registerHaimOpenViewPath(null);
    }
    registerHaimOpenViewPath((path) => {
      onOpenViewPath(path);
    });
    return () => registerHaimOpenViewPath(null);
  }, [onOpenViewPath]);

  // Remember last TipTap caret/selection while the editor is focused.
  useEffect(() => {
    if (!editor || previewOnly) return undefined;
    const remember = () => {
      everFocusedRef.current = true;
      const { from, to } = editor.state.selection;
      lastFocusedRangeRef.current = { from, to };
      llmFocusMemoryRef.current = tipTapFocusMemory(editor);
    };
    const onFocus = () => {
      remember();
    };
    const onSelectionUpdate = () => {
      if (!editor.isFocused) return;
      remember();
    };
    editor.on('focus', onFocus);
    editor.on('selectionUpdate', onSelectionUpdate);
    return () => {
      editor.off('focus', onFocus);
      editor.off('selectionUpdate', onSelectionUpdate);
    };
  }, [editor, previewOnly]);

  useEffect(() => {
    everFocusedRef.current = false;
    lastFocusedRangeRef.current = null;
    llmFocusMemoryRef.current = null;
  }, [currentFile?.id]);

  const openUrlLinkModal = useCallback(() => {
    if (!editor || previewOnly) return;
    if (editor.isFocused) {
      everFocusedRef.current = true;
      const { from, to } = editor.state.selection;
      lastFocusedRangeRef.current = { from, to };
    }
    const selected =
      getHaimSelectedPlainText(editor, cmViewRef.current, {
        sourceVisible: true,
      }) || '';
    const href = String(editor.getAttributes('link').href || '').trim();
    setUrlLinkInitialText(selected);
    setUrlLinkInitialUrl(href);
    setUrlLinkOpen(true);
  }, [editor, previewOnly]);

  const openDocuhaimNoteLinkModal = useCallback(() => {
    if (!editor || previewOnly) return;
    if (editor.isFocused) {
      everFocusedRef.current = true;
      const { from, to } = editor.state.selection;
      lastFocusedRangeRef.current = { from, to };
    }
    setDocuhaimLinkInitialText(
      getHaimSelectedPlainText(editor, cmViewRef.current, {
        sourceVisible: true,
      }) || '',
    );
    setDocuhaimLinkOpen(true);
  }, [editor, previewOnly]);

  const insertUrlLink = useCallback(
    ({
      url,
      text,
      placement,
      unset,
    }: {
      url: string;
      text: string;
      placement: HaimInsertPlacement;
      unset?: boolean | undefined;
    }) => {
      if (!editor) return;
      const range = resolveHaimInsertRange(editor, {
        forceAppendAtEnd: placement === 'end',
        lastFocusedRange: lastFocusedRangeRef.current,
        everFocused: everFocusedRef.current,
      });
      if (unset) {
        editor
          .chain()
          .focus()
          .setTextSelection(range)
          .extendMarkRange('link')
          .unsetLink()
          .run();
        return;
      }
      const selected = range.from === range.to
        ? ''
        : editor.state.doc.textBetween(range.from, range.to, ' ').trim();
      if (selected && !text.trim()) {
        editor
          .chain()
          .focus()
          .setTextSelection(range)
          .extendMarkRange('link')
          .setLink({ href: url })
          .run();
        return;
      }
      const label = (text.trim() || selected || url).trim() || url;
      const md = `[${escapeMarkdownLinkLabel(label)}](${url})`;
      editor
        .chain()
        .focus()
        .insertContentAt(range, md, {
          contentType: 'markdown',
        } as never)
        .run();
    },
    [editor],
  );

  const insertDocuhaimNoteLink = useCallback(
    ({
      path,
      text,
      placement,
    }: {
      path: string;
      text: string;
      placement: HaimInsertPlacement;
    }) => {
      if (!editor) return;
      const href = buildDocuhaimHref(path);
      const range = resolveHaimInsertRange(editor, {
        forceAppendAtEnd: placement === 'end',
        lastFocusedRange: lastFocusedRangeRef.current,
        everFocused: everFocusedRef.current,
      });
      const selected = range.from === range.to
        ? ''
        : editor.state.doc.textBetween(range.from, range.to, ' ').trim();
      if (selected && !text.trim()) {
        editor
          .chain()
          .focus()
          .setTextSelection(range)
          .extendMarkRange('link')
          .setLink({ href })
          .run();
        return;
      }
      const label = (text || path.split('/').pop() || path).trim() || path;
      const md = `[${escapeMarkdownLinkLabel(label)}](${href})`;
      editor
        .chain()
        .focus()
        .insertContentAt(range, md, {
          contentType: 'markdown',
        } as never)
        .run();
    },
    [editor],
  );
  const toggleInvisibleChars = useCallback(() => {
    if (!editor) return;
    const cmds = editor.commands as typeof editor.commands & {
      toggleInvisibleCharacters?: () => boolean;
    };
    if (typeof cmds.toggleInvisibleCharacters === 'function') {
      cmds.toggleInvisibleCharacters();
      setInvisibleCharsVisible((v) => !v);
    }
  }, [editor]);

  /**
   * Insert `<pgbr/>` at the active surface caret (CM source or TipTap),
   * then sync so raw shows vault markdown and WYSIWYG shows the break.
   */
  const insertPageBreak = useCallback(() => {
    if (!editor) return;
    const cm = cmViewRef.current;
    if (shouldPreferSource() && cm) {
      const { from, to } = cm.state.selection.main;
      const insertion = '\n\n<pgbr/>\n\n';
      cm.dispatch({
        changes: { from, to, insert: insertion },
        selection: { anchor: from + insertion.length },
        scrollIntoView: true,
      });
      cm.focus();
      pushCmMarkdownToEditorNow();
      return;
    }

    const ok = editor.chain().focus().setPageBreak().run();
    if (ok) {
      invalidateMarkdownCache(editor);
      pushEditorMarkdownToCmNow();
    }
  }, [
    editor,
    shouldPreferSource,
    pushCmMarkdownToEditorNow,
    pushEditorMarkdownToCmNow,
  ]);

  useEffect(() => {
    if (previewOnly || !isSurfaceLive || !editor) return undefined;
    const format = (command: HaimFormatCommand) => {
      runFormatCommand(command);
    };
    const unregister = registerEditorActions({
      'editor-bold': () => format('bold'),
      'editor-italic': () => format('italic'),
      'editor-underline': () => format('underline'),
      'editor-strikeThrough': () => format('strike'),
      'editor-quote': () => format('quote'),
      'editor-unorderedList': () => format('bullet'),
      'editor-orderedList': () => format('ordered'),
      'editor-task': () => format('task'),
      'editor-codeRow': () => format('code'),
      'editor-code': () => format('codeBlock'),
      'editor-link': () => {
        openUrlLinkModal();
      },
      'editor-docuhaim-link': () => {
        openDocuhaimNoteLinkModal();
      },
      'editor-table': () => {
        editor
          .chain()
          .focus()
          .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
          .run();
      },
      'editor-revoke': () => format('undo'),
      'editor-next': () => format('redo'),
      'editor-pgbr': () => insertPageBreak(),
      'editor-export-pdf': () => {
        flush();
        navigateToExportPdf({ paginationMode: 'flow' });
      },
      'editor-export-pdf-pagedjs': () => {
        flush();
        navigateToExportPdf({ paginationMode: 'flow' });
      },
      'editor-convert-all-images-to-wiki': () => {
        onRequestConvertAllImagesToWiki?.();
      },
      'editor-sub': () => format('sub'),
      'editor-sup': () => format('sup'),
      'editor-h1': () => format('h1'),
      'editor-h2': () => format('h2'),
      'editor-h3': () => format('h3'),
      'editor-h4': () => format('h4'),
      'editor-h5': () => format('h5'),
      'editor-h6': () => format('h6'),
      'editor-h7': () => format('h7'),
      'editor-h8': () => format('h8'),
      'editor-h9': () => format('h9'),
      'editor-h10': () => format('h10'),
      'editor-catalog': () => setTocOpen((v) => !v),
      'editor-find-replace': () => openFindRef.current(),
      'editor-invisible-chars': () => toggleInvisibleChars(),
      'editor-mermaid': () => {
        editor
          .chain()
          .focus()
          .insertContent('```mermaid\ngraph TD\n  A-->B\n```\n', {
            contentType: 'markdown',
          } as never)
          .run();
      },
      'editor-katex': () => {
        const cmds = editor.commands as typeof editor.commands & {
          insertBlockMath?: (opts: { latex: string }) => boolean;
        };
        if (typeof cmds.insertBlockMath === 'function') {
          cmds.insertBlockMath({ latex: 'E=mc^2' });
          return;
        }
        editor
          .chain()
          .focus()
          .insertContent(
            '<div data-type="block-math" data-latex="E=mc^2"></div>',
          )
          .run();
      },
      'editor-llm-assist': () => {
        activateLlmAssistOrCaptureSelection(llmAssist);
      },
      'editor-heading-remap': () => openHeadingRemap(),
      'editor-checklist-progress': () => {
        setChecklistProgressOpen(true);
      },
      'editor-image-upload': () => {
        // Advanced Search: open file picker via hidden input is awkward; prompt path
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.multiple = true;
        input.onchange = () => {
          void handleUploadFiles(Array.from(input.files || []));
        };
        input.click();
      },
      'editor-image-clip': () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = () => {
          const file = input.files?.[0];
          if (file) setClipCropFile(file);
        };
        input.click();
      },
      'editor-create-qrcode': () => {
        openQrCodeCreate();
      },
      'editor-create-whiteboard': () => {
        if (typeof onUploadImage !== 'function' || showImageUploadOverlay) return;
        setWhiteboardOpen(true);
      },
      'editor-table-edit': () => openHaimTableFromSelection(),
      'editor-version-history': () => {
        const path = currentFile?.id;
        const storageType = currentFile?.type;
        if (!path || !storageType) return;
        void import('@/utils/versionHistory/openRequest').then(
          ({ openNoteVersionHistory }) => {
            const text =
              typeof value === 'string'
                ? value
                : editor
                  ? editorToVaultMarkdown(editor, metaPrefixRef.current)
                  : '';
            openNoteVersionHistory({
              path,
              storageType,
              currentText: text,
            });
          },
        );
      },
    });
    return unregister;
  }, [
    editor,
    value,
    previewOnly,
    isSurfaceLive,
    flush,
    navigateToExportPdf,
    onRequestConvertAllImagesToWiki,
    llmAssist,
    openHeadingRemap,
    openQrCodeCreate,
    handleUploadFiles,
    openHaimTableFromSelection,
    onUploadImage,
    showImageUploadOverlay,
    insertPageBreak,
    openUrlLinkModal,
    openDocuhaimNoteLinkModal,
    toggleInvisibleChars,
    runFormatCommand,
    currentFile,
  ]);

  useEffect(() => {
    if (!editor || previewOnly) return undefined;
    const storage = editor.storage.haimSlashCommands;
    if (!storage) return undefined;

    storage.getAppActions = (): HaimSlashAppActions => ({
      onUrlLink: openUrlLinkModal,
      onDocuhaimNoteLink: openDocuhaimNoteLinkModal,
      onInsertPageBreak: insertPageBreak,
      onInsertMermaid: () => {
        editor
          .chain()
          .focus()
          .insertContent('```mermaid\ngraph TD\n  A-->B\n```\n', {
            contentType: 'markdown',
          } as never)
          .run();
      },
      onInsertKatex: () => {
        const cmds = editor.commands as typeof editor.commands & {
          insertBlockMath?: (opts: { latex: string }) => boolean;
        };
        if (typeof cmds.insertBlockMath === 'function') {
          cmds.insertBlockMath({ latex: 'E=mc^2' });
          return;
        }
        editor
          .chain()
          .focus()
          .insertContent(
            '<div data-type="block-math" data-latex="E=mc^2"></div>',
          )
          .run();
      },
      onImageLink: () => setImageLinkOpen(true),
      onImageUpload: () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.multiple = true;
        input.onchange = () => {
          void handleUploadFiles(Array.from(input.files || []));
        };
        input.click();
      },
      onImageClip: () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = () => {
          const file = input.files?.[0];
          if (file) setClipCropFile(file);
        };
        input.click();
      },
      onCreateWhiteboard: () => {
        if (typeof onUploadImage !== 'function' || showImageUploadOverlay) return;
        setWhiteboardOpen(true);
      },
      onCreateQrCode: openQrCodeCreate,
      onHeadingRemap: openHeadingRemap,
      onChecklistProgress: () => {
        setChecklistProgressOpen(true);
      },
      onLlmAssist: () => {
        activateLlmAssistOrCaptureSelection(llmAssist);
      },
      onExportPdf: (mode: ExportPdfPaginationMode = 'flow') => {
        flush();
        navigateToExportPdf({ paginationMode: mode });
      },
      onFindReplaceToggle: () => openFindRef.current(),
      onInvisibleCharsToggle: toggleInvisibleChars,
      onTocToggle: () => setTocOpen((v) => !v),
    });

    return () => {
      storage.getAppActions = () => null;
    };
  }, [
    editor,
    previewOnly,
    openUrlLinkModal,
    openDocuhaimNoteLinkModal,
    insertPageBreak,
    handleUploadFiles,
    onUploadImage,
    showImageUploadOverlay,
    openQrCodeCreate,
    openHeadingRemap,
    llmAssist,
    flush,
    navigateToExportPdf,
    toggleInvisibleChars,
  ]);

  useEffect(() => {
    if (!editor || previewOnly) return undefined;
    const onEditRequest = (event: Event) => {
      const ce = event as CustomEvent<HaimTableEditRequestDetail>;
      if (!ce.detail) return;
      openHaimTableEditor(ce.detail);
    };
    const dom = editor.view.dom;
    dom.addEventListener(HAIM_TABLE_EDIT_REQUEST_EVENT, onEditRequest);
    return () =>
      dom.removeEventListener(HAIM_TABLE_EDIT_REQUEST_EVENT, onEditRequest);
  }, [editor, previewOnly, openHaimTableEditor]);

  useEffect(() => {
    onRegisterConvertAllImagesToWiki?.(null);
  }, [onRegisterConvertAllImagesToWiki]);

  useEffect(() => {
    if (!editor || previewOnly || !onUploadImage) return undefined;
    const dom = editor.view.dom;
    const onPaste = (e: ClipboardEvent) => {
      if (imageUploadingRef.current || isUploadingEditorImage) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const imageFiles = e.clipboardData
        ? collectClipboardImageFiles(e.clipboardData)
        : [];
      if (!imageFiles.length) return;
      e.preventDefault();
      e.stopPropagation();
      void handleUploadFiles(imageFiles);
    };
    // Capture so TipTap does not insert clipboard images as base64 first.
    dom.addEventListener('paste', onPaste, true);
    return () => dom.removeEventListener('paste', onPaste, true);
  }, [editor, previewOnly, onUploadImage, handleUploadFiles, isUploadingEditorImage]);

  const providerValue = useMemo(() => ({ editor }), [editor]);

  const vaultMarkdown =
    editor && (headingRemapOpen || checklistProgressOpen)
      ? editorToVaultMarkdown(editor, metaPrefixRef.current)
      : '';

  readSourceTogglesRef.current = () => {
    if (!editor || !showSource) return null;
    const cm = cmViewRef.current;
    if (!cm) return null;
    const preferSource = preferHaimSourceSurface({
      cm,
      tipTapFocused: Boolean(editor.isFocused),
      lastAuthor: lastAuthorRef.current,
      effectiveMode,
      showSource,
      showWysiwyg,
    });
    if (!preferSource) return null;
    return queryHaimSourceFormatState(cm.state);
  };

  if (!editor) {
    return (
      <div
        className="flex h-full min-h-0 flex-1 flex-col items-center justify-center gap-3 bg-white dark:bg-odp-surface"
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <Loader2
          size={18}
          className="animate-spin text-gray-400 dark:text-gray-500"
          aria-hidden
        />
        <div className="text-sm text-gray-500 dark:text-odp-muted">
          Haim Editor 로딩 중…
        </div>
      </div>
    );
  }

  return (
    <EditorContext.Provider value={providerValue}>
      <div
        ref={rootRef}
        className={`haim-editor flex h-full min-h-0 flex-col bg-white dark:bg-odp-surface ${
          theme === 'dark' ? 'haim-editor--dark' : ''
        }`}
      >
        <HaimToolbar
          editor={editor}
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
          previewOnly={previewOnly}
          onInsertPageBreak={insertPageBreak}
          onFormatCommand={runFormatCommand}
          readSourceTogglesRef={readSourceTogglesRef}
          notifySourceTogglesRef={notifySourceTogglesRef}
          scrollSyncEnabled={scrollSyncEnabled}
          onScrollSyncChange={(next) => {
            setScrollSyncEnabled(next);
            saveHaimDoubleScrollSyncEnabled(next);
          }}
          tocOpen={tocOpen}
          onTocOpenChange={setTocOpen}
          {...(onSave ? { onSave } : {})}
          appActions={{
            onExportPdf: (mode: ExportPdfPaginationMode = 'flow') => {
              flush();
              navigateToExportPdf({ paginationMode: mode });
            },
            onLlmAssist: () => activateLlmAssistOrCaptureSelection(llmAssist),
            onHeadingRemap: openHeadingRemap,
            onChecklistProgress: () => {
              setChecklistProgressOpen(true);
            },
            onImageLink: () => setImageLinkOpen(true),
            onUrlLink: openUrlLinkModal,
            onDocuhaimNoteLink: openDocuhaimNoteLinkModal,
            onImageUpload: (files) => {
              void handleUploadFiles(files);
            },
            onImageClip: (file) => setClipCropFile(file),
            imageDisabled:
              typeof onUploadImage !== 'function' || showImageUploadOverlay,
            onCreateQrCode: () => openQrCodeCreate(),
            onCreateWhiteboard: () => setWhiteboardOpen(true),
            onInsertMermaid: () => {
              editor
                .chain()
                .focus()
                .insertContent('```mermaid\ngraph TD\n  A-->B\n```\n', {
                  contentType: 'markdown',
                } as never)
                .run();
            },
            onInsertKatex: () => {
              const cmds = editor.commands as typeof editor.commands & {
                insertBlockMath?: (opts: { latex: string }) => boolean;
              };
              if (typeof cmds.insertBlockMath === 'function') {
                cmds.insertBlockMath({ latex: 'E=mc^2' });
                return;
              }
              editor
                .chain()
                .focus()
                .insertContent(
                  '<div data-type="block-math" data-latex="E=mc^2"></div>',
                )
                .run();
            },
            findReplaceOpen,
            onFindReplaceOpenChange: (open) => openFindRef.current(open),
            invisibleCharsVisible,
            onInvisibleCharsToggle: toggleInvisibleChars,
          }}
        />
        {findReplaceOpen && !previewOnly ? (
          <Suspense fallback={null}>
            <HaimFindReplaceBar
              editor={editor}
              onClose={() => openFindRef.current(false)}
              onQueryState={(state) => {
                const cm = cmViewRef.current;
                if (!showSource || cm == null || !cm.dom.isConnected) return;
                cm.dispatch({
                  effects: setSearchQuery.of(
                    new SearchQuery({
                      search: state.query,
                      caseSensitive: state.caseSensitive,
                      replace: state.replace,
                    }),
                  ),
                });
              }}
            />
          </Suspense>
        ) : null}
        <div className="relative flex min-h-0 flex-1">
          {showImageUploadOverlay ? (
            <div
              className="absolute inset-0 z-20 flex items-center justify-center gap-2 bg-blue-300/40 text-sm text-blue-700 dark:bg-blue-800/50 dark:text-blue-300"
              aria-live="polite"
              aria-busy="true"
            >
              <Loader2 size={16} className="shrink-0 animate-spin" aria-hidden />
              <span>
                이미지 업로드 중…
                {isUploadingEditorImage && uploadPercentLabel > 0
                  ? ` ${uploadPercentLabel}%`
                  : ''}
              </span>
              {typeof onCancelUploadImage === 'function' ? (
                <button
                  type="button"
                  onClick={() => onCancelUploadImage()}
                  className="ml-2 rounded-md border border-blue-600/50 bg-white/80 px-2 py-1 text-xs font-medium text-blue-800 hover:bg-white dark:border-blue-300/40 dark:bg-blue-950/60 dark:text-blue-100 dark:hover:bg-blue-950"
                >
                  취소
                </button>
              ) : null}
            </div>
          ) : null}
          <div
            className={`relative flex min-h-0 min-w-0 flex-1 ${
              stackDouble ? 'flex-col' : ''
            }`}
          >
            {showSource ? (
              <div
                className={`haim-dual-pane min-h-0 shrink-0 ${
                  doublePane
                    ? stackDouble
                      ? 'h-1/2 w-full border-b border-slate-200 dark:border-odp-borderStrong'
                      : 'w-1/2'
                    : 'w-full'
                }`}
              >
                <HaimSourcePane
                  key={`haim-source-${currentFile?.id || 'untitled'}`}
                  initialValue={value || ''}
                  theme={theme}
                  onDocChanged={notifyCmDocChanged}
                  viewRef={cmViewRef}
                  onViewReady={() => {
                    setCmRevision((n) => n + 1);
                    notifySourceTogglesRef.current?.();
                  }}
                  onActivity={() => {
                    notifySourceTogglesRef.current?.();
                    cmSelectionListenersRef.current.forEach((listener) => {
                      listener();
                    });
                  }}
                  noteCoverFoldDocKey={noteCoverFoldDocKey}
                  foldBase64Images={foldBase64Images}
                  getTaskCheckboxKind={() =>
                    resolveDocumentTaskCheckbox(
                      metaPrefixRef.current || value || '',
                    )
                  }
                  {...(onUploadImage && !previewOnly
                    ? {
                        onPasteImages: (files: File[]) => {
                          if (imageUploadingRef.current || isUploadingEditorImage)
                            return;
                          void handleUploadFiles(files);
                        },
                      }
                    : {})}
                />
              </div>
            ) : null}
            {showWysiwyg ? (
              <div
                ref={wysiwygScrollRef}
                className={`haim-dual-pane relative flex min-h-0 flex-col overflow-auto ${
                  doublePane
                    ? stackDouble
                      ? 'h-1/2 w-full flex-1'
                      : 'w-1/2 flex-1'
                    : 'flex-1'
                }`}
                onMouseDown={(event) => {
                  if (previewOnly || !editor || !isSurfaceLive) return;
                  const target = event.target;
                  if (!(target instanceof Element)) return;
                  if (
                    target.closest(
                      '.ProseMirror, button, a, input, textarea, select, [contenteditable="true"], .haim-drag-handle',
                    )
                  ) {
                    return;
                  }
                  event.preventDefault();
                  editor.chain().focus('end').run();
                }}
              >
                {!previewOnly && isSurfaceLive ? (
                  <Suspense fallback={null}>
                    <HaimProseLineNumberGutter
                      editor={editor}
                      scrollRef={wysiwygScrollRef}
                      active
                    />
                    {/* Hotfix: block drag reorder temporarily disabled (selection / chrome click shifts). */}
                    {false ? (
                      <HaimDragHandleLayer
                        editor={editor}
                        onDraggingChange={(dragging) => {
                          blockDragActiveRef.current = dragging;
                          if (dragging) cancelPending();
                        }}
                      />
                    ) : null}
                  </Suspense>
                ) : null}
                <EditorContent editor={editor} className="haim-editor-content min-h-full w-full flex-1" />
                <HaimLinkHoverHint
                  editor={editor}
                  enabled={!previewOnly && isSurfaceLive}
                />
              </div>
            ) : (
              <div className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden>
                <EditorContent editor={editor} />
              </div>
            )}
          </div>
          <HaimTocPanel
            editor={editor}
            open={tocOpen}
            onClose={() => setTocOpen(false)}
            showWysiwyg={showWysiwyg}
            wysiwygScrollRef={wysiwygScrollRef}
            cmViewRef={cmViewRef}
            layout={tocLayout}
          />
          <ChecklistProgressSidebar
            open={checklistProgressOpen}
            onOpenChange={setChecklistProgressOpen}
            markdown={vaultMarkdown}
            onMarkdownChange={(next) => {
              setEditorMarkdown(editor, next, metaPrefixRef, { emitUpdate: true });
            }}
          />
        </div>
      </div>

      <HeadingRemapModal
        isOpen={headingRemapOpen}
        markdown={vaultMarkdown}
        selectedMarkdown={headingRemapSelection}
        onClose={() => {
          setHeadingRemapOpen(false);
          setHeadingRemapSelection('');
          headingRemapRangeRef.current = null;
        }}
        onApply={applyHeadingRemap}
      />
      <ImageLinkModal
        isOpen={imageLinkOpen}
        onClose={() => setImageLinkOpen(false)}
        onConfirm={({ desc, url }) => {
          const alt = desc || url;
          editor
            .chain()
            .focus()
            .insertContent(`![${alt}](${url})\n`, {
              contentType: 'markdown',
            } as never)
            .run();
        }}
      />
      <HaimUrlLinkModal
        isOpen={urlLinkOpen}
        onClose={() => setUrlLinkOpen(false)}
        initialText={urlLinkInitialText}
        initialUrl={urlLinkInitialUrl}
        onConfirm={insertUrlLink}
      />
      <DocuhaimNoteLinkModal
        isOpen={docuhaimLinkOpen}
        onClose={() => setDocuhaimLinkOpen(false)}
        initialText={docuhaimLinkInitialText}
        onConfirm={insertDocuhaimNoteLink}
      />
      <QrCodeCreateModal
        isOpen={qrCodeOpen}
        initialText={qrCodeInitialText}
        onClose={() => {
          setQrCodeOpen(false);
          setQrCodeInitialText('');
        }}
        disabled={
          typeof onUploadImage !== 'function' || showImageUploadOverlay
        }
        onConfirm={async (file) => {
          await handleUploadFiles([file]);
        }}
        onInsertDecodedText={(decodedText) => {
          if (!editor) return;
          editor.chain().focus().insertContent(decodedText).run();
        }}
      />
      <WhiteboardCreateModal
        isOpen={whiteboardOpen}
        onClose={() => setWhiteboardOpen(false)}
        disabled={
          typeof onUploadImage !== 'function' || showImageUploadOverlay
        }
        onConfirm={async (file) => {
          const preview = URL.createObjectURL(file);
          const paths = await handleUploadFiles([file]);
          const wikiPath = paths[0];
          if (!wikiPath) {
            URL.revokeObjectURL(preview);
            return;
          }
          setWhiteboardLightbox({ src: preview, wikiPath });
        }}
      />
      <HaimImageLightbox
        src={whiteboardLightbox?.src ?? null}
        alt={whiteboardLightbox?.wikiPath ?? 'whiteboard'}
        open={Boolean(whiteboardLightbox)}
        onClose={() => {
          if (whiteboardLightbox?.src?.startsWith('blob:')) {
            URL.revokeObjectURL(whiteboardLightbox.src);
          }
          setWhiteboardLightbox(null);
        }}
        onSaveAnnotated={async (mode: HaimImageLightboxSaveMode, file: File) => {
          if (!editor || !whiteboardLightbox) return;
          const newPath = await uploadHaimAnnotatedImage(file);
          const targetPath = whiteboardLightbox.wikiPath;
          if (mode === 'overwrite') {
            let foundPos: number | null = null;
            editor.state.doc.descendants((node, pos) => {
              if (foundPos != null) return false;
              if (
                node.type.name === 'wikiImage' &&
                String(node.attrs.path || '') === targetPath
              ) {
                foundPos = pos;
                return false;
              }
              return undefined;
            });
            if (foundPos != null) {
              const node = editor.state.doc.nodeAt(foundPos);
              editor.view.dispatch(
                editor.state.tr.setNodeMarkup(foundPos, undefined, {
                  ...(node?.attrs || {}),
                  path: newPath,
                  alt: newPath,
                }),
              );
            }
            const preview = URL.createObjectURL(file);
            if (whiteboardLightbox.src.startsWith('blob:')) {
              URL.revokeObjectURL(whiteboardLightbox.src);
            }
            setWhiteboardLightbox({ src: preview, wikiPath: newPath });
            return;
          }
          // saveAs — insert another wiki image after the target
          let foundPos: number | null = null;
          let nodeSize = 1;
          editor.state.doc.descendants((node, pos) => {
            if (foundPos != null) return false;
            if (
              node.type.name === 'wikiImage' &&
              String(node.attrs.path || '') === targetPath
            ) {
              foundPos = pos;
              nodeSize = node.nodeSize;
              return false;
            }
            return undefined;
          });
          const insertAt =
            foundPos != null
              ? foundPos + nodeSize
              : editor.state.doc.content.size;
          editor
            .chain()
            .focus()
            .insertContentAt(insertAt, {
              type: 'wikiImage',
              attrs: {
                path: newPath,
                options: '',
                alt: newPath,
                width: null,
                height: null,
                background: null,
              },
            })
            .run();
        }}
      />
      <ImageClipCropModal
        isOpen={Boolean(clipCropFile)}
        file={clipCropFile}
        onClose={() => setClipCropFile(null)}
        onConfirm={async (file) => {
          setClipCropFile(null);
          await handleUploadFiles([file]);
        }}
      />
      <ConfirmModal
        isOpen={coverExportConfirmOpen}
        title="표지 편집"
        message="표지를 편집하려면 Export PDF 페이지를 열어야 합니다. 계속할까요?"
        confirmLabel="열기"
        cancelLabel="취소"
        onConfirm={() => {
          setCoverExportConfirmOpen(false);
          navigateToExportPdf({ openCoverEdit: true });
        }}
        onCancel={() => setCoverExportConfirmOpen(false)}
      />
      <TableEditModal
        isOpen={Boolean(tableEdit)}
        initialMeta={tableEdit?.meta ?? null}
        initialGrid={
          tableEdit?.grid ?? { rows: [['']], aligns: [null] }
        }
        onClose={() => setTableEdit(null)}
        onSave={applyHaimTableEdit}
      />
      {!previewOnly && isSurfaceLive ? (
        <>
          <PreviewTableContextMenu
            containerRef={rootRef}
            getMarkdown={() =>
              editor
                ? editorToVaultMarkdown(editor, metaPrefixRef.current)
                : valueRef.current || ''
            }
            setMarkdown={(next) => {
              if (!editor) return;
              originRef.current = 'external';
              setEditorMarkdown(editor, next, metaPrefixRef, {
                emitUpdate: false,
              });
              emitVault(next);
              pushEditorMarkdownToCmNow();
              originRef.current = null;
            }}
            onEditTable={openHaimTableFromPreview}
            findPreviewRoot={(container) =>
              container.querySelector('.ProseMirror')
              ?? container.querySelector('.md-editor-preview')
            }
          />
          <HaimTableBoxResizeLayer
            containerRef={rootRef}
            getMarkdown={() =>
              editor
                ? editorToVaultMarkdown(editor, metaPrefixRef.current)
                : valueRef.current || ''
            }
            setMarkdown={(next) => {
              if (!editor) return;
              originRef.current = 'external';
              setEditorMarkdown(editor, next, metaPrefixRef, {
                emitUpdate: false,
              });
              emitVault(next);
              pushEditorMarkdownToCmNow();
              originRef.current = null;
            }}
            enabled={!tableEdit}
          />
        </>
      ) : null}
    </EditorContext.Provider>
  );
}

function joinCheck(prefix: string, _content: string): string {
  return prefix;
}
