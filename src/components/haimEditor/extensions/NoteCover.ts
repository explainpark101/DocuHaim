import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { buildNoteCoverPlaceholderHtml } from '@/utils/noteCoverPlaceholderMarkdownIt';
import NoteCoverView from '@/components/haimEditor/extensions/NoteCoverView';

export type NoteCoverGetPresignedUrl = (
  path: string,
) => Promise<string | null>;

export type NoteCoverOptions = {
  /** Full vault markdown or meta prefix (leading `<!-- note-cover -->`). */
  getMarkdown?: () => string;
  getPresignedUrl?: NoteCoverGetPresignedUrl | null;
};

/**
 * Leading `<!-- note-cover … -->` preview host in WYSIWYG.
 * Vault comment stays in metaPrefix; this node is display-only (empty markdown).
 * Cover UI is a TipTap React node view (not a nested createRoot in PM DOM).
 * @see docs/custom-markdown/note-cover.md
 */
export const NoteCover = Node.create<NoteCoverOptions>({
  name: 'noteCover',
  group: 'block',
  atom: true,
  selectable: true,
  draggable: false,

  addOptions() {
    return {
      getMarkdown: () => '',
      getPresignedUrl: null,
    };
  },

  addStorage() {
    return {
      /** Bumped when vault meta may have new cover JSON without body churn. */
      revision: 0,
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-note-cover-placeholder]',
        priority: 60,
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    // Fallback DOM when node views are unavailable (export / non-React paths).
    return [
      'div',
      mergeAttributes(HTMLAttributes, {
        class:
          'md-note-cover-placeholder md-note-cover-placeholder--pending',
        'data-note-cover-placeholder': '1',
        role: 'button',
        tabindex: '0',
        title: '표지 편집으로 이동',
      }),
      [
        'div',
        {
          class: 'md-note-cover-placeholder__mount',
          'data-note-cover-mount': '1',
        },
      ],
      [
        'span',
        { class: 'md-note-cover-placeholder__fallback' },
        ['span', { class: 'md-note-cover-placeholder__spinner', 'aria-hidden': 'true' }],
        [
          'span',
          { class: 'md-note-cover-placeholder__fallback-text' },
          '표지 불러오는 중…',
        ],
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(NoteCoverView);
  },

  // Cover JSON lives in leading meta comment — do not emit into body.
  renderMarkdown: () => '',
});

/** HTML string for setContent / protect inject. */
export function noteCoverPlaceholderProtectedHtml(): string {
  return `${buildNoteCoverPlaceholderHtml()}\n\n`;
}
