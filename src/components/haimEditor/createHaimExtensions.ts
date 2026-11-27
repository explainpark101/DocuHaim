import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { ReactNodeViewRenderer } from '@tiptap/react';
import HaimStockImageView from '@/components/haimEditor/extensions/HaimStockImageView';
import { HaimLink } from '@/components/haimEditor/extensions/HaimLink';
import { HaimMarkdown } from '@/components/haimEditor/extensions/HaimMarkdown';
import { TableKit } from '@tiptap/extension-table';
import { ListKit } from '@tiptap/extension-list';
import { HaimOrderedList } from '@/components/haimEditor/extensions/HaimOrderedList';
import { HaimTaskItem } from '@/components/haimEditor/extensions/HaimTaskItem';
import { HaimTaskList } from '@/components/haimEditor/extensions/HaimTaskList';
import { TextStyleKit } from '@tiptap/extension-text-style';
import {
  CharacterCount,
  Focus,
  Placeholder,
  Selection,
  TrailingNode,
} from '@tiptap/extensions';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import Youtube from '@tiptap/extension-youtube';
import { Audio } from '@tiptap/extension-audio';
import {
  Details,
  DetailsContent,
  DetailsSummary,
} from '@tiptap/extension-details';
import { FindAndReplace } from '@tiptap/extension-find-and-replace';
import { HaimEmoji } from '@/components/haimEditor/extensions/HaimEmoji';
import InvisibleCharacters from '@tiptap/extension-invisible-characters';
import UniqueID from '@tiptap/extension-unique-id';
import {
  TableOfContents,
  getHierarchicalIndexes,
} from '@tiptap/extension-table-of-contents';
import { HaimNodeRange } from '@/components/haimEditor/extensions/HaimNodeRange';
import { PageBreak } from '@/components/haimEditor/extensions/PageBreak';
import { WikiImage } from '@/components/haimEditor/extensions/WikiImage';
import { WikiFigure } from '@/components/haimEditor/extensions/WikiFigure';
import { Figcaption } from '@/components/haimEditor/extensions/Figcaption';
import { NoteCover } from '@/components/haimEditor/extensions/NoteCover';
import { RawMarkdownBlock } from '@/components/haimEditor/extensions/RawMarkdownBlock';
import { DeepHeading } from '@/components/haimEditor/extensions/DeepHeading';
import { HaimHeading } from '@/components/haimEditor/extensions/HaimHeading';
import { HaimSlashCommands } from '@/components/haimEditor/slashCommands/HaimSlashCommands';
import { HaimShiftArrowSelect } from '@/components/haimEditor/extensions/HaimShiftArrowSelect';
import { HaimInsertLineAbove } from '@/components/haimEditor/extensions/HaimInsertLineAbove';
import { HaimMultiCursor } from '@/components/haimEditor/extensions/HaimMultiCursor';
import { HaimSelectionInlineCode } from '@/components/haimEditor/extensions/HaimSelectionInlineCode';
import { MathBlock } from '@/components/haimEditor/extensions/MathBlock';
import {
  HaimBlockMath,
  HaimInlineMath,
} from '@/components/haimEditor/extensions/HaimMath';
import { HaimCodeBlock } from '@/components/haimEditor/extensions/HaimCodeBlock';
import { HaimInlineCode } from '@/components/haimEditor/extensions/HaimInlineCode';
import { HaimParagraph } from '@/components/haimEditor/extensions/HaimParagraph';
import { HaimSourceLine } from '@/components/haimEditor/extensions/HaimSourceLine';
import { HaimTypography } from '@/components/haimEditor/extensions/HaimTypography';
import type { Extensions } from '@tiptap/core';
import type { HaimTypographyRules } from '@/utils/haimTypographySettings';
import { HAIM_TYPOGRAPHY_DEFAULTS } from '@/utils/haimTypographySettings';

export type HaimExtensionProfile = 'note' | 'composer';

export type CreateHaimExtensionsOptions = {
  placeholder?: string;
  /** note = full open-source set; composer = lean chat subset */
  profile?: HaimExtensionProfile;
  /** Leading vault meta prefix for [data-line] vault line offsets. */
  getMetaPrefix?: () => string;
  /**
   * When false, HaimSourceLine skips expensive markdown mapping.
   * Prefer a ref-backed getter (dual + scroll-sync gated from HaimEditor).
   */
  isSourceLineEnabled?: () => boolean;
  /** Typography input-rule enables (live-updatable via setHaimTypographyRules). */
  typographyRules?: HaimTypographyRules;
  /** Vault markdown (or meta prefix) for note-cover JSON in the node view. */
  getNoteCoverMarkdown?: () => string;
  /** Presigned URL resolver for cover background / image layers. */
  getNoteCoverPresignedUrl?:
    | ((path: string) => Promise<string | null>)
    | null;
};

