import { useMemo } from 'react';
import { NodeViewWrapper, type NodeViewProps } from '@tiptap/react';
import NoteCoverPreviewMount from '@/components/noteCover/NoteCoverPreviewMount';
import { parseNoteCover } from '@/utils/noteCover/parse';
import type { NoteCoverOptions } from '@/components/haimEditor/extensions/NoteCover';

type NoteCoverStorage = {
  revision?: number;
};

/**
 * TipTap-owned note-cover preview. Avoids nested createRoot inside ProseMirror DOM
 * (that race caused removeChild NotFoundError on /view open).
 */
export default function NoteCoverView({ editor, selected }: NodeViewProps) {
  const options = editor.extensionManager.extensions.find(
    (ext) => ext.name === 'noteCover',
  )?.options as NoteCoverOptions | undefined;

  const revision =
    (editor.storage as { noteCover?: NoteCoverStorage }).noteCover?.revision ??
    0;

  const markdown = options?.getMarkdown?.() ?? '';
  const { cover } = useMemo(
    () => parseNoteCover(markdown),
    // revision: meta-prefix cover JSON can change without body churn
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional
    [markdown, revision],
  );
  const getPresignedUrl = options?.getPresignedUrl;

  const enabled = Boolean(cover?.enabled);

  return (
    <NodeViewWrapper
      as="div"
      className={`md-note-cover-placeholder ${
        enabled
          ? 'md-note-cover-placeholder--ready'
          : 'md-note-cover-placeholder--empty'
      }${selected ? ' ProseMirror-selectednode' : ''}`}
      data-note-cover-placeholder="1"
      role="button"
      tabIndex={0}
      title="표지 편집으로 이동"
    >
      {enabled && cover ? (
        <div
          className="md-note-cover-placeholder__mount"
          data-note-cover-mount="1"
        >
          <NoteCoverPreviewMount
            cover={cover}
            getPresignedUrl={getPresignedUrl ?? undefined}
          />
        </div>
      ) : (
        <span className="md-note-cover-placeholder__fallback">
          <span className="md-note-cover-placeholder__fallback-text">표지</span>
        </span>
      )}
    </NodeViewWrapper>
  );
}
