/**
 * Line-based scroll sync between Haim source (CM) and WYSIWYG panes.
 *
 * Uses [data-line] markers on TipTap top-level blocks (see HaimSourceLine).
 * Scroll direction picks the viewport edge used as the sync anchor:
 * - scrolling down → newly appearing content at the bottom
 * - scrolling up   → newly appearing content at the top
 *
 * Perf contract (dual pane):
 * - Scroll path: rAF-coalesce + warm marker cache only (no full remasure).
 * - Layout path (RO / images): invalidate cache; defer remasure+resync until
 *   scrollend when scrolling / typing / content-sync suppress is active
 *   (modern-web-guidance: defer-work-until-scroll-ends). Wheel often leaves
 *   both panes unfocused — scrollingActive is required, not focus alone.
 * - Scroll frames keep a stale marker cache (no ratio flip mid-image-load).
 * - Layout resync never writes scrollTop on the focused pane; deadband skips
 *   tiny nudges that re-enter the scroll loop (tall images).
 * - A user scroll still moves the other pane when that pane has focus.
 * - Programmatic follower writes are echo-tagged; driver lock until scrollend
 *   blocks the follower from reverse-driving.
 */

import { useEffect, useRef } from 'react';
import type { EditorView } from '@codemirror/view';
import {
  HAIM_SCROLL_ECHO_TTL_MS,
  HAIM_SCROLL_IMAGE_RETRY_MS,
  alignStackToMeasuredTop,
  bindScrollEnd,
  classifyHaimPaneScroll,
  estimateBlockMarkerStack,
  haimAnchorY,
  haimMarkerLineEnd0,
  haimMarkersContentBottom,
  haimMaxScrollTop,
  haimProportionalScrollTop,
  isHaimScrollerPinActive,
  mapHaimCmYToWysiwygContentY,
  mapHaimWysiwygYToCmContentY,
  markersForScrollFrame,
  planHaimFollowerScrollTop,
  resolveHaimScrollDir,
  shouldAcceptHaimScrollDriver,
  shouldApplyHaimLayoutFollowerWrite,
  shouldDeferScrollLayoutResync,
  shouldWriteFollowerScroll,
  type HaimDataLineMarker,
  type HaimEstimatedBlock,
  type HaimScrollDir,
  type HaimScrollEcho,
  type HaimScrollSyncSource,
} from '@/components/haimEditor/haimDoubleScrollSyncCore';

type Options = {
  enabled: boolean;
  /** TipTap / WYSIWYG scroll container (overflow:auto). */
  wysiwygScrollRef: React.RefObject<HTMLElement | null>;
  /** CodeMirror EditorView ref (uses .scrollDOM). */
  cmViewRef: React.MutableRefObject<EditorView | null>;
  /**
   * Bump when the CM EditorView is created or destroyed so listeners
   * re-bind to the live scrollDOM (SourcePane remounts without toggling enabled).
   */
  cmRevision?: number;
  /**
   * Ignore scroll/layout-driven sync until this timestamp (ms since epoch).
   * Set by dual content sync around doc replaces.
   */
  suppressScrollSyncUntilRef?: React.MutableRefObject<number>;
  /** Source-line index. Scroll frames never query the DOM for this. */
  readSourceLineEntries?: () => ReadonlyArray<{
    line0: number;
    blockNewlines: number;
    pos: number;
  }>;
  /** nodeDOM for a top-level block. Used on scrollend only. */
  blockElementAt?: (pos: number) => HTMLElement | null;
};

type SyncSource = HaimScrollSyncSource;
type ScrollDir = HaimScrollDir;
type DataLineMarker = HaimDataLineMarker;

function cmScroller(view: EditorView | null): HTMLElement | null {
  if (!view) return null;
  return view.scrollDOM ?? null;
}

function offsetTopWithinScroller(
  el: HTMLElement,
  scroller: HTMLElement,
  scrollerRect?: DOMRect,
  scrollTop?: number,
): number {
  const elRect = el.getBoundingClientRect();
  const sRect = scrollerRect ?? scroller.getBoundingClientRect();
  const top = scrollTop ?? scroller.scrollTop;
  return elRect.top - sRect.top + top;
}

