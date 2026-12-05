import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  HAIM_SCROLL_ALIGN_PAD_PX,
  HAIM_SCROLL_DIR_HYSTERESIS_PX,
  HAIM_SCROLL_ECHO_TTL_MS,
  HAIM_SCROLL_LAYOUT_WRITE_DEADBAND_PX,
  bindScrollEnd,
  classifyHaimPaneScroll,
  detectHaimScrollDir,
  haimAnchorY,
  captureHaimScrollerPin,
  HAIM_SCROLL_BOTTOM_EDGE_PX,
  haimComputeBottomOverscrollTarget,
  haimLerpSpan,
  haimMarkerLineEnd0,
  haimScrollerPinTop,
  haimMarkersContentBottom,
  haimMaxScrollTop,
  haimScrollTopForBottomAlign,
  mapHaimCmYToWysiwygContentY,
  mapHaimWysiwygYToCmContentY,
  planHaimFollowerScrollTop,
  resolveHaimScrollDir,
  shouldAcceptHaimScrollDriver,
  shouldAllowHaimLayoutScrollTop,
  shouldApplyHaimLayoutFollowerWrite,
  shouldDeferScrollLayoutResync,
  shouldWriteFollowerScroll,
  supportsScrollEndEvent,
  alignStackToMeasuredTop,
  estimateBlockMarkerStack,
  haimProportionalScrollTop,
  markersForScrollFrame,
} from '@/components/haimEditor/haimDoubleScrollSyncCore';

describe('detectHaimScrollDir', () => {
  it('treats equal or greater top as down', () => {
    expect(detectHaimScrollDir(10, 10)).toBe('down');
    expect(detectHaimScrollDir(10, 20)).toBe('down');
  });

  it('treats smaller top as up', () => {
    expect(detectHaimScrollDir(20, 10)).toBe('up');
  });
});

describe('resolveHaimScrollDir', () => {
  it('keeps lastDir inside the hysteresis band', () => {
    expect(
      resolveHaimScrollDir(100, 100 + HAIM_SCROLL_DIR_HYSTERESIS_PX - 0.5, 'up'),
    ).toBe('up');
    expect(
      resolveHaimScrollDir(100, 100 - HAIM_SCROLL_DIR_HYSTERESIS_PX + 0.5, 'down'),
    ).toBe('down');
  });

  it('updates direction once the delta clears hysteresis', () => {
    expect(
      resolveHaimScrollDir(100, 100 + HAIM_SCROLL_DIR_HYSTERESIS_PX, 'up'),
    ).toBe('down');
    expect(
      resolveHaimScrollDir(100, 100 - HAIM_SCROLL_DIR_HYSTERESIS_PX, 'down'),
    ).toBe('up');
  });
});

describe('haimAnchorY / haimScrollTopForBottomAlign', () => {
  it('anchors near the bottom pad when scrolling down', () => {
    const scroller = {
      scrollTop: 100,
      clientHeight: 400,
    } as HTMLElement;
    expect(haimAnchorY(scroller, 'down')).toBe(
      100 + 400 - HAIM_SCROLL_ALIGN_PAD_PX,
    );
  });

  it('anchors near the top pad when scrolling up', () => {
    const scroller = {
      scrollTop: 100,
      clientHeight: 400,
    } as HTMLElement;
    expect(haimAnchorY(scroller, 'up')).toBe(100 + HAIM_SCROLL_ALIGN_PAD_PX);
  });

  it('computes bottom-align scrollTop from content bottom', () => {
    const scroller = { clientHeight: 400 } as HTMLElement;
    expect(haimScrollTopForBottomAlign(scroller, 1000)).toBe(
      1000 - (400 - HAIM_SCROLL_ALIGN_PAD_PX),
    );
  });
});