/**
 * TipTap open-source extension set for Haim Editor.
 * Snapshot (Pro) intentionally omitted.
 * @see https://tiptap.dev/docs/editor/extensions/overview?filter=opensource
 */
export function createHaimExtensions(
  options?: CreateHaimExtensionsOptions,
): Extensions {
  const placeholder = options?.placeholder ?? '내용을 입력하세요…';
  const profile = options?.profile ?? 'note';
  const isNote = profile === 'note';
  const getMetaPrefix = options?.getMetaPrefix ?? (() => '');
  const isSourceLineEnabled = options?.isSourceLineEnabled ?? (() => true);
  const typographyRules = options?.typographyRules ?? HAIM_TYPOGRAPHY_DEFAULTS;

  const starterKit = isNote
    ? StarterKit.configure({
        code: false,
        heading: false,
        paragraph: false,
        codeBlock: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        listKeymap: false,
        link: false,
        trailingNode: false,
      })
    : StarterKit.configure({
        code: false,
        heading: false,
        paragraph: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        listKeymap: false,
        link: false,
        trailingNode: false,
      });

  const base: Extensions = [
    starterKit,
    HaimInlineCode,
    HaimHeading.configure({ levels: [1, 2, 3, 4, 5, 6] }),
    HaimParagraph,
    HaimMarkdown,
    HaimSourceLine.configure({
      getMetaPrefix,
      isEnabled: isSourceLineEnabled,
    }),
    HaimLink,
    Image.extend({
      parseHTML() {
        return [
          {
            tag: 'img[src]:not([data-wiki-path])',
          },
        ];
      },
      addNodeView() {
        return ReactNodeViewRenderer(HaimStockImageView);
      },
    }).configure({
      // ![alt](src) is an inline markdown token. A block image inside a
      // paragraph fails UniqueID setNodeMarkup ("Invalid content for node type paragraph").
      inline: true,
      allowBase64: true,
    }),
    ListKit.configure({
      taskItem: false,
      taskList: false,
      orderedList: false,
    }),
    HaimOrderedList,
    HaimTaskItem.configure({ nested: true }),
    HaimTaskList,
    TableKit.configure({
      table: { resizable: isNote },
    }),
    TextStyleKit,
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Highlight.configure({ multicolor: true }),
    ...(isNote ? [HaimCodeBlock] : []),
    Subscript,
    Superscript,
    HaimTypography.configure({ initialRules: typographyRules }),
    Placeholder.configure({
      placeholder,
      // Chat composer: show like a textarea (even when unfocused).
      // Note editor: keep TipTap default (current empty node only).
      ...(isNote ? {} : { showOnlyCurrent: false }),
    }),
    CharacterCount,
    Focus.configure({ className: 'haim-node-focused' }),
    Selection,
    TrailingNode,
    HaimBlockMath,
    HaimInlineMath,
    // DocuHaim custom
    PageBreak,
    WikiImage,
    Figcaption,
    WikiFigure,
    ...(isNote
      ? [
          NoteCover.configure({
            getMarkdown:
              options?.getNoteCoverMarkdown ??
              options?.getMetaPrefix ??
              (() => ''),
            getPresignedUrl: options?.getNoteCoverPresignedUrl ?? null,
          }),
        ]
      : []),
    RawMarkdownBlock,
    DeepHeading,
    MathBlock,
    HaimShiftArrowSelect,
    HaimInsertLineAbove,
    HaimMultiCursor,
    HaimSelectionInlineCode,
    ...(isNote ? [HaimSlashCommands] : []),
  ];

  if (!isNote) {
    return base;
  }

  // Note-only: heavier open-source nodes (DragHandle + Collaboration = lazy UI)
  return [
    ...base,
    Audio,
    Youtube.configure({
      controls: true,
      nocookie: true,
    }),
    Details.configure({ persist: true }),
    DetailsSummary,
    DetailsContent,
    HaimEmoji,
    FindAndReplace,
    InvisibleCharacters.configure({
      injectCSS: true,
      visible: false,
    }),
    UniqueID.configure({
      types: ['heading', 'paragraph'],
    }),
    TableOfContents.configure({
      getIndex: getHierarchicalIndexes,
    }),
    HaimNodeRange,
  ];
}
