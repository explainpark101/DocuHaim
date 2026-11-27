/**
 * Export PDF pagination mode (localStorage).
 * Product path is flow-only; `pagedjs` is kept only for legacy localStorage migration.
 */

export type ExportPdfPaginationMode = 'flow' | 'pagedjs';

const LOCAL_STORAGE_KEY = 's3haim_export_pdf_pagination_mode';

/** Default / only supported preview mode. */
export const EXPORT_PDF_PAGINATION_MODE_DEFAULT: ExportPdfPaginationMode = 'flow';

/** Fired on `window` when the preference changes (same tab). */
export const EXPORT_PDF_PAGINATION_MODE_CHANGED_EVENT =
  's3haim-export-pdf-pagination-mode';

export type ExportPdfPaginationModeOption = {
  value: ExportPdfPaginationMode;
  label: string;
  shortLabel: string;
  description: string;
};

/** UI options — flow only (paged.js removed from the product path). */
export const EXPORT_PDF_PAGINATION_MODE_OPTIONS: readonly ExportPdfPaginationModeOption[] =
  [
    {
      value: 'flow',
      label: '흐름 보기',
      shortLabel: '흐름',
      description:
        '문서 흐름으로 미리보고, PDF 저장은 WebView silent print(또는 인쇄 대화상자)를 사용합니다.',
    },
  ] as const;

export function isExportPdfPaginationMode(
  value: unknown,
): value is ExportPdfPaginationMode {
  return value === 'flow' || value === 'pagedjs';
}

export function loadExportPdfPaginationMode(): ExportPdfPaginationMode {
  if (typeof window === 'undefined') return EXPORT_PDF_PAGINATION_MODE_DEFAULT;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw === 'flow') return 'flow';
    // Legacy `pagedjs` (and anything else) → flow.
    if (raw != null) {
      window.localStorage.setItem(
        LOCAL_STORAGE_KEY,
        EXPORT_PDF_PAGINATION_MODE_DEFAULT,
      );
    }
  } catch {
    // ignore
  }
  return EXPORT_PDF_PAGINATION_MODE_DEFAULT;
}

export function saveExportPdfPaginationMode(mode: ExportPdfPaginationMode): void {
  if (typeof window === 'undefined') return;
  const next = mode === 'pagedjs' ? 'flow' : mode;
  if (!isExportPdfPaginationMode(next) || next !== 'flow') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, 'flow');
    window.dispatchEvent(
      new CustomEvent(EXPORT_PDF_PAGINATION_MODE_CHANGED_EVENT, {
        detail: { mode: 'flow' },
      }),
    );
  } catch {
    // ignore
  }
}
