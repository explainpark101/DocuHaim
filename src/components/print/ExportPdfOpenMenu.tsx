import { Printer } from 'lucide-react';
import { Tooltip } from 'radix-ui';
import type { ExportPdfPaginationMode } from '@/utils/exportPdf/exportPdfPaginationModeSettings';

type Variant = 'haim' | 'md-toolbar' | 'icon';

type Props = {
  disabled?: boolean;
  onOpen: (mode: ExportPdfPaginationMode) => void;
  variant?: Variant;
};

function triggerClass(variant: Variant): string {
  if (variant === 'haim') {
    return 'inline-flex h-7 w-7 items-center justify-center rounded border border-transparent text-gray-700 hover:bg-gray-100 disabled:opacity-40 dark:text-odp-fg dark:hover:bg-odp-bgSoft';
  }
  if (variant === 'md-toolbar') return 'md-editor-toolbar-item';
  return 'inline-flex shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white p-1.5 text-gray-600 shadow-sm transition hover:bg-gray-50 hover:text-gray-900 disabled:opacity-40 dark:border-odp-borderSoft dark:bg-odp-surface dark:text-odp-muted dark:hover:bg-odp-bgSoft dark:hover:text-odp-fgStrong';
}

/**
 * PDF export entry — opens Export PDF in flow preview (silent WebView PDF on desktop).
 */
export default function ExportPdfOpenMenu({
  disabled = false,
  onOpen,
  variant = 'icon',
}: Props) {
  const iconSize = variant === 'icon' ? 16 : 14;

  return (
    <Tooltip.Provider delayDuration={250} skipDelayDuration={0}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            type="button"
            className={triggerClass(variant)}
            disabled={disabled}
            aria-label="PDF로 내보내기"
            onMouseDown={(event) => {
              if (variant === 'haim') event.preventDefault();
            }}
            onClick={() => onOpen('flow')}
          >
            <Printer
              className={variant === 'md-toolbar' ? 'md-editor-icon' : undefined}
              size={variant === 'md-toolbar' ? 16 : iconSize}
              aria-hidden
            />
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="bottom"
            sideOffset={6}
            className="z-100001 max-w-[min(92vw,280px)] rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-800 shadow dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fg"
          >
            PDF로 내보내기
            <Tooltip.Arrow className="fill-white dark:fill-odp-surface" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