describe('haimMaxScrollTop / haimMarkersContentBottom', () => {
  it('clamps max scroll to non-negative', () => {
    expect(
      haimMaxScrollTop({
        scrollHeight: 100,
        clientHeight: 200,
      } as HTMLElement),
    ).toBe(0);
    expect(
      haimMaxScrollTop({
        scrollHeight: 500,
        clientHeight: 200,
      } as HTMLElement),
    ).toBe(300);
  });

  it('returns last marker bottom or null', () => {
    expect(haimMarkersContentBottom([])).toBeNull();
    expect(
      haimMarkersContentBottom([
        { top: 10, height: 20 },
        { top: 100, height: 40 },
      ]),
    ).toBe(140);
  });
});

describe('haimComputeBottomOverscrollTarget', () => {
  it('returns null when driver is not past content end', () => {
    expect(haimComputeBottomOverscrollTarget(50, 100, 200, 80, 180)).toBeNull();
  });

  it('maps driver padding progress onto follower padding', () => {
    // driver: end=100, max=200 → mid padding at 150 → progress 0.5
    // follower: end=80, max=180 → target 80 + 0.5*100 = 130
    expect(haimComputeBottomOverscrollTarget(150, 100, 200, 80, 180)).toBe(130);
  });

  it('clamps to followerMax when follower has no padding range', () => {
    expect(haimComputeBottomOverscrollTarget(150, 100, 200, 180, 180)).toBe(180);
  });
});

describe('bottom overscroll pin', () => {
  it('follows a new max when the capture was on the bottom edge', () => {
    const pin = captureHaimScrollerPin(5000, 5000, 12);
    expect(pin.atBottom).toBe(true);
    expect(pin.left).toBe(12);
    expect(haimScrollerPinTop(pin, 5200)).toBe(5200);
    expect(haimScrollerPinTop(pin, 4800)).toBe(4800);
  });

  it('keeps a few pixels of slack inside the bottom edge', () => {
    const pin = captureHaimScrollerPin(5000 - HAIM_SCROLL_BOTTOM_EDGE_PX, 5000);
    expect(pin.atBottom).toBe(true);
    expect(haimScrollerPinTop(pin, 5100)).toBe(5100 - HAIM_SCROLL_BOTTOM_EDGE_PX);
  });

  it('restores an absolute top when the view is not on the bottom edge', () => {
    const pin = captureHaimScrollerPin(4200, 5000);
    expect(pin.atBottom).toBe(false);
    expect(haimScrollerPinTop(pin, 5000)).toBe(4200);
    expect(haimScrollerPinTop(pin, 1000)).toBe(1000);
    expect(haimScrollerPinTop(pin, 5300)).toBe(4200);
  });

  it('does not treat a non-overflowing scroller as pinned to the bottom', () => {
    const pin = captureHaimScrollerPin(0, 0);
    expect(pin.atBottom).toBe(false);
    expect(haimScrollerPinTop(pin, 0)).toBe(0);
  });
});

describe('haimLerpSpan', () => {
  it('interpolates within the span', () => {
    expect(haimLerpSpan(5, 0, 10, 100, 200)).toBe(150);
  });

  it('clamps outside the span', () => {
    expect(haimLerpSpan(-5, 0, 10, 100, 200)).toBe(100);
    expect(haimLerpSpan(99, 0, 10, 100, 200)).toBe(200);
  });
});

describe('shouldDeferScrollLayoutResync', () => {
  it('defers while content-sync suppress is active', () => {
    expect(
      shouldDeferScrollLayoutResync({
        suppressed: true,
        tipTapFocused: false,
        cmFocused: false,
      }),
    ).toBe(true);
  });

  it('defers while either pane is focused (typing)', () => {
    expect(
      shouldDeferScrollLayoutResync({
        suppressed: false,
        tipTapFocused: true,
        cmFocused: false,
      }),
    ).toBe(true);
    expect(
      shouldDeferScrollLayoutResync({
        suppressed: false,
        tipTapFocused: false,
        cmFocused: true,
      }),
    ).toBe(true);
  });

  it('allows layout resync when idle and not suppressed', () => {
    expect(
      shouldDeferScrollLayoutResync({
        suppressed: false,
        tipTapFocused: false,
        cmFocused: false,
      }),
    ).toBe(false);
  });

  it('defers while either pane is actively scrolling (wheel often unfocused)', () => {
    expect(
      shouldDeferScrollLayoutResync({
        suppressed: false,
        tipTapFocused: false,
        cmFocused: false,
        scrolling: true,
      }),
    ).toBe(true);
  });
});

