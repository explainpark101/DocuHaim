type StyleSnapshot = {
  el: HTMLElement;
  style: string | null;
};

const PREP_CLASS = 'export-pdf-printing';
const PREP_SELECTORS =
  '.export-pdf-layout, .export-pdf-page, .export-pdf-preview-scroll, .export-pdf-zoom-clip, .export-pdf-cover-stack';

const STRIP_PROPS = [
  'height',
  'max-height',
  'min-height',
  'zoom',
  'overflow',
  'overflow-x',
  'overflow-y',
] as const;

let prepDepth = 0;
let snapshots: StyleSnapshot[] = [];

function stripInlineLayout(el: HTMLElement, seen: Set<HTMLElement>): void {
  if (seen.has(el)) return;
  seen.add(el);
  snapshots.push({ el, style: el.getAttribute('style') });
  for (const prop of STRIP_PROPS) {
    el.style.removeProperty(prop);
  }
  const position = getComputedStyle(el).position;
  if (position === 'absolute' || position === 'fixed') {
    // Pane hosts use absolute inset-0; print needs normal document flow.
    el.style.setProperty('position', 'static');
  }
}

function applyPrep(): void {
  if (prepDepth === 0) {
    snapshots = [];
    document.documentElement.classList.add(PREP_CLASS);
    const seen = new Set<HTMLElement>();

    for (const el of document.querySelectorAll<HTMLElement>(PREP_SELECTORS)) {
      stripInlineLayout(el, seen);
    }

    // Unlock AppLayout / workspace overflow ancestors that clip print to the viewport.
    const start =
      document.querySelector<HTMLElement>('.export-pdf-page') ??
      document.querySelector<HTMLElement>('[data-export-pdf-pages]');
    let el: HTMLElement | null = start;
    while (el && el !== document.documentElement) {
      stripInlineLayout(el, seen);
      if (el.id === 'root') break;
      el = el.parentElement;
    }
  }
  prepDepth += 1;
}

function releasePrep(): void {
  if (prepDepth <= 0) return;
  prepDepth -= 1;
  if (prepDepth > 0) return;

  document.documentElement.classList.remove(PREP_CLASS);
  for (const { el, style } of snapshots) {
    if (!el.isConnected) continue;
    if (style == null) el.removeAttribute('style');
    else el.setAttribute('style', style);
  }
  snapshots = [];
}

/**
 * Strip preview-only zoom/clip inline styles before the browser print layout pass.
 * Also clears ancestor overflow/height/absolute hosts so the full document prints.
 * Returns a restore function (idempotent).
 */
export function prepareExportPdfBrowserPrint(): () => void {
  applyPrep();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    releasePrep();
  };
}

/** Register global beforeprint/afterprint prep while Export PDF is mounted. */
export function mountExportPdfBrowserPrintPrep(): () => void {
  let restore: (() => void) | null = null;
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

  const clearFallback = () => {
    if (fallbackTimer != null) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
  };

  const onBeforePrint = () => {
    clearFallback();
    restore?.();
    restore = prepareExportPdfBrowserPrint();
    fallbackTimer = setTimeout(() => {
      restore?.();
      restore = null;
    }, 5000);
  };

  const onAfterPrint = () => {
    clearFallback();
    restore?.();
    restore = null;
  };

  window.addEventListener('beforeprint', onBeforePrint);
  window.addEventListener('afterprint', onAfterPrint);
  return () => {
    clearFallback();
    restore?.();
    restore = null;
    window.removeEventListener('beforeprint', onBeforePrint);
    window.removeEventListener('afterprint', onAfterPrint);
    releasePrep();
    document.documentElement.classList.remove(PREP_CLASS);
  };
}