function setScrollerTop(scroller: HTMLElement, top: number): void {
  const max = haimMaxScrollTop(scroller);
  const next = Math.max(0, Math.min(max, top));
  if (Math.abs(scroller.scrollTop - next) < 0.5) return;
  scroller.scrollTop = next;
  if (Math.abs(scroller.scrollTop - next) > 1) {
    scroller.scrollTo(0, next);
  }
}

function cmContentBottom(view: EditorView): number {
  const last = view.state.doc.line(view.state.doc.lines);
  const block = view.lineBlockAt(last.from);
  return block.top + block.height;
}

function cmLineTop(view: EditorView, line0: number): number {
  const lineNumber = Math.min(
    Math.max(1, line0 + 1),
    view.state.doc.lines,
  );
  return view.lineBlockAt(view.state.doc.line(lineNumber).from).top;
}

function cmLineBottom(view: EditorView, line0: number): number {
  const lineNumber = Math.min(
    Math.max(1, line0 + 1),
    view.state.doc.lines,
  );
  const block = view.lineBlockAt(view.state.doc.line(lineNumber).from);
  return block.top + block.height;
}

/**
 * Interpolate between neighboring data-line markers so tall images / long
 * fences (one WYSIWYG box, many CM lines) stay invertible both ways.
 */
function mapCmYToWysiwygContentY(
  view: EditorView,
  markers: DataLineMarker[],
  cmY: number,
): number | null {
  const lineBlock = view.lineBlockAtHeight(cmY);
  const line0 = view.state.doc.lineAt(lineBlock.from).number - 1;
  return mapHaimCmYToWysiwygContentY({
    markers,
    cmY,
    cmLine0AtY: line0,
    cmLineTop: (l0) => cmLineTop(view, l0),
    cmLineBottom: (l0) => cmLineBottom(view, l0),
  });
}

function mapWysiwygYToCmContentY(
  view: EditorView,
  markers: DataLineMarker[],
  wysiwygY: number,
): number | null {
  return mapHaimWysiwygYToCmContentY({
    markers,
    wysiwygY,
    cmLineTop: (l0) => cmLineTop(view, l0),
    cmLineBottom: (l0) => cmLineBottom(view, l0),
  });
}

function isImageEventTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLImageElement;
}

function isWysiwygFocused(wysiwyg: HTMLElement): boolean {
  const ae = document.activeElement;
  return ae instanceof Node && wysiwyg.contains(ae);
}

function isCmFocused(view: EditorView): boolean {
  return view.hasFocus;
}

function isScrollSyncSuppressed(
  untilRef: React.MutableRefObject<number> | undefined,
): boolean {
  if (!untilRef) return false;
  return Date.now() < untilRef.current;
}