describe('shouldAcceptHaimScrollDriver / layout write deadband', () => {
  it('blocks the opposite pane while a driver lock is held', () => {
    expect(
      shouldAcceptHaimScrollDriver({ pane: 'cm', lockedDriver: 'cm' }),
    ).toBe(true);
    expect(
      shouldAcceptHaimScrollDriver({ pane: 'wysiwyg', lockedDriver: 'cm' }),
    ).toBe(false);
    expect(
      shouldAcceptHaimScrollDriver({ pane: 'wysiwyg', lockedDriver: null }),
    ).toBe(true);
  });

  it('skips tiny layout-only follower writes', () => {
    expect(
      shouldApplyHaimLayoutFollowerWrite({
        currentTop: 100,
        nextTop: 100 + HAIM_SCROLL_LAYOUT_WRITE_DEADBAND_PX - 1,
      }),
    ).toBe(false);
    expect(
      shouldApplyHaimLayoutFollowerWrite({
        currentTop: 100,
        nextTop: 100 + HAIM_SCROLL_LAYOUT_WRITE_DEADBAND_PX,
      }),
    ).toBe(true);
  });

  it('blocks layout resync from yanking mid-doc scroll to the top', () => {
    expect(
      shouldAllowHaimLayoutScrollTop({
        currentTop: 800,
        nextTop: 0,
      }),
    ).toBe(false);
    expect(
      shouldAllowHaimLayoutScrollTop({
        currentTop: 800,
        nextTop: 820,
      }),
    ).toBe(true);
  });
});

