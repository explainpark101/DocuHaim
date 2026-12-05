/**
 * Insert wiki-image nodes without TipTap's default scrollIntoView jump.
 * Captures / restores the WYSIWYG scroller pin around the transaction.
 */

import type { Editor } from '@tiptap/react';
import { Fragment, type Node as PMNode } from '@tiptap/pm/model';
import { TextSelection } from '@tiptap/pm/state';
import {
  HAIM_SCROLL_PIN_RETAIN_FRAMES,
  captureHaimScrollerPin,
  haimMaxScrollTop,
  retainHaimScrollerPin,
} from '@/components/haimEditor/haimDoubleScrollSyncCore';

export type HaimWikiImageInsertAttrs = {
  path: string;
  options?: string;
  alt?: string;
  width?: string | null;
  height?: string | null;
  background?: string | null;
};

/** Extra pin frames while wiki images hydrate (placeholder → real height). */
export const HAIM_IMAGE_INSERT_PIN_EXTRA_FRAMES = 16;

/** Keep scroll sync quiet through upload apply + first image loads. */
export const HAIM_IMAGE_INSERT_SCROLL_SUPPRESS_MS = 900;

export function bumpHaimScrollSuppressUntil(
  ref: { current: number } | undefined,
  ms: number,
): void {
  if (!ref) return;
  ref.current = Math.max(ref.current, Date.now() + ms);
}

/**
 * Insert wikiImage node(s) at a captured TipTap range without scrolling the
 * caret into view (which yanks Dual Pane WYSIWYG to the top on image add).
 */
export function insertHaimWikiImagesPreservingScroll(options: {
  editor: Editor;
  from: number;
  to: number;
  images: readonly HaimWikiImageInsertAttrs[];
  wysiwygScrollEl: HTMLElement | null | undefined;
}): boolean {
  const { editor, images, wysiwygScrollEl } = options;
  const wikiType = editor.schema.nodes.wikiImage;
  if (!wikiType || images.length === 0) return false;

  const pin = wysiwygScrollEl
    ? captureHaimScrollerPin(
        wysiwygScrollEl.scrollTop,
        haimMaxScrollTop(wysiwygScrollEl),
        wysiwygScrollEl.scrollLeft,
      )
    : null;

  const size = editor.state.doc.content.size;
  const from = Math.max(0, Math.min(options.from, size));
  const to = Math.max(from, Math.min(options.to, size));

  const parts: PMNode[] = [];
  const paragraph = editor.schema.nodes.paragraph;
  for (let i = 0; i < images.length; i += 1) {
    const img = images[i];
    if (!img) continue;
    if (i > 0 && paragraph) parts.push(paragraph.create());
    parts.push(
      wikiType.create({
        path: img.path,
        options: img.options ?? '',
        alt: img.alt ?? img.path,
        width: img.width ?? null,
        height: img.height ?? null,
        background: img.background ?? null,
      }),
    );
  }
  // Trailing empty paragraph matches prior `![[…]]\n\n` markup spacing.
  if (paragraph) parts.push(paragraph.create());
  if (parts.length === 0) return false;

  const fragment = Fragment.from(parts);
  let tr = editor.state.tr;
  if (from !== to) tr = tr.delete(from, to);
  const insertAt = Math.min(from, tr.doc.content.size);
  tr = tr.insert(insertAt, fragment);
  const cursor = Math.min(tr.doc.content.size, insertAt + fragment.size);
  try {
    tr = tr.setSelection(TextSelection.near(tr.doc.resolve(cursor)));
  } catch {
    // Selection restore is best-effort.
  }
  // Intentionally omit tr.scrollIntoView() — that was yanking Dual Pane to top.
  editor.view.dispatch(tr);

  if (wysiwygScrollEl && pin) {
    retainHaimScrollerPin(
      wysiwygScrollEl,
      pin,
      HAIM_SCROLL_PIN_RETAIN_FRAMES + HAIM_IMAGE_INSERT_PIN_EXTRA_FRAMES,
    );
  }

  // Restore focus after file picker without scrolling.
  editor.commands.focus(null, { scrollIntoView: false });
  return true;
}
