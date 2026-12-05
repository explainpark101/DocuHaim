/**
 * Pure helpers for Haim dual-pane line-based scroll sync.
 * Kept free of React / DOM listeners so math + policy stay unit-testable.
 */

export const HAIM_SCROLL_ALIGN_PAD_PX = 32;
/**
 * Distance from max scroll that still counts as the bottom edge.
 * Matches the slack CodeMirror uses for "scrolled to bottom", so a
 * subpixel max and the 50dvh padding overscroll stay pinned together.
 */
export const HAIM_SCROLL_BOTTOM_EDGE_PX = 4;
/**
 * Frames to re-apply a scroller pin after a programmatic doc replace.
 * Selection collapse and editor measure can scroll the caret into view
 * on a later frame; this stays inside the dual-sync suppress window.
 */
export const HAIM_SCROLL_PIN_RETAIN_FRAMES = 4;
/**
 * How long a programmatic follower scroll is treated as an echo.
 * Long enough for late settle / image-height remap scrolls on a busy frame.
 * Pair with driver-lock-until-scrollend so a misclassify cannot reverse-drive.
 */
export const HAIM_SCROLL_ECHO_TTL_MS = 320;
export const HAIM_SCROLL_ECHO_TOLERANCE_PX = 4;
/**
 * Ignore sub-threshold scrollTop noise when choosing the sync anchor edge.
 * A 1px up/down flip switches top↔bottom pad and can sawtooth a tall block
 * (long fenced code / images) into a sustained dual-pane shake.
 */
export const HAIM_SCROLL_DIR_HYSTERESIS_PX = 2;
/**
 * Layout resync (image load / RO) must not nudge the follower by a few px —
 * that re-enters scroll sync and shakes tall images.
 */
export const HAIM_SCROLL_LAYOUT_WRITE_DEADBAND_PX = 8;
/**
 * Layout-settle retries after images/RO — remasure often, write sparsely.
 * Typing / active scroll must not schedule these
 * (see shouldDeferScrollLayoutResync).
 */
export const HAIM_SCROLL_IMAGE_RETRY_MS = [0, 160, 400] as const;
/** Fallback when `scrollend` is unavailable (Baseline Newly Available). */
export const HAIM_SCROLL_END_FALLBACK_MS = 100;

export type HaimScrollDir = 'up' | 'down';
export type HaimScrollSyncSource = 'none' | 'cm' | 'wysiwyg';

export type HaimDataLineMarker = {
  line0: number;
  /**
   * Inclusive 0-based last vault line covered by this top-level block.
   * For long fences this spans many CM lines while `top`/`height` are one
   * WYSIWYG box — mapping must lerp across this full CM span.
   */
  lineEnd0: number;
  top: number;
  height: number;
  el: HTMLElement;
};

/** Inclusive last source line for a block from its newline count. */
export function haimMarkerLineEnd0(
  line0: number,
  blockNewlines: number,
): number {
  return line0 + Math.max(0, blockNewlines);
}

export function detectHaimScrollDir(
  prevTop: number,
  nextTop: number,
): HaimScrollDir {
  return nextTop >= prevTop ? 'down' : 'up';
}

/**
 * Direction used for top/bottom pad anchors. Tiny deltas keep `lastDir`
 * so measurement noise cannot flip the edge mid-block.
 */
export function resolveHaimScrollDir(
  prevTop: number,
  nextTop: number,
  lastDir: HaimScrollDir,
  hysteresisPx: number = HAIM_SCROLL_DIR_HYSTERESIS_PX,
): HaimScrollDir {
  const delta = nextTop - prevTop;
  if (Math.abs(delta) < hysteresisPx) return lastDir;
  return delta > 0 ? 'down' : 'up';
}

export function haimMaxScrollTop(scroller: HTMLElement): number {
  return Math.max(0, scroller.scrollHeight - scroller.clientHeight);
}

export type HaimScrollerPin = {
  top: number;
  left: number;
  /** Pixels between the captured scrollTop and the captured max. */
  fromBottom: number;
  /** True when the scroller was sitting on its bottom edge. */
  atBottom: boolean;
};

/**
 * Snapshot scroll before a doc replace. `atBottom` follows the new max
 * so bottom overscroll (50dvh padding) is not left behind a taller doc.
 */
export function captureHaimScrollerPin(
  scrollTop: number,
  maxScroll: number,
  scrollLeft = 0,
): HaimScrollerPin {
  const fromBottom = maxScroll - scrollTop;
  const atBottom =
    maxScroll > 0 &&
    fromBottom <= HAIM_SCROLL_BOTTOM_EDGE_PX &&
    fromBottom >= -1;
  return {
    top: scrollTop,
    left: scrollLeft,
    fromBottom: Math.max(0, fromBottom),
    atBottom,
  };
}