describe('bidirectional scroll sync', () => {
  it('applies a CM scroll down onto the WYSIWYG follower', () => {
    // Content-align end is far below scrollTop 100, so this is line mapping.
    // down: mappedY 900 sits on the follower bottom pad.
    // 900 - (500 - 32) = 432
    expect(
      planHaimFollowerScrollTop({
        dir: 'down',
        driverScrollTop: 100,
        driverClientHeight: 400,
        driverContentBottom: 5000,
        driverMaxScroll: 4000,
        followerClientHeight: 500,
        followerContentBottom: 4500,
        followerMaxScroll: 4000,
        mappedContentY: 900,
      }),
    ).toBe(432);
  });

  it('applies a WYSIWYG scroll up onto the CM follower', () => {
    // up: mappedY 240 sits on the follower top pad. 240 - 32 = 208
    expect(
      planHaimFollowerScrollTop({
        dir: 'up',
        driverScrollTop: 50,
        driverClientHeight: 500,
        driverContentBottom: 4000,
        driverMaxScroll: 3500,
        followerClientHeight: 400,
        followerContentBottom: 5000,
        followerMaxScroll: 2000,
        mappedContentY: 240,
      }),
    ).toBe(208);
  });

  it('maps CM bottom overscroll onto WYSIWYG padding', () => {
    // driver end = 1000 - (400 - 32) = 632, max 800, top 716 → progress 0.5
    // follower end = 900 - (300 - 32) = 632, max 900 → 632 + 0.5*268 = 766
    expect(
      planHaimFollowerScrollTop({
        dir: 'down',
        driverScrollTop: 716,
        driverClientHeight: 400,
        driverContentBottom: 1000,
        driverMaxScroll: 800,
        followerClientHeight: 300,
        followerContentBottom: 900,
        followerMaxScroll: 900,
        mappedContentY: 10,
      }),
    ).toBe(766);
  });

  it('keeps the follower on the bottom edge when content end is past max scroll', () => {
    // Overestimated content bottom: align end is past max, so padding
    // overscroll would return null and line mapping (mappedContentY 100,
    // dir up) would jump the follower to the top of the doc.
    expect(
      planHaimFollowerScrollTop({
        dir: 'up',
        driverScrollTop: 5000,
        driverClientHeight: 800,
        driverContentBottom: 7000,
        driverMaxScroll: 5000,
        followerClientHeight: 800,
        followerContentBottom: 6400,
        followerMaxScroll: 4800,
        mappedContentY: 100,
      }),
    ).toBe(4800);
  });

  it('keeps a few pixels of bottom-edge slack on the follower', () => {
    expect(
      planHaimFollowerScrollTop({
        dir: 'down',
        driverScrollTop: 4996,
        driverClientHeight: 800,
        driverContentBottom: 7000,
        driverMaxScroll: 5000,
        followerClientHeight: 800,
        followerContentBottom: 6400,
        followerMaxScroll: 4800,
        mappedContentY: 100,
      }),
    ).toBe(4796);
  });

  it('maps WYSIWYG bottom overscroll onto CM padding', () => {
    // driver end = 900 - (300 - 32) = 632, max 1000, top 816 → progress 0.5
    // follower end = 1000 - (400 - 32) = 632, max 800 → 632 + 0.5*168 = 716
    expect(
      planHaimFollowerScrollTop({
        dir: 'down',
        driverScrollTop: 816,
        driverClientHeight: 300,
        driverContentBottom: 900,
        driverMaxScroll: 1000,
        followerClientHeight: 400,
        followerContentBottom: 1000,
        followerMaxScroll: 800,
        mappedContentY: 10,
      }),
    ).toBe(716);
  });

  it('does not invent a target when neither pane has a mapped line', () => {
    expect(
      planHaimFollowerScrollTop({
        dir: 'down',
        driverScrollTop: 0,
        driverClientHeight: 400,
        driverContentBottom: null,
        driverMaxScroll: 0,
        followerClientHeight: 400,
        followerContentBottom: null,
        followerMaxScroll: 0,
        mappedContentY: null,
      }),
    ).toBeNull();
    expect(
      planHaimFollowerScrollTop({
        dir: 'up',
        driverScrollTop: 20,
        driverClientHeight: 400,
        driverContentBottom: 800,
        driverMaxScroll: 400,
        followerClientHeight: 300,
        followerContentBottom: 700,
        followerMaxScroll: 400,
        mappedContentY: null,
      }),
    ).toBeNull();
  });

  it('treats the WYSIWYG echo of a CM write as not a new driver', () => {
    expect(
      classifyHaimPaneScroll({
        top: 432,
        echo: { top: 432, armedAt: 1_000 },
        now: 1_100,
      }),
    ).toBe('echo');
    expect(
      classifyHaimPaneScroll({
        top: 432.4,
        echo: { top: 432, armedAt: 1_000 },
        now: 1_100,
      }),
    ).toBe('echo');
  });

  it('treats the CM echo of a WYSIWYG write as not a new driver', () => {
    expect(
      classifyHaimPaneScroll({
        top: 208,
        echo: { top: 208, armedAt: 2_000 },
        now: 2_040,
      }),
    ).toBe('echo');
  });

  it('still applies a later CM gesture onto a focused WYSIWYG pane', () => {
    expect(
      classifyHaimPaneScroll({
        top: 800,
        echo: { top: 432, armedAt: 1_000 },
        now: 1_100,
      }),
    ).toBe('user');
    expect(
      shouldWriteFollowerScroll({
        userGesture: true,
        followerFocused: true,
      }),
    ).toBe(true);
  });

  it('still applies a later WYSIWYG gesture onto a focused CM pane', () => {
    expect(
      classifyHaimPaneScroll({
        top: 40,
        echo: { top: 208, armedAt: 2_000 },
        now: 2_100,
      }),
    ).toBe('user');
    expect(
      shouldWriteFollowerScroll({
        userGesture: true,
        followerFocused: true,
      }),
    ).toBe(true);
  });

  it('does not let layout resync yank either focused pane', () => {
    expect(
      shouldWriteFollowerScroll({
        userGesture: false,
        followerFocused: true,
      }),
    ).toBe(false);
    expect(
      shouldWriteFollowerScroll({
        userGesture: false,
        followerFocused: false,
      }),
    ).toBe(true);
  });

  it('expires an echo so a late scroll event cannot hold the other pane', () => {
    expect(
      classifyHaimPaneScroll({
        top: 432,
        echo: { top: 432, armedAt: 1_000 },
        now: 1_000 + HAIM_SCROLL_ECHO_TTL_MS + 1,
      }),
    ).toBe('user');
  });

  it('keeps a settle echo classifiable while the arm stays for the TTL', () => {
    const echo = { top: 432, armedAt: 1_000 };
    expect(
      classifyHaimPaneScroll({ top: 432, echo, now: 1_050 }),
    ).toBe('echo');
    // Second settle event (scrollTo / subpixel) with the same arm.
    expect(
      classifyHaimPaneScroll({ top: 432.5, echo, now: 1_080 }),
    ).toBe('echo');
  });
});

