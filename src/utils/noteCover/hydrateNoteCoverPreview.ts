/**
 * Mount CoverSlide into md-editor-rt preview note-cover hosts.
 * Auto-loads when the cover is enabled; re-hydrate when preview DOM is recreated.
 *
 * HaimEditor uses TipTap ReactNodeViewRenderer instead — do not nest createRoot
 * inside ProseMirror-owned DOM (removeChild NotFoundError).
 */
import { createRoot, type Root } from 'react-dom/client';
import { createElement } from 'react';
import NoteCoverPreviewMount from '@/components/noteCover/NoteCoverPreviewMount';
import { parseNoteCover } from '@/utils/noteCover/parse';
import type { NoteCover } from '@/utils/noteCover/types';

type GetPresignedUrl = ((path: string) => Promise<string | null>) | null | undefined;

export type HydrateNoteCoverOptions = {
  /**
   * When true (default), mount CoverSlide into hosts.
   * Set false only to show a pending placeholder without mounting.
   */
  load?: boolean;
};

const roots = new WeakMap<Element, Root>();
/** Strong refs so we can unmount hosts TipTap/md-editor already detached. */
const activeHosts = new Set<Element>();

const FALLBACK_LOAD = '표지 불러오는 중…';
const FALLBACK_EMPTY = '표지';

function unmountHost(mountEl: Element): void {
  const root = roots.get(mountEl);
  activeHosts.delete(mountEl);
  if (!root) return;
  roots.delete(mountEl);
  try {
    root.unmount();
  } catch {
    // Host may already have been cleared by md-editor-rt / ProseMirror.
  }
}

function setFallbackText(
  placeholder: Element | null,
  text: string,
): void {
  if (!placeholder) return;
  const fallback = placeholder.querySelector(
    '.md-note-cover-placeholder__fallback',
  );
  if (!fallback) return;
  const textEl = fallback.querySelector(
    '.md-note-cover-placeholder__fallback-text',
  );
  if (textEl) {
    textEl.textContent = text;
    return;
  }
  // Legacy single-text fallback (no spinner markup yet)
  fallback.textContent = text;
}

function ensurePendingFallbackMarkup(placeholder: Element | null): void {
  if (!placeholder) return;
  let fallback = placeholder.querySelector(
    '.md-note-cover-placeholder__fallback',
  );
  if (!fallback) {
    fallback = document.createElement('span');
    fallback.className = 'md-note-cover-placeholder__fallback';
    placeholder.appendChild(fallback);
  }
  if (fallback.querySelector('.md-note-cover-placeholder__spinner')) return;
  fallback.replaceChildren();
  const spinner = document.createElement('span');
  spinner.className = 'md-note-cover-placeholder__spinner';
  spinner.setAttribute('aria-hidden', 'true');
  const text = document.createElement('span');
  text.className = 'md-note-cover-placeholder__fallback-text';
  text.textContent = FALLBACK_LOAD;
  fallback.append(spinner, text);
}

function setPlaceholderState(
  placeholder: Element | null,
  state: 'pending' | 'ready' | 'empty',
): void {
  if (!placeholder) return;
  placeholder.classList.toggle(
    'md-note-cover-placeholder--pending',
    state === 'pending',
  );
  placeholder.classList.toggle(
    'md-note-cover-placeholder--ready',
    state === 'ready',
  );
  placeholder.classList.toggle(
    'md-note-cover-placeholder--empty',
    state === 'empty',
  );
  if (state === 'pending') {
    ensurePendingFallbackMarkup(placeholder);
    setFallbackText(placeholder, FALLBACK_LOAD);
  } else if (state === 'empty') {
    setFallbackText(placeholder, FALLBACK_EMPTY);
  }
}

function renderIntoHost(
  mountEl: Element,
  cover: NoteCover,
  getPresignedUrl: GetPresignedUrl,
): void {
  if (!mountEl.isConnected) return;
  let root = roots.get(mountEl);
  if (!root) {
    root = createRoot(mountEl);
    roots.set(mountEl, root);
  }
  activeHosts.add(mountEl);
  root.render(
    createElement(NoteCoverPreviewMount, {
      cover,
      getPresignedUrl: getPresignedUrl ?? undefined,
    }),
  );
}

function sweepDetachedHosts(liveHosts: Set<Element>): void {
  for (const prev of [...activeHosts]) {
    if (!liveHosts.has(prev) || !prev.isConnected) {
      unmountHost(prev);
    }
  }
}

/**
 * Hydrate or prepare all `[data-note-cover-mount]` hosts under `root`.
 * Returns how many hosts were mounted (0 when `load` is false).
 */
export function hydrateNoteCoverPreviewsInRoot(
  root: ParentNode | null | undefined,
  markdown: string,
  getPresignedUrl?: GetPresignedUrl,
  options?: HydrateNoteCoverOptions,
): number {
  if (!root || typeof (root as ParentNode).querySelectorAll !== 'function') {
    return 0;
  }

  const load = options?.load !== false;
  const { cover } = parseNoteCover(markdown ?? '');
  const hosts = Array.from(
    (root as ParentNode).querySelectorAll('[data-note-cover-mount]'),
  ).filter((host) => host.isConnected);
  const liveHosts = new Set(hosts);
  sweepDetachedHosts(liveHosts);

  if (!cover?.enabled) {
    for (const host of hosts) {
      unmountHost(host);
      const placeholder = host.closest('[data-note-cover-placeholder]');
      setPlaceholderState(placeholder, 'empty');
    }
    return 0;
  }

  if (!load) {
    for (const host of hosts) {
      unmountHost(host);
      const placeholder = host.closest('[data-note-cover-placeholder]');
      setPlaceholderState(placeholder, 'pending');
    }
    return 0;
  }

  for (const host of hosts) {
    const placeholder = host.closest('[data-note-cover-placeholder]');
    setPlaceholderState(placeholder, 'ready');
    renderIntoHost(host, cover, getPresignedUrl);
  }

  return hosts.length;
}

/** Unmount all cover preview roots under `root`. */
export function teardownNoteCoverPreviewsInRoot(
  root: ParentNode | null | undefined,
): void {
  if (!root || typeof (root as ParentNode).querySelectorAll !== 'function') {
    // Still sweep anything we tracked that is now detached.
    sweepDetachedHosts(new Set());
    return;
  }
  const hosts = Array.from(
    (root as ParentNode).querySelectorAll('[data-note-cover-mount]'),
  );
  for (const host of hosts) {
    unmountHost(host);
  }
  sweepDetachedHosts(new Set());
}