export function useHaimDoubleScrollSync({
  enabled,
  wysiwygScrollRef,
  cmViewRef,
  cmRevision = 0,
  suppressScrollSyncUntilRef,
  readSourceLineEntries,
  blockElementAt,
}: Options): void {
  const readEntriesRef = useRef(readSourceLineEntries);
  const blockElementAtRef = useRef(blockElementAt);
  readEntriesRef.current = readSourceLineEntries;
  blockElementAtRef.current = blockElementAt;

  useEffect(() => {
    if (!enabled) return undefined;

    let disposed = false;
    let detach: (() => void) | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let attachedWysiwyg: HTMLElement | null = null;
    let attachedCm: HTMLElement | null = null;
    let cmSyncRaf = 0;
    let wysiwygSyncRaf = 0;
    let lastCmTop = 0;
    let lastWysiwygTop = 0;
    let lastDir: ScrollDir = 'up';
    let lastDriver: Exclude<SyncSource, 'none'> = 'cm';
    /** User-gesture driver; follower cannot steal until scrollend. */
    let lockedDriver: Exclude<SyncSource, 'none'> | null = null;
    /** True between a scroll event and scrollend (either pane). */
    let scrollingActive = false;
    let imageRetryTimers: ReturnType<typeof setTimeout>[] = [];
    let resizeObserver: ResizeObserver | null = null;
    /** Cached [data-line] geometry — invalidated on layout/image/content changes. */
    let markerCache: DataLineMarker[] | null = null;
    let markerGeneration = 0;
    let cacheGeneration = -1;
    let imageResyncCoalesceRaf = 0;
    /** Layout dirty while typing/scroll/suppress — flush on scrollend / idle. */
    let layoutDirty = false;
    let unbindScrollEnds: (() => void) | null = null;
    /** True while applying a follower write (sync scroll listeners re-enter). */
    let applying = false;
    let cmEcho: HaimScrollEcho | null = null;
    let wysiwygEcho: HaimScrollEcho | null = null;
    let cmEchoTimer: ReturnType<typeof setTimeout> | null = null;
    let wysiwygEchoTimer: ReturnType<typeof setTimeout> | null = null;
    /** Release driver lock after scrollend + echo window (follower settle). */
    let unlockDriverTimer: ReturnType<typeof setTimeout> | null = null;

    const invalidateMarkerCache = () => {
      markerGeneration += 1;
      markerCache = null;
      cacheGeneration = -1;
    };

    const measureMarkers = (wysiwyg: HTMLElement): DataLineMarker[] => {
      const entries = readEntriesRef.current?.() ?? [];
      if (entries.length === 0) return [];
      const parsed = Number.parseFloat(getComputedStyle(wysiwyg).lineHeight);
      const lineHeight = Number.isFinite(parsed) && parsed > 0 ? parsed : 24;
      const blocks: HaimEstimatedBlock[] = entries.map((entry) => ({
        line0: entry.line0,
        blockNewlines: entry.blockNewlines,
      }));
      const estimated = estimateBlockMarkerStack({ blocks, lineHeight });
      const scrollTop = wysiwyg.scrollTop;
      const overscan = wysiwyg.clientHeight;
      const viewTop = scrollTop - overscan;
      const viewBottom = scrollTop + overscan * 2;
      const measuredHeights = new Map<number, number>();
      let anchorIndex = -1;
      let anchorTop = 0;
      for (let i = 0; i < estimated.length; i += 1) {
        const row = estimated[i];
        const entry = entries[i];
        if (!row || !entry) continue;
        if (row.top + row.height < viewTop || row.top > viewBottom) continue;
        const el = blockElementAtRef.current?.(entry.pos) ?? null;
        if (!el) continue;
        const top = offsetTopWithinScroller(el, wysiwyg);
        measuredHeights.set(i, Math.max(1, el.offsetHeight));
        if (anchorIndex < 0) {
          anchorIndex = i;
          anchorTop = top;
        }
      }
      const stacked = estimateBlockMarkerStack({
        blocks,
        lineHeight,
        measuredHeightByIndex: measuredHeights,
      });
      if (anchorIndex >= 0) {
        alignStackToMeasuredTop({
          markers: stacked,
          index: anchorIndex,
          measuredTop: anchorTop,
        });
      }
      return stacked.map((row, index) => {
        const entry = entries[index];
        const blockNewlines = entry?.blockNewlines ?? 0;
        return {
          line0: row.line0,
          lineEnd0: haimMarkerLineEnd0(row.line0, blockNewlines),
          top: row.top,
          height: row.height,
          el: wysiwyg,
        };
      });
    };

    const rememberMarkers = (wysiwyg: HTMLElement): DataLineMarker[] => {
      const measured = measureMarkers(wysiwyg);
      markerCache = measured;
      cacheGeneration = markerGeneration;
      return measured;
    };

    /**
     * Scroll rAF: last measured stack (stale OK). Ratio only when never measured.
     * Dirty generation from image/RO must not flip mapping mid-gesture.
     */
    const getMarkers = (_wysiwyg: HTMLElement): DataLineMarker[] | null => {
      const cached = markersForScrollFrame(
        markerCache,
        cacheGeneration,
        markerGeneration,
        { allowStale: true },
      );
      if (!cached) return null;
      return cached as DataLineMarker[];
    };

    const clearRetry = () => {
      if (retryTimer != null) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
    };

    const clearImageRetries = () => {
      for (const t of imageRetryTimers) clearTimeout(t);
      imageRetryTimers = [];
    };

    const clearEchoTimers = () => {
      if (cmEchoTimer != null) {
        clearTimeout(cmEchoTimer);
        cmEchoTimer = null;
      }
      if (wysiwygEchoTimer != null) {
        clearTimeout(wysiwygEchoTimer);
        wysiwygEchoTimer = null;
      }
      if (unlockDriverTimer != null) {
        clearTimeout(unlockDriverTimer);
        unlockDriverTimer = null;
      }
    };

    const scheduleUnlockDriver = () => {
      if (unlockDriverTimer != null) clearTimeout(unlockDriverTimer);
      unlockDriverTimer = setTimeout(() => {
        unlockDriverTimer = null;
        lockedDriver = null;
      }, HAIM_SCROLL_ECHO_TTL_MS);
    };

    const armEcho = (pane: Exclude<SyncSource, 'none'>, top: number) => {
      const echo: HaimScrollEcho = { top, armedAt: Date.now() };
      if (pane === 'cm') {
        cmEcho = echo;
        if (cmEchoTimer != null) clearTimeout(cmEchoTimer);
        cmEchoTimer = setTimeout(() => {
          cmEchoTimer = null;
          if (cmEcho === echo) cmEcho = null;
        }, HAIM_SCROLL_ECHO_TTL_MS);
        return;
      }
      wysiwygEcho = echo;
      if (wysiwygEchoTimer != null) clearTimeout(wysiwygEchoTimer);
      wysiwygEchoTimer = setTimeout(() => {
        wysiwygEchoTimer = null;
        if (wysiwygEcho === echo) wysiwygEcho = null;
      }, HAIM_SCROLL_ECHO_TTL_MS);
    };

    const writeFollower = (
      pane: Exclude<SyncSource, 'none'>,
      scroller: HTMLElement,
      top: number,
      options?: { layout?: boolean },
    ) => {
      // A doc replace is re-pinning this scroller. A layout resync in the
      // same frames would pull bottom overscroll back up to the caret.
      if (isHaimScrollerPinActive(scroller)) return;
      const max = haimMaxScrollTop(scroller);
      const next = Math.max(0, Math.min(max, top));
      if (Math.abs(scroller.scrollTop - next) < 0.5) return;
      if (
        options?.layout &&
        !shouldApplyHaimLayoutFollowerWrite({
          currentTop: scroller.scrollTop,
          nextTop: next,
        })
      ) {
        return;
      }
      // Arm before the write so a synchronous scroll listener sees the echo.
      armEcho(pane, next);
      setScrollerTop(scroller, next);
      const actual = scroller.scrollTop;
      if (Math.abs(actual - next) > 0.5) armEcho(pane, actual);
    };

    const readDeferFlags = () => {
      const view = cmViewRef.current;
      const wysiwyg = wysiwygScrollRef.current;
      return {
        suppressed: isScrollSyncSuppressed(suppressScrollSyncUntilRef),
        tipTapFocused: Boolean(wysiwyg && isWysiwygFocused(wysiwyg)),
        cmFocused: Boolean(view && isCmFocused(view)),
        scrolling: scrollingActive,
      };
    };

    /** CM scrolled → drive WYSIWYG (marker-pair interpolation + padding overscroll). */
    const syncWysiwygFromCm = (
      dir: ScrollDir,
      userGesture: boolean,
      layout = false,
    ) => {
      const view = cmViewRef.current;
      const wysiwyg = wysiwygScrollRef.current;
      if (!view || !wysiwyg) return;
      if (
        !shouldWriteFollowerScroll({
          userGesture,
          followerFocused: isWysiwygFocused(wysiwyg),
        })
      ) {
        return;
      }

      const scrollDom = view.scrollDOM;
      const markers = getMarkers(wysiwyg);
      const writeOpts = layout ? { layout: true } : undefined;
      if (!markers) {
        writeFollower(
          'wysiwyg',
          wysiwyg,
          haimProportionalScrollTop(
            scrollDom.scrollTop,
            haimMaxScrollTop(scrollDom),
            haimMaxScrollTop(wysiwyg),
          ),
          writeOpts,
        );
        lastWysiwygTop = wysiwyg.scrollTop;
        return;
      }
      const wysiwygBottom = haimMarkersContentBottom(markers);
      const anchorY = haimAnchorY(scrollDom, dir);
      const top = planHaimFollowerScrollTop({
        dir,
        driverScrollTop: scrollDom.scrollTop,
        driverClientHeight: scrollDom.clientHeight,
        driverContentBottom: cmContentBottom(view),
        driverMaxScroll: haimMaxScrollTop(scrollDom),
        followerClientHeight: wysiwyg.clientHeight,
        followerContentBottom: wysiwygBottom,
        followerMaxScroll: haimMaxScrollTop(wysiwyg),
        mappedContentY: mapCmYToWysiwygContentY(view, markers, anchorY),
      });
      if (top == null) return;
      writeFollower('wysiwyg', wysiwyg, top, writeOpts);
      lastWysiwygTop = wysiwyg.scrollTop;
    };

    /** WYSIWYG scrolled → drive CM (marker-pair interpolation + padding overscroll). */
    const syncCmFromWysiwyg = (
      dir: ScrollDir,
      userGesture: boolean,
      layout = false,
    ) => {
      const view = cmViewRef.current;
      const wysiwyg = wysiwygScrollRef.current;
      if (!view || !wysiwyg) return;
      if (
        !shouldWriteFollowerScroll({
          userGesture,
          followerFocused: isCmFocused(view),
        })
      ) {
        return;
      }

      const scrollDom = view.scrollDOM;
      const markers = getMarkers(wysiwyg);
      const writeOpts = layout ? { layout: true } : undefined;
      if (!markers) {
        writeFollower(
          'cm',
          scrollDom,
          haimProportionalScrollTop(
            wysiwyg.scrollTop,
            haimMaxScrollTop(wysiwyg),
            haimMaxScrollTop(scrollDom),
          ),
          writeOpts,
        );
        lastCmTop = scrollDom.scrollTop;
        return;
      }
      const wysiwygBottom = haimMarkersContentBottom(markers);
      const anchorY = haimAnchorY(wysiwyg, dir);
      const top = planHaimFollowerScrollTop({
        dir,
        driverScrollTop: wysiwyg.scrollTop,
        driverClientHeight: wysiwyg.clientHeight,
        driverContentBottom: wysiwygBottom,
        driverMaxScroll: haimMaxScrollTop(wysiwyg),
        followerClientHeight: scrollDom.clientHeight,
        followerContentBottom: cmContentBottom(view),
        followerMaxScroll: haimMaxScrollTop(scrollDom),
        mappedContentY: mapWysiwygYToCmContentY(view, markers, anchorY),
      });
      if (top == null) return;
      writeFollower('cm', scrollDom, top, writeOpts);
      lastCmTop = scrollDom.scrollTop;
    };

    const applyDriverSync = (
      driver: Exclude<SyncSource, 'none'>,
      dir: ScrollDir,
      userGesture: boolean,
      layout = false,
    ) => {
      if (disposed || applying) return;
      if (isScrollSyncSuppressed(suppressScrollSyncUntilRef)) return;
      applying = true;
      try {
        if (driver === 'cm') syncWysiwygFromCm(dir, userGesture, layout);
        else syncCmFromWysiwyg(dir, userGesture, layout);
      } finally {
        applying = false;
      }
    };

    /** After images settle, re-align using the last active driver + direction. */
    const resyncAfterLayout = () => {
      if (disposed || applying) return;
      if (shouldDeferScrollLayoutResync(readDeferFlags())) return;
      applyDriverSync(lastDriver, lastDir, false, true);
    };

    /**
     * Coalesce RO / image-load storms into one rAF, then a short retry chain.
     * Call only when not deferred (typing / content-sync suppress).
     */
    const runLayoutResyncChain = () => {
      if (disposed) return;
      if (shouldDeferScrollLayoutResync(readDeferFlags())) return;
      layoutDirty = false;
      if (imageResyncCoalesceRaf) return;
      imageResyncCoalesceRaf = requestAnimationFrame(() => {
        imageResyncCoalesceRaf = 0;
        if (disposed) return;
        if (shouldDeferScrollLayoutResync(readDeferFlags())) {
          layoutDirty = true;
          return;
        }
        clearImageRetries();
        for (const ms of HAIM_SCROLL_IMAGE_RETRY_MS) {
          imageRetryTimers.push(
            setTimeout(() => {
              const wysiwyg = wysiwygScrollRef.current;
              if (wysiwyg) rememberMarkers(wysiwyg);
              resyncAfterLayout();
            }, ms),
          );
        }
      });
    };

    /**
     * Always invalidate markers on layout change. While typing/suppress, only
     * mark dirty — remasure happens on next scroll or scrollend flush.
     */
    const scheduleImageResync = () => {
      if (disposed) return;
      layoutDirty = true;
      invalidateMarkerCache();
      if (shouldDeferScrollLayoutResync(readDeferFlags())) return;
      runLayoutResyncChain();
    };

    /**
     * Flush deferred layout once scrolling rests. Keep driver lock through the
     * echo window so follower settle (image height) cannot reverse-drive.
     */
    const flushDeferredLayout = () => {
      scrollingActive = false;
      scheduleUnlockDriver();
      if (disposed || !layoutDirty) return;
      if (shouldDeferScrollLayoutResync(readDeferFlags())) return;
      runLayoutResyncChain();
    };

    const onCmScroll = () => {
      if (disposed) return;
      const view = cmViewRef.current;
      if (!view) return;
      scrollingActive = true;
      const top = view.scrollDOM.scrollTop;
      const kind = classifyHaimPaneScroll({
        top,
        echo: cmEcho,
        now: Date.now(),
      });
      const dir = resolveHaimScrollDir(lastCmTop, top, lastDir);
      lastCmTop = top;
      // Keep echo armed for the full TTL so settle / scrollTo echoes do not
      // reverse-drive (tall fences / images amplify a misclassify into a shake).
      if (kind === 'echo') return;
      cmEcho = null;
      if (isScrollSyncSuppressed(suppressScrollSyncUntilRef)) return;
      if (!shouldAcceptHaimScrollDriver({ pane: 'cm', lockedDriver })) {
        return;
      }
      lastDir = dir;
      lastDriver = 'cm';
      lockedDriver = 'cm';
      if (unlockDriverTimer != null) {
        clearTimeout(unlockDriverTimer);
        unlockDriverTimer = null;
      }
      applyDriverSync('cm', dir, true);
    };

    const onWysiwygScroll = () => {
      if (disposed) return;
      const wysiwyg = wysiwygScrollRef.current;
      if (!wysiwyg) return;
      scrollingActive = true;
      const top = wysiwyg.scrollTop;
      const kind = classifyHaimPaneScroll({
        top,
        echo: wysiwygEcho,
        now: Date.now(),
      });
      const dir = resolveHaimScrollDir(lastWysiwygTop, top, lastDir);
      lastWysiwygTop = top;
      if (kind === 'echo') return;
      wysiwygEcho = null;
      if (isScrollSyncSuppressed(suppressScrollSyncUntilRef)) return;
      if (!shouldAcceptHaimScrollDriver({ pane: 'wysiwyg', lockedDriver })) {
        return;
      }
      lastDir = dir;
      lastDriver = 'wysiwyg';
      lockedDriver = 'wysiwyg';
      if (unlockDriverTimer != null) {
        clearTimeout(unlockDriverTimer);
        unlockDriverTimer = null;
      }
      applyDriverSync('wysiwyg', dir, true);
    };

    const requestCmSync = () => {
      if (disposed) return;
      if (cmSyncRaf) return;
      cmSyncRaf = requestAnimationFrame(() => {
        cmSyncRaf = 0;
        onCmScroll();
      });
    };

    const requestWysiwygSync = () => {
      if (disposed) return;
      if (wysiwygSyncRaf) return;
      wysiwygSyncRaf = requestAnimationFrame(() => {
        wysiwygSyncRaf = 0;
        onWysiwygScroll();
      });
    };

    const onImageSettled = (event: Event) => {
      if (!isImageEventTarget(event.target)) return;
      const wysiwyg = wysiwygScrollRef.current;
      if (!wysiwyg || !(event.target instanceof Node)) return;
      if (!wysiwyg.contains(event.target)) return;
      scheduleImageResync();
    };

    const attach = () => {
      if (disposed) return;
      const wysiwyg = wysiwygScrollRef.current;
      const cm = cmScroller(cmViewRef.current);
      if (!wysiwyg || !cm) {
        clearRetry();
        retryTimer = setTimeout(attach, 80);
        return;
      }

      if (wysiwyg === attachedWysiwyg && cm === attachedCm) return;

      detach?.();
      detach = null;

      const onCm = () => requestCmSync();
      const onWysiwyg = () => requestWysiwygSync();

      wysiwyg.addEventListener('scroll', onWysiwyg, { passive: true });
      cm.addEventListener('scroll', onCm, { passive: true });
      wysiwyg.addEventListener('load', onImageSettled, true);
      wysiwyg.addEventListener('error', onImageSettled, true);

      const unbindWysiwygEnd = bindScrollEnd(wysiwyg, flushDeferredLayout);
      const unbindCmEnd = bindScrollEnd(cm, flushDeferredLayout);
      unbindScrollEnds = () => {
        unbindWysiwygEnd();
        unbindCmEnd();
      };

      requestAnimationFrame(() => {
        if (!disposed) rememberMarkers(wysiwyg);
      });

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          scheduleImageResync();
        });
        const content =
          wysiwyg.querySelector('.ProseMirror') ?? wysiwyg.firstElementChild;
        if (content instanceof Element) {
          resizeObserver.observe(content);
        } else {
          resizeObserver.observe(wysiwyg);
        }
      }

      attachedWysiwyg = wysiwyg;
      attachedCm = cm;
      lastCmTop = cm.scrollTop;
      lastWysiwygTop = wysiwyg.scrollTop;
      lastDir = 'up';
      lastDriver = 'cm';
      lockedDriver = null;
      scrollingActive = false;
      // Overflow anchoring fights programmatic follower writes when images
      // change height under the viewport (Chromium scroll anchoring).
      wysiwyg.style.overflowAnchor = 'none';
      cm.style.overflowAnchor = 'none';

      detach = () => {
        wysiwyg.removeEventListener('scroll', onWysiwyg);
        cm.removeEventListener('scroll', onCm);
        wysiwyg.removeEventListener('load', onImageSettled, true);
        wysiwyg.removeEventListener('error', onImageSettled, true);
        unbindScrollEnds?.();
        unbindScrollEnds = null;
        resizeObserver?.disconnect();
        resizeObserver = null;
        attachedWysiwyg = null;
        attachedCm = null;
      };

      applyDriverSync('cm', 'up', false);
      lastWysiwygTop = wysiwyg.scrollTop;
      scheduleImageResync();
    };

    attach();

    return () => {
      disposed = true;
      clearRetry();
      clearImageRetries();
      clearEchoTimers();
      if (cmSyncRaf) cancelAnimationFrame(cmSyncRaf);
      if (wysiwygSyncRaf) cancelAnimationFrame(wysiwygSyncRaf);
      if (imageResyncCoalesceRaf) cancelAnimationFrame(imageResyncCoalesceRaf);
      detach?.();
      cmEcho = null;
      wysiwygEcho = null;
      lockedDriver = null;
      scrollingActive = false;
      markerCache = null;
      layoutDirty = false;
    };
  }, [
    enabled,
    wysiwygScrollRef,
    cmViewRef,
    cmRevision,
    suppressScrollSyncUntilRef,
  ]);
}