describe('tall last-block marker mapping (long fence)', () => {
  // One WYSIWYG code block covering CM lines 0..99 (100 lines × 20px).
  const tallFence = {
    line0: 0,
    lineEnd0: haimMarkerLineEnd0(0, 99),
    top: 0,
    height: 4000,
  };
  const cmLineTop = (line0: number) => line0 * 20;
  const cmLineBottom = (line0: number) => line0 * 20 + 20;

  it('maps mid-fence CM Y across the full WYSIWYG block, not one line', () => {
    // CM span 0..2000 across 100 lines; mid of line 50 (y=1010) → 2020.
    // Old bug: one CM line's within → whole 4000px (sawtooth per line).
    expect(
      mapHaimCmYToWysiwygContentY({
        markers: [tallFence],
        cmY: 50 * 20 + 10,
        cmLine0AtY: 50,
        cmLineTop,
        cmLineBottom,
      }),
    ).toBe(2020);
  });

  it('maps mid-fence WYSIWYG Y across the full CM span, not the first line', () => {
    expect(
      mapHaimWysiwygYToCmContentY({
        markers: [tallFence],
        wysiwygY: 2000,
        cmLineTop,
        cmLineBottom,
      }),
    ).toBe(1000);
  });

  it('round-trips mid-fence positions without sawtooth drift', () => {
    const cmY = 50 * 20 + 10;
    const wysiwygY = mapHaimCmYToWysiwygContentY({
      markers: [tallFence],
      cmY,
      cmLine0AtY: 50,
      cmLineTop,
      cmLineBottom,
    });
    expect(wysiwygY).not.toBeNull();
    const back = mapHaimWysiwygYToCmContentY({
      markers: [tallFence],
      wysiwygY: wysiwygY!,
      cmLineTop,
      cmLineBottom,
    });
    expect(back).toBeCloseTo(cmY, 6);
  });

  it('still maps a tall last image (single source line) across its height', () => {
    const image = {
      line0: 3,
      lineEnd0: haimMarkerLineEnd0(3, 0),
      top: 100,
      height: 800,
    };
    expect(
      mapHaimCmYToWysiwygContentY({
        markers: [image],
        cmY: 3 * 20 + 10,
        cmLine0AtY: 3,
        cmLineTop,
        cmLineBottom,
      }),
    ).toBe(100 + 400);
    expect(
      mapHaimWysiwygYToCmContentY({
        markers: [image],
        wysiwygY: 100 + 400,
        cmLineTop,
        cmLineBottom,
      }),
    ).toBe(3 * 20 + 10);
  });
});

