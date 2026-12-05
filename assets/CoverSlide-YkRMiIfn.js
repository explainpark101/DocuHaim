const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NoteImageCropperJsPanel-A2v3IPAj.js","assets/vendor-aws-hJDgVEKM.js","assets/vendor-react-BPvvDyqO.js","assets/cropPadImage-wuzYaEXD.js","assets/index-CU9hBJmj.js","assets/vendor-lucide-BxR1KMEn.js","assets/bootSplash-Z2krRgC9.js","assets/core-BUhCcD2K.js","assets/vendor-zip-Bez6qchM.js","assets/vendor-motion-Bv-XITR_.js","assets/vendor-markdown-it-Dg5Isw3B.js","assets/vendor-radix-DkkvgW7s.js","assets/index-Du0GVjXs.css"])))=>i.map(i=>d[i]);
import { a as it } from "./previewSelectionSync-CR47qWxc.js";
import { r as o, j as s, a as ct, __tla as __tla_0 } from "./vendor-react-BPvvDyqO.js";
import { b1 as lt, R as ut, af as dt, Q as Ke, dE as ft, dF as qe, dG as ht, dH as gt, __tla as __tla_1 } from "./index-CU9hBJmj.js";
import { _ as pt } from "./vendor-aws-hJDgVEKM.js";
import { g as mt, s as xt } from "./vendor-image-crop-ROMAbiiY.js";
import { g as bt, c as yt, o as wt, a as kt, b as vt } from "./cropPadImage-wuzYaEXD.js";
import { L as Q, af as Ct, A as St, c as Ye, ag as Rt, ah as jt, ai as Nt, X as zt, C as Tt } from "./vendor-lucide-BxR1KMEn.js";
import { W as Et, X as Mt, Y as Te, Z as Ee, S as Me, t as Ae } from "./vendor-radix-DkkvgW7s.js";
import { r as At } from "./wikiImageResolver-CPxq0gez.js";
let Br, hr, Pr, Mr, Ir, _t, br, $t, Ft, Pt, Lt, Ht, Ar, Tr, Je, Er;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch {
    }
  })()
]).then(async () => {
  function It(e) {
    return {
      leftPct: 0,
      widthPct: 100
    };
  }
  Pt = function(e, t) {
    return !(t > 0) || !Number.isFinite(e) ? 0 : Math.max(0, e) / t * 100;
  };
  Tr = function(e, t, n, l) {
    var _a;
    const u = Pt(t, n), a = [
      ...e
    ];
    if (a.length === 0) return e;
    const h = [
      ...a
    ].sort((c, d) => c.y - d.y || c.x - d.x);
    let f = ((_a = h[0]) == null ? void 0 : _a.y) ?? 0;
    const p = /* @__PURE__ */ new Map();
    for (const c of h) p.set(c.id, f), f += c.h + u;
    return e.map((c) => {
      const d = p.get(c.id);
      return d == null ? c : {
        ...c,
        y: d
      };
    });
  };
  Er = function(e, t) {
    return {
      ...e,
      layout: {
        ...e.layout,
        ...t,
        containerWidthPct: 100
      }
    };
  };
  Mr = 1.5;
  function Ie(e, t, n) {
    return Math.min(n, Math.max(t, e));
  }
  Ar = function(e) {
    const t = e % 6 * 3;
    return {
      x: Ie(18 + t, 0, 70),
      y: Ie(28 + t, 0, 70)
    };
  };
  const Bt = "var(--cover-font-scale, 1)";
  function Xe(e) {
    return `calc(${Number.isFinite(e) ? e : 16}px * ${Bt})`;
  }
  _t = function(e, t) {
    return {
      boxSizing: "border-box",
      color: e.color,
      fontSize: Xe(e.fontSize),
      fontWeight: e.fontWeight,
      textAlign: e.textAlign,
      fontFamily: e.fontFamily || void 0,
      overflow: "hidden",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word",
      overflowWrap: "break-word",
      lineHeight: 1.25,
      ...(t == null ? void 0 : t.strictClip) ? {
        clipPath: "inset(0 0.2em 0.16em 0)"
      } : null
    };
  };
  Lt = function(e) {
    const t = e.type === "ellipse" ? "50%" : e.type === "roundRect" ? `${e.cornerRadiusPct ?? 4}%` : 0;
    return {
      boxSizing: "border-box",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      backgroundColor: e.fill || "transparent",
      borderWidth: Math.max(0, e.borderWidth),
      borderStyle: e.borderStyle || "solid",
      borderColor: e.borderColor || "transparent",
      borderRadius: t
    };
  };
  function Ot(e) {
    return e === "middle" ? "center" : e === "bottom" ? "flex-end" : "flex-start";
  }
  Ft = function(e) {
    const t = e.paddingPct ?? 0;
    return {
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: Ot(e.textVAlign),
      width: "100%",
      height: "100%",
      margin: 0,
      padding: `${t}%`,
      overflow: "hidden"
    };
  };
  $t = function(e, t) {
    return {
      boxSizing: "border-box",
      width: "100%",
      margin: 0,
      padding: 0,
      border: 0,
      background: "transparent",
      outline: "none",
      resize: "none",
      overflow: "hidden",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word",
      overflowWrap: "break-word",
      lineHeight: 1.25,
      color: e.color || "#0c4a6e",
      fontSize: Xe(e.fontSize ?? 24),
      fontWeight: e.fontWeight ?? "normal",
      textAlign: e.textAlign ?? "center",
      fontFamily: e.fontFamily || void 0,
      ...(t == null ? void 0 : t.strictClip) ? {
        clipPath: "inset(0 0.2em 0.16em 0)"
      } : null
    };
  };
  const Dt = "data-md-footnote-to", Ge = "data-md-footnote-back-button", Ut = 2, Wt = "is-hidden";
  let ye = null;
  const Z = /* @__PURE__ */ new WeakMap();
  Ht = function(e) {
    return /^#(?:source-\d+|fnref-\d+(?:-\d+)?)$/i.test(String(e || "").trim());
  };
  function Kt(e, t) {
    var _a;
    try {
      const n = `#${CSS.escape(e)}, [data-md-footnote-id="${CSS.escape(e)}"]`, l = (_a = t == null ? void 0 : t.querySelector) == null ? void 0 : _a.call(t, n);
      if (l) return l;
    } catch {
    }
    return document.getElementById(e);
  }
  function qt(e) {
    return /^source-\d+$/i.test(e);
  }
  function Yt(e) {
    const t = it(e);
    if (!t) {
      e.scrollIntoView({
        block: "start",
        behavior: "smooth"
      });
      return;
    }
    const n = e.getBoundingClientRect(), l = t.getBoundingClientRect(), u = t.scrollTop + (n.top - l.top) - Ut;
    t.scrollTo({
      top: Math.max(0, u),
      behavior: "smooth"
    });
  }
  function Pe(e, t) {
    const n = String(e || "").trim(), l = n.startsWith("#") ? n.slice(1) : n;
    if (!l) return false;
    const u = Kt(l, t);
    return u ? (qt(l) ? Yt(u) : u.scrollIntoView({
      block: "nearest",
      behavior: "smooth"
    }), true) : false;
  }
  function Be(e, t) {
    var _a, _b;
    const n = (_a = e == null ? void 0 : e.closest) == null ? void 0 : _a.call(e, ".md-editor-preview");
    return n && t.contains(n) ? n : ((_b = t.querySelector) == null ? void 0 : _b.call(t, ".md-editor-preview")) ?? t;
  }
  function Xt(e) {
    return (e == null ? void 0 : e.querySelector) ? e.querySelector(`[${Ge}]`) : null;
  }
  function we(e) {
    const t = Xt(e);
    if (!t) return;
    const n = !!(e && Z.get(e));
    t.classList.toggle(Wt, !n), t.toggleAttribute("aria-hidden", !n), t.toggleAttribute("disabled", !n), t.setAttribute("data-footnote-return-target", (e && Z.get(e)) ?? "");
  }
  function me(e) {
    e && Z.delete(e), ye = null, we(e);
  }
  function Gt(e, t) {
    e && t ? Z.set(e, t) : e && Z.delete(e), ye = t || null, we(e);
  }
  Ir = function(e) {
    if (!e || typeof e.addEventListener != "function") return;
    const t = (n) => {
      var _a, _b, _c, _d;
      const l = n;
      if (l.metaKey || l.ctrlKey || l.shiftKey || l.altKey || typeof l.button == "number" && l.button !== 0) return;
      const u = (_b = (_a = l.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, `[${Ge}]`);
      if (u instanceof HTMLElement && e.contains(u)) {
        const d = Be(l.target, e), x = d && Z.get(d) || ye;
        if (!x) return;
        n.preventDefault(), n.stopPropagation(), Pe(x, d), me(d);
        return;
      }
      const a = (_d = (_c = l.target) == null ? void 0 : _c.closest) == null ? void 0 : _d.call(_c, "a[href], a[data-md-footnote-to]");
      if (!a || !e.contains(a)) return;
      const h = a.getAttribute(Dt) || "", f = a.getAttribute("href") || "", p = h || (Ht(f) ? f.slice(1) : "");
      if (!p) return;
      const c = Be(l.target, e);
      if (n.preventDefault(), n.stopPropagation(), p && p.startsWith("source-")) {
        const d = a.getAttribute("data-md-footnote-id") || a.id;
        d ? Gt(c, d) : me(c);
      } else me(c);
      Pe(p, c);
    };
    return e.addEventListener("click", t, true), we(e), () => e.removeEventListener("click", t, true);
  };
  const Ve = new lt("s3haim-image-crop-undo-history");
  Ve.version(1).stores({
    histories: "key, updatedAt"
  });
  const ke = Ve.histories, _e = 60, Vt = 350;
  function Zt(e) {
    const t = e.length > 96 ? `${e.slice(0, 48)}:${e.length}` : e, n = typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    return `crop:${t}:${n}`;
  }
  function xe(e) {
    return JSON.stringify(e);
  }
  function Le(e) {
    try {
      const t = JSON.parse(e);
      return !t || typeof t != "object" || !t.crop || typeof t.crop.x != "number" || typeof t.crop.y != "number" || typeof t.zoom != "number" || typeof t.lockRatio != "boolean" || typeof t.keepTransparency != "boolean" ? null : t;
    } catch {
      return null;
    }
  }
  function Ze(e) {
    return !Array.isArray(e) || e.length === 0 ? [] : e.length <= _e ? e : e.slice(e.length - _e);
  }
  async function Jt({ key: e, stack: t, index: n }) {
    if (!e) return;
    const l = Ze(t), u = Math.max(0, Math.min(n ?? l.length - 1, l.length - 1));
    await ke.put({
      key: e,
      stack: l,
      index: u,
      updatedAt: Date.now()
    });
  }
  async function Oe(e) {
    e && await ke.delete(e);
  }
  async function Qt() {
    await ke.clear();
  }
  function er(e, t, n) {
    const l = Array.isArray(e) && e.length > 0 ? e : [];
    if (l.length === 0) return {
      stack: [
        n
      ],
      index: 0,
      changed: true
    };
    const u = Math.max(0, Math.min(t, l.length - 1));
    if (l[u] === n) return {
      stack: l,
      index: u,
      changed: false
    };
    const a = l.slice(0, u + 1);
    a.push(n);
    const h = Ze(a);
    return {
      stack: h,
      index: h.length - 1,
      changed: true
    };
  }
  function tr({ enabled: e, imageSrc: t, getSnapshot: n, applySnapshot: l }) {
    const u = o.useRef([]), a = o.useRef(0), h = o.useRef(false), f = o.useRef(null), p = o.useRef(null), c = o.useRef(null), d = o.useRef(null), x = o.useRef(false), C = o.useRef(false), z = o.useRef(n), j = o.useRef(l);
    z.current = n, j.current = l;
    const [I, _] = o.useState(0), w = o.useCallback(() => _((m) => m + 1), []), T = o.useCallback(() => {
      f.current && (clearTimeout(f.current), f.current = null), p.current && (clearTimeout(p.current), p.current = null);
    }, []), S = o.useCallback((m, E, N) => {
      x.current || d.current !== m || (p.current && clearTimeout(p.current), p.current = setTimeout(() => {
        p.current = null, !(x.current || d.current !== m) && Jt({
          key: m,
          stack: E,
          index: N
        }).then(() => {
          (x.current || d.current !== m) && Oe(m).catch(() => {
          });
        }).catch((W) => {
          console.warn("[image-crop-undo] save failed:", W);
        });
      }, 200));
    }, []), M = o.useCallback(() => {
      f.current && (clearTimeout(f.current), f.current = null);
      const m = d.current, E = c.current;
      if (!m || E == null || x.current) return;
      c.current = null;
      const N = er(u.current, a.current, E);
      N.changed && (u.current = N.stack, a.current = N.index, S(m, N.stack, N.index), w());
    }, [
      w,
      S
    ]);
    o.useEffect(() => {
      if (!t) return;
      x.current = false, T();
      const m = Zt(t);
      return d.current = m, u.current = [], a.current = 0, c.current = null, C.current = false, w(), () => {
        x.current = true, T(), c.current = null;
        const E = d.current;
        d.current = null, u.current = [], a.current = 0, C.current = false, (async () => {
          try {
            E && await Oe(E), await Qt();
          } catch {
          }
        })();
      };
    }, [
      e,
      t,
      w,
      T
    ]);
    const R = o.useCallback(() => {
      if (x.current || C.current) return;
      const m = d.current;
      if (!m) return;
      const E = xe(z.current());
      u.current = [
        E
      ], a.current = 0, C.current = true, S(m, u.current, a.current), w();
    }, [
      w,
      e,
      S
    ]), P = o.useCallback(() => {
      x.current || h.current || !C.current || !d.current || (c.current = xe(z.current()), f.current && clearTimeout(f.current), f.current = setTimeout(() => {
        f.current = null, M();
      }, Vt));
    }, [
      e,
      M
    ]), O = o.useCallback(() => {
      x.current || h.current || !C.current || !d.current || (c.current = xe(z.current()), M());
    }, [
      e,
      M
    ]), F = o.useCallback(() => {
      if (M(), a.current <= 0) return false;
      a.current -= 1;
      const m = u.current[a.current], E = m ? Le(m) : null;
      if (!E) return false;
      h.current = true, j.current(E);
      const N = d.current;
      return N && S(N, u.current, a.current), w(), requestAnimationFrame(() => {
        h.current = false;
      }), true;
    }, [
      w,
      M,
      S
    ]), A = o.useCallback(() => {
      if (M(), a.current >= u.current.length - 1) return false;
      a.current += 1;
      const m = u.current[a.current], E = m ? Le(m) : null;
      if (!E) return false;
      h.current = true, j.current(E);
      const N = d.current;
      return N && S(N, u.current, a.current), w(), requestAnimationFrame(() => {
        h.current = false;
      }), true;
    }, [
      w,
      M,
      S
    ]), L = C.current && a.current > 0, k = C.current && a.current < u.current.length - 1;
    return {
      ensureBaseline: R,
      recordSoon: P,
      recordNow: O,
      undo: F,
      redo: A,
      canUndo: L,
      canRedo: k
    };
  }
  const rr = o.lazy(() => pt(() => import("./NoteImageCropperJsPanel-A2v3IPAj.js").then(async (m) => {
    await m.__tla;
    return m;
  }), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]))), Y = 48, nr = 1.5, or = 0.08, Fe = "relative h-5 w-9 shrink-0 cursor-pointer rounded-full border border-transparent bg-gray-300 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-400 data-[state=checked]:bg-blue-600 dark:bg-odp-borderStrong dark:data-[state=checked]:bg-blue-500", $e = "block h-4 w-4 translate-x-0.5 rounded-full bg-white shadow transition-transform will-change-transform data-[state=checked]:translate-x-[1.125rem]", sr = {
    backgroundColor: "#ffffff",
    backgroundImage: [
      "linear-gradient(45deg, #d4d4d4 25%, transparent 25%)",
      "linear-gradient(-45deg, #d4d4d4 25%, transparent 25%)",
      "linear-gradient(45deg, transparent 75%, #d4d4d4 75%)",
      "linear-gradient(-45deg, transparent 75%, #d4d4d4 75%)"
    ].join(","),
    backgroundSize: "16px 16px",
    backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px"
  }, ar = [
    {
      id: "n",
      className: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-ns-resize"
    },
    {
      id: "s",
      className: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 cursor-ns-resize"
    },
    {
      id: "e",
      className: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2 cursor-ew-resize"
    },
    {
      id: "w",
      className: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize"
    },
    {
      id: "ne",
      className: "right-0 top-0 translate-x-1/2 -translate-y-1/2 cursor-nesw-resize"
    },
    {
      id: "nw",
      className: "left-0 top-0 -translate-x-1/2 -translate-y-1/2 cursor-nwse-resize"
    },
    {
      id: "se",
      className: "right-0 bottom-0 translate-x-1/2 translate-y-1/2 cursor-nwse-resize"
    },
    {
      id: "sw",
      className: "left-0 bottom-0 -translate-x-1/2 translate-y-1/2 cursor-nesw-resize"
    }
  ];
  function De(e, t, n) {
    return {
      width: Math.min(t, Math.max(Y, e.width)),
      height: Math.min(n, Math.max(Y, e.height))
    };
  }
  function ir(e, t, n, l) {
    const u = l.width / 2, a = l.height / 2;
    let h = t, f = n;
    return e.includes("e") && (h = t + u), e.includes("w") && (h = t - u), e.includes("s") && (f = n + a), e.includes("n") && (f = n - a), {
      x: h,
      y: f
    };
  }
  function cr(e, t, n, l, u, a, h) {
    const f = l - t, p = u - n;
    let c = a.width, d = a.height;
    if (e === "e" || e === "w" ? c = Math.abs(f) * 2 : (e === "n" || e === "s" || (c = Math.abs(f) * 2), d = Math.abs(p) * 2), h && a.height > 0) {
      const x = a.width / a.height;
      if (e === "e" || e === "w") d = c / x;
      else if (e === "n" || e === "s") c = d * x;
      else {
        const C = e.includes("e") ? 1 : -1, z = e.includes("s") ? 1 : -1, j = (f * C * x + p * z) / (x * x + 1);
        c = Math.abs(j) * x * 2, d = Math.abs(j) * 2;
      }
    }
    return {
      width: c,
      height: d
    };
  }
  function lr(e) {
    return e.width > e.height ? e.width / e.naturalWidth : e.height / e.naturalHeight;
  }
  function ur(e, t) {
    const n = [
      {
        left: e.originX,
        right: e.originX + e.cellWidth,
        top: e.originY,
        bottom: e.originY + e.cellHeight
      }
    ];
    return t && (Math.abs(t.x - e.originX) > 0.5 || Math.abs(t.y - e.originY) > 0.5 || Math.abs(t.width - e.cellWidth) > 0.5 || Math.abs(t.height - e.cellHeight) > 0.5) && n.push({
      left: t.x,
      right: t.x + t.width,
      top: t.y,
      bottom: t.y + t.height
    }), n;
  }
  function dr(e) {
    return Math.max(16, Math.min(e.width, e.height) * or);
  }
  function ie(e, t, n) {
    let l = null, u = n;
    for (const a of t) {
      const h = Math.abs(e - a);
      h <= u && (l = a, u = h);
    }
    return l;
  }
  function Ue(e, t, n = 0.5) {
    return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n && Math.abs(e.width - t.width) < n && Math.abs(e.height - t.height) < n;
  }
  function fr(e, t, n, l) {
    const u = ur(t, n);
    if (u.length === 0) return null;
    const a = dr(e), h = u.flatMap((R) => [
      R.left,
      R.right
    ]), f = u.flatMap((R) => [
      R.top,
      R.bottom
    ]), p = e.x, c = e.x + e.width, d = e.y, x = e.y + e.height;
    if (l === "translate") {
      let R = 0, P = a + 1, O = 0, F = a + 1;
      for (const L of h) for (const k of [
        L - p,
        L - c
      ]) {
        const m = Math.abs(k);
        m < P && (P = m, R = k);
      }
      for (const L of f) for (const k of [
        L - d,
        L - x
      ]) {
        const m = Math.abs(k);
        m < F && (F = m, O = k);
      }
      if (P > a && F > a) return null;
      const A = {
        x: e.x + (P <= a ? R : 0),
        y: e.y + (F <= a ? O : 0),
        width: e.width,
        height: e.height
      };
      return Ue(e, A) ? null : A;
    }
    const C = ie(p, h, a), z = ie(c, h, a), j = ie(d, f, a), I = ie(x, f, a);
    let _ = C ?? p, w = z ?? c, T = j ?? d, S = I ?? x;
    if (w - _ < Y) if (C != null && z == null) w = _ + e.width;
    else if (z != null && C == null) _ = w - e.width;
    else {
      const R = (p + c) / 2;
      _ = R - e.width / 2, w = R + e.width / 2;
    }
    if (S - T < Y) if (j != null && I == null) S = T + e.height;
    else if (I != null && j == null) T = S - e.height;
    else {
      const R = (d + x) / 2;
      T = R - e.height / 2, S = R + e.height / 2;
    }
    const M = {
      x: _,
      y: T,
      width: w - _,
      height: S - T
    };
    return C == null && z == null && j == null && I == null || Ue(e, M) ? null : M;
  }
  hr = function({ imageSrc: e, fileName: t, onCancel: n, onConfirm: l }) {
    const u = o.useRef(null), a = o.useRef(null), h = o.useRef(null), f = o.useRef(null), p = o.useRef(null), c = o.useRef(null), d = o.useRef(false), x = o.useRef(false), C = o.useRef(0), z = o.useRef(false), j = o.useRef(null), [I, _] = o.useState("easy"), [w, T] = o.useState({
      x: 0,
      y: 0
    }), [S, M] = o.useState(1), [R, P] = o.useState(null), [O, F] = o.useState(false), [A, L] = o.useState(true), [k, m] = o.useState(false), [E, N] = o.useState(""), [W, ee] = o.useState(null), [X, b] = o.useState(null), [v, $] = o.useState(null), [U, H] = o.useState(null), [Qe, ue] = o.useState(null), K = o.useRef(null), J = o.useRef(w), q = o.useRef(S), te = o.useRef(O), re = o.useRef(A), ne = o.useRef(null);
    J.current = w, q.current = S, te.current = O, re.current = A;
    const et = o.useCallback(() => ({
      crop: {
        ...J.current
      },
      zoom: q.current,
      cropSize: a.current ? {
        ...a.current
      } : null,
      lockRatio: te.current,
      keepTransparency: re.current,
      croppedArea: K.current ? {
        ...K.current
      } : null
    }), []), oe = o.useCallback((r) => {
      x.current = true, z.current = false, F(r.lockRatio), te.current = r.lockRatio, re.current = r.keepTransparency, r.cropSize ? (a.current = r.cropSize, P(r.cropSize)) : (a.current = null, P(null)), J.current = r.crop, q.current = r.zoom, T(r.crop), M(r.zoom), r.croppedArea && (K.current = r.croppedArea), window.requestAnimationFrame(() => {
        x.current = false;
      });
    }, []), tt = o.useCallback((r) => {
      if (r.keepTransparency !== re.current) {
        ne.current = r, L(r.keepTransparency), F(r.lockRatio);
        return;
      }
      oe(r);
    }, [
      oe
    ]), { ensureBaseline: ve, recordSoon: se, recordNow: D, undo: Ce, redo: Se } = tr({
      enabled: true,
      imageSrc: e,
      getSnapshot: et,
      applySnapshot: tt
    }), Re = o.useCallback((r) => {
      z.current = true, a.current = r, !C.current && (C.current = window.requestAnimationFrame(() => {
        C.current = 0, P(a.current);
      }));
    }, []), rt = o.useCallback((r) => {
      z.current || j.current || x.current || (J.current = r, T(r), se());
    }, [
      se
    ]);
    o.useEffect(() => () => {
      C.current && window.cancelAnimationFrame(C.current);
    }, []), o.useEffect(() => {
      I === "easy" && (d.current = false);
    }, [
      I
    ]), o.useEffect(() => {
      _("easy"), T({
        x: 0,
        y: 0
      }), M(1), a.current = null, P(null), F(false), L(true), m(false), N(""), K.current = null, ee(null), h.current = null, f.current = null, p.current = null, d.current = false, z.current = false, ne.current = null, $(null), b(null), H(null), ue(null);
    }, [
      e
    ]), o.useEffect(() => {
      if (!e) return;
      let r = false;
      return bt(e).then((i) => {
        r || H(i);
      }).catch(() => {
        r || H(null);
      }), () => {
        r = true;
      };
    }, [
      e
    ]), o.useEffect(() => {
      if (!e) return;
      let r = false;
      const i = A ? null : "#ffffff";
      return yt(e, i, {
        padRatio: nr,
        matteCenter: !!i && !A
      }).then((g) => {
        if (r) {
          URL.revokeObjectURL(g.src);
          return;
        }
        c.current && URL.revokeObjectURL(c.current), c.current = g.src, f.current = g.meta, d.current = false, b(g.src), $(g.meta);
      }).catch(() => {
        r || (b(e), $(null), f.current = null);
      }), () => {
        r = true;
      };
    }, [
      e,
      A
    ]), o.useEffect(() => {
      if (!v || !(U == null ? void 0 : U.hasTransparentMargin)) {
        p.current = null, ue(null);
        return;
      }
      const r = wt(v, U);
      p.current = r, ue(r);
    }, [
      v,
      U
    ]), o.useEffect(() => () => {
      c.current && (URL.revokeObjectURL(c.current), c.current = null);
    }, []), o.useEffect(() => {
      if (I !== "easy") return;
      const r = u.current;
      if (!r) return;
      const i = () => {
        const y = r.querySelector(".reactEasyCrop_CropArea");
        ee((B) => B === y ? B : y);
      };
      i();
      const g = new MutationObserver(i);
      return g.observe(r, {
        childList: true,
        subtree: true
      }), () => g.disconnect();
    }, [
      X,
      I
    ]);
    const de = o.useCallback(() => {
      var _a, _b;
      const r = u.current, i = W ?? (r == null ? void 0 : r.querySelector(".reactEasyCrop_CropArea")), g = r == null ? void 0 : r.getBoundingClientRect();
      if (!i || !g) return {
        cx: 0,
        cy: 0,
        width: ((_a = a.current) == null ? void 0 : _a.width) ?? 0,
        height: ((_b = a.current) == null ? void 0 : _b.height) ?? 0,
        maxWidth: 480,
        maxHeight: 360
      };
      const y = i.getBoundingClientRect();
      return {
        cx: y.left + y.width / 2,
        cy: y.top + y.height / 2,
        width: y.width,
        height: y.height,
        maxWidth: Math.max(Y, g.width - 16),
        maxHeight: Math.max(Y, g.height - 16)
      };
    }, [
      W
    ]), G = o.useCallback((r, i) => {
      var _a;
      const g = h.current;
      if (!g) return;
      const y = lr(g), B = (_a = u.current) == null ? void 0 : _a.getBoundingClientRect(), V = Math.max(Y, ((B == null ? void 0 : B.width) ?? g.width) - 16), at = Math.max(Y, ((B == null ? void 0 : B.height) ?? g.height) - 16), ze = !!(i == null ? void 0 : i.fitNatural) || !a.current ? 1 : Math.min(4, Math.max(1, q.current)), ge = De({
        width: r.width * y * ze,
        height: r.height * y * ze
      }, V, at);
      a.current = ge, P(ge);
      const pe = mt(r, g, 0, ge, 1, 4);
      x.current = true, J.current = pe.crop, q.current = Math.min(4, Math.max(1, pe.zoom)), T(pe.crop), M(q.current), K.current = r, window.requestAnimationFrame(() => {
        x.current = false;
      });
    }, []), je = o.useCallback((r, i) => {
      h.current = r;
      const g = ne.current;
      if (g) {
        ne.current = null, d.current = true, oe(g);
        return;
      }
      G({
        x: i.originX,
        y: i.originY,
        width: i.cellWidth,
        height: i.cellHeight
      }), window.requestAnimationFrame(() => {
        ve(), D();
      });
    }, [
      G,
      oe,
      ve,
      D
    ]), fe = o.useCallback((r, i) => {
      je(r, i);
    }, [
      je
    ]), he = o.useCallback((r = "translate") => {
      if (x.current) return;
      const i = K.current, g = f.current;
      if (!i || !g) return;
      const y = fr(i, g, p.current, r);
      y && G(y);
    }, [
      G
    ]), nt = o.useCallback(() => {
      const r = p.current;
      r && (G(r, {
        fitNatural: true
      }), window.requestAnimationFrame(() => {
        D();
      }));
    }, [
      G,
      D
    ]);
    o.useEffect(() => {
      const r = h.current;
      !v || !r || d.current || (d.current = true, fe(r, v));
    }, [
      v,
      fe,
      X
    ]);
    const Ne = o.useCallback((r, i) => {
      K.current = i;
    }, []), ot = o.useCallback((r) => {
      if (j.current || d.current === false && f.current) return;
      const i = a.current;
      i && Math.abs(i.width - r.width) < 0.5 && Math.abs(i.height - r.height) < 0.5 || (a.current = r, P(r));
    }, []);
    o.useEffect(() => {
      const r = (g) => {
        const y = j.current;
        if (!y) return;
        g.preventDefault();
        const B = de(), V = cr(y.handle, B.cx, B.cy, g.clientX - y.offsetX, g.clientY - y.offsetY, {
          width: B.width,
          height: B.height
        }, y.lockRatio || g.shiftKey);
        Re(De(V, B.maxWidth, B.maxHeight));
      }, i = () => {
        if (!j.current) return;
        j.current = null;
        const g = () => {
          z.current = false, he("resize"), window.requestAnimationFrame(() => {
            D();
          });
        };
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(g);
        });
      };
      return window.addEventListener("pointermove", r, {
        passive: false
      }), window.addEventListener("pointerup", i), window.addEventListener("pointercancel", i), () => {
        window.removeEventListener("pointermove", r), window.removeEventListener("pointerup", i), window.removeEventListener("pointercancel", i);
      };
    }, [
      Re,
      de,
      D,
      he
    ]), o.useEffect(() => {
      if (I !== "easy") return;
      const r = (i) => {
        if (!(i.metaKey || i.ctrlKey) || i.altKey) return;
        const y = i.key.toLowerCase(), B = y === "z" && !i.shiftKey, V = y === "y" || y === "z" && i.shiftKey;
        !B && !V || (i.preventDefault(), i.stopPropagation(), i.stopImmediatePropagation(), !k && (V ? Se() : Ce()));
      };
      return window.addEventListener("keydown", r, true), () => window.removeEventListener("keydown", r, true);
    }, [
      k,
      I,
      Se,
      Ce
    ]);
    const st = async () => {
      const r = K.current;
      if (!(!r || k || !e)) {
        m(true), N("");
        try {
          const i = (t || "image").replace(/\.[^.]+$/, "") || "image", g = {
            keepTransparency: A,
            fileName: A ? `${i}-crop.png` : `${i}-crop.jpg`
          };
          if (f.current) {
            const y = await kt(e, r, f.current, g);
            await l(y.file, y.area);
          } else {
            const B = await vt(X || e, r, g);
            await l(B, r);
          }
        } catch (i) {
          N(i instanceof Error ? i.message : String(i)), m(false);
        }
      }
    }, ae = X;
    return s.jsxs("div", {
      className: "flex h-full min-h-0 flex-col gap-3 overflow-y-auto p-6",
      children: [
        s.jsx("h2", {
          className: "shrink-0 text-lg font-bold text-gray-800 dark:text-odp-fgStrong",
          children: "\uC774\uBBF8\uC9C0 \uC790\uB974\uAE30"
        }),
        s.jsxs(Et, {
          value: I,
          onValueChange: (r) => {
            _(r === "editor" ? "editor" : "easy"), N(""), m(false);
          },
          className: "flex min-h-0 flex-1 flex-col gap-3",
          children: [
            s.jsxs(Mt, {
              className: "flex shrink-0 gap-1 rounded-lg border border-gray-200 p-1 dark:border-odp-borderSoft",
              children: [
                s.jsx(Te, {
                  value: "easy",
                  className: "flex-1 rounded-md px-3 py-1.5 text-xs font-medium text-gray-500 outline-none transition data-[state=active]:bg-blue-600 data-[state=active]:text-white dark:text-odp-muted dark:data-[state=active]:bg-blue-500 dark:data-[state=active]:text-white",
                  children: "\uBAA8\uBC14\uC77C \uC790\uB974\uAE30"
                }),
                s.jsx(Te, {
                  value: "editor",
                  className: "flex-1 rounded-md px-3 py-1.5 text-xs font-medium text-gray-500 outline-none transition data-[state=active]:bg-blue-600 data-[state=active]:text-white dark:text-odp-muted dark:data-[state=active]:bg-blue-500 dark:data-[state=active]:text-white",
                  children: "\uB370\uC2A4\uD06C\uD0D1 \uC790\uB974\uAE30"
                })
              ]
            }),
            s.jsx(Ee, {
              value: "editor",
              className: "flex min-h-0 flex-1 flex-col outline-none data-[state=inactive]:hidden",
              children: s.jsx(o.Suspense, {
                fallback: s.jsxs("div", {
                  className: "flex min-h-[240px] flex-1 items-center justify-center text-sm text-neutral-500 dark:text-neutral-300",
                  children: [
                    s.jsx(Q, {
                      size: 18,
                      className: "mr-2 animate-spin"
                    }),
                    "Cropper.js \uC900\uBE44 \uC911\u2026"
                  ]
                }),
                children: s.jsx(rr, {
                  imageSrc: e,
                  ...t ? {
                    fileName: t
                  } : {},
                  onCancel: n,
                  onConfirm: l
                })
              })
            }),
            s.jsxs(Ee, {
              value: "easy",
              className: "flex min-h-0 flex-1 flex-col gap-3 outline-none data-[state=inactive]:hidden",
              children: [
                s.jsx("p", {
                  className: "shrink-0 text-xs text-gray-500 dark:text-odp-muted",
                  children: "\uBAA8\uC11C\uB9AC\xB7\uBCC0\uC744 \uB4DC\uB798\uADF8\uD574 \uBE44\uC728\uC744 \uC790\uC720\uB86D\uAC8C \uC870\uC808\uD558\uC138\uC694. Shift\uB97C \uB204\uB974\uBA74 \uBE44\uC728\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uC774\uBBF8\uC9C0 \uBC14\uAE65(\uD22C\uBA85 \uC5EC\uBC31)\uAE4C\uC9C0 \uC798\uB77C \uB4A4\uCABD\uC5D0\uC11C\uBD80\uD130 \uC790\uB97C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uD22C\uBA85 PNG\uB294 \uC6D0\uBCF8\xB7\uBD88\uD22C\uBA85 \uCF58\uD150\uCE20 \uAC00\uC7A5\uC790\uB9AC\uC5D0 \uAC00\uAE4C\uC774 \uB450\uBA74 \uD06C\uAE30 \uC870\uC808\xB7\uC774\uB3D9 \uBAA8\uB450 \uC790\uB3D9\uC73C\uB85C \uB9DE\uCDA5\uB2C8\uB2E4."
                }),
                s.jsxs("div", {
                  ref: u,
                  className: "relative min-h-[220px] w-full flex-1 overflow-hidden rounded-lg",
                  style: A ? sr : {
                    backgroundColor: "#ffffff"
                  },
                  children: [
                    ae ? s.jsx(xt, {
                      image: ae,
                      crop: w,
                      zoom: S,
                      minZoom: 1,
                      maxZoom: 4,
                      ...R ? {
                        cropSize: R,
                        aspect: R.width / Math.max(1, R.height)
                      } : {},
                      zoomWithScroll: true,
                      showGrid: true,
                      style: {
                        containerStyle: {
                          backgroundColor: "transparent"
                        },
                        cropAreaStyle: {
                          overflow: "visible"
                        }
                      },
                      onCropChange: rt,
                      onZoomChange: (r) => {
                        z.current || j.current || x.current || (q.current = r, M(r), se());
                      },
                      onCropComplete: Ne,
                      onCropAreaChange: Ne,
                      onCropSizeChange: ot,
                      onInteractionEnd: () => {
                        he("translate"), window.requestAnimationFrame(() => {
                          D();
                        });
                      },
                      onMediaLoaded: (r) => {
                        h.current = r;
                        const i = f.current ?? v;
                        d.current || !i || (d.current = true, fe(r, i));
                      }
                    }) : s.jsxs("div", {
                      className: "flex h-full items-center justify-center text-sm text-neutral-500 dark:text-neutral-300",
                      children: [
                        s.jsx(Q, {
                          size: 18,
                          className: "mr-2 animate-spin"
                        }),
                        "\uC900\uBE44 \uC911\u2026"
                      ]
                    }),
                    W ? ct.createPortal(ar.map((r) => s.jsx("button", {
                      type: "button",
                      "aria-label": `crop-handle-${r.id}`,
                      className: `pointer-events-auto absolute z-20 h-3.5 w-3.5 touch-none rounded-sm border border-white bg-blue-500 shadow ${r.className}`,
                      onPointerDown: (i) => {
                        i.preventDefault(), i.stopPropagation(), i.currentTarget.setPointerCapture(i.pointerId);
                        const g = de(), y = ir(r.id, g.cx, g.cy, {
                          width: g.width,
                          height: g.height
                        });
                        z.current = true, a.current = {
                          width: g.width,
                          height: g.height
                        }, j.current = {
                          handle: r.id,
                          offsetX: i.clientX - y.x,
                          offsetY: i.clientY - y.y,
                          lockRatio: O
                        };
                      }
                    }, r.id)), W) : null
                  ]
                }),
                Qe && (U == null ? void 0 : U.hasTransparentMargin) ? s.jsxs("button", {
                  type: "button",
                  onClick: nt,
                  disabled: k || !ae,
                  className: "inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 dark:border-odp-borderSoft dark:text-odp-fgStrong dark:hover:bg-odp-focusBg",
                  children: [
                    s.jsx(Ct, {
                      size: 14
                    }),
                    "\uD22C\uBA85 \uC81C\uC678 \xB7 \uCF58\uD150\uCE20\uC5D0 \uB9DE\uCD94\uAE30"
                  ]
                }) : null,
                s.jsxs("label", {
                  className: "flex items-center gap-2 text-xs text-gray-600 dark:text-odp-muted",
                  children: [
                    s.jsx("span", {
                      className: "shrink-0",
                      children: "\uD655\uB300"
                    }),
                    s.jsx("input", {
                      type: "range",
                      min: 1,
                      max: 4,
                      step: 0.01,
                      value: S,
                      onChange: (r) => {
                        const i = Number(r.target.value);
                        q.current = i, M(i), se();
                      },
                      onPointerUp: () => D(),
                      onKeyUp: () => D(),
                      className: "w-full accent-blue-600"
                    })
                  ]
                }),
                s.jsxs("label", {
                  className: "flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2 dark:border-odp-borderSoft",
                  children: [
                    s.jsxs("span", {
                      className: "min-w-0",
                      children: [
                        s.jsx("span", {
                          className: "block text-xs font-medium text-gray-800 dark:text-odp-fgStrong",
                          children: "\uBE44\uC728 \uC7A0\uAE08"
                        }),
                        s.jsx("span", {
                          className: "mt-0.5 block text-[10px] text-gray-500 dark:text-odp-muted",
                          children: "\uB044\uBA74 \uAC00\uB85C\xB7\uC138\uB85C\uB97C \uB530\uB85C \uB298\uB824 \uBE44\uC728\uC744 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4."
                        })
                      ]
                    }),
                    s.jsx(Me, {
                      className: Fe,
                      checked: O,
                      onCheckedChange: (r) => {
                        const i = !!r;
                        te.current = i, F(i), window.requestAnimationFrame(() => {
                          D();
                        });
                      },
                      "aria-label": "\uBE44\uC728 \uC7A0\uAE08",
                      children: s.jsx(Ae, {
                        className: $e
                      })
                    })
                  ]
                }),
                s.jsxs("label", {
                  className: "flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2 dark:border-odp-borderSoft",
                  children: [
                    s.jsxs("span", {
                      className: "min-w-0",
                      children: [
                        s.jsx("span", {
                          className: "block text-xs font-medium text-gray-800 dark:text-odp-fgStrong",
                          children: "PNG \uD22C\uBA85 \uBC30\uACBD \uC720\uC9C0"
                        }),
                        s.jsx("span", {
                          className: "mt-0.5 block text-[10px] text-gray-500 dark:text-odp-muted",
                          children: "\uB044\uBA74 \uD770 \uBC30\uACBD JPEG\uB85C \uC800\uC7A5\uD569\uB2C8\uB2E4. \uCF1C\uBA74 \uD22C\uBA85 \uC5EC\uBC31\uC744 \uCCB4\uD06C\uBB34\uB2AC\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4."
                        })
                      ]
                    }),
                    s.jsx(Me, {
                      className: Fe,
                      checked: A,
                      onCheckedChange: (r) => {
                        L(!!r);
                      },
                      "aria-label": "PNG \uD22C\uBA85 \uBC30\uACBD \uC720\uC9C0",
                      children: s.jsx(Ae, {
                        className: $e
                      })
                    })
                  ]
                }),
                E ? s.jsx("p", {
                  className: "text-xs text-red-600 dark:text-red-300",
                  children: E
                }) : null,
                s.jsxs("div", {
                  className: "flex justify-end gap-2",
                  children: [
                    s.jsxs("button", {
                      type: "button",
                      onClick: n,
                      disabled: k,
                      className: "inline-flex items-center gap-1.5 rounded px-4 py-2 text-sm font-medium text-gray-700 transition bg-gray-100 hover:bg-gray-200 disabled:opacity-50 dark:bg-odp-bgSoft dark:text-odp-fgStrong dark:hover:bg-odp-focusBg",
                      children: [
                        s.jsx(St, {
                          size: 16
                        }),
                        "\uB4A4\uB85C"
                      ]
                    }),
                    s.jsxs("button", {
                      type: "button",
                      onClick: () => {
                        st();
                      },
                      disabled: k || !ae,
                      className: "inline-flex items-center gap-1.5 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50",
                      children: [
                        k ? s.jsx(Q, {
                          size: 16,
                          className: "animate-spin"
                        }) : s.jsx(Ye, {
                          size: 16
                        }),
                        k ? "\uC801\uC6A9 \uC911\u2026" : "\uC790\uB974\uAE30 \uC801\uC6A9"
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
  };
  const We = 30;
  function ce(e) {
    return e ? e.endsWith("px") ? e.slice(0, -2) : e : "";
  }
  function le(e) {
    const t = String(e ?? "").trim();
    if (!t) return {
      normalized: null,
      error: null
    };
    const n = ft(t);
    return n ? {
      normalized: n,
      error: null
    } : {
      normalized: null,
      error: "\uC22B\uC790, px, %, vh, vw \uD615\uC2DD\uB9CC \uC785\uB825\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. (\uC608: 320, 320px, 50%, 40vh, 60vw)"
    };
  }
  function He(e) {
    return e ? Ke(e) && e.length > We ? e.slice(0, We) : e : "";
  }
  Pr = function({ isOpen: e, onClose: t, path: n = "", kind: l = "wiki", initialWidth: u, initialHeight: a, imageSrc: h = "", onApply: f, onStartFreeTransform: p, onCrop: c, onConvertToWiki: d, onConvertToImgbb: x }) {
    const [C, z] = o.useState(() => ce(u)), [j, I] = o.useState(() => ce(a)), [_, w] = o.useState(""), [T, S] = o.useState(false), [M, R] = o.useState(false), [P, O] = o.useState(false);
    o.useEffect(() => {
      e && (z(ce(u)), I(ce(a)), w(""), S(false), R(false), O(false));
    }, [
      e,
      u,
      a,
      n,
      h
    ]);
    const F = o.useMemo(() => He(n), [
      n
    ]), A = l === "markdown" && typeof d == "function", L = typeof x == "function" && !ut(n), k = M || P, m = o.useMemo(() => {
      if (!n) return "";
      const b = He(n), v = le(C).normalized, $ = le(j).normalized;
      if (l === "markdown") {
        const H = [];
        return v && H.push(`w=${v}`), $ && H.push(`h=${$}`), H.length ? `![](${b}){${H.join(" ")}}` : `![](${b})`;
      }
      const U = [];
      return v && U.push(`w=${v}`), $ && U.push(`h=${$}`), U.length ? `![[${b}|${U.join(" ")}]]` : `![[${b}]]`;
    }, [
      n,
      l,
      C,
      j
    ]), E = () => {
      const b = le(C);
      if (b.error) return w(b.error), null;
      const v = le(j);
      return v.error ? (w(v.error), null) : (w(""), {
        width: b.normalized,
        height: v.normalized
      });
    }, N = () => {
      const b = E();
      b && (f == null ? void 0 : f(b), t == null ? void 0 : t());
    }, W = async () => {
      if (!A || k) return;
      const b = E();
      if (b) {
        R(true), w("");
        try {
          await (d == null ? void 0 : d(b)), t == null ? void 0 : t();
        } catch (v) {
          const $ = v instanceof Error && v.message ? v.message : "wiki image\uB85C \uBCC0\uACBD\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.";
          w($);
        } finally {
          R(false);
        }
      }
    }, ee = async () => {
      if (!L || k) return;
      const b = E();
      if (b) {
        O(true), w("");
        try {
          await (x == null ? void 0 : x(b)), t == null ? void 0 : t();
        } catch (v) {
          const $ = v instanceof Error && v.message ? v.message : "ImgBB\uB85C \uBCC0\uD658\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.";
          w($);
        } finally {
          O(false);
        }
      }
    }, X = !!h && typeof c == "function";
    return s.jsx(dt, {
      isOpen: e,
      onClose: T ? () => S(false) : t,
      onConfirm: T || k ? void 0 : N,
      contentClassName: T ? "max-w-2xl w-[min(96vw,42rem)] max-h-[90vh] h-[min(90vh,720px)]" : "max-w-lg",
      resizeHeight: T,
      layoutKey: T ? "crop" : "size",
      children: T ? s.jsx(hr, {
        imageSrc: h,
        fileName: Ke(n) ? "image" : n,
        onCancel: () => S(false),
        onConfirm: async (b, v) => {
          await (c == null ? void 0 : c({
            file: b,
            widthPx: v.width,
            heightPx: v.height
          })), S(false), t == null ? void 0 : t();
        }
      }) : s.jsxs("div", {
        className: "p-6 flex flex-col gap-4",
        children: [
          s.jsx("h2", {
            className: "text-lg font-bold text-gray-800 dark:text-odp-fgStrong",
            children: "\uC774\uBBF8\uC9C0 \uD06C\uAE30"
          }),
          s.jsx("p", {
            className: "text-xs text-gray-500 dark:text-odp-muted break-all",
            children: F
          }),
          s.jsxs("label", {
            className: "block",
            children: [
              s.jsx("span", {
                className: "block text-sm font-medium text-gray-700 dark:text-odp-fgStrong mb-1",
                children: "\uB108\uBE44 (\uBE44\uC6B0\uBA74 \uAE30\uBCF8)"
              }),
              s.jsx("input", {
                type: "text",
                value: C,
                onChange: (b) => z(b.target.value),
                onKeyDown: (b) => {
                  b.key === "Enter" && (b.preventDefault(), N());
                },
                placeholder: "\uC608: 320 / 320px / 50% / 60vw",
                disabled: k,
                className: "w-full rounded border border-gray-300 dark:border-odp-borderStrong bg-white dark:bg-odp-bgSoft px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-60"
              })
            ]
          }),
          s.jsxs("label", {
            className: "block",
            children: [
              s.jsx("span", {
                className: "block text-sm font-medium text-gray-700 dark:text-odp-fgStrong mb-1",
                children: "\uB192\uC774 (\uBE44\uC6B0\uBA74 \uAE30\uBCF8)"
              }),
              s.jsx("input", {
                type: "text",
                value: j,
                onChange: (b) => I(b.target.value),
                onKeyDown: (b) => {
                  b.key === "Enter" && (b.preventDefault(), N());
                },
                placeholder: "\uC608: 240 / 240px / 40% / 40vh",
                disabled: k,
                className: "w-full rounded border border-gray-300 dark:border-odp-borderStrong bg-white dark:bg-odp-bgSoft px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-60"
              })
            ]
          }),
          s.jsx("p", {
            className: "text-xs text-gray-500 dark:text-odp-muted break-all",
            children: m
          }),
          _ ? s.jsx("p", {
            className: "text-xs text-red-600 dark:text-red-300",
            children: _
          }) : null,
          s.jsxs("div", {
            className: "flex flex-wrap justify-end gap-2",
            children: [
              A ? s.jsxs("button", {
                type: "button",
                onClick: () => {
                  W();
                },
                disabled: k,
                className: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-odp-fgStrong bg-gray-100 dark:bg-odp-bgSoft hover:bg-gray-200 dark:hover:bg-odp-focusBg rounded transition disabled:opacity-60",
                children: [
                  M ? s.jsx(Q, {
                    size: 16,
                    className: "animate-spin"
                  }) : s.jsx(Rt, {
                    size: 16
                  }),
                  "wiki image\uB85C \uBCC0\uACBD"
                ]
              }) : null,
              L ? s.jsxs("button", {
                type: "button",
                onClick: () => {
                  ee();
                },
                disabled: k,
                className: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-odp-fgStrong bg-gray-100 dark:bg-odp-bgSoft hover:bg-gray-200 dark:hover:bg-odp-focusBg rounded transition disabled:opacity-60",
                children: [
                  P ? s.jsx(Q, {
                    size: 16,
                    className: "animate-spin"
                  }) : s.jsx(jt, {
                    size: 16
                  }),
                  "ImgBB\uB85C \uBCC0\uD658"
                ]
              }) : null,
              X ? s.jsxs("button", {
                type: "button",
                onClick: () => S(true),
                disabled: k,
                className: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-odp-fgStrong bg-gray-100 dark:bg-odp-bgSoft hover:bg-gray-200 dark:hover:bg-odp-focusBg rounded transition disabled:opacity-60",
                children: [
                  s.jsx(Ye, {
                    size: 16
                  }),
                  "\uC790\uB974\uAE30"
                ]
              }) : null,
              typeof p == "function" ? s.jsxs("button", {
                type: "button",
                onClick: () => {
                  p(), t == null ? void 0 : t();
                },
                disabled: k,
                className: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-odp-fgStrong bg-gray-100 dark:bg-odp-bgSoft hover:bg-gray-200 dark:hover:bg-odp-focusBg rounded transition disabled:opacity-60",
                children: [
                  s.jsx(Nt, {
                    size: 16
                  }),
                  "\uC790\uC720\uBCC0\uD615"
                ]
              }) : null,
              s.jsxs("button", {
                type: "button",
                onClick: t,
                disabled: k,
                className: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-odp-fgStrong bg-gray-100 dark:bg-odp-bgSoft hover:bg-gray-200 dark:hover:bg-odp-focusBg rounded transition disabled:opacity-60",
                children: [
                  s.jsx(zt, {
                    size: 16
                  }),
                  "\uCDE8\uC18C"
                ]
              }),
              s.jsxs("button", {
                type: "button",
                onClick: N,
                disabled: k,
                className: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded transition disabled:opacity-60",
                children: [
                  s.jsx(Tt, {
                    size: 16
                  }),
                  "\uC801\uC6A9"
                ]
              })
            ]
          })
        ]
      })
    });
  };
  function gr(e) {
    const t = String(e ?? "").trim();
    return t && qe(t) ? t : null;
  }
  Je = function(e, t) {
    const n = String(e ?? "").trim(), l = gr(n), [u, a] = o.useState(() => l);
    return o.useEffect(() => {
      if (!n) {
        a(null);
        return;
      }
      if (qe(n)) {
        a(n);
        return;
      }
      let h = false;
      return a(null), At(n, typeof t == "function" ? t : async () => null).then((p) => {
        h || a(p || null);
      }), () => {
        h = true;
      };
    }, [
      n,
      t
    ]), l || u;
  };
  function pr({ cover: e }) {
    const t = o.useMemo(() => gt(e.webfonts), [
      e.webfonts
    ]);
    return t ? s.jsx("style", {
      "data-note-cover-webfonts": "1",
      children: t
    }) : null;
  }
  function mr({ path: e, getPresignedUrl: t }) {
    const n = Je(e, t);
    return n ? s.jsx("img", {
      src: n,
      alt: "",
      className: "pointer-events-none absolute inset-0 h-full w-full object-cover",
      draggable: false
    }) : null;
  }
  function xr({ path: e, getPresignedUrl: t }) {
    const n = Je(e, t);
    return n ? s.jsx("img", {
      src: n,
      alt: "",
      className: "h-full w-full object-fill",
      draggable: false
    }) : s.jsx("div", {
      className: "flex h-full w-full items-center justify-center bg-neutral-100 text-[10px] text-neutral-400",
      children: "\uC774\uBBF8\uC9C0"
    });
  }
  function be(e) {
    return {
      position: "absolute",
      left: `${e.x}%`,
      top: `${e.y}%`,
      width: `${e.w}%`,
      height: `${e.h}%`
    };
  }
  br = function({ el: e, strictClip: t = false }) {
    const n = e.text ?? "";
    return s.jsx("div", {
      className: "h-full w-full",
      style: Lt(e),
      "data-cover-shape": e.type,
      children: n ? s.jsx("div", {
        style: Ft(e),
        children: s.jsx("div", {
          style: $t(e, {
            strictClip: t
          }),
          children: n
        })
      }) : null
    });
  };
  Br = function({ cover: e, getPresignedUrl: t, className: n = "", style: l, showFrameOutline: u = false, renderElements: a = true, children: h }) {
    const f = It(e.layout), p = e.bg.color || "#ffffff";
    return s.jsxs("div", {
      className: `export-pdf-cover relative z-2 overflow-hidden bg-white text-gray-900 ${n}`,
      style: {
        width: "var(--print-page-width)",
        height: "var(--print-page-height)",
        backgroundColor: p,
        ...l
      },
      "data-note-cover": "1",
      onContextMenu: (c) => {
        c.stopPropagation();
      },
      children: [
        s.jsx(pr, {
          cover: e
        }),
        e.bg.imagePath ? s.jsx(mr, {
          path: e.bg.imagePath,
          getPresignedUrl: t
        }) : null,
        s.jsxs("div", {
          className: `absolute top-0 bottom-0 ${u ? "outline outline-1 outline-dashed outline-blue-400/70" : ""}`,
          style: {
            left: `${f.leftPct}%`,
            width: `${f.widthPct}%`
          },
          "data-cover-frame": "1",
          children: [
            a ? e.elements.map((c) => c.type === "text" ? s.jsx("div", {
              "data-cover-el": c.id,
              style: {
                ...be(c),
                ..._t(c)
              },
              children: c.text
            }, c.id) : ht(c) ? s.jsx("div", {
              "data-cover-el": c.id,
              style: be(c),
              children: s.jsx(br, {
                el: c
              })
            }, c.id) : s.jsx("div", {
              "data-cover-el": c.id,
              style: be(c),
              children: s.jsx(xr, {
                path: c.path,
                getPresignedUrl: t
              })
            }, c.id)) : null,
            h
          ]
        })
      ]
    });
  };
});
export {
  Br as C,
  hr as N,
  Pr as W,
  __tla,
  Mr as a,
  Ir as b,
  _t as c,
  br as d,
  $t as e,
  Ft as f,
  Pt as g,
  Lt as h,
  Ht as i,
  Ar as n,
  Tr as r,
  Je as u,
  Er as w
};