/** Scroll top to restore for the scroller's current max. */
export function haimScrollerPinTop(pin: HaimScrollerPin, maxScroll: number): number {
  if (pin.atBottom) {
    return Math.max(0, maxScroll - Math.min(pin.fromBottom, maxScroll));
  }
  return Math.max(0, Math.min(maxScroll, pin.top));
}

type PinRetainJob = {
  gen: number;
  anchor: string;
  active: boolean;
};

const pinRetainJobs = new WeakMap<HTMLElement, PinRetainJob>();

/** True while a post-replace pin is still being reapplied. */
export function isHaimScrollerPinActive(scroller: HTMLElement): boolean {
  return pinRetainJobs.get(scroller)?.active === true;
}

/**
 * Reapply `pin` now and for a few frames. Disables overflow anchoring
 * on this scroller so the browser does not drag the view off the pin
 * after the replaced DOM loses its scroll anchor.
 */
export function retainHaimScrollerPin(
  scroller: HTMLElement,
  pin: HaimScrollerPin,
  frames: number = HAIM_SCROLL_PIN_RETAIN_FRAMES,
): void {
  const previous = pinRetainJobs.get(scroller);
  const gen = (previous?.gen ?? 0) + 1;
  const anchor = previous?.anchor ?? scroller.style.overflowAnchor;
  pinRetainJobs.set(scroller, { gen, anchor, active: true });
  scroller.style.overflowAnchor = 'none';

  const apply = () => {
    if (scroller.isConnected === false) return;
    const write = () => {
      const top = haimScrollerPinTop(pin, haimMaxScrollTop(scroller));
      if (Math.abs(scroller.scrollTop - top) >= 0.5) scroller.scrollTop = top;
      if (scroller.scrollLeft !== pin.left) scroller.scrollLeft = pin.left;
    };
    // Setting scrollTop can run an editor measure() on the scroll event
    // and nudge the position. A second write sees a stable height.
    write();
    write();
  };

  const finish = () => {
    const job = pinRetainJobs.get(scroller);
    if (!job || job.gen !== gen) return;
    job.active = false;
    if (scroller.isConnected !== false) scroller.style.overflowAnchor = job.anchor;
  };

  apply();
  if (frames <= 0 || typeof requestAnimationFrame !== 'function') {
    finish();
    return;
  }

  let left = frames;
  const step = () => {
    const job = pinRetainJobs.get(scroller);
    if (!job || job.gen !== gen) return;
    apply();
    left -= 1;
    if (left <= 0) {
      finish();
      return;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function haimAnchorY(
  scroller: HTMLElement,
  dir: HaimScrollDir,
  padPx: number = HAIM_SCROLL_ALIGN_PAD_PX,
): number {
  if (dir === 'down') {
    return scroller.scrollTop + scroller.clientHeight - padPx;
  }
  return scroller.scrollTop + padPx;
}

/** scrollTop that places `contentBottom` on the bottom sync pad. */
export function haimBottomAlignScrollTop(
  clientHeight: number,
  contentBottom: number,
  padPx: number = HAIM_SCROLL_ALIGN_PAD_PX,
): number {
  return Math.max(0, contentBottom - (clientHeight - padPx));
}

/** scrollTop that places `contentBottom` on the bottom sync pad. */
export function haimScrollTopForBottomAlign(
  scroller: HTMLElement,
  contentBottom: number,
  padPx: number = HAIM_SCROLL_ALIGN_PAD_PX,
): number {
  return haimBottomAlignScrollTop(scroller.clientHeight, contentBottom, padPx);
}

export function haimMarkersContentBottom(
  markers: ReadonlyArray<Pick<HaimDataLineMarker, 'top' | 'height'>>,
): number | null {
  const last = markers[markers.length - 1];
  if (!last) return null;
  return last.top + last.height;
}

/**
 * When the driver has scrolled past last-content align into bottom padding,
 * map that overscroll progress onto the follower's padding range.
 */
export function haimComputeBottomOverscrollTarget(
  driverScrollTop: number,
  driverEnd: number,
  driverMax: number,
  followerEnd: number,
  followerMax: number,
): number | null {
  if (driverMax <= driverEnd + 0.5) return null;
  if (driverScrollTop <= driverEnd + 0.5) return null;
  const progress = Math.min(
    1,
    (driverScrollTop - driverEnd) / (driverMax - driverEnd),
  );
  if (followerMax <= followerEnd) return followerMax;
  return followerEnd + progress * (followerMax - followerEnd);
}

/**
 * Interpolate between neighboring CM line tops / WYSIWYG marker tops.
 * Shared by both mapping directions (t in [0, 1]).
 */
export type HaimScrollEcho = {
  top: number;
  armedAt: number;
};

/**
 * Follower scrollTop for one sync step.
 * The driver's bottom edge (within a few pixels of max scroll) maps onto
 * the follower's bottom edge before any content math, so layout resync
 * cannot pull a pane up out of the padding overscroll.
 * Otherwise overscroll mapping wins when the driver is past its
 * content-align end; else align `mappedContentY` to the same edge `dir`
 * used on the driver. Returns null when there is nothing to apply.
 * Both panes call this with the roles swapped.
 */
export function planHaimFollowerScrollTop(options: {
  dir: HaimScrollDir;
  driverScrollTop: number;
  driverClientHeight: number;
  driverContentBottom: number | null;
  driverMaxScroll: number;
  followerClientHeight: number;
  followerContentBottom: number | null;
  followerMaxScroll: number;
  mappedContentY: number | null;
  padPx?: number;
}): number | null {
  const pad = options.padPx ?? HAIM_SCROLL_ALIGN_PAD_PX;
  if (options.driverMaxScroll > 0) {
    const fromBottom = options.driverMaxScroll - options.driverScrollTop;
    // Bottom edge wins over line mapping. A content-bottom estimate that
    // runs past max scroll makes the padding-range check fail, and the
    // follower then jumps up out of the 50dvh overscroll on layout resync.
    if (fromBottom <= HAIM_SCROLL_BOTTOM_EDGE_PX && fromBottom >= -1) {
      return Math.max(
        0,
        options.followerMaxScroll - Math.max(0, fromBottom),
      );
    }
  }
  const driverBottom = options.driverContentBottom;
  const followerBottom = options.followerContentBottom;
  if (driverBottom != null && followerBottom != null) {
    const overscroll = haimComputeBottomOverscrollTarget(
      options.driverScrollTop,
      haimBottomAlignScrollTop(options.driverClientHeight, driverBottom, pad),
      options.driverMaxScroll,
      haimBottomAlignScrollTop(
        options.followerClientHeight,
        followerBottom,
        pad,
      ),
      options.followerMaxScroll,
    );
    if (overscroll != null) {
      return Math.max(0, Math.min(options.followerMaxScroll, overscroll));
    }
  }
  if (options.mappedContentY == null) return null;
  const raw =
    options.dir === 'down'
      ? options.mappedContentY - (options.followerClientHeight - pad)
      : options.mappedContentY - pad;
  return Math.max(0, Math.min(options.followerMaxScroll, raw));
}

/**
 * Layout resync must not yank the focused pane. A user scroll of the other
 * pane still writes, even when the follower holds the caret.
 */
export function shouldWriteFollowerScroll(options: {
  userGesture: boolean;
  followerFocused: boolean;
}): boolean {
  if (options.userGesture) return true;
  return !options.followerFocused;
}

/**
 * Classify a pane scroll as the echo of our own write, or a user gesture.
 * A matching top inside the TTL is an echo. Anything else (no arm, expired
 * arm, or a different top) is a user gesture so the other pane still follows.
 *
 * Callers should keep the echo armed for the full TTL after a match (do not
 * clear on the first event). Pair with {@link shouldAcceptHaimScrollDriver}
 * so a settle that drifts past tolerance cannot reverse-drive.
 */
export function classifyHaimPaneScroll(options: {
  top: number;
  echo: HaimScrollEcho | null;
  now: number;
  ttlMs?: number;
  tolerancePx?: number;
}): 'echo' | 'user' {
  const echo = options.echo;
  if (!echo) return 'user';
  const ttl = options.ttlMs ?? HAIM_SCROLL_ECHO_TTL_MS;
  if (options.now - echo.armedAt > ttl) return 'user';
  const tolerance = options.tolerancePx ?? HAIM_SCROLL_ECHO_TOLERANCE_PX;
  if (Math.abs(options.top - echo.top) <= tolerance) return 'echo';
  return 'user';
}

/**
 * While a user gesture owns the driver, ignore the follower becoming a new
 * driver until the lock clears (scrollend + echo window). Stops image/RO
 * settle scrolls from ping-pong.
 */
export function shouldAcceptHaimScrollDriver(options: {
  pane: Exclude<HaimScrollSyncSource, 'none'>;
  lockedDriver: Exclude<HaimScrollSyncSource, 'none'> | null;
}): boolean {
  if (!options.lockedDriver) return true;
  return options.pane === options.lockedDriver;
}

/** Skip tiny layout-only follower nudges that re-enter the scroll loop. */
export function shouldApplyHaimLayoutFollowerWrite(options: {
  currentTop: number;
  nextTop: number;
  deadbandPx?: number;
}): boolean {
  const deadband =
    options.deadbandPx ?? HAIM_SCROLL_LAYOUT_WRITE_DEADBAND_PX;
  return Math.abs(options.nextTop - options.currentTop) >= deadband;
}

/**
 * Layout/image resync must not yank a mid-document view to the top.
 * Stale/empty markers after wiki-image insert often plan nextTop≈0.
 */
export function shouldAllowHaimLayoutScrollTop(options: {
  currentTop: number;
  nextTop: number;
  deadbandPx?: number;
  /** Current scroll treated as "mid doc" above this. */
  midDocPx?: number;
  /** Planned top at or below this counts as a jump-to-top. */
  topEdgePx?: number;
}): boolean {
  if (!shouldApplyHaimLayoutFollowerWrite(options)) return false;
  const midDocPx = options.midDocPx ?? 48;
  const topEdgePx = options.topEdgePx ?? 8;
  if (options.currentTop >= midDocPx && options.nextTop <= topEdgePx) {
    return false;
  }
  return true;
}

export type HaimScrollMapMarker = Pick<
  HaimDataLineMarker,
  'line0' | 'lineEnd0' | 'top' | 'height'
>;

/**
 * CM content Y → WYSIWYG content Y via neighboring [data-line] markers.
 * Last / lone tall blocks (long code fences, images) lerp across the full
 * CM line span of the marker (`line0`…`lineEnd0`), never one CM line across
 * the whole WYSIWYG height (that sawtooth reverse-drives dual scroll).
 */
export function mapHaimCmYToWysiwygContentY(options: {
  markers: ReadonlyArray<HaimScrollMapMarker>;
  cmY: number;
  /** 0-based vault line at `cmY`. */
  cmLine0AtY: number;
  cmLineTop: (line0: number) => number;
  cmLineBottom: (line0: number) => number;
}): number | null {
  const { markers, cmY, cmLine0AtY } = options;
  if (markers.length === 0) return null;

  let lo = 0;
  for (let i = 0; i < markers.length; i += 1) {
    const m = markers[i];
    if (m && m.line0 <= cmLine0AtY) lo = i;
  }
  const a = markers[lo];
  if (!a) return null;
  const b = markers[lo + 1];
  const aStart = options.cmLineTop(a.line0);
  const aEnd = b
    ? options.cmLineTop(b.line0)
    : options.cmLineBottom(Math.max(a.line0, a.lineEnd0));
  const outStart = a.top;
  const outEnd = b ? b.top : a.top + a.height;
  return haimLerpSpan(cmY, aStart, aEnd, outStart, outEnd);
}

/**
 * WYSIWYG content Y → CM content Y. Inverse of {@link mapHaimCmYToWysiwygContentY}
 * when both sides share the same marker spans (incl. tall last fences).
 */
export function mapHaimWysiwygYToCmContentY(options: {
  markers: ReadonlyArray<HaimScrollMapMarker>;
  wysiwygY: number;
  cmLineTop: (line0: number) => number;
  cmLineBottom: (line0: number) => number;
}): number | null {
  const { markers, wysiwygY } = options;
  if (markers.length === 0) return null;

  let lo = 0;
  for (let i = 0; i < markers.length; i += 1) {
    const m = markers[i];
    if (m && m.top <= wysiwygY) lo = i;
  }
  const a = markers[lo];
  if (!a) return null;
  const b = markers[lo + 1];
  const inStart = a.top;
  const inEnd = b ? b.top : a.top + a.height;
  const outStart = options.cmLineTop(a.line0);
  const outEnd = b
    ? options.cmLineTop(b.line0)
    : options.cmLineBottom(Math.max(a.line0, a.lineEnd0));
  return haimLerpSpan(wysiwygY, inStart, inEnd, outStart, outEnd);
}

/**
 * Interpolate between neighboring CM line tops / WYSIWYG marker tops.
 * Shared by both mapping directions (t in [0, 1]).
 */
export function haimLerpSpan(
  value: number,
  a: number,
  b: number,
  aOut: number,
  bOut: number,
): number {
  const span = Math.max(1, b - a);
  const t = Math.max(0, Math.min(1, (value - a) / span));
  return aOut + t * (bOut - aOut);
}

/**
 * Defer expensive layout remasure / follower scroll writes while:
 * - content sync is suppressing scroll echoes, or
 * - either pane is actively scrolling (wheel often leaves both unfocused), or
 * - the user is typing in either pane (focus).
 *
 * Guidance: keep scroll-path work cheap; run layout work after settle
 * (`scrollend` / idle). See modern-web-guidance `defer-work-until-scroll-ends`.
 */
export function shouldDeferScrollLayoutResync(options: {
  suppressed: boolean;
  tipTapFocused: boolean;
  cmFocused: boolean;
  /** True between a scroll event and the matching scrollend. */
  scrolling?: boolean;
}): boolean {
  if (options.suppressed) return true;
  if (options.scrolling) return true;
  if (options.tipTapFocused || options.cmFocused) return true;
  return false;
}

/** Ratio scroll when the marker cache is missing or dirty. No layout reads. */
export function haimProportionalScrollTop(
  driverScrollTop: number,
  driverMaxScroll: number,
  followerMaxScroll: number,
): number {
  if (driverMaxScroll <= 0 || followerMaxScroll <= 0) return 0;
  const ratio = Math.max(0, Math.min(1, driverScrollTop / driverMaxScroll));
  return Math.max(0, Math.min(followerMaxScroll, ratio * followerMaxScroll));
}

/**
 * Scroll frames prefer the last measured marker stack.
 * When the generation is dirty (image/RO), still return the stale cache so
 * the gesture does not flip to ratio scroll mid-frame (image shake).
 * Pass `allowStale: false` to require a fresh generation (tests / idle).
 */
export function markersForScrollFrame<T>(
  cache: readonly T[] | null,
  cacheGeneration: number,
  currentGeneration: number,
  options?: { allowStale?: boolean },
): readonly T[] | null {
  if (!cache) return null;
  const allowStale = options?.allowStale !== false;
  if (cacheGeneration !== currentGeneration && !allowStale) return null;
  return cache;
}

export type HaimEstimatedBlock = {
  line0: number;
  blockNewlines: number;
};

/**
 * Stack block tops from newline estimates, replacing heights that were
 * measured in the viewport.
 */
export function estimateBlockMarkerStack(options: {
  blocks: readonly HaimEstimatedBlock[];
  lineHeight: number;
  measuredHeightByIndex?: ReadonlyMap<number, number>;
}): Array<{ line0: number; top: number; height: number }> {
  let top = 0;
  const lineHeight = Math.max(1, options.lineHeight);
  return options.blocks.map((block, index) => {
    const measured = options.measuredHeightByIndex?.get(index);
    const lines = Math.max(1, (block.blockNewlines || 0) + 1);
    const height = measured && measured > 0 ? measured : lines * lineHeight;
    const row = { line0: block.line0, top, height };
    top += height;
    return row;
  });
}

/** Shift the whole stack so one measured block keeps its real content Y. */
export function alignStackToMeasuredTop<T extends { top: number }>(options: {
  markers: T[];
  index: number;
  measuredTop: number;
}): void {
  const row = options.markers[options.index];
  if (!row) return;
  const delta = options.measuredTop - row.top;
  if (delta === 0) return;
  for (const marker of options.markers) marker.top += delta;
}

/** Feature-detect scrollend (Baseline Newly Available since 2025-12). */
export function supportsScrollEndEvent(
  target: EventTarget | null | undefined,
): boolean {
  if (!target) return false;
  return 'onscrollend' in target;
}

/**
 * Attach scrollend with a debounced-scroll fallback for older engines.
 * Returns a disposer.
 */
export function bindScrollEnd(
  scroller: HTMLElement,
  onScrollEnd: () => void,
  fallbackMs: number = HAIM_SCROLL_END_FALLBACK_MS,
): () => void {
  const win = typeof window !== 'undefined' ? window : null;
  if (supportsScrollEndEvent(scroller) || supportsScrollEndEvent(win)) {
    scroller.addEventListener('scrollend', onScrollEnd, { passive: true });
    return () => {
      scroller.removeEventListener('scrollend', onScrollEnd);
    };
  }
  let timer: ReturnType<typeof setTimeout> | null = null;
  const onScroll = () => {
    if (timer != null) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      onScrollEnd();
    }, fallbackMs);
  };
  scroller.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    if (timer != null) clearTimeout(timer);
    scroller.removeEventListener('scroll', onScroll);
  };
}