describe('bindScrollEnd', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  function fakeScroller(withScrollEndProp: boolean): {
    el: EventTarget & { onscrollend?: null };
    add: ReturnType<typeof vi.fn>;
    remove: ReturnType<typeof vi.fn>;
  } {
    const listeners = new Map<string, Set<EventListener>>();
    const add = vi.fn((type: string, fn: EventListener) => {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type)!.add(fn);
    });
    const remove = vi.fn((type: string, fn: EventListener) => {
      listeners.get(type)?.delete(fn);
    });
    const el = {
      addEventListener: add,
      removeEventListener: remove,
      dispatchEvent(event: Event) {
        const set = listeners.get(event.type);
        if (set) for (const fn of set) fn(event);
        return true;
      },
    } as EventTarget & { onscrollend?: null };
    if (withScrollEndProp) {
      el.onscrollend = null;
    }
    return { el, add, remove };
  }

  it('uses native scrollend when the target exposes onscrollend', () => {
    const { el, add } = fakeScroller(true);
    const onEnd = vi.fn();
    // Force window path off by stubbing supports via element-only detection.
    const dispose = bindScrollEnd(el as HTMLElement, onEnd);
    expect(add).toHaveBeenCalledWith(
      'scrollend',
      onEnd,
      expect.objectContaining({ passive: true }),
    );
    el.dispatchEvent(new Event('scrollend'));
    expect(onEnd).toHaveBeenCalledTimes(1);
    dispose();
  });

  it('falls back to debounced scroll when scrollend is missing', () => {
    vi.useFakeTimers();
    const win = typeof window !== 'undefined' ? window : null;
    // If the runtime already has window.onscrollend, native path wins — skip.
    if (supportsScrollEndEvent(win)) {
      expect(supportsScrollEndEvent(win)).toBe(true);
      return;
    }
    const { el, add } = fakeScroller(false);
    const onEnd = vi.fn();
    const dispose = bindScrollEnd(el as HTMLElement, onEnd, 40);
    expect(add).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function),
      expect.objectContaining({ passive: true }),
    );
    el.dispatchEvent(new Event('scroll'));
    expect(onEnd).not.toHaveBeenCalled();
    vi.advanceTimersByTime(40);
    expect(onEnd).toHaveBeenCalledTimes(1);
    dispose();
  });
});

describe('scroll frame marker cache', () => {
  it('keeps a stale cache on scroll frames so image/RO dirty does not flip to ratio', () => {
    const cache = [{ line0: 0, top: 0, height: 20 }];
    expect(markersForScrollFrame(cache, 1, 1)).toBe(cache);
    expect(markersForScrollFrame(cache, 1, 2)).toBe(cache);
    expect(markersForScrollFrame(cache, 1, 2, { allowStale: false })).toBeNull();
    expect(markersForScrollFrame(null, 0, 0)).toBeNull();
    expect(haimProportionalScrollTop(50, 100, 200)).toBe(100);
  });

  it('aligns an estimated stack to a viewport measurement', () => {
    const estimated = estimateBlockMarkerStack({
      blocks: [
        { line0: 0, blockNewlines: 0 },
        { line0: 1, blockNewlines: 1 },
        { line0: 3, blockNewlines: 0 },
      ],
      lineHeight: 20,
      measuredHeightByIndex: new Map([[1, 80]]),
    });
    expect(estimated[1]?.height).toBe(80);
    alignStackToMeasuredTop({
      markers: estimated,
      index: 1,
      measuredTop: 120,
    });
    expect(estimated[1]?.top).toBe(120);
    expect(estimated[0]?.top).toBe(100);
    expect(estimated[2]?.top).toBe(200);
  });
});
