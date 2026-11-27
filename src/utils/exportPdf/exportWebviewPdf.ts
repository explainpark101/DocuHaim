/**
 * Tauri silent PDF export via Rust `export_webview_pdf` (WebView PrintToPdf / createPDF).
 * Non-Tauri / failure → caller should fall back to `window.print()`.
 */
import { invoke } from '@tauri-apps/api/core';
import { save } from '@tauri-apps/plugin-dialog';
import { isTauriDesktopPlatform } from '@/utils/tauriPlatform';
import {
  getPrintPageMarginsMm,
  getPrintPageSize,
  type PrintPageLayout,
} from '@/utils/printPageLayout';
import { prepareExportPdfBrowserPrint } from '@/utils/exportPdf/prepareExportPdfBrowserPrint';

const MM_PER_IN = 25.4;

export type ExportWebviewPdfResult =
  | { ok: true; path: string }
  | { ok: false; reason: 'cancelled' | 'unsupported' | 'error'; message?: string };

function mmToIn(mm: number): number {
  return Math.max(0, mm) / MM_PER_IN;
}

function suggestPdfFileName(notePath: string | null | undefined): string {
  const raw = String(notePath || 'document').trim() || 'document';
  const base = raw.split(/[/\\]/).pop() || 'document';
  const withoutMd = base.replace(/\.md$/i, '').replace(/[<>:"|?*]/g, '_').trim();
  return `${withoutMd || 'document'}.pdf`;
}

/** True when the desktop shell can attempt silent WebView PDF. */
export function canExportWebviewPdf(): boolean {
  return isTauriDesktopPlatform();
}

/**
 * Prompt for a save path and ask Rust to write the current webview to PDF.
 * Applies the same print-prep (zoom/clip strip) used by `window.print()`.
 */
export async function exportWebviewPdf(options: {
  printLayout: PrintPageLayout;
  notePath?: string | null;
  defaultPath?: string | null;
}): Promise<ExportWebviewPdfResult> {
  if (!canExportWebviewPdf()) {
    return { ok: false, reason: 'unsupported' };
  }

  const page = getPrintPageSize(options.printLayout.pageSizeId);
  const margins = getPrintPageMarginsMm(options.printLayout);
  const suggested = suggestPdfFileName(options.notePath);

  let path: string | null = null;
  try {
    path = await save({
      defaultPath: options.defaultPath || suggested,
      filters: [{ name: 'PDF', extensions: ['pdf'] }],
    });
  } catch (err) {
    return {
      ok: false,
      reason: 'error',
      message: err instanceof Error ? err.message : String(err),
    };
  }
  if (!path) return { ok: false, reason: 'cancelled' };
  if (!/\.pdf$/i.test(path)) path = `${path}.pdf`;

  const restore = prepareExportPdfBrowserPrint();
  // Two frames so print-prep layout settles before WebView2 snapshots print media.
  await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

  try {
    await invoke('export_webview_pdf', {
      args: {
        path,
        pageWidthIn: page.widthMm / MM_PER_IN,
        pageHeightIn: page.heightMm / MM_PER_IN,
        marginTopIn: mmToIn(margins.top),
        marginRightIn: mmToIn(margins.right),
        marginBottomIn: mmToIn(margins.bottom),
        marginLeftIn: mmToIn(margins.left),
        printBackgrounds: true,
      },
      windowLabel: null,
    });
    return { ok: true, path };
  } catch (err) {
    return {
      ok: false,
      reason: 'error',
      message: err instanceof Error ? err.message : String(err),
    };
  } finally {
    restore();
  }
}

/** Browser print dialog fallback (also used when silent PDF fails). */
export function fallbackBrowserPrint(): void {
  const restore = prepareExportPdfBrowserPrint();
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    restore();
  };
  window.addEventListener('afterprint', finish, { once: true });
  window.setTimeout(finish, 5000);
  window.print();
}
