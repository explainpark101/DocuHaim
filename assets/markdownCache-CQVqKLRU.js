const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-jsqr-781CUKnt.js","assets/vendor-react-BPvvDyqO.js"])))=>i.map(i=>d[i]);
import { e as de, s as bs, f as ke, P as Ie, g as Ne, h as ks, M as ws, O as eo, p as ys, i as Cs, I as rr, r as Ss, j as Yn, k as vs, l as Ms, n as na, o as js, q as Es, t as Ts, T as B, v as Ae, w as Ls, x as Is, b as to, R as ze, y as Ns, z as Fe, A as As, B as Ps, C as ra, G as aa, H as $s, J as Ds, K as oa, L as Rs, Q as Hs, S as Bs, U as _s, V as sa, W as Os, X as zs, Y as Fs, Z as Ks, _ as Ws, $ as qs, a0 as Us, a1 as Vs, a2 as Xs, a3 as Ys, a4 as Qs, a5 as Gs, a6 as Zs, a7 as Js, a8 as ei, a9 as ti, aa as ni, ab as ri, ac as ai, ad as oi, ae as si, af as ii, ag as li } from "./vendor-tiptap-fs3E1wXX.js";
import { r as h, j as l, c as ci, a as ui, __tla as __tla_0 } from "./vendor-react-BPvvDyqO.js";
import { A as Qn, m as nt } from "./vendor-motion-Bv-XITR_.js";
import { t as di, O as fi } from "./index-flVIUjar.js";
import { d as hi, c as rt, aa as pi, C as mi, p as gi, dF as xi, aZ as ia, gj as no, km as ro, kn as ao, eM as bi, iM as ki, eY as sn, a9 as Cr, ko as wi, fv as yi, kp as oo, j1 as la, z as Ci, b9 as so, kq as Si, kr as vi, bA as Mi, ks as io, __tla as __tla_1 } from "./index-CpwVLNEO.js";
import { a as ji, b as Ei, e as Ti, i as Li } from "./downloadImageSrc-CWtUMjFW.js";
import { g as Ii } from "./Kbd-Cnuyx3cZ.js";
import { _ as Ni } from "./vendor-aws-hJDgVEKM.js";
import { s as ar, bx as Ai, P as ca, a_ as Pi, by as $i, bz as Di, u as Ri, aU as ua, J as da, U as lo, R as co, T as Hi, bA as Bi, aH as _i, v as Oi, D as zi, l as or, be as uo, w as Fi, bB as Ki, E as Sr, bk as Wi, X as Gn, at as qi, d as Ui, I as Vi, e as Xi, f as Yi, j as Qi, b5 as Gi, b6 as Zi, g as Ji, h as el, i as fa, Q as tl, bg as nl, k as ha, ba as rl, bb as al, bc as ol, bd as sl, V as Xt, b1 as jt, aW as il, S as ll, aY as cl, a9 as ul, n as fo, bf as dl, bi as fl, b7 as hl, b8 as pl, b9 as ml, bC as gl, bD as xl, bE as bl, bF as ho, C as po, y as mo, x as kl } from "./vendor-lucide-BxR1KMEn.js";
import { a9 as wl, aa as yl, ab as Cl, ac as Sl, ad as vl, ae as Ml, _ as Et, a0 as Tt, a1 as Zn, a3 as Lt, a4 as It, a5 as Nt, a7 as Ee, a8 as Te, v as $t, w as un, x as dn, y as fn, z as hn, A as pn, n as jl, T as El, P as Tl, C as Ll } from "./vendor-radix-DkkvgW7s.js";
import { e as go, __tla as __tla_2 } from "./bootSplash-Z2krRgC9.js";
import { i as vr, s as Il, c as pa, N as Nl, r as Al, p as Pl, a as $l, d as Dl } from "./codeBlockCommentTogglePlan-BF4XZbkO.js";
import { b as At, d as tn, e as ma, f as xo, a as Rl, s as Hl, g as ga, h as Bl, i as _l } from "./emojiShortcode-DPhGgcrh.js";
import { W as Ol, __tla as __tla_3 } from "./CoverSlide-C_2rcPNT.js";
import { c as zl, f as Fl } from "./pretextMeasure-CjJHEvjB.js";
import { haimTableToHtml as Kl } from "./toHtml-TzR3qoQk.js";
import { p as Wl } from "./mdEditorSelectionWrap-4RQOKfJ-.js";
import { k as ql } from "./vendor-katex-NqpuB_gR.js";
import { r as Ul, l as Vl } from "./haimCodeTabSettings-B-S365oc.js";
import { b as Xl, s as Yl, h as Ql, f as Gl, a as Zl, l as Jl } from "./haimCodeBlockLanguages-BStQPvla.js";
import { c as ec, __tla as __tla_4 } from "./lazyMermaid-BcnyKPEC.js";
import { c as tc, g as nc } from "./vendor-highlight-Dm7Q9DxH.js";
let gn, Hu, oh, $o, ah, vd, wr, Nd, jf, Ec, sh, ff, th, Ru, Yf, eh, Na, Du, Gf, Zf, rh, nh, To, Mo, Jf, Qf;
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
  })(),
  (() => {
    try {
      return __tla_2;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_3;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_4;
    } catch {
    }
  })()
]).then(async () => {
  function rc() {
    var _a2;
    return typeof navigator > "u" ? false : !!((_a2 = navigator.ink) == null ? void 0 : _a2.requestPresenter);
  }
  async function ac(e) {
    const t = navigator.ink;
    if (!(t == null ? void 0 : t.requestPresenter)) return null;
    try {
      return await t.requestPresenter({
        presentationArea: e
      });
    } catch {
      return null;
    }
  }
  async function bo(e) {
    const { src: t, inkCanvas: n, highlightCanvas: r } = e, a = await sc(t), o = ("width" in a, a.width), s = ("height" in a, a.height), c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(o)), c.height = Math.max(1, Math.round(s));
    const u = c.getContext("2d");
    if (!u) throw new Error("Canvas 2D unavailable");
    if (u.imageSmoothingEnabled = true, u.imageSmoothingQuality = "high", u.drawImage(a, 0, 0, c.width, c.height), n && n.width > 0 && n.height > 0 && u.drawImage(n, 0, 0, c.width, c.height), r && r.width > 0 && r.height > 0 && u.drawImage(r, 0, 0, c.width, c.height), "close" in a && typeof a.close == "function") try {
      a.close();
    } catch {
    }
    return c;
  }
  function nn(e) {
    return new Promise((t, n) => {
      e.toBlob((r) => {
        r ? t(r) : n(new Error("Failed to encode PNG"));
      }, "image/png");
    });
  }
  async function oc(e) {
    const t = await bo(e);
    return nn(t);
  }
  async function sc(e) {
    try {
      const t = await fetch(e, {
        mode: "cors",
        credentials: "omit"
      });
      if (!t.ok) throw new Error(`fetch ${t.status}`);
      const n = await t.blob();
      return await createImageBitmap(n);
    } catch {
      return await ic(e);
    }
  }
  function ic(e) {
    return new Promise((t, n) => {
      const r = new Image();
      r.crossOrigin = "anonymous", r.onload = () => t(r), r.onerror = () => n(new Error("Image load failed for composite")), r.src = e;
    });
  }
  function mn(e) {
    return Math.max(e.diameterX, e.diameterY);
  }
  function ko(e) {
    return e.dash === "solid" && Math.abs(e.diameterX - e.diameterY) > 0.05;
  }
  function lc(e, t) {
    return !(t >= 8) || !(e >= 1) ? 1 : W(e / t, 0.25, 12);
  }
  function xa(e, t, n) {
    const r = Math.max(4, Math.min(96, Math.min(t, n) * 0.08));
    return W(e, 0.5, r);
  }
  function wo(e, t) {
    if (e.length < 2) return 0;
    const n = Math.max(0, t - 1), r = Math.min(e.length - 1, t + 1);
    if (n === r) {
      const s = e[Math.max(0, t - 1)], c = e[t];
      return Math.atan2(c.y - s.y, c.x - s.x);
    }
    const a = e[n], o = e[r];
    return Math.atan2(o.y - a.y, o.x - a.x);
  }
  function yo(e, t) {
    if (e.length === 0) return [];
    const n = e[0];
    if (!n) return [];
    const r = Math.max(0.5, t), a = [
      {
        ...n
      }
    ];
    let o = 0;
    for (let s = 1; s < e.length; s += 1) {
      const c = e[s - 1], u = e[s], p = Math.hypot(u.x - c.x, u.y - c.y);
      if (p < 1e-6) continue;
      let f = 0;
      for (; o + (p - f) >= r; ) {
        const m = r - o, g = (f + m) / p;
        a.push({
          x: c.x + (u.x - c.x) * g,
          y: c.y + (u.y - c.y) * g,
          pressure: c.pressure + (u.pressure - c.pressure) * g
        }), f += m, o = 0;
      }
      o += p - f;
    }
    return a;
  }
  const cc = [
    {
      value: "300",
      label: "Light 300"
    },
    {
      value: "400",
      label: "Regular 400"
    },
    {
      value: "500",
      label: "Medium 500"
    },
    {
      value: "600",
      label: "Semibold 600"
    },
    {
      value: "700",
      label: "Bold 700"
    },
    {
      value: "800",
      label: "ExtraBold 800"
    }
  ], uc = [
    {
      value: "multiply",
      label: "Multiply"
    },
    {
      value: "overlay",
      label: "Overlay"
    },
    {
      value: "soft-light",
      label: "Soft light"
    },
    {
      value: "screen",
      label: "Screen"
    },
    {
      value: "darken",
      label: "Darken"
    },
    {
      value: "lighten",
      label: "Lighten"
    },
    {
      value: "color-burn",
      label: "Color burn"
    },
    {
      value: "normal",
      label: "Normal"
    }
  ];
  function W(e, t, n) {
    return Math.min(n, Math.max(t, e));
  }
  const Co = 0.92, ba = 0.35;
  function dc(e, t) {
    const n = e.x - t.x, r = e.y - t.y;
    return n * n + r * r;
  }
  function So(e, t, n = Co) {
    const r = W(n, 0.05, 1);
    return {
      x: e.x + (t.x - e.x) * r,
      y: e.y + (t.y - e.y) * r,
      pressure: e.pressure + (t.pressure - e.pressure) * r
    };
  }
  function fc(e, t, n, r = Co) {
    let a = t;
    const o = ba * ba;
    for (const s of n) {
      a = So(a, s, r);
      const c = e[e.length - 1];
      !c || dc(c, a) >= o ? e.push({
        ...a
      }) : (c.x = a.x, c.y = a.y, c.pressure = a.pressure);
    }
    return a;
  }
  function hc(e) {
    if (e.length === 0) return "";
    const t = e[0];
    if (!t) return "";
    if (e.length === 1) return `M ${t.x} ${t.y} L ${t.x + 0.01} ${t.y}`;
    if (e.length === 2) {
      const r = e[1];
      return `M ${t.x} ${t.y} L ${r.x} ${r.y}`;
    }
    let n = `M ${t.x} ${t.y}`;
    for (let r = 0; r < e.length - 1; r += 1) {
      const a = e[r === 0 ? 0 : r - 1], o = e[r], s = e[r + 1], c = e[r + 2 < e.length ? r + 2 : r + 1], u = o.x + (s.x - a.x) / 6, p = o.y + (s.y - a.y) / 6, f = s.x - (c.x - o.x) / 6, m = s.y - (c.y - o.y) / 6;
      n += ` C ${u} ${p} ${f} ${m} ${s.x} ${s.y}`;
    }
    return n;
  }
  function sr(e) {
    if (e.dash !== "dashed") return;
    const t = mn(e), n = Math.max(2, t * 1.2);
    return `${Math.max(2, t * 2.2)} ${n}`;
  }
  function ir(e) {
    return e === "square" ? "square" : "round";
  }
  function lr(e) {
    return e === "square" ? "miter" : "round";
  }
  function pc(e) {
    switch (e) {
      case "overlay":
        return "overlay";
      case "soft-light":
        return "soft-light";
      case "screen":
        return "screen";
      case "darken":
        return "darken";
      case "lighten":
        return "lighten";
      case "color-burn":
        return "color-burn";
      case "normal":
        return "source-over";
      default:
        return "multiply";
    }
  }
  function ka(e, t, n) {
    e.lineCap = ir(t.shape), e.lineJoin = lr(t.shape), e.miterLimit = 2, e.lineWidth = Math.max(0.5, n), e.globalAlpha = W(t.opacity, 0.02, 1);
    const r = sr(t);
    r ? e.setLineDash(r.split(" ").map(Number)) : e.setLineDash([]);
  }
  function mc(e, t, n, r, a = 1) {
    const o = Math.max(0.25, t.diameterX * a / 2), s = Math.max(0.25, t.diameterY * a / 2);
    e.save(), e.translate(n.x, n.y), e.rotate(r), e.beginPath(), t.shape === "square" ? e.rect(-o, -s, o * 2, s * 2) : e.ellipse(0, 0, o, s, 0, 0, Math.PI * 2), e.fill(), e.restore();
  }
  function vo(e, t) {
    if (t.points.length < 1) return;
    if (e.globalAlpha = W(t.opacity, 0.02, 1), ko(t)) {
      const a = Math.max(0.75, Math.min(t.diameterX, t.diameterY) * 0.4), o = yo(t.points, a);
      for (let s = 0; s < o.length; s += 1) {
        const c = o[s], u = Math.min(t.points.length - 1, Math.round(s / Math.max(1, o.length - 1) * (t.points.length - 1))), p = wo(t.points, u), f = t.kind === "pressure" ? c.pressure : 1;
        mc(e, t, c, p, f);
      }
      return;
    }
    const n = mn(t);
    if (t.kind === "pressure" && t.points.length >= 2) {
      for (let a = 1; a < t.points.length; a += 1) {
        const o = t.points[a - 1], s = t.points[a], c = Math.max(0.5, n * ((o.pressure + s.pressure) / 2));
        ka(e, t, c), e.beginPath(), e.moveTo(o.x, o.y), e.lineTo(s.x, s.y), e.stroke();
      }
      return;
    }
    ka(e, t, n), e.beginPath();
    const r = t.points[0];
    if (e.moveTo(r.x, r.y), t.points.length === 1) e.lineTo(r.x + 0.01, r.y);
    else for (let a = 1; a < t.points.length; a += 1) {
      const o = t.points[a];
      e.lineTo(o.x, o.y);
    }
    e.stroke();
  }
  function wa(e, t, n) {
    const r = document.createElement("canvas");
    r.width = Math.max(1, Math.round(e)), r.height = Math.max(1, Math.round(t));
    const a = r.getContext("2d");
    if (!a) return r;
    a.imageSmoothingEnabled = true, a.imageSmoothingQuality = "high";
    for (const o of n) a.save(), o.kind === "eraser" ? (a.globalCompositeOperation = "destination-out", a.strokeStyle = "rgba(0,0,0,1)", a.globalAlpha = 1) : (a.globalCompositeOperation = "source-over", a.strokeStyle = o.color), vo(a, o), a.restore();
    return r;
  }
  function ya(e, t, n) {
    const r = document.createElement("canvas");
    r.width = Math.max(1, Math.round(e)), r.height = Math.max(1, Math.round(t));
    const a = r.getContext("2d");
    if (!a) return r;
    a.imageSmoothingEnabled = true, a.imageSmoothingQuality = "high";
    for (const o of n) a.save(), o.kind === "eraser" ? (a.globalCompositeOperation = "destination-out", a.strokeStyle = "rgba(0,0,0,1)", a.globalAlpha = 1) : (a.globalCompositeOperation = pc(o.blend), a.strokeStyle = o.color), vo(a, o), a.restore();
    return r;
  }
  function Ca(e, t, n) {
    var _a2;
    e.textBaseline = "top", e.textAlign = "left";
    for (const r of t) {
      const a = r.text ?? "";
      if (!a.trim() && a.length === 0) continue;
      const o = Math.max(1, r.fontSizePx * Math.max(1e-3, n));
      e.save(), e.globalCompositeOperation = "source-over", e.globalAlpha = W(r.opacity, 0.02, 1), e.fillStyle = r.color;
      const s = ((_a2 = r.fontFamily) == null ? void 0 : _a2.trim()) || "sans-serif";
      e.font = `${r.fontStyle || "normal"} ${r.fontWeight || "400"} ${o}px ${s}`;
      const c = o * 1.3, u = a.split(`
`);
      for (let p = 0; p < u.length; p += 1) e.fillText(u[p] ?? "", r.x, r.y + p * c);
      e.restore();
    }
  }
  const Sa = 8192;
  function gc(e) {
    const t = Math.max(1, e.clientWidth), n = Math.max(1, e.clientHeight), r = e.naturalWidth > 0 ? e.naturalWidth : t, a = e.naturalHeight > 0 ? e.naturalHeight : n, o = Math.min(3, window.devicePixelRatio || 1);
    let s = Math.max(r, Math.round(t * o)), c = Math.max(a, Math.round(n * o));
    const u = Math.max(s, c);
    if (u > Sa) {
      const p = Sa / u;
      s = Math.max(1, Math.round(s * p)), c = Math.max(1, Math.round(c * p));
    }
    return {
      bufW: s,
      bufH: c,
      cssW: t,
      cssH: n
    };
  }
  let ln = null;
  Yf = function(e) {
    ln = e;
  };
  function xc() {
    return typeof ln == "function";
  }
  Mo = async function(e) {
    var _a2;
    if (!ln) throw new Error("Image upload is not available");
    const n = (_a2 = (await ln([
      e
    ]))[0]) == null ? void 0 : _a2.trim();
    if (!n) throw new Error("Upload returned no path");
    return n;
  };
  Qf = function(e) {
    return Array.isArray(e) ? e.map((t) => String(t || "").trim()).filter(Boolean) : typeof e == "string" && e.trim() ? [
      e.trim()
    ] : [];
  };
  function bc(e, t) {
    const n = Math.max(e.left, t.left), r = Math.max(e.top, t.top), a = Math.min(e.right, t.right), o = Math.min(e.bottom, t.bottom);
    return a - n < 1 || o - r < 1 ? null : {
      left: n,
      top: r,
      right: a,
      bottom: o
    };
  }
  function va(e, t, n, r) {
    const a = Math.max(1, Math.round(t)), o = Math.max(1, Math.round(n)), s = bc(e, r);
    if (!s) return null;
    const c = Math.max(1, e.right - e.left), u = Math.max(1, e.bottom - e.top), p = (s.left - e.left) / c * a, f = (s.top - e.top) / u * o, m = (s.right - s.left) / c * a, g = (s.bottom - s.top) / u * o, x = Yt(Math.floor(p), 0, a - 1), w = Yt(Math.floor(f), 0, o - 1), k = Yt(Math.ceil(p + m), x + 1, a), M = Yt(Math.ceil(f + g), w + 1, o);
    return {
      sx: x,
      sy: w,
      sw: k - x,
      sh: M - w
    };
  }
  function kc(e, t, n, r = 2) {
    return e.sx <= r && e.sy <= r && e.sx + e.sw >= t - r && e.sy + e.sh >= n - r;
  }
  function Ma(e, t) {
    const n = document.createElement("canvas");
    n.width = Math.max(1, t.sw), n.height = Math.max(1, t.sh);
    const r = n.getContext("2d");
    if (!r) throw new Error("Canvas 2D unavailable");
    return r.drawImage(e, t.sx, t.sy, t.sw, t.sh, 0, 0, n.width, n.height), n;
  }
  function Yt(e, t, n) {
    return Math.min(n, Math.max(t, e));
  }
  function wc() {
    if (typeof window > "u") return null;
    const e = window.BarcodeDetector;
    return typeof e == "function" ? e : null;
  }
  async function yc(e) {
    const t = wc();
    if (!t) return null;
    try {
      const r = await new t({
        formats: [
          "qr_code"
        ]
      }).detect(e);
      for (const a of r) {
        const o = String(a.rawValue ?? "").trim();
        if (o) return o;
      }
    } catch {
    }
    return null;
  }
  async function Cc(e) {
    let t = null;
    try {
      t = await createImageBitmap(e);
    } catch {
      t = null;
    }
    if (t) try {
      const r = document.createElement("canvas");
      r.width = Math.max(1, t.width), r.height = Math.max(1, t.height);
      const a = r.getContext("2d", {
        willReadFrequently: true
      });
      if (!a) throw new Error("Canvas\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
      return a.drawImage(t, 0, 0), a.getImageData(0, 0, r.width, r.height);
    } finally {
      t.close();
    }
    const n = URL.createObjectURL(e);
    try {
      const r = await new Promise((u, p) => {
        const f = new Image();
        f.decoding = "async", f.onload = () => u(f), f.onerror = () => p(new Error("\uC774\uBBF8\uC9C0\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.")), f.src = n;
      }), a = Math.max(1, r.naturalWidth || r.width), o = Math.max(1, r.naturalHeight || r.height), s = document.createElement("canvas");
      s.width = a, s.height = o;
      const c = s.getContext("2d", {
        willReadFrequently: true
      });
      if (!c) throw new Error("Canvas\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
      return c.drawImage(r, 0, 0), c.getImageData(0, 0, a, o);
    } finally {
      URL.revokeObjectURL(n);
    }
  }
  async function Sc(e) {
    const n = (await Ni(() => import("./vendor-jsqr-781CUKnt.js").then((o) => o.j), __vite__mapDeps([0,1]))).default, r = n(e.data, e.width, e.height, {
      inversionAttempts: "attemptBoth"
    });
    return String((r == null ? void 0 : r.data) ?? "").trim() || null;
  }
  function vc(e) {
    const t = Math.min(e.width, e.height);
    if (t >= 320 || t < 1) return e;
    const n = Math.min(4, 480 / t), r = document.createElement("canvas");
    r.width = Math.max(1, Math.round(e.width * n)), r.height = Math.max(1, Math.round(e.height * n));
    const a = r.getContext("2d");
    return a ? (a.imageSmoothingEnabled = false, a.drawImage(e, 0, 0, r.width, r.height), r) : e;
  }
  function Mc(e) {
    return new Promise((t, n) => {
      e.toBlob((r) => {
        if (!r) {
          n(new Error("Failed to encode PNG"));
          return;
        }
        t(new File([
          r
        ], "qr-region.png", {
          type: "image/png"
        }));
      }, "image/png");
    });
  }
  async function jc(e) {
    const t = vc(e), n = await Mc(t);
    return Ec(n);
  }
  Ec = async function(e) {
    if (!(e instanceof File) || e.size <= 0) throw new Error("\uC774\uBBF8\uC9C0 \uD30C\uC77C\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.");
    const t = await yc(e);
    if (t) return t;
    const n = await Cc(e), r = await Sc(n);
    if (r) return r;
    throw new Error("\uC774\uBBF8\uC9C0\uC5D0\uC11C QR \uCF54\uB4DC\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
  };
  const Mr = [
    0.22,
    1,
    0.36,
    1
  ], Tc = {
    duration: 0.2,
    ease: Mr
  }, Lc = {
    duration: 0.28,
    ease: Mr
  }, Qt = 0.5, Gt = 8, at = 1.25, Ic = 2, ve = 0.5, Le = 128, Nc = 4e3, jo = 450, Ac = [
    "#111827",
    "#ef4444",
    "#f59e0b",
    "#22c55e",
    "#3b82f6",
    "#a855f7",
    "#ffffff"
  ], Pc = [
    "#facc15",
    "#f472b6",
    "#38bdf8",
    "#4ade80",
    "#fb923c"
  ], $c = {
    backgroundColor: "#ffffff",
    backgroundImage: [
      "linear-gradient(45deg, #d4d4d4 25%, transparent 25%)",
      "linear-gradient(-45deg, #d4d4d4 25%, transparent 25%)",
      "linear-gradient(45deg, transparent 75%, #d4d4d4 75%)",
      "linear-gradient(-45deg, transparent 75%, #d4d4d4 75%)"
    ].join(","),
    backgroundSize: "16px 16px",
    backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px"
  };
  function ot(e) {
    return Math.round(e * 10) / 10;
  }
  function Dc(e) {
    return Math.max(0.1, ot(e / 10));
  }
  function ja(e, t) {
    return ot(W(e + t * Dc(e), ve, Le));
  }
  const cr = 8, ur = 400;
  function Rc() {
    if (typeof navigator > "u") return false;
    const e = navigator.platform || "", t = navigator.userAgent || "";
    return /Mac|iPhone|iPad|iPod/i.test(e) || /Mac OS/i.test(t);
  }
  const Eo = Rc(), ie = Ii(), Ea = Eo ? `${ie}+Shift+Z` : `${ie}+Y`;
  function Hc(e, t) {
    const n = Math.max(1, Math.round(e / 10));
    return W(Math.round(e + t * n), cr, ur);
  }
  function Bc(e, t) {
    if (!t) return 1;
    const n = e.pressure;
    return typeof n != "number" || Number.isNaN(n) || e.pointerType === "mouse" ? 0.5 : W(n || 0.05, 0.05, 1);
  }
  function q({ label: e, active: t = false, disabled: n = false, tone: r = "default", onClick: a, children: o }) {
    const s = r === "save" ? "border-emerald-400/60 bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-40" : r === "saveAs" ? "border-violet-400/60 bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40" : t ? "border-sky-400 bg-sky-500/30 text-white" : "border-white/15 bg-white/10 text-white hover:bg-white/20 disabled:opacity-40";
    return l.jsxs(un, {
      children: [
        l.jsx(dn, {
          asChild: true,
          children: l.jsx("button", {
            type: "button",
            "aria-label": e,
            disabled: n,
            onClick: a,
            className: `inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${s}`,
            children: o
          })
        }),
        l.jsx(fn, {
          children: l.jsxs(hn, {
            side: "top",
            sideOffset: 6,
            className: "z-100070 max-w-[min(92vw,240px)] rounded-md border border-white/20 bg-neutral-900 px-2 py-1 text-xs text-white shadow",
            children: [
              e,
              l.jsx(pn, {
                className: "fill-neutral-900"
              })
            ]
          })
        })
      ]
    });
  }
  const _c = {
    backgroundImage: "conic-gradient(from 0deg, #ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #a855f7, #ef4444)"
  };
  function Ta({ size: e = 16 }) {
    return l.jsx("svg", {
      width: e,
      height: e,
      viewBox: "0 0 16 16",
      fill: "none",
      "aria-hidden": true,
      children: l.jsx("path", {
        d: "M2 8h12",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round"
      })
    });
  }
  function La({ size: e = 16 }) {
    return l.jsx("svg", {
      width: e,
      height: e,
      viewBox: "0 0 16 16",
      fill: "none",
      "aria-hidden": true,
      children: l.jsx("path", {
        d: "M2 8h3M7 8h3M12 8h2",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round"
      })
    });
  }
  function ge({ stroke: e, fading: t = false }) {
    const n = e.kind === "eraser", r = n ? "#000" : e.color, a = n ? 1 : e.opacity, o = t ? {
      opacity: 0,
      transition: `opacity ${jo}ms ease-out`
    } : {
      opacity: a
    };
    if (ko(e)) {
      const u = Math.max(0.75, Math.min(e.diameterX, e.diameterY) * 0.4), p = yo(e.points, u);
      return l.jsx("g", {
        style: o,
        children: p.map((f, m) => {
          const g = Math.min(e.points.length - 1, Math.round(m / Math.max(1, p.length - 1) * (e.points.length - 1))), x = wo(e.points, g) * 180 / Math.PI, w = e.kind === "pressure" ? f.pressure : 1, k = Math.max(0.25, e.diameterX * w / 2), M = Math.max(0.25, e.diameterY * w / 2);
          return e.shape === "square" ? l.jsx("rect", {
            x: -k,
            y: -M,
            width: k * 2,
            height: M * 2,
            fill: r,
            transform: `translate(${f.x} ${f.y}) rotate(${x})`
          }, `${e.id}-st-${m}`) : l.jsx("ellipse", {
            cx: 0,
            cy: 0,
            rx: k,
            ry: M,
            fill: r,
            transform: `translate(${f.x} ${f.y}) rotate(${x})`
          }, `${e.id}-st-${m}`);
        })
      });
    }
    const s = mn(e);
    if (e.kind === "pressure" && e.points.length >= 2) return l.jsx("g", {
      style: o,
      children: e.points.slice(1).map((u, p) => {
        const f = e.points[p], m = Math.max(0.5, s * ((f.pressure + u.pressure) / 2));
        return l.jsx("path", {
          d: `M ${f.x} ${f.y} L ${u.x} ${u.y}`,
          fill: "none",
          stroke: r,
          strokeWidth: m,
          strokeLinecap: ir(e.shape),
          strokeLinejoin: lr(e.shape),
          strokeMiterlimit: 2,
          strokeDasharray: sr({
            ...e,
            diameterX: m,
            diameterY: m
          }),
          style: {
            fill: "none"
          }
        }, `${e.id}-p-${p}`);
      })
    });
    const c = hc(e.points);
    return c ? l.jsx("path", {
      d: c,
      fill: "none",
      stroke: r,
      strokeWidth: s,
      strokeLinecap: ir(e.shape),
      strokeLinejoin: lr(e.shape),
      strokeMiterlimit: 2,
      strokeDasharray: sr(e),
      style: {
        ...o,
        fill: "none"
      }
    }) : null;
  }
  To = function({ src: e, alt: t = "", open: n, onClose: r, onSaveAnnotated: a }) {
    const o = !!(n && e), [s, c] = h.useState(1), [u, p] = h.useState({
      x: 0,
      y: 0
    }), [f, m] = h.useState("pan"), [g, x] = h.useState(false), [w, k] = h.useState("#111827ff"), [M, P] = h.useState("#facc15ff"), [O, N] = h.useState(4), [S, E] = h.useState(4), [R, I] = h.useState(1), [H, G] = h.useState(0.45), [le, it] = h.useState("multiply"), [oe, T] = h.useState("circle"), [L, z] = h.useState("solid"), [D, K] = h.useState([]), [F, J] = h.useState([]), [Ke, We] = h.useState([]), [ne, ee] = h.useState([]), [Y, Z] = h.useState(null), [Q, U] = h.useState(null), [Pe, se] = h.useState("Paperozi, sans-serif"), [te, lt] = h.useState(24), [qe, kn] = h.useState("400"), [wn, yn] = h.useState("normal"), [Wo, Cn] = h.useState(() => /* @__PURE__ */ new Set()), [re, Me] = h.useState(null), [Sn, vn] = h.useState(false), [qo, we] = h.useState([]), [$, Uo] = h.useState({
      w: 1,
      h: 1
    }), [Rt, ct] = h.useState(null), [Vo, Mn] = h.useState(false), [ut, Ir] = h.useState(false), [Nr, Ht] = h.useState("idle"), Ue = h.useRef(null), [ce, Ve] = h.useState(false), [Bt, Xe] = h.useState(false), [$e, dt] = h.useState(null), [jn, De] = h.useState(null), [Xo, _t] = h.useState(false), [je, he] = h.useState(null), fe = h.useRef(null), Ar = h.useRef(() => {
    }), pe = h.useRef(0), [Pr, En] = h.useState(null), [Tn, Ot] = h.useState(false), [Ln, In] = h.useState(false), [Nn, ft] = h.useState(false), An = h.useRef({
      w: 4,
      h: 4
    }), ht = h.useRef(null), Pn = h.useRef(null), Ye = h.useRef(null), Re = h.useRef(null), $r = h.useRef([]), Dr = h.useRef([]), pt = h.useRef([]), ye = h.useRef(null), Ce = h.useRef(null), $n = h.useRef(null), Rr = h.useRef(null), Dn = h.useRef(0), Se = h.useRef(null), Rn = h.useRef(null), Qe = h.useRef(null), mt = h.useRef(null), zt = h.useRef(null), He = h.useRef(null), gt = h.useRef(1), Hr = h.useRef(s), Br = h.useRef(0), Ge = h.useRef(/* @__PURE__ */ new Map()), Hn = h.useRef([]), xt = h.useRef(null);
    $r.current = D, Dr.current = F, pt.current = ne, Hr.current = s;
    const Bn = !!a && xc() && (D.length > 0 || F.length > 0 || ne.some((i) => i.text.trim().length > 0)), bt = ne.find((i) => i.id === Y) ?? null, kt = f === "highlighter" ? M : w, Yo = f === "highlighter" ? H : R, wt = h.useCallback(() => {
      c(1), p({
        x: 0,
        y: 0
      });
    }, []), Ft = h.useCallback(() => {
      for (const i of Ge.current.values()) clearTimeout(i);
      Ge.current.clear();
    }, []), _n = h.useCallback(() => {
      K([]), J([]), We([]), ee([]), Z(null), U(null), Cn(/* @__PURE__ */ new Set()), we([]), Hn.current = [], Me(null), vn(false), ye.current = null, Ce.current = null, Dn.current = 0;
      const i = Rr.current, d = $n.current;
      i && d && i.clearRect(0, 0, d.width, d.height), Se.current != null && (cancelAnimationFrame(Se.current), Se.current = null), mt.current = null, Ft();
    }, [
      Ft
    ]), On = h.useRef(false);
    h.useEffect(() => {
      if (!o) {
        On.current = false;
        return;
      }
      const i = !On.current;
      On.current = true, i && (wt(), _n(), m("pan"), x(false), Ve(false), Xe(false), dt(null), De(null), he(null), fe.current = null, pe.current += 1, En(null), ct(null));
    }, [
      o,
      e,
      wt,
      _n
    ]), h.useEffect(() => {
      var _a2;
      o || (ft(false), Ft(), (_a2 = xt.current) == null ? void 0 : _a2.call(xt), xt.current = null);
    }, [
      o,
      Ft
    ]);
    const Ze = h.useCallback(() => {
      const i = Pn.current;
      if (!i) return;
      const { bufW: d, bufH: b, cssW: y } = gc(i);
      y < 8 || i.clientHeight < 8 || (gt.current = lc(d, y), Uo({
        w: d,
        h: b
      }));
    }, []);
    h.useEffect(() => {
      if (!o) return;
      Ze();
      const i = Pn.current;
      if (!i) return;
      const d = () => Ze();
      i.addEventListener("load", d);
      const b = typeof ResizeObserver < "u" ? new ResizeObserver(Ze) : null;
      return b == null ? void 0 : b.observe(i), window.addEventListener("resize", Ze), () => {
        i.removeEventListener("load", d), b == null ? void 0 : b.disconnect(), window.removeEventListener("resize", Ze);
      };
    }, [
      o,
      e,
      Ze
    ]), h.useEffect(() => {
      if (!o) {
        Re.current = null, Mn(false);
        return;
      }
      let i = false;
      const d = Ye.current;
      if (!d || !rc()) {
        Mn(false);
        return;
      }
      return ac(d).then((b) => {
        i || (Re.current = b, Mn(!!b));
      }), () => {
        i = true, Re.current = null;
      };
    }, [
      o,
      e,
      $.w
    ]);
    const Je = h.useCallback((i, d, b) => {
      const y = ht.current;
      if (!y) {
        c(W(i, Qt, Gt));
        return;
      }
      const v = y.getBoundingClientRect(), C = d - v.left - v.width / 2, j = b - v.top - v.height / 2;
      c((_) => {
        const V = W(i, Qt, Gt), me = V / _;
        return p((ue) => ({
          x: C - (C - ue.x) * me,
          y: j - (j - ue.y) * me
        })), V;
      });
    }, []), Qo = h.useCallback((i) => {
      var _a2;
      if ((_a2 = xt.current) == null ? void 0 : _a2.call(xt), xt.current = null, ht.current = i, !i) return;
      const d = (b) => {
        b.preventDefault(), b.stopPropagation();
        const y = b.deltaY > 0 ? 1 / at : at;
        Je(Hr.current * y, b.clientX, b.clientY);
      };
      i.addEventListener("wheel", d, {
        passive: false,
        capture: true
      }), xt.current = () => {
        i.removeEventListener("wheel", d, true);
      };
    }, [
      Je
    ]), Go = h.useCallback((i) => {
      if (i.preventDefault(), i.stopPropagation(), s > 1.05) {
        wt();
        return;
      }
      Je(Ic, i.clientX, i.clientY);
    }, [
      s,
      wt,
      Je
    ]), yt = h.useCallback((i, d) => {
      const b = Ye.current;
      if (!b) return null;
      const y = b.getBoundingClientRect();
      return y.width < 1 || y.height < 1 ? null : {
        x: (i.clientX - y.left) / y.width * $.w,
        y: (i.clientY - y.top) / y.height * $.h,
        pressure: Bc(i, d)
      };
    }, [
      $.w,
      $.h
    ]), zn = h.useCallback((i) => {
      const d = i === "laser" ? 0.75 : 1, b = i === "highlighter" ? 4 : i === "laser" ? 2 : ve;
      if (i === "highlighter") return {
        w: Math.max(b, O * d),
        h: Math.max(b, S * d)
      };
      const y = Math.max(b, O * d);
      return {
        w: y,
        h: y
      };
    }, [
      O,
      S
    ]);
    h.useEffect(() => {
      f !== "eraser" && (f === "pen" || f === "pressure" || f === "highlighter" || f === "laser") && (An.current = {
        w: O,
        h: S
      });
    }, [
      f,
      O,
      S
    ]);
    const _r = h.useCallback(() => {
      const i = An.current;
      N(i.w), E(i.h);
    }, []), Or = h.useCallback(() => {
      const i = An.current, d = Math.max(i.w, i.h), b = ot(W(d * 5, ve, Le));
      N(b), E(b), m("eraser");
    }, []), ae = h.useCallback((i) => {
      if (pe.current += 1, Ve(false), he(null), fe.current = null, f === "eraser" && i !== "eraser" && _r(), i === "eraser") {
        Or();
        return;
      }
      if (i === "highlighter") {
        m("highlighter"), z("solid"), T("square");
        return;
      }
      m(i);
    }, [
      f,
      _r,
      Or
    ]), zr = h.useCallback((i) => {
      var _a2, _b;
      i.preventDefault(), i.stopPropagation(), (_b = (_a2 = i.currentTarget).setPointerCapture) == null ? void 0 : _b.call(_a2, i.pointerId), He.current = {
        pointerId: i.pointerId,
        startX: i.clientX,
        startY: i.clientY,
        originX: u.x,
        originY: u.y
      };
    }, [
      u.x,
      u.y
    ]), Fr = h.useCallback((i) => {
      const d = He.current;
      !d || d.pointerId !== i.pointerId || (i.preventDefault(), p({
        x: d.originX + (i.clientX - d.startX),
        y: d.originY + (i.clientY - d.startY)
      }));
    }, []), Kr = h.useCallback((i) => {
      var _a2, _b;
      const d = He.current;
      if (!(!d || d.pointerId !== i.pointerId)) {
        He.current = null;
        try {
          (_b = (_a2 = i.currentTarget).releasePointerCapture) == null ? void 0 : _b.call(_a2, i.pointerId);
        } catch {
        }
      }
    }, []), et = h.useCallback((i) => {
      const d = Ge.current.get(i);
      d && clearTimeout(d);
      const b = setTimeout(() => {
        Cn((v) => {
          const C = new Set(v);
          return C.add(i), C;
        });
        const y = setTimeout(() => {
          Ge.current.delete(i), Cn((v) => {
            const C = new Set(v);
            return C.delete(i), C;
          }), We((v) => v.filter((C) => C.id !== i));
        }, jo);
        Ge.current.set(i, y);
      }, Nc);
      Ge.current.set(i, b);
    }, []), Be = h.useCallback(() => {
      const i = $n.current, d = Rr.current ?? (i == null ? void 0 : i.getContext("2d"));
      i && d && d.clearRect(0, 0, i.width, i.height), Dn.current = 0;
    }, []), Fn = h.useCallback(() => {
      Se.current == null && (Se.current = requestAnimationFrame(() => {
        Se.current = null;
        const i = ye.current;
        if (!i) {
          Me(null);
          return;
        }
        Me({
          ...i,
          points: i.points.slice()
        });
      }));
    }, []), tt = h.useCallback((i, d) => {
      const b = i.nativeEvent, y = typeof b.getCoalescedEvents == "function" ? b.getCoalescedEvents() : [], v = y.length > 0 ? y : [
        b
      ], C = [];
      for (const j of v) {
        const _ = yt(j, d);
        _ && C.push(_);
      }
      if (C.length === 0) {
        const j = yt(i, d);
        j && C.push(j);
      }
      return C;
    }, [
      yt
    ]), Wr = h.useCallback((i) => {
      var _a2, _b;
      if (f !== "pen" && f !== "pressure" && f !== "highlighter" && f !== "laser" && f !== "eraser") return;
      i.preventDefault(), i.stopPropagation();
      const b = tt(i, f === "pressure"), y = b[b.length - 1];
      if (!y) return;
      (_b = (_a2 = i.currentTarget).setPointerCapture) == null ? void 0 : _b.call(_a2, i.pointerId);
      const v = f === "eraser" ? "eraser" : f === "highlighter" ? "highlighter" : f === "laser" ? "laser" : f === "pressure" ? "pressure" : "pen", C = v === "laser" ? "#ef4444" : v === "highlighter" ? M : v === "eraser" ? "#000000" : w, j = zn(v), _ = W(gt.current, 0.25, 12), V = xa(Math.max(0.5, j.w * _), $.w, $.h), me = xa(Math.max(0.5, j.h * _), $.w, $.h), ue = v === "eraser" ? 1 : v === "laser" ? 0.9 : v === "highlighter" ? H : R, X = {
        id: `s-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        seq: ++Br.current,
        kind: v,
        color: C,
        diameterX: V,
        diameterY: me,
        points: [
          y
        ],
        shape: oe,
        dash: L,
        opacity: ue,
        ...v === "highlighter" ? {
          blend: le
        } : {}
      };
      if (ye.current = X, Ce.current = {
        ...y
      }, vn(true), Dn.current = 0, Me({
        ...X,
        points: [
          ...X.points
        ]
      }), Be(), v === "laser" && et(X.id), (v === "pen" || v === "pressure") && Re.current && i.nativeEvent.isTrusted) try {
        const xs = Math.max(j.w, j.h);
        Re.current.updateInkTrailStartPoint(i.nativeEvent, {
          color: w,
          diameter: Math.max(1, xs * (v === "pressure" ? y.pressure : 1))
        });
      } catch {
      }
    }, [
      f,
      w,
      M,
      H,
      R,
      le,
      oe,
      L,
      tt,
      zn,
      et,
      Be,
      Fn
    ]), qr = h.useCallback((i) => {
      const d = ye.current;
      if (!d) return;
      i.preventDefault();
      const b = d.kind === "pressure", y = tt(i, b);
      if (!y.length) return;
      const v = Ce.current ?? d.points[d.points.length - 1];
      if (v && (Ce.current = fc(d.points, v, y), Fn(), d.kind === "laser" && et(d.id), (d.kind === "pen" || d.kind === "pressure") && Re.current && i.nativeEvent.isTrusted)) try {
        const C = Ce.current, _ = mn(d) / Math.max(1e-3, gt.current);
        Re.current.updateInkTrailStartPoint(i.nativeEvent, {
          color: d.color,
          diameter: Math.max(1, _ * (d.kind === "pressure" ? (C == null ? void 0 : C.pressure) ?? 1 : 1))
        });
      } catch {
      }
    }, [
      tt,
      Fn,
      et
    ]), Ur = h.useCallback((i) => {
      var _a2, _b;
      const d = ye.current;
      if (!d) return;
      const b = d.kind === "pressure", y = tt(i, b), v = y[y.length - 1];
      if (v && Ce.current) {
        const j = So(Ce.current, v, 1), _ = d.points[d.points.length - 1];
        !_ || _.x !== j.x || _.y !== j.y ? d.points.push(j) : _.pressure = j.pressure, Ce.current = j;
      }
      ye.current = null, Ce.current = null, Se.current != null && (cancelAnimationFrame(Se.current), Se.current = null), vn(false);
      try {
        (_b = (_a2 = i.currentTarget).releasePointerCapture) == null ? void 0 : _b.call(_a2, i.pointerId);
      } catch {
      }
      if (d.points.length === 0) {
        Me(null), Be();
        return;
      }
      const C = {
        ...d,
        points: [
          ...d.points
        ]
      };
      if (d.kind === "laser") {
        We((j) => [
          ...j,
          C
        ]), et(d.id), Me(null), Be();
        return;
      }
      if (we([]), d.kind === "highlighter") J((j) => [
        ...j,
        C
      ]);
      else if (d.kind === "eraser") {
        K((j) => [
          ...j,
          C
        ]), J((j) => [
          ...j,
          C
        ]), Me(null), Be();
        return;
      } else K((j) => [
        ...j,
        C
      ]);
      Me(null), Be();
    }, [
      tt,
      et,
      Be
    ]), Kt = h.useCallback((i) => {
      Y && ee((d) => d.map((b) => b.id === Y ? {
        ...b,
        ...i
      } : b));
    }, [
      Y
    ]), Vr = h.useCallback((i) => {
      i.preventDefault(), i.stopPropagation();
      const d = yt(i, false);
      if (!d) return;
      const b = `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, y = {
        id: b,
        seq: ++Br.current,
        x: d.x,
        y: d.y,
        text: "",
        color: w,
        opacity: R,
        fontSizePx: te,
        fontFamily: Pe,
        fontWeight: qe,
        fontStyle: wn
      };
      we([]), ee((v) => [
        ...v,
        y
      ]), Z(b), U(b), window.setTimeout(() => {
        var _a2;
        return (_a2 = zt.current) == null ? void 0 : _a2.focus();
      }, 30);
    }, [
      yt,
      w,
      R,
      te,
      Pe,
      qe,
      wn
    ]), Zo = h.useCallback((i) => {
      var _a2, _b;
      if (ce) {
        if (i.button !== 0) return;
        i.preventDefault(), i.stopPropagation(), (_b = (_a2 = i.currentTarget).setPointerCapture) == null ? void 0 : _b.call(_a2, i.pointerId), fe.current = {
          pointerId: i.pointerId,
          x0: i.clientX,
          y0: i.clientY
        }, he({
          x: i.clientX,
          y: i.clientY,
          w: 0,
          h: 0
        });
        return;
      }
      if (!g || i.button === 1 || f === "pan") {
        zr(i);
        return;
      }
      if (f === "text") {
        U(null), Vr(i);
        return;
      }
      Z(null), U(null), Wr(i);
    }, [
      ce,
      g,
      f,
      zr,
      Wr,
      Vr
    ]), Jo = h.useCallback((i) => {
      if (!ye.current) {
        const y = {
          x: i.clientX,
          y: i.clientY
        }, v = Qe.current;
        v ? (Qe.current = {
          x: v.x + (y.x - v.x) * 0.72,
          y: v.y + (y.y - v.y) * 0.72
        }, Rn.current == null && (Rn.current = requestAnimationFrame(() => {
          Rn.current = null, Qe.current && ct({
            ...Qe.current
          });
        }))) : (Qe.current = y, ct(y));
      }
      const d = fe.current;
      if (d && d.pointerId === i.pointerId) {
        i.preventDefault();
        const y = Math.min(d.x0, i.clientX), v = Math.min(d.y0, i.clientY);
        he({
          x: y,
          y: v,
          w: Math.abs(i.clientX - d.x0),
          h: Math.abs(i.clientY - d.y0)
        });
        return;
      }
      const b = mt.current;
      if (b && b.pointerId === i.pointerId) {
        i.preventDefault();
        const y = Ye.current;
        if (!y) return;
        const v = y.getBoundingClientRect(), C = (i.clientX - b.startClientX) / Math.max(1, v.width) * $.w, j = (i.clientY - b.startClientY) / Math.max(1, v.height) * $.h;
        ee((_) => _.map((V) => V.id === b.id ? {
          ...V,
          x: b.originX + C,
          y: b.originY + j
        } : V));
        return;
      }
      if (He.current) {
        Fr(i);
        return;
      }
      ye.current && qr(i);
    }, [
      Fr,
      qr,
      $.w,
      $.h
    ]), Xr = h.useCallback((i) => {
      var _a2, _b, _c2, _d2, _e2;
      const d = fe.current;
      if (d && d.pointerId === i.pointerId) {
        fe.current = null;
        try {
          (_b = (_a2 = i.currentTarget).releasePointerCapture) == null ? void 0 : _b.call(_a2, i.pointerId);
        } catch {
        }
        const b = Math.abs(i.clientX - d.x0), y = Math.abs(i.clientY - d.y0);
        if (he(null), b >= 12 && y >= 12) {
          const v = Math.min(d.x0, i.clientX), C = Math.min(d.y0, i.clientY);
          Ar.current({
            left: v,
            top: C,
            right: v + b,
            bottom: C + y
          });
        }
        return;
      }
      if (((_c2 = mt.current) == null ? void 0 : _c2.pointerId) === i.pointerId) {
        mt.current = null;
        try {
          (_e2 = (_d2 = i.currentTarget).releasePointerCapture) == null ? void 0 : _e2.call(_d2, i.pointerId);
        } catch {
        }
      }
      He.current && Kr(i), ye.current && Ur(i);
    }, [
      Kr,
      Ur
    ]), Ct = h.useCallback(() => {
      var _a2;
      const i = Q ?? Y;
      try {
        (_a2 = zt.current) == null ? void 0 : _a2.blur();
      } catch {
      }
      if (i) {
        const d = pt.current.find((b) => b.id === i);
        d && !d.text.trim() && (ee((b) => b.filter((y) => y.id !== i)), Z(null));
      }
      U(null);
    }, [
      Q,
      Y
    ]), Kn = h.useCallback(() => {
      const i = Y;
      if (!i) return;
      const d = pt.current.find((b) => b.id === i);
      d && (Hn.current.push({
        ...d
      }), we([]), ee((b) => b.filter((y) => y.id !== i)), Z(null), U(null));
    }, [
      Y
    ]), Wn = h.useCallback(() => {
      const i = Hn.current.pop();
      if (i) {
        ee((X) => [
          ...X,
          i
        ]), Z(i.id), U(null);
        return;
      }
      const d = $r.current, b = Dr.current, y = pt.current, v = d[d.length - 1], C = b[b.length - 1], j = y[y.length - 1], _ = (v == null ? void 0 : v.seq) ?? -1, V = (C == null ? void 0 : C.seq) ?? -1, me = (j == null ? void 0 : j.seq) ?? -1, ue = Math.max(_, V, me);
      if (!(ue < 0)) {
        if (me === ue && j) {
          we((X) => [
            ...X,
            {
              layer: "text",
              text: j
            }
          ]), ee(y.slice(0, -1)), Z((X) => X === j.id ? null : X);
          return;
        }
        if (v && C && v.id === C.id && v.kind === "eraser" && v.seq === ue) {
          we((X) => [
            ...X,
            {
              layer: "both",
              stroke: v
            }
          ]), K(d.slice(0, -1)), J(b.slice(0, -1));
          return;
        }
        if (_ >= V && v && _ === ue) {
          we((X) => [
            ...X,
            {
              layer: "ink",
              stroke: v
            }
          ]), K(d.slice(0, -1));
          return;
        }
        C && V === ue && (we((X) => [
          ...X,
          {
            layer: "highlight",
            stroke: C
          }
        ]), J(b.slice(0, -1)));
      }
    }, []), qn = h.useCallback(() => {
      we((i) => {
        if (!i.length) return i;
        const d = i[i.length - 1];
        return d ? (d.layer === "text" ? ee((b) => [
          ...b,
          d.text
        ]) : d.layer === "both" || d.stroke.kind === "eraser" ? (K((b) => [
          ...b,
          d.stroke
        ]), J((b) => [
          ...b,
          d.stroke
        ])) : d.layer === "ink" ? K((b) => [
          ...b,
          d.stroke
        ]) : J((b) => [
          ...b,
          d.stroke
        ]), i.slice(0, -1)) : i;
      });
    }, []), Un = h.useCallback((i) => {
      N((d) => ja(d, i)), E((d) => ja(d, i));
    }, []), Yr = h.useCallback((i) => {
      var _a2;
      const d = Y, b = (d ? (_a2 = pt.current.find((v) => v.id === d)) == null ? void 0 : _a2.fontSizePx : null) ?? te, y = Hc(b, i);
      lt(y), d && ee((v) => v.map((C) => C.id === d ? {
        ...C,
        fontSizePx: y
      } : C));
    }, [
      Y,
      te
    ]), es = h.useCallback((i) => {
      const d = ot(W(i, ve, Le));
      N(d), E(d);
    }, []), ts = h.useCallback(() => {
      ae("highlighter");
    }, [
      ae
    ]), Wt = h.useCallback(async (i) => {
      if (!a || !e || ut) return;
      const d = ne.some((b) => b.text.trim().length > 0);
      if (!(D.length === 0 && F.length === 0 && !d)) {
        Ir(true), En(null);
        try {
          const b = wa($.w, $.h, D), y = b.getContext("2d");
          y && Ca(y, ne, gt.current);
          const v = ya($.w, $.h, F), C = await oc({
            src: e,
            inkCanvas: b,
            highlightCanvas: v
          }), j = new File([
            C
          ], `annotated-${Date.now()}.png`, {
            type: "image/png"
          });
          await a(i, j);
        } catch (b) {
          En(b instanceof Error ? b.message : String(b));
        } finally {
          Ir(false);
        }
      }
    }, [
      a,
      e,
      ut,
      D,
      F,
      ne,
      $.w,
      $.h
    ]), qt = h.useCallback(async () => {
      if (!e) throw new Error("\uC774\uBBF8\uC9C0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.");
      const i = ne.some((y) => y.text.trim().length > 0), d = D.length > 0 || i ? wa($.w, $.h, D) : null;
      if (d) {
        const y = d.getContext("2d");
        y && Ca(y, ne, gt.current);
      }
      const b = F.length > 0 ? ya($.w, $.h, F) : null;
      return bo({
        src: e,
        inkCanvas: d,
        highlightCanvas: b
      });
    }, [
      e,
      D,
      F,
      ne,
      $.w,
      $.h
    ]), Ut = h.useCallback(async () => {
      var _a2, _b;
      const i = await qt(), d = ((_a2 = Ye.current) == null ? void 0 : _a2.getBoundingClientRect()) ?? null, b = ((_b = ht.current) == null ? void 0 : _b.getBoundingClientRect()) ?? null;
      if (!d || !b) return nn(i);
      const y = va(d, i.width, i.height, b);
      return !y || kc(y, i.width, i.height) ? nn(i) : nn(Ma(i, y));
    }, [
      qt
    ]), Vn = h.useCallback(() => {
      if (!e) return;
      const i = Ut();
      Ue.current && clearTimeout(Ue.current), ji(i).then(() => {
        Ht("done"), Ue.current = setTimeout(() => Ht("idle"), 1600);
      }).catch(() => {
        Ht("error"), Ue.current = setTimeout(() => Ht("idle"), 2e3);
      });
    }, [
      e,
      Ut
    ]), ns = h.useCallback(() => {
      if (!e) return;
      const i = Ei(e, "png").replace(/\.[^.]+$/i, "") + ".png";
      Ut().then((d) => Ti(d, i)).catch((d) => {
        console.error("Image download failed:", d);
      });
    }, [
      e,
      Ut
    ]), St = h.useCallback((i) => {
      if (!e) return;
      const d = ++pe.current;
      Xe(true), De(null), dt(null), _t(false), (async () => {
        var _a2;
        try {
          const b = await qt();
          if (pe.current !== d) return;
          let y = b;
          if (i !== "full") {
            const C = (_a2 = Ye.current) == null ? void 0 : _a2.getBoundingClientRect();
            if (!C) throw new Error("\uC774\uBBF8\uC9C0\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
            const j = va(C, b.width, b.height, i);
            if (!j) throw new Error("\uC774\uBBF8\uC9C0 \uC548\uC5D0\uC11C \uC601\uC5ED\uC744 \uC120\uD0DD\uD558\uC138\uC694.");
            y = Ma(b, j);
          }
          const v = await jc(y);
          if (pe.current !== d) return;
          dt(v), he(null), fe.current = null;
        } catch (b) {
          if (pe.current !== d) return;
          De(b instanceof Error ? b.message : "QR \uCF54\uB4DC\uB97C \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");
        } finally {
          pe.current === d && Xe(false);
        }
      })();
    }, [
      e,
      qt
    ]);
    h.useEffect(() => {
      Ar.current = St;
    }, [
      St
    ]);
    const Qr = h.useCallback(() => {
      pe.current += 1, Ve(false), Xe(false), he(null), De(null), fe.current = null;
    }, []), rs = h.useCallback(() => {
      dt(null), _t(false), he(null), De(null), fe.current = null, Ve(true), St("full");
    }, [
      St
    ]), as = h.useCallback(() => {
      pe.current += 1, Ve(false), Xe(false), he(null), fe.current = null, x(true), ae("pen");
    }, [
      ae
    ]), os = h.useCallback(() => {
      U(null), Z(null), ee((i) => i.filter((d) => d.text.trim().length > 0)), x(false), m("pan"), In(false), Ot(false), ct(null);
    }, []), ss = h.useCallback(() => {
      const i = $e == null ? void 0 : $e.trim();
      i && navigator.clipboard.writeText(i).then(() => {
        _t(true), window.setTimeout(() => _t(false), 1600);
      }, () => {
        De("\uD074\uB9BD\uBCF4\uB4DC\uC5D0 \uBCF5\uC0AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
      });
    }, [
      $e
    ]);
    h.useEffect(() => () => {
      Ue.current && clearTimeout(Ue.current);
    }, []);
    const Xn = D.length + F.length + ne.length, Gr = Xn > 0 || !!re || Sn, Vt = h.useCallback(() => {
      if (Gr) {
        ft(true);
        return;
      }
      ft(false), r();
    }, [
      Gr,
      r
    ]), is = h.useCallback(() => {
      ft(false), r();
    }, [
      r
    ]), ls = h.useCallback(() => {
      ft(false);
    }, []);
    h.useEffect(() => {
      if (!o) return;
      const i = (d) => {
        var _a2;
        const b = d.target, y = (_a2 = b == null ? void 0 : b.tagName) == null ? void 0 : _a2.toLowerCase(), v = y === "input" || y === "textarea" || (b == null ? void 0 : b.isContentEditable), C = Eo ? d.metaKey : d.ctrlKey, j = d.key.toLowerCase(), _ = d.code;
        if (Li(d)) {
          if (v) return;
          d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), Vn();
          return;
        }
        if (C && j === "s") {
          d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), Wt(d.shiftKey ? "saveAs" : "overwrite");
          return;
        }
        if (C && j === "z" && !d.shiftKey) {
          d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), Wn();
          return;
        }
        if (C && (j === "y" || j === "z" && d.shiftKey)) {
          d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), qn();
          return;
        }
        const V = !!Y || f === "text", me = C && (d.shiftKey && (d.key === "<" || d.key === "," || _ === "Comma") || !d.shiftKey && (d.key === "[" || _ === "BracketLeft")), ue = C && (d.shiftKey && (d.key === ">" || d.key === "." || _ === "Period") || !d.shiftKey && (d.key === "]" || _ === "BracketRight"));
        if (V && (me || ue)) {
          d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), Yr(me ? -1 : 1);
          return;
        }
        if (d.key === "Escape") {
          if (Nn) return;
          if (ce) {
            d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), pe.current += 1, Ve(false), Xe(false), he(null), De(null), fe.current = null;
            return;
          }
          if (f === "text" || Q) {
            d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), Q ? Ct() : Z(null);
            return;
          }
          d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), Vt();
          return;
        }
        if (Y && !C && (j === "backspace" || j === "delete")) {
          if (Q && v && y === "textarea" && b.value.length > 0) return;
          d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), Kn();
          return;
        }
        if (!(v || !g)) {
          if (!C && d.key === "[") {
            d.preventDefault(), d.stopPropagation(), Un(-1);
            return;
          }
          !C && d.key === "]" && (d.preventDefault(), d.stopPropagation(), Un(1));
        }
      };
      return window.addEventListener("keydown", i, true), () => window.removeEventListener("keydown", i, true);
    }, [
      o,
      Vn,
      Wt,
      Wn,
      qn,
      Un,
      Yr,
      Y,
      Q,
      f,
      g,
      ce,
      Ct,
      Kn,
      Vt,
      Nn
    ]);
    const cs = g && !ce && f !== "pan" && f !== "text" && Rt != null && !He.current && !Sn, Zr = zn(f === "eraser" ? "eraser" : f === "highlighter" ? "highlighter" : f === "laser" ? "laser" : f === "pressure" ? "pressure" : "pen"), Jr = Math.max(4, Zr.w * s), ea = Math.max(4, Zr.h * s), us = D.filter((i) => i.kind === "eraser"), ds = D.filter((i) => i.kind !== "eraser"), fs = F.filter((i) => i.kind === "eraser"), hs = F.filter((i) => i.kind !== "eraser"), ps = Sn && f === "highlighter" ? {
      mixBlendMode: le
    } : {}, ta = hi(rt(kt) || "#111827ff"), ms = "inline-flex h-8 max-w-[7.5rem] items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2 text-[11px] text-white hover:bg-white/20", vt = "z-100070 overflow-hidden rounded-md border border-white/20 bg-neutral-900 text-white shadow", [Mt, gs] = h.useState(null);
    return l.jsxs(l.Fragment, {
      children: [
        l.jsx(wl, {
          open: o,
          onOpenChange: (i) => {
            i || Vt();
          },
          children: l.jsx(Qn, {
            children: o ? l.jsxs(yl, {
              forceMount: true,
              children: [
                l.jsx(Cl, {
                  asChild: true,
                  forceMount: true,
                  children: l.jsx(nt.div, {
                    className: "fixed inset-0 z-100060 bg-black/85",
                    initial: {
                      opacity: 0
                    },
                    animate: {
                      opacity: 1
                    },
                    exit: {
                      opacity: 0
                    },
                    transition: Tc
                  })
                }),
                l.jsx(Sl, {
                  asChild: true,
                  forceMount: true,
                  onOpenAutoFocus: (i) => i.preventDefault(),
                  onEscapeKeyDown: (i) => {
                    i.preventDefault();
                  },
                  children: l.jsxs(nt.div, {
                    ref: gs,
                    className: "fixed inset-0 z-100061 flex flex-col outline-none",
                    "aria-label": "\uC774\uBBF8\uC9C0 \uD06C\uAC8C \uBCF4\uAE30",
                    initial: {
                      opacity: 0,
                      scale: 0.98
                    },
                    animate: {
                      opacity: 1,
                      scale: 1
                    },
                    exit: {
                      opacity: 0,
                      scale: 0.98
                    },
                    transition: Lc,
                    children: [
                      l.jsx(vl, {
                        className: "sr-only",
                        children: "\uC774\uBBF8\uC9C0 \uD06C\uAC8C \uBCF4\uAE30"
                      }),
                      l.jsx(Ml, {
                        className: "sr-only",
                        children: "\uBCF4\uAE30 \uBAA8\uB4DC\uC5D0\uC11C \uD655\uB300, \uC774\uBBF8\uC9C0 \uBCF5\uC0AC, QR \uC778\uC2DD\uC744 \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC5F0\uD544 \uBC84\uD2BC\uC73C\uB85C \uADF8\uB9AC\uAE30 \uD3B8\uC9D1\uC744 \uC5FD\uB2C8\uB2E4."
                      }),
                      l.jsx("div", {
                        ref: Qo,
                        className: `relative z-1 flex min-h-0 min-w-0 flex-1 touch-none items-center justify-center overflow-hidden p-3 sm:p-6 ${ce ? "cursor-crosshair" : !g || f === "pan" ? "cursor-grab" : f === "text" ? "cursor-text" : "cursor-none"}`,
                        onPointerDown: Zo,
                        onPointerMove: Jo,
                        onPointerUp: Xr,
                        onPointerCancel: Xr,
                        onPointerLeave: () => {
                          ct(null), Qe.current = null;
                        },
                        children: e ? l.jsx("div", {
                          className: "relative will-change-transform",
                          style: {
                            transform: `translate(${u.x}px, ${u.y}px) scale(${s})`,
                            transformOrigin: "center center"
                          },
                          onClick: (i) => i.stopPropagation(),
                          children: l.jsxs("div", {
                            ref: Ye,
                            className: `relative inline-block max-h-[min(78vh,100%)] max-w-[min(92vw,100%)] overflow-hidden shadow-2xl ${ce && !je ? "ring-2 ring-sky-400 ring-offset-2 ring-offset-black" : ""}`,
                            style: $c,
                            children: [
                              l.jsx("img", {
                                ref: Pn,
                                src: e,
                                alt: t || "",
                                className: "block h-auto w-auto max-h-[min(78vh,100%)] max-w-[min(92vw,100%)] object-contain select-none",
                                draggable: false,
                                onDoubleClick: Go
                              }),
                              l.jsxs("svg", {
                                className: "pointer-events-none absolute inset-0 h-full w-full overflow-visible [&_path]:fill-none",
                                viewBox: `0 0 ${$.w} ${$.h}`,
                                preserveAspectRatio: "none",
                                "aria-hidden": true,
                                children: [
                                  l.jsxs("defs", {
                                    children: [
                                      l.jsxs("mask", {
                                        id: "haim-ink-erase-mask",
                                        children: [
                                          l.jsx("rect", {
                                            x: "0",
                                            y: "0",
                                            width: $.w,
                                            height: $.h,
                                            fill: "#fff"
                                          }),
                                          us.map((i) => l.jsx(ge, {
                                            stroke: i
                                          }, `em-${i.id}`)),
                                          (re == null ? void 0 : re.kind) === "eraser" ? l.jsx(ge, {
                                            stroke: re
                                          }) : null
                                        ]
                                      }),
                                      l.jsxs("mask", {
                                        id: "haim-hi-erase-mask",
                                        children: [
                                          l.jsx("rect", {
                                            x: "0",
                                            y: "0",
                                            width: $.w,
                                            height: $.h,
                                            fill: "#fff"
                                          }),
                                          fs.map((i) => l.jsx(ge, {
                                            stroke: i
                                          }, `hem-${i.id}`)),
                                          (re == null ? void 0 : re.kind) === "eraser" ? l.jsx(ge, {
                                            stroke: re
                                          }) : null
                                        ]
                                      })
                                    ]
                                  }),
                                  l.jsxs("g", {
                                    mask: "url(#haim-ink-erase-mask)",
                                    children: [
                                      ds.map((i) => l.jsx(ge, {
                                        stroke: i
                                      }, i.id)),
                                      re && (re.kind === "pen" || re.kind === "pressure") ? l.jsx(ge, {
                                        stroke: re
                                      }) : null
                                    ]
                                  }),
                                  l.jsxs("g", {
                                    mask: "url(#haim-hi-erase-mask)",
                                    style: {
                                      mixBlendMode: le
                                    },
                                    children: [
                                      hs.map((i) => l.jsx("g", {
                                        style: {
                                          mixBlendMode: i.blend || le
                                        },
                                        children: l.jsx(ge, {
                                          stroke: i
                                        })
                                      }, i.id)),
                                      (re == null ? void 0 : re.kind) === "highlighter" ? l.jsx("g", {
                                        style: {
                                          mixBlendMode: re.blend || le
                                        },
                                        children: l.jsx(ge, {
                                          stroke: re
                                        })
                                      }) : null
                                    ]
                                  }),
                                  l.jsxs("g", {
                                    children: [
                                      Ke.map((i) => l.jsx(ge, {
                                        stroke: i,
                                        fading: Wo.has(i.id)
                                      }, i.id)),
                                      (re == null ? void 0 : re.kind) === "laser" ? l.jsx(ge, {
                                        stroke: re
                                      }) : null
                                    ]
                                  })
                                ]
                              }),
                              l.jsx("canvas", {
                                ref: $n,
                                className: "pointer-events-none absolute inset-0 h-full w-full",
                                width: $.w,
                                height: $.h,
                                style: ps,
                                "aria-hidden": true
                              }),
                              ne.map((i) => {
                                const d = i.id === Y, b = i.id === Q, y = i.x / Math.max(1, $.w) * 100, v = i.y / Math.max(1, $.h) * 100;
                                return l.jsx("div", {
                                  className: `absolute z-1 min-w-8 max-w-[90%] ${d ? "ring-2 ring-sky-400 ring-offset-1 ring-offset-transparent" : ""}`,
                                  style: {
                                    left: `${y}%`,
                                    top: `${v}%`,
                                    color: i.color,
                                    opacity: i.opacity,
                                    fontFamily: i.fontFamily,
                                    fontSize: `${i.fontSizePx}px`,
                                    fontWeight: i.fontWeight,
                                    fontStyle: i.fontStyle,
                                    lineHeight: 1.3,
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word",
                                    cursor: f === "text" || d ? "move" : "default",
                                    pointerEvents: f === "text" || d ? "auto" : "none"
                                  },
                                  onPointerDown: (C) => {
                                    var _a2, _b;
                                    f !== "text" && f !== "pan" || (C.stopPropagation(), C.preventDefault(), ae("text"), Q && Q !== i.id && Ct(), U(null), Z(i.id), se(i.fontFamily), lt(i.fontSizePx), kn(i.fontWeight), yn(i.fontStyle), mt.current = {
                                      id: i.id,
                                      pointerId: C.pointerId,
                                      startClientX: C.clientX,
                                      startClientY: C.clientY,
                                      originX: i.x,
                                      originY: i.y
                                    }, (_b = (_a2 = C.currentTarget).setPointerCapture) == null ? void 0 : _b.call(_a2, C.pointerId));
                                  },
                                  onDoubleClick: (C) => {
                                    C.stopPropagation(), C.preventDefault(), ae("text"), Z(i.id), U(i.id), se(i.fontFamily), lt(i.fontSizePx), kn(i.fontWeight), yn(i.fontStyle), window.setTimeout(() => {
                                      var _a2;
                                      return (_a2 = zt.current) == null ? void 0 : _a2.focus();
                                    }, 20);
                                  },
                                  children: b ? l.jsx("textarea", {
                                    ref: zt,
                                    value: i.text,
                                    rows: Math.max(1, i.text.split(`
`).length),
                                    placeholder: "\uD14D\uC2A4\uD2B8 \uC785\uB825",
                                    className: "block w-full min-w-24 resize-none border-0 bg-transparent p-0 text-inherit outline-none placeholder:text-white/40",
                                    style: {
                                      fontFamily: "inherit",
                                      fontSize: "inherit",
                                      fontWeight: "inherit",
                                      fontStyle: "inherit",
                                      lineHeight: "inherit",
                                      color: "inherit",
                                      fieldSizing: "content"
                                    },
                                    onPointerDown: (C) => C.stopPropagation(),
                                    onChange: (C) => {
                                      const j = C.target.value;
                                      ee((_) => _.map((V) => V.id === i.id ? {
                                        ...V,
                                        text: j
                                      } : V));
                                    },
                                    onBlur: () => {
                                      Q === i.id && Ct();
                                    },
                                    onKeyDown: (C) => {
                                      if (C.key === "Escape") {
                                        C.preventDefault(), C.stopPropagation(), Ct();
                                        return;
                                      }
                                      (C.key === "Backspace" || C.key === "Delete") && C.currentTarget.value.length === 0 && (C.preventDefault(), C.stopPropagation(), Kn());
                                    }
                                  }) : l.jsx("span", {
                                    className: "block",
                                    children: i.text || "\uD14D\uC2A4\uD2B8"
                                  })
                                }, i.id);
                              })
                            ]
                          })
                        }) : null
                      }),
                      je && je.w > 0 && je.h > 0 ? l.jsx("div", {
                        className: "pointer-events-none fixed z-100066 border-2 border-sky-400 bg-sky-400/25",
                        style: {
                          left: je.x,
                          top: je.y,
                          width: je.w,
                          height: je.h
                        },
                        "aria-hidden": true
                      }) : null,
                      cs && Rt ? l.jsx("div", {
                        className: "pointer-events-none fixed z-100065 border border-white/80 bg-white/10 shadow",
                        style: {
                          left: Rt.x - Jr / 2,
                          top: Rt.y - ea / 2,
                          width: Jr,
                          height: ea,
                          borderRadius: oe === "circle" ? "9999px" : "2px",
                          borderStyle: L === "dashed" ? "dashed" : "solid",
                          opacity: W(Yo, 0.25, 0.85),
                          backgroundColor: f === "eraser" ? "transparent" : rt(kt) || void 0
                        },
                        "aria-hidden": true
                      }) : null,
                      g && (f === "text" || bt) && l.jsxs("aside", {
                        className: "absolute right-3 top-14 z-100062 flex w-64 flex-col gap-3 rounded-xl border border-white/15 bg-black/80 p-3 text-white shadow-xl backdrop-blur-md",
                        onPointerDown: (i) => i.stopPropagation(),
                        children: [
                          l.jsxs("div", {
                            className: "flex items-center gap-2 text-xs font-semibold text-white/90",
                            children: [
                              l.jsx(ar, {
                                size: 14,
                                "aria-hidden": true
                              }),
                              "\uD14D\uC2A4\uD2B8 \uC2A4\uD0C0\uC77C"
                            ]
                          }),
                          l.jsxs("label", {
                            className: "flex flex-col gap-1 text-[11px] text-white/70",
                            children: [
                              l.jsx("span", {
                                children: "Font family"
                              }),
                              l.jsx(pi, {
                                value: (bt == null ? void 0 : bt.fontFamily) ?? Pe,
                                onChange: (i) => {
                                  se(i), Kt({
                                    fontFamily: i
                                  });
                                },
                                className: "w-full",
                                inputClassName: "!bg-neutral-900 !text-white !border-white/20 !text-xs",
                                allowAddWebfont: true
                              })
                            ]
                          }),
                          l.jsxs("label", {
                            className: "flex flex-col gap-1 text-[11px] text-white/70",
                            children: [
                              l.jsx("span", {
                                children: "Font size"
                              }),
                              l.jsxs("div", {
                                className: "flex items-center gap-1",
                                children: [
                                  l.jsx("input", {
                                    type: "number",
                                    min: cr,
                                    max: ur,
                                    step: 1,
                                    value: (bt == null ? void 0 : bt.fontSizePx) ?? te,
                                    onChange: (i) => {
                                      const d = W(Math.round(Number(i.target.value) || 24), cr, ur);
                                      lt(d), Kt({
                                        fontSizePx: d
                                      });
                                    },
                                    className: "w-full rounded border border-white/20 bg-black/40 px-2 py-1.5 text-right tabular-nums text-white",
                                    "aria-label": "Font size (px)"
                                  }),
                                  l.jsx("span", {
                                    className: "shrink-0 text-white/60",
                                    children: "px"
                                  })
                                ]
                              })
                            ]
                          }),
                          l.jsxs("label", {
                            className: "flex flex-col gap-1 text-[11px] text-white/70",
                            children: [
                              l.jsx("span", {
                                children: "Font weight"
                              }),
                              l.jsxs(Et, {
                                value: (bt == null ? void 0 : bt.fontWeight) ?? qe,
                                onValueChange: (i) => {
                                  kn(i), Kt({
                                    fontWeight: i
                                  });
                                },
                                children: [
                                  l.jsx(Tt, {
                                    className: "inline-flex h-8 w-full items-center justify-between rounded-lg border border-white/15 bg-white/10 px-2 text-[11px] text-white",
                                    "aria-label": "Font weight",
                                    children: l.jsx(Zn, {})
                                  }),
                                  l.jsx(Lt, {
                                    container: Mt,
                                    children: l.jsx(It, {
                                      className: vt,
                                      position: "popper",
                                      side: "bottom",
                                      sideOffset: 6,
                                      onCloseAutoFocus: (i) => i.preventDefault(),
                                      children: l.jsx(Nt, {
                                        className: "p-1",
                                        children: cc.map((i) => l.jsx(Ee, {
                                          value: i.value,
                                          className: "cursor-pointer rounded px-2 py-1.5 text-xs outline-none data-highlighted:bg-white/15",
                                          children: l.jsx(Te, {
                                            children: i.label
                                          })
                                        }, i.value))
                                      })
                                    })
                                  })
                                ]
                              })
                            ]
                          }),
                          l.jsxs("label", {
                            className: "flex flex-col gap-1 text-[11px] text-white/70",
                            children: [
                              l.jsx("span", {
                                children: "Font style"
                              }),
                              l.jsxs(Et, {
                                value: (bt == null ? void 0 : bt.fontStyle) ?? wn,
                                onValueChange: (i) => {
                                  const d = i === "italic" ? "italic" : "normal";
                                  yn(d), Kt({
                                    fontStyle: d
                                  });
                                },
                                children: [
                                  l.jsx(Tt, {
                                    className: "inline-flex h-8 w-full items-center justify-between rounded-lg border border-white/15 bg-white/10 px-2 text-[11px] text-white",
                                    "aria-label": "Font style",
                                    children: l.jsx(Zn, {})
                                  }),
                                  l.jsx(Lt, {
                                    container: Mt,
                                    children: l.jsx(It, {
                                      className: vt,
                                      position: "popper",
                                      side: "bottom",
                                      sideOffset: 6,
                                      onCloseAutoFocus: (i) => i.preventDefault(),
                                      children: l.jsxs(Nt, {
                                        className: "p-1",
                                        children: [
                                          l.jsx(Ee, {
                                            value: "normal",
                                            className: "cursor-pointer rounded px-2 py-1.5 text-xs outline-none data-highlighted:bg-white/15",
                                            children: l.jsx(Te, {
                                              children: "Normal"
                                            })
                                          }),
                                          l.jsx(Ee, {
                                            value: "italic",
                                            className: "cursor-pointer rounded px-2 py-1.5 text-xs outline-none data-highlighted:bg-white/15",
                                            children: l.jsx(Te, {
                                              children: "Italic"
                                            })
                                          })
                                        ]
                                      })
                                    })
                                  })
                                ]
                              })
                            ]
                          }),
                          l.jsxs("p", {
                            className: "text-[10px] leading-4 text-white/45",
                            children: [
                              "\uD074\uB9AD\uC73C\uB85C \uD14D\uC2A4\uD2B8 \uCD94\uAC00 \xB7 \uB354\uBE14\uD074\uB9AD \uD3B8\uC9D1 \xB7 \uB4DC\uB798\uADF8 \uC774\uB3D9",
                              l.jsx("br", {}),
                              "Esc \uD3B8\uC9D1 \uC644\uB8CC \xB7 \uC120\uD0DD \uD6C4 Del/Backspace \uC0AD\uC81C \xB7 \uB354\uBE14\uD074\uB9AD \uD3B8\uC9D1",
                              l.jsx("br", {}),
                              ie,
                              "+[ ] / ",
                              ie,
                              "+Shift+<> \uAE00\uC790 \uD06C\uAE30"
                            ]
                          })
                        ]
                      }),
                      l.jsx($t, {
                        delayDuration: 250,
                        skipDelayDuration: 0,
                        children: l.jsxs("div", {
                          className: "relative z-2 flex shrink-0 flex-col items-center gap-2 px-3 pb-4 pt-1",
                          onPointerDown: (i) => i.stopPropagation(),
                          children: [
                            l.jsxs("div", {
                              className: "flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-black/70 px-2.5 py-2 shadow-lg backdrop-blur-md",
                              children: [
                                g ? l.jsxs(l.Fragment, {
                                  children: [
                                    l.jsx(q, {
                                      label: "\uD328\uB2DD",
                                      active: f === "pan",
                                      onClick: () => ae("pan"),
                                      children: l.jsx(Ai, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: "\uC77C\uBC18 \uD39C",
                                      active: f === "pen",
                                      onClick: () => ae("pen"),
                                      children: l.jsx(ca, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: "\uD544\uC555 \uD39C",
                                      active: f === "pressure",
                                      onClick: () => ae("pressure"),
                                      children: l.jsx(Pi, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: "\uD615\uAD11\uD39C",
                                      active: f === "highlighter",
                                      onClick: ts,
                                      children: l.jsx($i, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: "\uB808\uC774\uC800 (4\uCD08 \uD6C4 \uD398\uC774\uB4DC)",
                                      active: f === "laser",
                                      onClick: () => ae("laser"),
                                      children: l.jsx(Di, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: "\uC9C0\uC6B0\uAC1C",
                                      active: f === "eraser",
                                      onClick: () => ae("eraser"),
                                      children: l.jsx(Ri, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: "\uD14D\uC2A4\uD2B8",
                                      active: f === "text",
                                      onClick: () => ae("text"),
                                      children: l.jsx(ar, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx("span", {
                                      className: "mx-0.5 h-5 w-px bg-white/20",
                                      "aria-hidden": true
                                    }),
                                    l.jsxs("div", {
                                      className: "relative flex items-center",
                                      children: [
                                        l.jsx("button", {
                                          type: "button",
                                          "aria-label": "\uD39C \uC0C9\uC0C1",
                                          "aria-expanded": Ln,
                                          onClick: () => {
                                            In((i) => (i && Ot(false), !i));
                                          },
                                          className: "relative z-1 h-7 w-7 rounded-full border-2 border-white/50 shadow",
                                          style: {
                                            backgroundColor: rt(kt) || "#111827"
                                          }
                                        }),
                                        l.jsx(Qn, {
                                          mode: "popLayout",
                                          children: Ln ? l.jsxs(nt.div, {
                                            initial: {
                                              opacity: 0,
                                              y: 16,
                                              scale: 0.85
                                            },
                                            animate: {
                                              opacity: 1,
                                              y: 0,
                                              scale: 1
                                            },
                                            exit: {
                                              opacity: 0,
                                              y: 12,
                                              scale: 0.9
                                            },
                                            transition: {
                                              type: "spring",
                                              stiffness: 420,
                                              damping: 28,
                                              mass: 0.7
                                            },
                                            className: "absolute bottom-full left-1/2 z-2 mb-2 flex -translate-x-1/2 flex-col-reverse items-center gap-1.5 rounded-2xl border border-white/20 bg-neutral-950/95 p-2.5 shadow-2xl backdrop-blur-md",
                                            children: [
                                              (f === "highlighter" ? Pc : Ac).map((i, d, b) => {
                                                const y = (rt(kt) || "").slice(0, 7).toLowerCase() === i.toLowerCase(), v = 0.03 * (b.length - d);
                                                return l.jsx(nt.button, {
                                                  type: "button",
                                                  "aria-label": `\uC0C9\uC0C1 ${i}`,
                                                  initial: {
                                                    opacity: 0,
                                                    y: 8,
                                                    scale: 0.5
                                                  },
                                                  animate: {
                                                    opacity: 1,
                                                    y: 0,
                                                    scale: 1
                                                  },
                                                  transition: {
                                                    type: "spring",
                                                    stiffness: 500,
                                                    damping: 30,
                                                    delay: v
                                                  },
                                                  onClick: () => {
                                                    Ot(false), f === "highlighter" ? P(`${i}ff`) : (k(`${i}ff`), (f === "pan" || f === "eraser" || f === "laser") && ae("pen")), In(false);
                                                  },
                                                  className: `h-7 w-7 rounded-full border-2 shadow ${y ? "border-sky-300 scale-110" : "border-white/40"}`,
                                                  style: {
                                                    backgroundColor: i
                                                  }
                                                }, i);
                                              }),
                                              l.jsx(nt.button, {
                                                type: "button",
                                                "aria-label": "\uC0AC\uC6A9\uC790 \uC0C9\uC0C1",
                                                "aria-pressed": Tn,
                                                initial: {
                                                  opacity: 0,
                                                  y: 8,
                                                  scale: 0.5
                                                },
                                                animate: {
                                                  opacity: 1,
                                                  y: 0,
                                                  scale: 1
                                                },
                                                transition: {
                                                  type: "spring",
                                                  stiffness: 500,
                                                  damping: 30,
                                                  delay: 0
                                                },
                                                onClick: () => Ot((i) => !i),
                                                className: `h-7 w-7 rounded-full border-2 shadow ${Tn ? "border-sky-300 scale-110" : "border-white/50"}`,
                                                style: _c
                                              })
                                            ]
                                          }, "haim-color-palette") : null
                                        }),
                                        l.jsx(Qn, {
                                          children: Ln && Tn ? l.jsxs(nt.div, {
                                            initial: {
                                              opacity: 0,
                                              x: -6,
                                              scale: 0.96
                                            },
                                            animate: {
                                              opacity: 1,
                                              x: 0,
                                              scale: 1
                                            },
                                            exit: {
                                              opacity: 0,
                                              x: -4,
                                              scale: 0.96
                                            },
                                            transition: {
                                              duration: 0.18,
                                              ease: Mr
                                            },
                                            className: "absolute bottom-0 left-[calc(100%+0.5rem)] z-3 w-56 rounded-xl border border-white/20 bg-neutral-900/95 p-3 shadow-xl backdrop-blur-md",
                                            children: [
                                              l.jsx("div", {
                                                className: "mb-2 h-8 w-full rounded border border-white/20",
                                                style: {
                                                  ...mi,
                                                  backgroundColor: kt
                                                }
                                              }),
                                              l.jsx("div", {
                                                className: "[&_.react-colorful]:h-36 [&_.react-colorful]:w-full",
                                                children: l.jsx(di, {
                                                  color: ta,
                                                  onChange: (i) => {
                                                    const d = rt(i.startsWith("#") ? i : `#${i}`);
                                                    d && (f === "highlighter" ? P(d) : (k(d), (f === "pan" || f === "eraser" || f === "laser") && ae("pen")));
                                                  }
                                                })
                                              }),
                                              l.jsx(fi, {
                                                alpha: true,
                                                prefixed: true,
                                                color: ta,
                                                onChange: (i) => {
                                                  const d = rt(i.startsWith("#") ? i : `#${i}`);
                                                  d && (f === "highlighter" ? P(d) : k(d));
                                                },
                                                className: "mt-2 w-full rounded border border-white/20 bg-black/40 px-2 py-1 font-mono text-xs text-white"
                                              })
                                            ]
                                          }, "haim-color-picker") : null
                                        })
                                      ]
                                    }),
                                    l.jsx("span", {
                                      className: "mx-0.5 h-5 w-px bg-white/20",
                                      "aria-hidden": true
                                    }),
                                    f === "highlighter" ? l.jsxs("div", {
                                      className: "flex items-center gap-1 text-[11px] text-white/80",
                                      children: [
                                        l.jsxs("label", {
                                          className: "flex items-center gap-0.5",
                                          children: [
                                            l.jsx("span", {
                                              className: "opacity-70",
                                              children: "W"
                                            }),
                                            l.jsx("span", {
                                              className: "sr-only",
                                              children: "\uBE0C\uB7EC\uC2DC \uAC00\uB85C (px)"
                                            }),
                                            l.jsx("input", {
                                              type: "number",
                                              min: ve,
                                              max: Le,
                                              step: 0.1,
                                              value: O,
                                              onChange: (i) => N(ot(W(Number(i.target.value) || 1, ve, Le))),
                                              className: "w-12 rounded border border-white/20 bg-black/40 px-1 py-1 text-right tabular-nums text-white",
                                              "aria-label": "\uBE0C\uB7EC\uC2DC \uAC00\uB85C (px)"
                                            })
                                          ]
                                        }),
                                        l.jsx("span", {
                                          className: "opacity-50",
                                          "aria-hidden": true,
                                          children: "\xD7"
                                        }),
                                        l.jsxs("label", {
                                          className: "flex items-center gap-0.5",
                                          children: [
                                            l.jsx("span", {
                                              className: "opacity-70",
                                              children: "H"
                                            }),
                                            l.jsx("span", {
                                              className: "sr-only",
                                              children: "\uBE0C\uB7EC\uC2DC \uC138\uB85C (px)"
                                            }),
                                            l.jsx("input", {
                                              type: "number",
                                              min: ve,
                                              max: Le,
                                              step: 0.1,
                                              value: S,
                                              onChange: (i) => E(ot(W(Number(i.target.value) || 1, ve, Le))),
                                              className: "w-12 rounded border border-white/20 bg-black/40 px-1 py-1 text-right tabular-nums text-white",
                                              "aria-label": "\uBE0C\uB7EC\uC2DC \uC138\uB85C (px)"
                                            })
                                          ]
                                        }),
                                        l.jsx("span", {
                                          className: "tabular-nums text-white/60",
                                          "aria-hidden": true,
                                          children: "px"
                                        })
                                      ]
                                    }) : l.jsxs("label", {
                                      className: "flex items-center gap-1 text-[11px] text-white/80",
                                      children: [
                                        l.jsx("span", {
                                          className: "sr-only",
                                          children: "\uBE0C\uB7EC\uC2DC \uD06C\uAE30 (px)"
                                        }),
                                        l.jsx("input", {
                                          type: "number",
                                          min: ve,
                                          max: Le,
                                          step: 0.1,
                                          value: O,
                                          onChange: (i) => es(Number(i.target.value) || 1),
                                          className: "w-14 rounded border border-white/20 bg-black/40 px-1.5 py-1 text-right tabular-nums text-white",
                                          "aria-label": "\uBE0C\uB7EC\uC2DC \uD06C\uAE30 (px)"
                                        }),
                                        l.jsx("span", {
                                          className: "tabular-nums text-white/60",
                                          "aria-hidden": true,
                                          children: "px"
                                        })
                                      ]
                                    }),
                                    l.jsxs("label", {
                                      className: "flex items-center gap-1 text-[11px] text-white/80",
                                      children: [
                                        l.jsx("span", {
                                          className: "opacity-70",
                                          children: "\uD750\uB984"
                                        }),
                                        l.jsx("input", {
                                          type: "number",
                                          min: 5,
                                          max: 100,
                                          step: 5,
                                          value: Math.round((f === "highlighter" ? H : R) * 100),
                                          onChange: (i) => {
                                            const b = W(Number(i.target.value) || 5, 5, 100) / 100;
                                            f === "highlighter" ? G(b) : I(b);
                                          },
                                          className: "w-12 rounded border border-white/20 bg-black/40 px-1.5 py-1 text-right tabular-nums text-white",
                                          "aria-label": "\uD750\uB984 (%)"
                                        }),
                                        l.jsx("span", {
                                          className: "tabular-nums text-white/60",
                                          "aria-hidden": true,
                                          children: "%"
                                        })
                                      ]
                                    }),
                                    l.jsxs(Et, {
                                      value: oe,
                                      onValueChange: (i) => T(i),
                                      children: [
                                        l.jsx(Tt, {
                                          className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20",
                                          "aria-label": oe === "circle" ? "\uC6D0" : "\uB124\uBAA8",
                                          children: oe === "circle" ? l.jsx(ua, {
                                            size: 16
                                          }) : l.jsx(da, {
                                            size: 16
                                          })
                                        }),
                                        l.jsx(Lt, {
                                          container: Mt,
                                          children: l.jsx(It, {
                                            className: vt,
                                            position: "popper",
                                            side: "top",
                                            sideOffset: 6,
                                            onCloseAutoFocus: (i) => i.preventDefault(),
                                            children: l.jsxs(Nt, {
                                              className: "p-1",
                                              children: [
                                                l.jsxs(Ee, {
                                                  value: "circle",
                                                  className: "flex cursor-pointer items-center justify-center rounded px-2 py-1.5 outline-none data-highlighted:bg-white/15",
                                                  "aria-label": "\uC6D0",
                                                  children: [
                                                    l.jsx(ua, {
                                                      size: 16
                                                    }),
                                                    l.jsx(Te, {
                                                      className: "sr-only",
                                                      children: "\uC6D0"
                                                    })
                                                  ]
                                                }),
                                                l.jsxs(Ee, {
                                                  value: "square",
                                                  className: "flex cursor-pointer items-center justify-center rounded px-2 py-1.5 outline-none data-highlighted:bg-white/15",
                                                  "aria-label": "\uB124\uBAA8",
                                                  children: [
                                                    l.jsx(da, {
                                                      size: 16
                                                    }),
                                                    l.jsx(Te, {
                                                      className: "sr-only",
                                                      children: "\uB124\uBAA8"
                                                    })
                                                  ]
                                                })
                                              ]
                                            })
                                          })
                                        })
                                      ]
                                    }),
                                    l.jsxs(Et, {
                                      value: L,
                                      onValueChange: (i) => z(i),
                                      children: [
                                        l.jsx(Tt, {
                                          className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20",
                                          "aria-label": L === "dashed" ? "Dashed" : "Solid",
                                          children: L === "dashed" ? l.jsx(La, {
                                            size: 16
                                          }) : l.jsx(Ta, {
                                            size: 16
                                          })
                                        }),
                                        l.jsx(Lt, {
                                          container: Mt,
                                          children: l.jsx(It, {
                                            className: vt,
                                            position: "popper",
                                            side: "top",
                                            sideOffset: 6,
                                            onCloseAutoFocus: (i) => i.preventDefault(),
                                            children: l.jsxs(Nt, {
                                              className: "p-1",
                                              children: [
                                                l.jsxs(Ee, {
                                                  value: "solid",
                                                  className: "flex cursor-pointer items-center justify-center rounded px-2 py-1.5 outline-none data-highlighted:bg-white/15",
                                                  "aria-label": "Solid",
                                                  children: [
                                                    l.jsx(Ta, {
                                                      size: 16
                                                    }),
                                                    l.jsx(Te, {
                                                      className: "sr-only",
                                                      children: "Solid"
                                                    })
                                                  ]
                                                }),
                                                l.jsxs(Ee, {
                                                  value: "dashed",
                                                  className: "flex cursor-pointer items-center justify-center rounded px-2 py-1.5 outline-none data-highlighted:bg-white/15",
                                                  "aria-label": "Dashed",
                                                  children: [
                                                    l.jsx(La, {
                                                      size: 16
                                                    }),
                                                    l.jsx(Te, {
                                                      className: "sr-only",
                                                      children: "Dashed"
                                                    })
                                                  ]
                                                })
                                              ]
                                            })
                                          })
                                        })
                                      ]
                                    }),
                                    f === "highlighter" ? l.jsxs(Et, {
                                      value: le,
                                      onValueChange: (i) => it(i),
                                      children: [
                                        l.jsx(Tt, {
                                          className: ms,
                                          "aria-label": "\uD615\uAD11\uD39C \uBE14\uB80C\uB4DC",
                                          children: l.jsx(Zn, {
                                            placeholder: "Blend"
                                          })
                                        }),
                                        l.jsx(Lt, {
                                          container: Mt,
                                          children: l.jsx(It, {
                                            className: `${vt} max-h-56 overflow-auto`,
                                            position: "popper",
                                            side: "top",
                                            sideOffset: 6,
                                            onCloseAutoFocus: (i) => i.preventDefault(),
                                            children: l.jsx(Nt, {
                                              className: "p-1",
                                              children: uc.map((i) => l.jsx(Ee, {
                                                value: i.value,
                                                className: "cursor-pointer rounded px-2 py-1.5 text-xs outline-none data-highlighted:bg-white/15",
                                                children: l.jsx(Te, {
                                                  children: i.label
                                                })
                                              }, i.value))
                                            })
                                          })
                                        })
                                      ]
                                    }) : null,
                                    l.jsx("span", {
                                      className: "mx-0.5 h-5 w-px bg-white/20",
                                      "aria-hidden": true
                                    }),
                                    l.jsx(q, {
                                      label: `\uC2E4\uD589 \uCDE8\uC18C (${ie}+Z)`,
                                      disabled: Xn === 0,
                                      onClick: Wn,
                                      children: l.jsx(lo, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: `\uB2E4\uC2DC \uC2E4\uD589 (${Ea})`,
                                      disabled: qo.length === 0,
                                      onClick: qn,
                                      children: l.jsx(co, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: "\uADF8\uB9BC \uC9C0\uC6B0\uAE30",
                                      disabled: Xn === 0 && Ke.length === 0,
                                      onClick: _n,
                                      children: l.jsx(Hi, {
                                        size: 16
                                      })
                                    })
                                  ]
                                }) : null,
                                g ? l.jsx("span", {
                                  className: "mx-0.5 h-5 w-px bg-white/20",
                                  "aria-hidden": true
                                }) : null,
                                l.jsx(q, {
                                  label: "\uCD95\uC18C",
                                  onClick: () => {
                                    var _a2;
                                    const i = (_a2 = ht.current) == null ? void 0 : _a2.getBoundingClientRect();
                                    if (!i) {
                                      c((d) => W(d / at, Qt, Gt));
                                      return;
                                    }
                                    Je(s / at, i.left + i.width / 2, i.top + i.height / 2);
                                  },
                                  children: l.jsx(Bi, {
                                    size: 16
                                  })
                                }),
                                l.jsxs("span", {
                                  className: "min-w-10 text-center text-[11px] tabular-nums text-white/80",
                                  children: [
                                    Math.round(s * 100),
                                    "%"
                                  ]
                                }),
                                l.jsx(q, {
                                  label: "\uD655\uB300",
                                  onClick: () => {
                                    var _a2;
                                    const i = (_a2 = ht.current) == null ? void 0 : _a2.getBoundingClientRect();
                                    if (!i) {
                                      c((d) => W(d * at, Qt, Gt));
                                      return;
                                    }
                                    Je(s * at, i.left + i.width / 2, i.top + i.height / 2);
                                  },
                                  children: l.jsx(_i, {
                                    size: 16
                                  })
                                }),
                                l.jsx(q, {
                                  label: "\uBCF4\uAE30 \uCD08\uAE30\uD654",
                                  onClick: wt,
                                  children: l.jsx(Oi, {
                                    size: 16
                                  })
                                }),
                                l.jsx(q, {
                                  label: "\uC774\uBBF8\uC9C0 \uB2E4\uC6B4\uB85C\uB4DC",
                                  onClick: ns,
                                  children: l.jsx(zi, {
                                    size: 16
                                  })
                                }),
                                l.jsx(q, {
                                  label: Nr === "done" ? "\uBCF5\uC0AC\uB428" : Nr === "error" ? "\uBCF5\uC0AC \uC2E4\uD328" : `\uC774\uBBF8\uC9C0 \uBCF5\uC0AC (${ie}+C)`,
                                  onClick: Vn,
                                  children: l.jsx(or, {
                                    size: 16
                                  })
                                }),
                                l.jsx(q, {
                                  label: Bt ? "QR \uC778\uC2DD \uC911" : ce ? "QR \uC778\uC2DD \uC885\uB8CC" : "QR \uCF54\uB4DC \uC778\uC2DD",
                                  active: ce,
                                  disabled: Bt,
                                  onClick: () => {
                                    if (ce) {
                                      Qr();
                                      return;
                                    }
                                    rs();
                                  },
                                  children: l.jsx(uo, {
                                    size: 16
                                  })
                                }),
                                l.jsx("span", {
                                  className: "mx-0.5 h-5 w-px bg-white/20",
                                  "aria-hidden": true
                                }),
                                g || Bn ? l.jsxs(l.Fragment, {
                                  children: [
                                    l.jsx(q, {
                                      label: `\uB36E\uC5B4\uC4F0\uAE30 \uC800\uC7A5 (${ie}+S)`,
                                      tone: "save",
                                      disabled: !Bn || ut,
                                      onClick: () => {
                                        Wt("overwrite");
                                      },
                                      children: l.jsx(Fi, {
                                        size: 16
                                      })
                                    }),
                                    l.jsx(q, {
                                      label: `\uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uC800\uC7A5 (${ie}+Shift+S)`,
                                      tone: "saveAs",
                                      disabled: !Bn || ut,
                                      onClick: () => {
                                        Wt("saveAs");
                                      },
                                      children: l.jsx(Ki, {
                                        size: 16
                                      })
                                    })
                                  ]
                                }) : null,
                                g ? l.jsx(q, {
                                  label: "\uBCF4\uAE30 \uBAA8\uB4DC",
                                  onClick: os,
                                  children: l.jsx(Sr, {
                                    size: 16
                                  })
                                }) : l.jsx(q, {
                                  label: "\uD3B8\uC9D1",
                                  onClick: as,
                                  children: l.jsx(ca, {
                                    size: 16
                                  })
                                })
                              ]
                            }),
                            ce || $e || jn ? l.jsxs("div", {
                              className: "order-first flex w-full max-w-xl flex-col gap-2 rounded-xl border border-white/15 bg-black/80 px-3 py-2 text-white shadow-lg",
                              children: [
                                ce ? l.jsxs("div", {
                                  className: "flex flex-wrap items-center justify-center gap-2",
                                  children: [
                                    l.jsx("p", {
                                      className: "text-[11px] text-white/80",
                                      children: "\uC774\uBBF8\uC9C0 \uC804\uCCB4\uB97C \uC778\uC2DD\uD569\uB2C8\uB2E4. \uB4DC\uB798\uADF8\uD558\uBA74 \uADF8 \uBD80\uBD84\uB9CC \uC778\uC2DD\uD569\uB2C8\uB2E4."
                                    }),
                                    l.jsxs("button", {
                                      type: "button",
                                      disabled: Bt,
                                      onClick: () => St("full"),
                                      className: "inline-flex h-8 items-center gap-1 rounded-lg border border-sky-400/50 bg-sky-500/30 px-2 text-[11px] text-white hover:bg-sky-500/40 disabled:opacity-40",
                                      children: [
                                        l.jsx(Wi, {
                                          size: 14,
                                          "aria-hidden": true
                                        }),
                                        "\uC804\uCCB4 \uC778\uC2DD"
                                      ]
                                    }),
                                    l.jsxs("button", {
                                      type: "button",
                                      onClick: Qr,
                                      className: "inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2 text-[11px] text-white hover:bg-white/20",
                                      children: [
                                        l.jsx(Gn, {
                                          size: 14,
                                          "aria-hidden": true
                                        }),
                                        "\uCDE8\uC18C"
                                      ]
                                    })
                                  ]
                                }) : null,
                                Bt ? l.jsx("p", {
                                  className: "text-center text-[11px] text-white/70",
                                  children: "\uC778\uC2DD \uC911\u2026"
                                }) : null,
                                jn ? l.jsx("p", {
                                  className: "text-center text-[11px] text-red-300",
                                  children: jn
                                }) : null,
                                $e ? l.jsxs("div", {
                                  className: "flex flex-col gap-2",
                                  children: [
                                    l.jsx("p", {
                                      className: "max-h-28 overflow-y-auto break-all text-xs leading-5 text-white",
                                      children: $e
                                    }),
                                    l.jsxs("div", {
                                      className: "flex flex-wrap items-center justify-center gap-2",
                                      children: [
                                        l.jsxs("button", {
                                          type: "button",
                                          onClick: ss,
                                          className: "inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2 text-[11px] text-white hover:bg-white/20",
                                          children: [
                                            l.jsx(or, {
                                              size: 14,
                                              "aria-hidden": true
                                            }),
                                            Xo ? "\uBCF5\uC0AC\uB428" : "\uD14D\uC2A4\uD2B8 \uBCF5\uC0AC"
                                          ]
                                        }),
                                        /^https?:\/\//i.test($e.trim()) ? l.jsxs("button", {
                                          type: "button",
                                          onClick: () => {
                                            const i = $e.trim();
                                            window.open(i, "_blank", "noopener,noreferrer");
                                          },
                                          className: "inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2 text-[11px] text-white hover:bg-white/20",
                                          children: [
                                            l.jsx(qi, {
                                              size: 14,
                                              "aria-hidden": true
                                            }),
                                            "\uC5F4\uAE30"
                                          ]
                                        }) : null,
                                        l.jsxs("button", {
                                          type: "button",
                                          onClick: () => dt(null),
                                          className: "inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2 text-[11px] text-white hover:bg-white/20",
                                          children: [
                                            l.jsx(Gn, {
                                              size: 14,
                                              "aria-hidden": true
                                            }),
                                            "\uB2EB\uAE30"
                                          ]
                                        })
                                      ]
                                    })
                                  ]
                                }) : null
                              ]
                            }) : null,
                            l.jsxs("p", {
                              className: "max-w-xl text-center text-[10px] text-white/55",
                              children: [
                                g ? `\uD720 \uC90C \xB7 [ ] \uD39C \uD06C\uAE30 \xB7 ${ie}+[ ] / ${ie}+Shift+<> \uAE00\uC790 \uD06C\uAE30 \xB7 ${ie}+C \uC774\uBBF8\uC9C0 \uBCF5\uC0AC \xB7 ${ie}+Z / ${Ea}` : `\uD720 \uC90C \xB7 \uB4DC\uB798\uADF8\uB85C \uC774\uB3D9 \xB7 ${ie}+C \uBCF4\uC774\uB294 \uC774\uBBF8\uC9C0 \uBCF5\uC0AC`,
                                Vo && g ? " \xB7 Ink API" : "",
                                ut ? " \xB7 \uC800\uC7A5 \uC911\u2026" : ""
                              ]
                            }),
                            Pr ? l.jsx("p", {
                              className: "max-w-xl text-center text-[10px] text-red-300",
                              children: Pr
                            }) : null
                          ]
                        })
                      }),
                      l.jsx("button", {
                        type: "button",
                        className: "absolute right-3 top-3 z-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80",
                        "aria-label": "\uB2EB\uAE30",
                        onClick: Vt,
                        children: l.jsx(Gn, {
                          size: 20
                        })
                      })
                    ]
                  })
                })
              ]
            }, "haim-image-lightbox") : null
          })
        }),
        l.jsx(gi, {
          isOpen: Nn,
          title: "\uADF8\uB9B0 \uB0B4\uC6A9 \uBC84\uB9AC\uAE30",
          message: "\uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uADF8\uB9AC\uAE30\xB7\uD558\uC774\uB77C\uC774\uD2B8\xB7\uD14D\uC2A4\uD2B8\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uB2EB\uC73C\uBA74 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4.",
          confirmLabel: "\uBC84\uB9AC\uACE0 \uB2EB\uAE30",
          cancelLabel: "\uACC4\uC18D \uD3B8\uC9D1",
          variant: "danger",
          overlayClassName: "z-100070",
          onConfirm: is,
          onCancel: ls
        })
      ]
    });
  };
  const Oc = /^[a-z][a-z0-9+.-]*:/i;
  function Ia(e) {
    const t = String(e || "").trim();
    return t ? xi(t) ? true : !Oc.test(t) : false;
  }
  function zc({ node: e, selected: t, editor: n, getPos: r, updateAttributes: a }) {
    const o = String(e.attrs.src || ""), s = String(e.attrs.alt || ""), c = String(e.attrs.title || ""), u = n.isEditable, [p, f] = h.useState(false), [m, g] = h.useState(null), [x, w] = h.useState(false);
    h.useEffect(() => {
      w(false);
    }, [
      o
    ]);
    const k = !Ia(o) || x && !ia(o), M = h.useCallback((N) => {
      if (N.detail > 1) return;
      N.preventDefault(), N.stopPropagation();
      const S = typeof r == "function" ? r() : null;
      typeof S == "number" && n.chain().focus().setNodeSelection(S).run();
    }, [
      n,
      r
    ]), P = h.useCallback((N) => {
      N.preventDefault(), N.stopPropagation(), !(!Ia(o) || x) && (g(o), f(true));
    }, [
      x,
      o
    ]), O = h.useCallback(async (N, S) => {
      if (!u) return;
      const E = await Mo(S), R = typeof r == "function" ? r() : null, I = URL.createObjectURL(S);
      if (N === "overwrite") {
        typeof R == "number" ? n.chain().focus().deleteRange({
          from: R,
          to: R + e.nodeSize
        }).insertContentAt(R, {
          type: "wikiImage",
          attrs: {
            path: E,
            options: "",
            alt: E,
            width: null,
            height: null,
            background: null
          }
        }).run() : a({
          src: I
        }), g(I);
        return;
      }
      if (typeof R != "number") return;
      const H = R + e.nodeSize;
      n.chain().focus().insertContentAt(H, {
        type: "wikiImage",
        attrs: {
          path: E,
          options: "",
          alt: E,
          width: null,
          height: null,
          background: null
        }
      }).run();
    }, [
      u,
      n,
      r,
      a,
      e.nodeSize
    ]);
    return l.jsxs(de, {
      as: "span",
      className: `haim-stock-image-wrap${t ? " is-selected" : ""}`,
      "data-drag-handle": true,
      style: {
        width: "100%",
        maxWidth: "100%"
      },
      onClick: M,
      onDoubleClick: P,
      children: [
        k ? l.jsxs("div", {
          className: "haim-stock-image-fallback",
          role: "img",
          "aria-label": s || "\uC774\uBBF8\uC9C0\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
          children: [
            l.jsx("span", {
              className: "haim-stock-image-fallback-title",
              children: "\uC774\uBBF8\uC9C0\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"
            }),
            s ? l.jsx("span", {
              className: "haim-stock-image-fallback-alt",
              children: s
            }) : null,
            o ? l.jsx("span", {
              className: "haim-stock-image-fallback-src",
              children: o
            }) : null
          ]
        }) : l.jsx("img", {
          src: o,
          alt: s,
          ...c ? {
            title: c
          } : {},
          className: "haim-stock-image max-w-full h-auto cursor-pointer",
          draggable: false,
          onError: () => {
            ia(o) || w(true);
          }
        }),
        l.jsx(To, {
          src: k ? null : m || o || null,
          alt: s,
          open: p,
          onClose: () => {
            f(false), g(null);
          },
          ...u ? {
            onSaveAnnotated: O
          } : {}
        })
      ]
    });
  }
  let dr = null;
  Gf = function(e) {
    dr = e;
  };
  function fr(e) {
    const t = String(e || "").trim().replace(/^\/+/, "");
    return !t || typeof dr != "function" ? false : (dr(t), true);
  }
  function Fc(e, t) {
    if (typeof document > "u") return;
    const n = document.createElement("a");
    n.href = e, n.target = t, n.rel = "noopener noreferrer", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
  }
  Na = function(e, t) {
    const n = String(e || "").trim();
    if (!n) return;
    if (vr(n)) {
      typeof document < "u" && Il(n, document);
      return;
    }
    const r = no(n);
    if (r) {
      fr(r);
      return;
    }
    if (ro(n)) return;
    const a = String((t == null ? void 0 : t.target) || "_blank").trim(), o = !a || a === "_self" ? "_blank" : a;
    if (go() && ao(n, {
      target: o
    })) {
      bi(n);
      return;
    }
    Fc(n, o);
  };
  const Aa = "haim-mod-held";
  function Kc(e, t) {
    let n = null;
    if (t.target instanceof HTMLAnchorElement) n = t.target;
    else {
      const r = t.target;
      if (!r) return null;
      n = r.closest("a");
    }
    return !n || !e.view.dom.contains(n) ? null : n;
  }
  function Wc(e, t, n) {
    const r = ks(e.state, t.name), a = String(r.href || "").trim();
    return a || String(n.getAttribute("href") || n.href || "").trim();
  }
  function qc() {
    return new Ie({
      key: new Ne("haimLinkModCursor"),
      view(e) {
        const t = (c) => {
          e.dom.classList.toggle(Aa, c);
        }, n = (c) => {
          t(!!(c.ctrlKey || c.metaKey));
        }, r = (c) => {
          (c.key === "Control" || c.key === "Meta" || c.ctrlKey || c.metaKey) && t(true);
        }, a = (c) => {
          n(c);
        }, o = () => t(false), s = (c) => {
          n(c);
        };
        return window.addEventListener("keydown", r, true), window.addEventListener("keyup", a, true), window.addEventListener("blur", o), e.dom.addEventListener("mousemove", s), {
          destroy() {
            window.removeEventListener("keydown", r, true), window.removeEventListener("keyup", a, true), window.removeEventListener("blur", o), e.dom.removeEventListener("mousemove", s), e.dom.classList.remove(Aa);
          }
        };
      }
    });
  }
  function Uc(e, t, n, r) {
    if (r.button !== 0) return false;
    const a = Kc(e, r);
    if (!a) return false;
    const o = Wc(n, t, a);
    if (!o) return false;
    const s = no(o), c = ki(), u = r.metaKey || r.ctrlKey, p = vr(o);
    if (n.editable) {
      if (r.preventDefault(), !(u || c)) return true;
      if (p) return r.stopPropagation(), pa(e, o), true;
      if (s) return r.stopPropagation(), fr(s), true;
      const m = (a.getAttribute("target") || a.target || "_blank").trim();
      return Na(o, {
        target: m
      }), true;
    }
    if (p) return r.preventDefault(), r.stopPropagation(), pa(e, o), true;
    if (s) return r.preventDefault(), r.stopPropagation(), fr(s), true;
    if (go()) {
      const f = (a.getAttribute("target") || a.target || "_blank").trim();
      if (ao(o, {
        target: f
      })) return r.preventDefault(), r.stopPropagation(), Na(o, {
        target: f
      }), true;
    }
    return false;
  }
  function Vc(e, t) {
    return new Ie({
      key: new Ne("haimLinkClick"),
      props: {
        handleDOMEvents: {
          click: (n, r) => Uc(e, t, n, r)
        }
      }
    });
  }
  const Xc = bs.extend({
    renderHTML({ HTMLAttributes: e }) {
      const t = String(e.href || ""), n = ro(t), r = vr(t);
      return [
        "a",
        ke(this.options.HTMLAttributes, e, {
          class: n ? "haim-docuhaim-link" : null,
          ...r ? {
            target: null,
            rel: null
          } : {}
        }),
        0
      ];
    },
    addProseMirrorPlugins() {
      var _a2;
      return [
        ...((_a2 = this.parent) == null ? void 0 : _a2.call(this)) ?? [],
        qc(),
        Vc(this.editor, this.type)
      ];
    }
  }).configure({
    openOnClick: false,
    autolink: true,
    protocols: [
      "docuhaim"
    ],
    HTMLAttributes: {
      rel: "noopener noreferrer",
      target: "_blank"
    }
  }), hr = "\u2060~\u2060";
  function Yc(e) {
    if (!e || !e.includes("\\~")) return e;
    let t = "", n = 0;
    for (; n < e.length; ) {
      const r = Qc(e, n);
      if (r) {
        const a = Gc(e, r.contentFrom, r.marker);
        t += e.slice(n, a), n = a;
        continue;
      }
      if (e[n] === "`") {
        let a = 1;
        for (; e[n + a] === "`"; ) a += 1;
        if (a < 3) {
          const o = e.indexOf("`".repeat(a), n + a), s = o === -1 ? e.length : o + a;
          t += e.slice(n, s), n = s;
          continue;
        }
      }
      if (e[n] === "\\" && e[n + 1] === "~" && e[n - 1] !== "\\") {
        t += hr, n += 2;
        continue;
      }
      t += e[n], n += 1;
    }
    return t;
  }
  Zf = function(e) {
    return !e || !e.includes(hr) ? e : e.split(hr).join("\\~");
  };
  function Qc(e, t) {
    if (t > 0 && e[t - 1] !== `
`) return null;
    let n = t, r = 0;
    for (; e[n] === " " && r < 3; ) n += 1, r += 1;
    const a = /^(```+|~~~+)/.exec(e.slice(n));
    if (!(a == null ? void 0 : a[1])) return null;
    const o = e.indexOf(`
`, n), s = o === -1 ? e.length : o + 1;
    return {
      marker: a[1],
      contentFrom: s
    };
  }
  function Gc(e, t, n) {
    const r = `
${n}`, a = e.indexOf(r, t);
    if (a === -1) return e.length;
    const o = a + r.length, s = e.indexOf(`
`, o);
    return s === -1 ? e.length : s + 1;
  }
  function Pa(e) {
    var _a2;
    if (!e || typeof e != "object") return;
    const t = e;
    if (t.__haimRawTextPatched) return;
    t.encodeTextForMarkdown = (r) => r, t.escapeMarkdownSyntax = (r) => r;
    const n = (_a2 = t.parse) == null ? void 0 : _a2.bind(t);
    typeof n == "function" && (t.parse = (r) => n(Yc(r))), t.__haimRawTextPatched = true;
  }
  const Zc = ws.extend({
    onBeforeCreate(e) {
      var _a2, _b, _c2;
      (_a2 = this.parent) == null ? void 0 : _a2.call(this, e);
      const t = (_b = this.storage) == null ? void 0 : _b.manager;
      t && Pa(t), ((_c2 = this.editor) == null ? void 0 : _c2.markdown) && Pa(this.editor.markdown);
    }
  }), Jc = /^[ \t]*[a-zA-Z]+[.)][ \t]+/;
  function pr(e) {
    return Jc.test(e);
  }
  function eu(e) {
    const t = e.split(`
`);
    if (pr(t[0] ?? "")) return null;
    const n = t.findIndex((r, a) => a > 0 && pr(r));
    return n === -1 ? e : t.slice(0, n).join(`
`);
  }
  const Zt = eo.config.markdownTokenizer;
  function tu() {
    if (!Zt) return;
    const e = Zt.tokenize.bind(Zt);
    return {
      ...Zt,
      tokenize(t, n, r) {
        const a = eu(t);
        if (a != null) return e(a, n, r);
      }
    };
  }
  const $a = tu(), nu = eo.extend({
    ...$a ? {
      markdownTokenizer: $a
    } : {},
    addProseMirrorPlugins() {
      return [
        new Ie({
          props: {
            handlePaste(e, t) {
              var _a2, _b, _c2, _d2;
              if ((_b = (_a2 = t.clipboardData) == null ? void 0 : _a2.getData("text/html")) == null ? void 0 : _b.trim()) return false;
              const r = (_c2 = t.clipboardData) == null ? void 0 : _c2.getData("text/plain");
              if (!r) return false;
              const a = r.split(`
`).find((c) => c.trim().length > 0) ?? "";
              if (pr(a)) return false;
              const o = ys(r);
              if (!o) return false;
              const s = (_d2 = o.attrs) == null ? void 0 : _d2.type;
              if (typeof s == "string" && s !== "1") return false;
              try {
                const c = e.state.schema.nodeFromJSON(o);
                return e.dispatch(e.state.tr.replaceSelectionWith(c)), true;
              } catch {
                return false;
              }
            }
          }
        })
      ];
    }
  }), ru = /^\s*(\[([ xX~]?)\])\s$/, au = /^\s*[-*+]\s*\[([ xX~])\]\s$/;
  function Da(e) {
    return xo(e === void 0 || e === "" ? " " : e);
  }
  function mr(e) {
    const t = At(e), n = tn(e);
    return {
      status: t,
      checked: t === "done",
      kind: t === "doing" ? "status" : n
    };
  }
  function Ra(e, t, n) {
    var _a2, _b;
    const r = e.schema.nodes.taskItem, a = e.schema.nodes.taskList;
    if (!r || !a) return null;
    const o = e.doc.resolve(t.from);
    let s = -1, c = -1;
    for (let g = o.depth; g >= 1; g -= 1) {
      const x = o.node(g).type.name;
      s < 0 && x === "listItem" && (s = g), c < 0 && (x === "bulletList" || x === "orderedList") && (c = g);
    }
    const u = e.tr.delete(t.from, t.to);
    if (s > 0 && c > 0) {
      const g = o.before(c), x = o.index(c), w = u.mapping.map(g), k = u.doc.nodeAt(w);
      if (!k) return null;
      const M = [];
      k.forEach((N, S, E) => {
        const R = E === x ? n : N.type.name === "taskItem" ? mr(N.attrs) : {
          status: "todo",
          checked: false,
          kind: "check"
        };
        M.push(r.create(R, N.content, N.marks));
      });
      const P = a.create(k.attrs, M);
      u.replaceWith(w, w + k.nodeSize, P), Yn(u.doc, w) && ((_a2 = u.doc.resolve(w).nodeBefore) == null ? void 0 : _a2.type) === a && u.join(w);
      const O = u.doc.nodeAt(w);
      if (O) {
        const N = w + O.nodeSize;
        Yn(u.doc, N) && ((_b = u.doc.nodeAt(N)) == null ? void 0 : _b.type) === a && u.join(N);
      }
      return;
    }
    const p = u.doc.resolve(t.from).blockRange(), f = p && vs(p, r, n);
    if (!f) return null;
    u.wrap(p, f);
    const m = u.doc.resolve(t.from - 1).nodeBefore;
    m && m.type === r && Yn(u.doc, t.from - 1) && u.join(t.from - 1);
  }
  function Jn(e, t, n, r) {
    t.dataset.status = n, t.dataset.kind = r, t.dataset.checked = n === "done" ? "true" : "false", e.dataset.status = n, e.dataset.kind = r, e.className = r === "status" ? "task-list-item-checkbox task-list-item-checkbox--status" : "task-list-item-checkbox", e.checked = n === "done", e.indeterminate = n === "doing", e.setAttribute("aria-checked", n === "doing" ? "mixed" : n === "done" ? "true" : "false"), e.setAttribute("aria-label", r === "status" ? n === "doing" ? "Status task in progress" : n === "done" ? "Status task completed" : "Status task not started" : n === "done" ? "Task completed" : "Task not started");
  }
  const ou = Cs.extend({
    addStorage() {
      return {
        preferredKind: "check"
      };
    },
    addCommands() {
      return {
        setHaimTaskCheckboxPreferredKind: (e) => () => (this.storage.preferredKind = e === "status" ? "status" : "check", true)
      };
    },
    addAttributes() {
      return {
        kind: {
          default: "check",
          keepOnSplit: false,
          parseHTML: (e) => {
            const t = e.getAttribute("data-kind"), n = e.getAttribute("data-status");
            return ma(t, n === "todo" || n === "doing" || n === "done" ? n : void 0);
          },
          renderHTML: (e) => ({
            "data-kind": tn(e)
          })
        },
        status: {
          default: "todo",
          keepOnSplit: false,
          parseHTML: (e) => {
            const t = e.getAttribute("data-status");
            if (t === "todo" || t === "doing" || t === "done") return t;
            const n = e.getAttribute("data-checked");
            return n === "" || n === "true" ? "done" : "todo";
          },
          renderHTML: (e) => {
            const t = At(e);
            return {
              "data-status": t,
              "data-checked": t === "done" ? "true" : "false"
            };
          }
        },
        checked: {
          default: false,
          keepOnSplit: false,
          parseHTML: (e) => {
            const t = e.getAttribute("data-status");
            if (t === "done") return true;
            if (t === "doing" || t === "todo") return false;
            const n = e.getAttribute("data-checked");
            return n === "" || n === "true";
          },
          renderHTML: (e) => ({
            "data-checked": At(e) === "done" ? "true" : "false"
          })
        }
      };
    },
    renderHTML({ node: e, HTMLAttributes: t }) {
      const n = At(e.attrs), r = tn(e.attrs);
      return [
        "li",
        ke(this.options.HTMLAttributes, t, {
          "data-type": this.name,
          "data-status": n,
          "data-kind": r,
          "data-checked": n === "done" ? "true" : "false"
        }),
        [
          "label",
          [
            "input",
            {
              type: "checkbox",
              class: r === "status" ? "task-list-item-checkbox task-list-item-checkbox--status" : "task-list-item-checkbox",
              checked: n === "done" ? "checked" : null,
              "data-status": n,
              "data-kind": r,
              "aria-checked": n === "doing" ? "mixed" : n === "done" ? "true" : "false"
            }
          ],
          [
            "span"
          ]
        ],
        [
          "div",
          0
        ]
      ];
    },
    parseMarkdown: (e, t) => {
      const n = [];
      e.tokens && e.tokens.length > 0 ? n.push(t.createNode("paragraph", {}, t.parseInline(e.tokens))) : e.text ? n.push(t.createNode("paragraph", {}, [
        t.createNode("text", {
          text: e.text
        })
      ])) : n.push(t.createNode("paragraph", {}, [])), e.nestedTokens && e.nestedTokens.length > 0 && n.push(...t.parseChildren(e.nestedTokens));
      const r = e.status === "todo" || e.status === "doing" || e.status === "done" ? e.status : e.checked ? "done" : "todo", a = e.kind === "status" || e.kind === "check" ? ma(e.kind, r) : r === "doing" ? "status" : "check";
      return t.createNode("taskItem", {
        status: r,
        checked: r === "done",
        kind: a
      }, n);
    },
    renderMarkdown: (e, t) => {
      const n = At(e == null ? void 0 : e.attrs), r = tn(e == null ? void 0 : e.attrs), o = `- [${Hl(n, r)}] `;
      return Ss(e, t, o);
    },
    addNodeView() {
      return ({ node: e, HTMLAttributes: t, getPos: n, editor: r }) => {
        const a = document.createElement("li"), o = document.createElement("label"), s = document.createElement("input"), c = document.createElement("div");
        let u = e;
        o.contentEditable = "false", s.type = "checkbox";
        const p = (g) => {
          const x = mr(g.attrs);
          Jn(s, a, x.status, x.kind);
        };
        p(e);
        const f = (g) => {
          if (typeof n != "function") return;
          const x = n();
          if (typeof x != "number") return;
          const { state: w, dispatch: k } = r.view, M = w.doc.nodeAt(x);
          !M || M.type !== this.type || k(w.tr.setNodeMarkup(x, void 0, {
            ...M.attrs,
            status: g.status,
            checked: g.checked,
            kind: g.kind
          }));
        }, m = (g) => {
          var _a2;
          g.preventDefault(), g.stopPropagation();
          const x = mr(u.attrs), w = ((_a2 = r.storage.taskItem) == null ? void 0 : _a2.preferredKind) === "status" ? "status" : "check";
          if (!r.isEditable && !this.options.onReadOnlyChecked) {
            p(u);
            return;
          }
          const k = Rl(x.status, w), M = {
            status: k,
            checked: k === "done",
            kind: w
          };
          if (r.isEditable) {
            Jn(s, a, M.status, M.kind), f(M);
            return;
          }
          this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(u, M.checked) ? Jn(s, a, M.status, M.kind) : p(u));
        };
        return o.addEventListener("pointerdown", (g) => {
          g.button === 0 && m(g);
        }), s.addEventListener("click", (g) => {
          g.preventDefault(), g.stopPropagation();
        }), s.addEventListener("change", (g) => {
          g.preventDefault(), p(u);
        }), Object.entries(this.options.HTMLAttributes).forEach(([g, x]) => {
          a.setAttribute(g, String(x));
        }), a.append(o, c), o.append(s), Object.entries(t).forEach(([g, x]) => {
          a.setAttribute(g, String(x));
        }), {
          dom: a,
          contentDOM: c,
          stopEvent: (g) => {
            const x = g.target;
            return !!(x && o.contains(x));
          },
          ignoreMutation: (g) => g.type === "selection" || o.contains(g.target),
          update: (g) => g.type !== this.type ? false : (u = g, p(g), true)
        };
      };
    },
    addInputRules() {
      return [
        new rr({
          find: ru,
          handler: ({ state: e, range: t, match: n }) => {
            var _a2;
            const r = ((_a2 = this.editor.storage.taskItem) == null ? void 0 : _a2.preferredKind) === "status" ? "status" : "check", a = Da(n[2]);
            return Ra(e, t, {
              status: a.status,
              checked: a.checked,
              kind: r
            });
          }
        }),
        new rr({
          find: au,
          handler: ({ state: e, range: t, match: n }) => {
            var _a2;
            const r = ((_a2 = this.editor.storage.taskItem) == null ? void 0 : _a2.preferredKind) === "status" ? "status" : "check", a = Da(n[1]);
            return Ra(e, t, {
              status: a.status,
              checked: a.checked,
              kind: r
            });
          }
        })
      ];
    }
  }), su = /^\s*[-+*]\s+\[([ xX~])\]\s+/, Ha = /^(\s*)([-+*])\s+\[([ xX~])\]\s+(.*)$/;
  function Ba(e) {
    var _a2;
    const t = xo(e[3]);
    return {
      indentLevel: ((_a2 = e[1]) == null ? void 0 : _a2.length) ?? 0,
      mainContent: e[4] ?? "",
      checked: t.checked,
      status: t.status,
      kind: t.kind
    };
  }
  function _a(e, t, n = []) {
    return {
      type: "taskItem",
      raw: "",
      mainContent: e.mainContent,
      indentLevel: e.indentLevel,
      checked: e.checked,
      status: e.status,
      kind: e.kind,
      text: e.mainContent,
      tokens: t.inlineTokens(e.mainContent),
      nestedTokens: n
    };
  }
  const iu = Ms.extend({
    markdownTokenizer: {
      name: "taskList",
      level: "block",
      start(e) {
        var _a2;
        const t = (_a2 = e.match(su)) == null ? void 0 : _a2.index;
        return t !== void 0 ? t : -1;
      },
      tokenize(e, t, n) {
        const r = (o) => {
          const s = na(o, {
            itemPattern: Ha,
            extractItemData: Ba,
            createToken: (c, u) => _a(c, n, u ?? []),
            customNestedParser: r
          }, n);
          if (s) {
            const c = {
              type: "taskList",
              raw: s.raw,
              items: s.items
            }, u = o.slice(s.raw.length);
            return u.trim() ? [
              c,
              ...n.blockTokens(u)
            ] : [
              c
            ];
          }
          return n.blockTokens(o);
        }, a = na(e, {
          itemPattern: Ha,
          extractItemData: Ba,
          createToken: (o, s) => _a(o, n, s ?? []),
          customNestedParser: r
        }, n);
        if (a) return {
          type: "taskList",
          raw: a.raw,
          items: a.items
        };
      }
    }
  }), lu = /^:([a-zA-Z0-9_+-]+):/, cu = js.extend({
    markdownTokenizer: {
      name: "emoji",
      level: "inline",
      start: (e) => e.indexOf(":"),
      tokenize: (e) => {
        const t = lu.exec(e);
        if (!t) return;
        const n = t[1] ?? "", r = ga(n);
        if (r) return {
          type: "emoji",
          raw: t[0],
          emojiName: r
        };
      }
    },
    parseMarkdown: (e, t) => {
      const n = ga((e == null ? void 0 : e.emojiName) || (e == null ? void 0 : e.name));
      if (!n) {
        const r = String((e == null ? void 0 : e.raw) || "");
        return r ? t.createTextNode(r) : null;
      }
      return t.createNode("emoji", {
        name: n
      });
    }
  }).configure({
    emojis: Es,
    enableEmoticons: true
  });
  function uu(e) {
    const { state: t, view: n } = e, { selection: r, doc: a } = t, o = r.$anchor;
    let s = o.depth;
    for (; s > 0 && !o.node(s).isTextblock; ) s -= 1;
    if (s === 0) return e.commands.selectAll();
    const c = o.start(s), u = o.end(s);
    if (!r.empty && r.from <= c && r.to >= u) return e.commands.selectAll();
    const f = B.create(a, c, u);
    return n.dispatch(t.tr.setSelection(f).scrollIntoView()), true;
  }
  const du = Ts.extend({
    name: "nodeRange",
    addKeyboardShortcuts() {
      var _a2;
      const n = {
        ...((_a2 = this.parent) == null ? void 0 : _a2.call(this)) ?? {}
      };
      return delete n["Shift-ArrowUp"], delete n["Shift-ArrowDown"], n["Mod-a"] = ({ editor: r }) => uu(r), n;
    }
  }), fu = /^<pgbr\s*\/?\s*>(?:\s*<\/pgbr>)?(?:\r?\n)*/i, hu = Ae.create({
    name: "pageBreak",
    group: "block",
    atom: true,
    selectable: true,
    draggable: true,
    parseHTML() {
      return [
        {
          tag: "pgbr"
        },
        {
          tag: "div[data-haim-pgbr]"
        },
        {
          tag: "div.md-pgbr"
        }
      ];
    },
    renderHTML({ HTMLAttributes: e }) {
      return [
        "div",
        ke(e, {
          "data-haim-pgbr": "1",
          "data-md-pgbr": "1",
          class: "haim-pgbr md-pgbr"
        })
      ];
    },
    markdownTokenizer: {
      name: "pageBreak",
      level: "block",
      start: (e) => {
        const t = /<pgbr\s*\/?\s*>/i.exec(e);
        return t ? t.index : -1;
      },
      tokenize: (e) => {
        const t = fu.exec(e);
        if (t) return {
          type: "pageBreak",
          raw: t[0]
        };
      }
    },
    parseMarkdown: (e, t) => t.createNode("pageBreak"),
    renderMarkdown: () => `<pgbr/>

`,
    addCommands() {
      return {
        setPageBreak: () => ({ chain: e, state: t }) => {
          const n = t.schema.nodes[this.name];
          if (!n || !Ls(t, n)) return false;
          const { selection: r } = t, { $to: a } = r, o = e();
          return Is(r) ? o.insertContentAt(a.pos, {
            type: this.name
          }) : o.insertContent({
            type: this.name
          }), o.command(({ state: s, tr: c, dispatch: u }) => {
            var _a2;
            if (u) {
              const { $to: p } = c.selection, f = p.end();
              if (p.nodeAfter) p.nodeAfter.isTextblock ? c.setSelection(B.create(c.doc, p.pos + 1)) : p.nodeAfter.isBlock ? c.setSelection(to.create(c.doc, p.pos)) : c.setSelection(B.create(c.doc, p.pos));
              else {
                const g = (_a2 = s.schema.nodes.paragraph || p.parent.type.contentMatch.defaultType) == null ? void 0 : _a2.create();
                g && (c.insert(f, g), c.setSelection(B.create(c.doc, f + 1)));
              }
              c.scrollIntoView();
            }
            return true;
          }).run();
        }
      };
    }
  }), jr = "data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=", pu = [
    "nw",
    "ne",
    "sw",
    "se"
  ];
  function Oa(e) {
    if (!e) return;
    const t = {};
    for (const n of e.split(";")) {
      const r = n.trim();
      if (!r) continue;
      const a = r.indexOf(":");
      if (a < 0) continue;
      const o = r.slice(0, a).trim(), s = r.slice(a + 1).trim(), c = o.replace(/-([a-z])/g, (u, p) => p.toUpperCase());
      t[c] = s;
    }
    return t;
  }
  function za(e, t, n, r) {
    const a = Cr({
      path: e,
      width: t,
      height: n,
      background: r
    }), o = a.indexOf("|");
    if (o < 0) return "";
    const s = a.lastIndexOf("]]");
    return a.slice(o + 1, s >= 0 ? s : void 0).trim();
  }
  function Jt(e) {
    return `${Math.max(24, Math.round(e))}px`;
  }
  function mu(e) {
    return e ? e.closest(".overflow-auto") || e.parentElement : null;
  }
  function gu({ node: e, selected: t, editor: n, getPos: r, updateAttributes: a }) {
    var _a2, _b;
    const o = String(e.attrs.path || ""), s = String(e.attrs.options || ""), c = String(e.attrs.alt || o), u = e.attrs.width || null, p = e.attrs.height || null, f = e.attrs.background || null, m = n.isEditable, g = h.useRef(null), x = h.useRef(null), [w, k] = h.useState(false), [M, P] = h.useState(false), [O, N] = h.useState(null), [S, E] = h.useState(null);
    x.current = S;
    const R = h.useMemo(() => S ? {
      ...Oa(sn({
        width: null,
        height: null,
        background: f
      })),
      width: `${S.width}px`,
      height: `${S.height}px`
    } : Oa(sn({
      width: u,
      height: p,
      background: f
    })), [
      u,
      p,
      f,
      S
    ]), I = h.useCallback((T, L) => {
      const z = {
        width: T,
        height: L,
        options: za(o, T, L, f)
      }, D = mu(n.view.dom), K = (D == null ? void 0 : D.scrollTop) ?? null, F = typeof r == "function" ? r() : null;
      if (typeof F == "number") {
        const Ke = n.state.tr.setNodeMarkup(F, void 0, {
          ...e.attrs,
          ...z
        });
        n.view.dispatch(Ke);
      } else a(z);
      const J = () => {
        D && K != null && (D.scrollTop = K);
      };
      J(), requestAnimationFrame(J), requestAnimationFrame(() => requestAnimationFrame(J));
    }, [
      n,
      r,
      a,
      o,
      f,
      e.attrs
    ]), H = h.useCallback(() => {
      const T = x.current;
      T && (I(Jt(T.width), Jt(T.height)), E(null), x.current = null);
      const L = typeof r == "function" ? r() : null;
      if (typeof L == "number") {
        const z = L + (e.nodeSize || 1);
        n.commands.setTextSelection(z);
      }
      n.commands.blur();
    }, [
      I,
      n,
      r,
      e.nodeSize
    ]), G = h.useCallback((T, L) => {
      var _a3, _b2;
      if (!m) return;
      L.preventDefault(), L.stopPropagation();
      const z = g.current;
      if (!z) return;
      const D = z.getBoundingClientRect(), K = D.width, F = D.height, J = L.clientX, Ke = L.clientY, We = F > 0 ? K / F : 1, ne = L.pointerId;
      (_b2 = (_a3 = L.target).setPointerCapture) == null ? void 0 : _b2.call(_a3, ne);
      const ee = {
        width: K,
        height: F
      };
      x.current = ee, E(ee);
      const Y = (Q) => {
        const U = Q.clientX - J, Pe = Q.clientY - Ke;
        let se = K, te = F;
        T.includes("e") && (se = K + U), T.includes("w") && (se = K - U), T.includes("s") && (te = F + Pe), T.includes("n") && (te = F - Pe), se = Math.max(24, se), te = Math.max(24, te), (Q.shiftKey || Q.pointerType === "touch") && (Math.abs(U) >= Math.abs(Pe) ? te = se / We : se = te * We, se = Math.max(24, se), te = Math.max(24, te));
        const qe = {
          width: se,
          height: te
        };
        x.current = qe, E(qe);
      }, Z = (Q) => {
        var _a4, _b3;
        window.removeEventListener("pointermove", Y), window.removeEventListener("pointerup", Z), window.removeEventListener("pointercancel", Z);
        try {
          (_b3 = (_a4 = Q.target).releasePointerCapture) == null ? void 0 : _b3.call(_a4, ne);
        } catch {
        }
        const U = x.current;
        U && I(Jt(U.width), Jt(U.height)), x.current = null, E(null);
      };
      window.addEventListener("pointermove", Y), window.addEventListener("pointerup", Z), window.addEventListener("pointercancel", Z);
    }, [
      m,
      I
    ]);
    h.useEffect(() => {
      if (!t || !m || w || M) return;
      const T = (L) => {
        if (L.key !== "Enter") return;
        const z = L.target;
        z instanceof HTMLInputElement || z instanceof HTMLTextAreaElement || z instanceof HTMLElement && z.isContentEditable || (L.preventDefault(), L.stopPropagation(), H());
      };
      return document.addEventListener("keydown", T, true), () => document.removeEventListener("keydown", T, true);
    }, [
      t,
      m,
      w,
      M,
      H
    ]);
    const le = h.useCallback((T) => {
      if (T.detail > 1 || T.target instanceof Element && T.target.closest("[data-resize-handle]")) return;
      T.preventDefault(), T.stopPropagation();
      const L = typeof r == "function" ? r() : null;
      typeof L == "number" && n.chain().focus().setNodeSelection(L).run();
    }, [
      n,
      r
    ]), it = h.useCallback((T) => {
      T.preventDefault(), T.stopPropagation();
      const L = g.current, z = (L == null ? void 0 : L.currentSrc) || (L == null ? void 0 : L.src) || "";
      z && (N(z), P(true));
    }, []), oe = h.useCallback(async (T, L) => {
      if (!m) return;
      const z = await Mo(L), D = typeof r == "function" ? r() : null;
      if (T === "overwrite") {
        const F = {
          path: z,
          alt: z,
          options: za(z, u, p, f)
        };
        typeof D == "number" ? n.view.dispatch(n.state.tr.setNodeMarkup(D, void 0, {
          ...e.attrs,
          ...F
        })) : a(F);
        const J = URL.createObjectURL(L);
        N(J);
        return;
      }
      if (typeof D != "number") return;
      const K = D + e.nodeSize;
      n.chain().focus().insertContentAt(K, {
        type: "wikiImage",
        attrs: {
          path: z,
          options: "",
          alt: z,
          width: null,
          height: null,
          background: null
        }
      }).run();
    }, [
      m,
      n,
      r,
      a,
      u,
      p,
      f,
      e.attrs,
      e.nodeSize
    ]);
    return l.jsxs(de, {
      as: "div",
      className: `haim-wiki-image-wrap${t ? " is-selected" : ""}${S ? " is-resizing" : ""}`,
      "data-drag-handle": true,
      style: {
        width: "100%",
        maxWidth: "100%"
      },
      onClick: le,
      onDoubleClick: it,
      onContextMenu: (T) => {
        m && (T.preventDefault(), T.stopPropagation(), k(true));
      },
      children: [
        l.jsxs("div", {
          className: "haim-wiki-image-frame",
          children: [
            l.jsx("img", {
              ref: g,
              src: jr,
              alt: c,
              className: "haim-wiki-image",
              "data-wiki-path": o,
              ...s ? {
                "data-wiki-options": s
              } : {},
              ...u ? {
                "data-wiki-width": u
              } : {},
              ...p ? {
                "data-wiki-height": p
              } : {},
              ...f ? {
                "data-wiki-bg": f
              } : {},
              style: R,
              draggable: false
            }),
            t && m ? pu.map((T) => l.jsx("button", {
              type: "button",
              className: `haim-wiki-image-resize-handle haim-wiki-image-resize-handle--${T}`,
              "aria-label": `resize-${T}`,
              "data-resize-handle": T,
              onPointerDown: (L) => G(T, L)
            }, T)) : null
          ]
        }),
        l.jsx(Ol, {
          isOpen: w,
          onClose: () => k(false),
          path: o,
          kind: "wiki",
          initialWidth: u ?? "",
          initialHeight: p ?? "",
          imageSrc: ((_a2 = g.current) == null ? void 0 : _a2.currentSrc) || ((_b = g.current) == null ? void 0 : _b.src) || "",
          onApply: ({ width: T, height: L }) => {
            I(T, L), k(false);
          }
        }),
        l.jsx(To, {
          src: O,
          alt: c,
          open: M,
          onClose: () => {
            P(false), N(null);
          },
          ...m ? {
            onSaveAnnotated: oe
          } : {}
        })
      ]
    });
  }
  function Lo(e, t, n = "") {
    const r = t ? wi(t) : null;
    return {
      path: e,
      options: t || "",
      alt: n || e,
      width: (r == null ? void 0 : r.width) ?? null,
      height: (r == null ? void 0 : r.height) ?? null,
      background: (r == null ? void 0 : r.background) ?? null
    };
  }
  const xu = Ae.create({
    name: "wikiImage",
    group: "block",
    atom: true,
    selectable: true,
    draggable: true,
    addAttributes() {
      return {
        path: {
          default: ""
        },
        options: {
          default: ""
        },
        alt: {
          default: ""
        },
        width: {
          default: null
        },
        height: {
          default: null
        },
        background: {
          default: null
        }
      };
    },
    parseHTML() {
      return [
        {
          tag: "img[data-wiki-path]",
          priority: 60,
          getAttrs: (e) => {
            if (!(e instanceof HTMLElement)) return false;
            const t = e.getAttribute("data-wiki-path") || "";
            if (!t) return false;
            const n = e.getAttribute("data-wiki-width"), r = e.getAttribute("data-wiki-height"), a = e.getAttribute("data-wiki-bg"), o = e.getAttribute("data-wiki-options") || [
              n ? `w=${n}` : "",
              r ? `h=${r}` : "",
              a ? `bg=${a}` : ""
            ].filter(Boolean).join(" ");
            return {
              path: t,
              options: o,
              alt: e.getAttribute("alt") || t,
              width: n || null,
              height: r || null,
              background: a || null
            };
          }
        },
        {
          tag: "div[data-haim-wiki-image]",
          priority: 60,
          getAttrs: (e) => {
            if (!(e instanceof HTMLElement)) return false;
            const t = e.getAttribute("data-wiki-path") || "";
            if (!t) return false;
            const n = e.getAttribute("data-wiki-options") || "";
            return Lo(t, n, e.getAttribute("data-wiki-alt") || t);
          }
        }
      ];
    },
    renderHTML({ node: e, HTMLAttributes: t }) {
      const n = String(e.attrs.path || ""), r = String(e.attrs.options || ""), a = String(e.attrs.alt || n), o = e.attrs.width || null, s = e.attrs.height || null, c = e.attrs.background || null, u = sn({
        width: o,
        height: s,
        background: c
      });
      return [
        "img",
        ke(t, {
          src: jr,
          alt: a,
          "data-wiki-path": n,
          ...r ? {
            "data-wiki-options": r
          } : {},
          ...o ? {
            "data-wiki-width": o
          } : {},
          ...s ? {
            "data-wiki-height": s
          } : {},
          ...c ? {
            "data-wiki-bg": c
          } : {},
          ...u ? {
            style: u
          } : {},
          class: "haim-wiki-image"
        })
      ];
    },
    addNodeView() {
      return ze(gu);
    },
    renderMarkdown: (e) => {
      var _a2, _b, _c2, _d2, _e2;
      const t = String(((_a2 = e.attrs) == null ? void 0 : _a2.path) || "");
      if (!t) return "";
      const n = ((_b = e.attrs) == null ? void 0 : _b.width) || null, r = ((_c2 = e.attrs) == null ? void 0 : _c2.height) || null, a = ((_d2 = e.attrs) == null ? void 0 : _d2.background) || null;
      if (n || r || a) return `${Cr({
        path: t,
        width: n,
        height: r,
        background: a
      })}

`;
      const o = String(((_e2 = e.attrs) == null ? void 0 : _e2.options) || "");
      return o ? `![[${t}|${o}]]

` : `![[${t}]]

`;
    }
  });
  Jf = function(e, t = "", n = "") {
    const r = Lo(e, t, n), a = sn({
      width: r.width,
      height: r.height,
      background: r.background
    }), o = [
      `src="${jr}"`,
      `alt="${_e(r.alt)}"`,
      `data-wiki-path="${_e(r.path)}"`,
      'class="haim-wiki-image"'
    ];
    return r.options && o.push(`data-wiki-options="${_e(r.options)}"`), r.width && o.push(`data-wiki-width="${_e(r.width)}"`), r.height && o.push(`data-wiki-height="${_e(r.height)}"`), r.background && o.push(`data-wiki-bg="${_e(r.background)}"`), a && o.push(`style="${_e(a)}"`), `<img ${o.join(" ")} />`;
  };
  function _e(e) {
    return String(e || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }
  const bu = Ae.create({
    name: "wikiFigure",
    group: "block",
    content: "wikiImage figcaption",
    defining: true,
    isolating: true,
    parseHTML() {
      return [
        {
          tag: "figure[data-haim-wiki-figure]"
        }
      ];
    },
    renderHTML({ HTMLAttributes: e }) {
      return [
        "figure",
        ke(e, {
          "data-haim-wiki-figure": "1",
          class: "haim-wiki-figure"
        }),
        0
      ];
    },
    renderMarkdown: (e, t) => {
      const n = Array.isArray(e.content) ? e.content : [], r = n.find((c) => c.type === "wikiImage"), a = n.find((c) => c.type === "figcaption");
      let o = "";
      if (r == null ? void 0 : r.attrs) {
        const c = String(r.attrs.path || "");
        if (c) {
          const u = r.attrs.width || null, p = r.attrs.height || null, f = r.attrs.background || null;
          if (u || p || f) o = Cr({
            path: c,
            width: u,
            height: p,
            background: f
          });
          else {
            const m = String(r.attrs.options || "");
            o = m ? `![[${c}|${m}]]` : `![[${c}]]`;
          }
        }
      }
      const s = a ? String(t.renderChildren(a.content || []) || "").trim() : "";
      return o ? s ? `${o}
${s}

` : `${o}

` : s ? `${s}

` : "";
    }
  }), ku = Ae.create({
    name: "figcaption",
    content: "inline*",
    defining: true,
    selectable: false,
    parseHTML() {
      return [
        {
          tag: "figcaption"
        }
      ];
    },
    renderHTML({ HTMLAttributes: e }) {
      return [
        "figcaption",
        ke(e),
        0
      ];
    },
    renderMarkdown: (e, t) => t.renderChildren(e.content || [])
  });
  function wu({ editor: e, selected: t }) {
    var _a2, _b, _c2;
    const n = (_a2 = e.extensionManager.extensions.find((u) => u.name === "noteCover")) == null ? void 0 : _a2.options, r = ((_b = e.storage.noteCover) == null ? void 0 : _b.revision) ?? 0, a = ((_c2 = n == null ? void 0 : n.getMarkdown) == null ? void 0 : _c2.call(n)) ?? "", { cover: o } = h.useMemo(() => yi(a), [
      a,
      r
    ]), s = n == null ? void 0 : n.getPresignedUrl, c = !!(o == null ? void 0 : o.enabled);
    return l.jsx(de, {
      as: "div",
      className: `md-note-cover-placeholder ${c ? "md-note-cover-placeholder--ready" : "md-note-cover-placeholder--empty"}${t ? " ProseMirror-selectednode" : ""}`,
      "data-note-cover-placeholder": "1",
      role: "button",
      tabIndex: 0,
      title: "\uD45C\uC9C0 \uD3B8\uC9D1\uC73C\uB85C \uC774\uB3D9",
      children: c && o ? l.jsx("div", {
        className: "md-note-cover-placeholder__mount",
        "data-note-cover-mount": "1",
        children: l.jsx(Nl, {
          cover: o,
          getPresignedUrl: s ?? void 0
        })
      }) : l.jsx("span", {
        className: "md-note-cover-placeholder__fallback",
        children: l.jsx("span", {
          className: "md-note-cover-placeholder__fallback-text",
          children: "\uD45C\uC9C0"
        })
      })
    });
  }
  const yu = Ae.create({
    name: "noteCover",
    group: "block",
    atom: true,
    selectable: true,
    draggable: false,
    addOptions() {
      return {
        getMarkdown: () => "",
        getPresignedUrl: null
      };
    },
    addStorage() {
      return {
        revision: 0
      };
    },
    parseHTML() {
      return [
        {
          tag: "div[data-note-cover-placeholder]",
          priority: 60
        }
      ];
    },
    renderHTML({ HTMLAttributes: e }) {
      return [
        "div",
        ke(e, {
          class: "md-note-cover-placeholder md-note-cover-placeholder--pending",
          "data-note-cover-placeholder": "1",
          role: "button",
          tabindex: "0",
          title: "\uD45C\uC9C0 \uD3B8\uC9D1\uC73C\uB85C \uC774\uB3D9"
        }),
        [
          "div",
          {
            class: "md-note-cover-placeholder__mount",
            "data-note-cover-mount": "1"
          }
        ],
        [
          "span",
          {
            class: "md-note-cover-placeholder__fallback"
          },
          [
            "span",
            {
              class: "md-note-cover-placeholder__spinner",
              "aria-hidden": "true"
            }
          ],
          [
            "span",
            {
              class: "md-note-cover-placeholder__fallback-text"
            },
            "\uD45C\uC9C0 \uBD88\uB7EC\uC624\uB294 \uC911\u2026"
          ]
        ]
      ];
    },
    addNodeView() {
      return ze(wu);
    },
    renderMarkdown: () => ""
  });
  eh = function() {
    return `${Bl()}

`;
  };
  function Cu(e) {
    const t = getComputedStyle(e), n = t.lineHeight;
    if (n && n !== "normal") {
      const a = Number.parseFloat(n);
      if (Number.isFinite(a) && a > 0) return a;
    }
    const r = Number.parseFloat(t.fontSize);
    return Number.isFinite(r) && r > 0 ? r * 1.55 : 20;
  }
  const Fa = /* @__PURE__ */ new WeakMap();
  function Io(e) {
    const t = getComputedStyle(e), n = `${t.font}|${t.fontSize}|${t.lineHeight}|${t.fontFamily}|${t.fontWeight}`, r = Fa.get(e);
    if (r && r.key === n) return r.value;
    let o = Cu(e);
    try {
      const s = document.createElement("div");
      s.setAttribute("aria-hidden", "true"), s.style.cssText = [
        "position:absolute",
        "visibility:hidden",
        "pointer-events:none",
        "left:0",
        "top:0",
        "width:auto",
        `font:${t.font}`,
        `font-size:${t.fontSize}`,
        `font-family:${t.fontFamily}`,
        `font-weight:${t.fontWeight}`,
        `font-style:${t.fontStyle}`,
        `letter-spacing:${t.letterSpacing}`,
        `line-height:${t.lineHeight}`,
        "white-space:pre",
        "padding:0",
        "margin:0",
        "border:0"
      ].join(";"), s.textContent = "M", document.body.appendChild(s);
      const c = s.getBoundingClientRect().height || s.offsetHeight;
      s.remove(), c > 0 && (o = c);
    } catch {
    }
    return Fa.set(e, {
      key: n,
      value: o
    }), o;
  }
  function Su(e) {
    const t = getComputedStyle(e).tabSize || getComputedStyle(e).getPropertyValue("tab-size"), n = Number.parseFloat(t);
    return Number.isFinite(n) && n > 0 ? n : 4;
  }
  function No(e) {
    const t = e.closest("pre");
    if (t) {
      const n = getComputedStyle(t), r = (Number.parseFloat(n.paddingLeft) || 0) + (Number.parseFloat(n.paddingRight) || 0), a = t.clientWidth - r;
      if (a > 0) return a;
    }
    return e.clientWidth;
  }
  function vu(e) {
    return e.classList.contains("ProseMirror-trailingBreak");
  }
  function Mu(e) {
    return Array.from(e.querySelectorAll("br")).filter((t) => !vu(t));
  }
  function ju(e, t) {
    return oo(t);
  }
  function Eu(e, t) {
    const n = Array.from(e.getClientRects()).filter((s) => s.height > 0 || s.width > 0);
    if (n.length === 0) return t;
    let r = 1 / 0, a = -1 / 0;
    for (const s of n) r = Math.min(r, s.top), a = Math.max(a, s.bottom);
    const o = a - r;
    return o > 0.5 ? o : t;
  }
  function Tu(e, t, n, r) {
    if (r === 0) {
      e.selectNodeContents(t), n[0] && e.setEndBefore(n[0]);
      return;
    }
    const a = n[r - 1];
    if (!a) {
      e.selectNodeContents(t), e.collapse(false);
      return;
    }
    e.setStartAfter(a);
    const o = n[r];
    o ? e.setEndBefore(o) : e.setEnd(t, t.childNodes.length);
  }
  function Lu(e, t, n, r) {
    const a = n > 0 ? t[n - 1] : null, o = t[n] ?? null;
    if (a && o) {
      const s = o.getBoundingClientRect().top - a.getBoundingClientRect().top;
      if (s > 0.5) return s;
    }
    if (!a && o) {
      const s = e.getBoundingClientRect().top, c = o.getBoundingClientRect().top - s;
      if (c > 0.5) return c;
    }
    if (a && !o) {
      const s = e.getBoundingClientRect().bottom - a.getBoundingClientRect().top;
      if (s > 0.5) return s;
    }
    return r;
  }
  function Iu(e, t, n) {
    const r = Mu(e);
    if (r.length === 0 && t > 1) return null;
    const a = [], o = document.createRange();
    try {
      for (let s = 0; s < t; s += 1) if (Tu(o, e, r, s), o.collapsed) a.push(Lu(e, r, s, n));
      else {
        const c = Eu(o, n);
        a.push(Math.max(c, n * 0.95));
      }
    } catch {
      return null;
    }
    return a.length === t ? a : null;
  }
  function Nu(e, t, n, r) {
    const a = No(e);
    if (a <= 0) return Array.from({
      length: n
    }, () => r);
    const s = zl(t, Fl(e), a, Su(e)).map((c) => Math.max(1, c) * r);
    for (; s.length < n; ) s.push(r);
    return s.slice(0, n);
  }
  function Au(e, t, n, r) {
    const a = No(e);
    if (a <= 0) return Array.from({
      length: n
    }, () => r);
    const o = t.length === 0 ? [
      ""
    ] : String(t).split(`
`);
    for (; o.length < n; ) o.push("");
    o.length > n && (o.length = n);
    const s = getComputedStyle(e), c = s.whiteSpace === "pre" || s.whiteSpace === "nowrap" ? "pre-wrap" : s.whiteSpace || "pre-wrap", u = document.createElement("div");
    u.setAttribute("aria-hidden", "true"), u.style.cssText = [
      "position:absolute",
      "visibility:hidden",
      "pointer-events:none",
      "left:0",
      "top:0",
      `width:${a}px`,
      `font:${s.font}`,
      `font-size:${s.fontSize}`,
      `font-family:${s.fontFamily}`,
      `font-weight:${s.fontWeight}`,
      `font-style:${s.fontStyle}`,
      `letter-spacing:${s.letterSpacing}`,
      `line-height:${s.lineHeight}`,
      `white-space:${c}`,
      `overflow-wrap:${s.overflowWrap || "break-word"}`,
      `word-break:${s.wordBreak || "normal"}`,
      `tab-size:${s.tabSize || 4}`,
      "box-sizing:border-box",
      "padding:0",
      "margin:0",
      "border:0"
    ].join(";");
    for (const f of o) {
      const m = document.createElement("div");
      m.style.whiteSpace = c, m.style.overflowWrap = s.overflowWrap || "break-word", m.style.wordBreak = s.wordBreak || "normal", m.style.lineHeight = s.lineHeight, m.textContent = f.length > 0 ? f : "\xA0", u.appendChild(m);
    }
    document.body.appendChild(u);
    const p = [];
    for (let f = 0; f < n; f += 1) {
      const m = u.children[f], g = (m == null ? void 0 : m.getBoundingClientRect().height) || (m == null ? void 0 : m.offsetHeight) || 0;
      p.push(g > 0 ? g : r);
    }
    return u.remove(), p;
  }
  function Pu(e, t, n) {
    if (n <= 0) return [];
    const r = Io(e), a = Iu(e, n, r);
    return a ? a.map((o) => o > 0 ? o : r) : e.closest("pre") || e.tagName === "PRE" ? Au(e, t, n, r) : Nu(e, t, n, r);
  }
  function Ka(e) {
    return e ? e.querySelector("[data-node-view-content-react]") ?? e.querySelector("[data-node-view-content]") ?? e.querySelector("code") ?? e : null;
  }
  function $u(e, t) {
    if (e === t) return true;
    if (!e || !t || e.length !== t.length) return false;
    for (let n = 0; n < e.length; n += 1) if (Math.abs((e[n] ?? 0) - (t[n] ?? 0)) > 0.5) return false;
    return true;
  }
  function Ao({ text: e, className: t, contentRootRef: n }) {
    const r = oo(e), [a, o] = h.useState(r), [s, c] = h.useState(null), [u, p] = h.useState(null);
    h.useLayoutEffect(() => {
      const m = (n == null ? void 0 : n.current) ?? null, g = Ka(m);
      if (!g) {
        o(r), c(null), p(null);
        return;
      }
      let x = 0, w = null;
      const k = () => {
        cancelAnimationFrame(x), x = requestAnimationFrame(() => {
          const N = Ka((n == null ? void 0 : n.current) ?? null);
          if (!N) {
            o(r), c(null), p(null);
            return;
          }
          const S = ju(N, e), E = Io(N), R = Pu(N, e, S), I = R.length === S && R.every((H) => H > 0) ? R : null;
          o((H) => H === S ? H : S), p((H) => H === E ? H : E), c((H) => $u(H, I) ? H : I);
        });
      };
      k(), w = new ResizeObserver(k), w.observe(g), m && m !== g && w.observe(m);
      const M = g.closest("pre");
      M && M !== g && M !== m && w.observe(M);
      const P = new MutationObserver(k);
      P.observe(g, {
        subtree: true,
        childList: true,
        characterData: true
      });
      const O = window.setTimeout(k, 0);
      return window.addEventListener(la, k), window.addEventListener("resize", k), () => {
        cancelAnimationFrame(x), window.clearTimeout(O), w == null ? void 0 : w.disconnect(), P.disconnect(), window.removeEventListener(la, k), window.removeEventListener("resize", k);
      };
    }, [
      e,
      r,
      n
    ]);
    const f = u != null && u > 0 ? {
      lineHeight: `${u}px`
    } : void 0;
    return l.jsx("div", {
      className: [
        "haim-line-numbers",
        t
      ].filter(Boolean).join(" "),
      style: f,
      "aria-hidden": true,
      children: Array.from({
        length: a
      }, (m, g) => {
        const x = s == null ? void 0 : s[g], w = x != null && x > 0 ? {
          height: x,
          minHeight: x,
          maxHeight: x,
          lineHeight: u != null && u > 0 ? `${Math.min(u, x)}px` : void 0
        } : void 0;
        return l.jsx("span", {
          className: "haim-line-numbers__n",
          style: w,
          children: g + 1
        }, g);
      })
    });
  }
  Du = function(e) {
    const n = Ci(String(e || ""))[0];
    return n ? {
      meta: n.meta ?? so(),
      grid: n.grid
    } : null;
  };
  Ru = function(e, t) {
    return `${Si(e)}
${vi(t)}`;
  };
  th = function() {
    const e = so(), t = {
      rows: [
        [
          "",
          "",
          ""
        ],
        [
          "",
          "",
          ""
        ],
        [
          "",
          "",
          ""
        ]
      ],
      aligns: [
        null,
        null,
        null
      ]
    };
    return {
      meta: e,
      grid: t,
      text: Ru(e, t)
    };
  };
  Hu = "haim-table-edit-request";
  function Bu(e, t) {
    e.dispatchEvent(new CustomEvent(Hu, {
      detail: t,
      bubbles: true
    }));
  }
  function _u({ node: e, editor: t, selected: n, getPos: r }) {
    const a = String(e.attrs.kind || "raw"), o = String(e.attrs.text || ""), s = t.isEditable, c = h.useRef(null), u = h.useMemo(() => {
      if (a !== "haim-table") return null;
      const m = Du(o);
      return m ? Kl(m.grid, m.meta) : null;
    }, [
      a,
      o
    ]), p = h.useMemo(() => {
      if (a !== "chat-saved-note") return null;
      const m = Mi(o);
      return m ? _l(m) : null;
    }, [
      a,
      o
    ]), f = () => {
      if (!s || a !== "haim-table") return;
      const m = typeof r == "function" ? r() : null;
      typeof m == "number" && Bu(t.view.dom, {
        pos: m,
        text: o
      });
    };
    return a === "haim-table" && u ? l.jsx(de, {
      as: "div",
      className: `haim-raw-md haim-raw-md--haim-table${n ? " is-selected" : ""}`,
      "data-haim-raw-md": "1",
      "data-kind": "haim-table",
      contentEditable: false,
      onDoubleClick: (m) => {
        m.preventDefault(), m.stopPropagation(), f();
      },
      children: l.jsx("div", {
        className: "haim-haim-table-preview",
        dangerouslySetInnerHTML: {
          __html: u
        }
      })
    }) : a === "chat-saved-note" && p ? l.jsx(de, {
      as: "div",
      className: `haim-raw-md haim-raw-md--chat-saved-note${n ? " is-selected" : ""}`,
      "data-haim-raw-md": "1",
      "data-kind": "chat-saved-note",
      contentEditable: false,
      children: l.jsx("div", {
        className: "haim-chat-saved-note-preview",
        dangerouslySetInnerHTML: {
          __html: p
        }
      })
    }) : l.jsxs(de, {
      as: "div",
      className: `haim-raw-md${n ? " is-selected" : ""}`,
      "data-haim-raw-md": "1",
      "data-kind": a,
      contentEditable: false,
      children: [
        l.jsx(Ao, {
          text: o,
          className: "haim-raw-md__line-numbers",
          contentRootRef: c
        }),
        l.jsx("pre", {
          ref: c,
          className: "haim-raw-md__pre",
          children: o
        })
      ]
    });
  }
  const Ou = Ae.create({
    name: "rawMarkdownBlock",
    group: "block",
    atom: true,
    selectable: true,
    code: true,
    addAttributes() {
      return {
        text: {
          default: ""
        },
        kind: {
          default: "raw"
        }
      };
    },
    parseHTML() {
      return [
        {
          tag: "pre[data-haim-raw-md]",
          getAttrs: (e) => e instanceof HTMLElement ? {
            text: e.textContent || "",
            kind: e.getAttribute("data-kind") || "raw"
          } : false
        }
      ];
    },
    renderHTML({ node: e, HTMLAttributes: t }) {
      return [
        "pre",
        ke(t, {
          "data-haim-raw-md": "1",
          "data-kind": String(e.attrs.kind || "raw"),
          class: "haim-raw-md"
        }),
        String(e.attrs.text || "")
      ];
    },
    addNodeView() {
      return ze(_u);
    },
    renderMarkdown: (e) => {
      var _a2;
      const t = String(((_a2 = e.attrs) == null ? void 0 : _a2.text) || "");
      return t ? t.endsWith(`
`) ? t : `${t}
` : "";
    }
  }), zu = Ae.create({
    name: "deepHeading",
    group: "block",
    content: "inline*",
    defining: true,
    addAttributes() {
      return {
        level: {
          default: 7,
          parseHTML: (e) => {
            const t = Number(e.getAttribute("data-heading-level") || "7");
            return Number.isFinite(t) ? Math.min(10, Math.max(7, t)) : 7;
          }
        }
      };
    },
    addCommands() {
      return {
        setDeepHeading: (e) => ({ commands: t }) => {
          const n = Math.min(10, Math.max(7, Number(e.level) || 7));
          return t.setNode(this.name, {
            level: n
          });
        },
        toggleDeepHeading: (e) => ({ commands: t }) => {
          const n = Math.min(10, Math.max(7, Number(e.level) || 7));
          return t.toggleNode(this.name, "paragraph", {
            level: n
          });
        }
      };
    },
    parseHTML() {
      return [
        {
          tag: "h6[data-heading-level]",
          getAttrs: (e) => {
            if (!(e instanceof HTMLElement)) return false;
            const t = Number(e.getAttribute("data-heading-level") || "0");
            return t < 7 || t > 10 ? false : {
              level: t
            };
          }
        }
      ];
    },
    renderHTML({ node: e, HTMLAttributes: t }) {
      const n = Number(e.attrs.level) || 7;
      return [
        "h6",
        ke(t, {
          "data-heading-level": String(n),
          class: `haim-deep-heading haim-h${n}`
        }),
        0
      ];
    },
    renderMarkdown: (e, t) => {
      var _a2;
      const n = Number((_a2 = e.attrs) == null ? void 0 : _a2.level) || 7, r = "#".repeat(Math.min(10, Math.max(7, n))), a = t.renderChildren(e.content || []);
      return `${r} ${a}

`;
    }
  });
  function Fu(e, t) {
    var _a2;
    const n = Number(((_a2 = e.attrs) == null ? void 0 : _a2.level) ?? 1), r = Number.isFinite(n) ? Math.min(6, Math.max(1, Math.trunc(n))) : 1, a = e.content ? t(e.content) : "";
    return `${"#".repeat(r)} ${a}`;
  }
  const Ku = /* @__PURE__ */ new Set([
    "paragraph",
    "heading",
    "deepHeading"
  ]);
  function Po(e) {
    const { from: t, to: n } = e.selection, r = [];
    return e.doc.nodesBetween(t, n, (a, o) => {
      if (a.isTextblock) return r.push({
        pos: o,
        node: a
      }), false;
    }), r;
  }
  function Wu(e) {
    const { $from: t } = e.state.selection, n = t.parent;
    return !n.isTextblock || n.content.size !== 0 || n.type.name !== "paragraph" && n.type.name !== "heading" ? null : t.before(t.depth);
  }
  function qu(e, t, n) {
    const r = e.spec.attrs ?? {}, a = {};
    for (const o of Object.keys(r)) Object.prototype.hasOwnProperty.call(n, o) ? a[o] = n[o] : t.attrs[o] != null && (a[o] = t.attrs[o]);
    return a;
  }
  function Uu(e, t, n, r) {
    const a = e.schema.nodes.heading, o = e.schema.nodes.paragraph;
    if (!a || !o) return false;
    let s = false;
    for (const c of Po(e)) {
      if (!Ku.has(c.node.type.name) || c.node.textContent.trim() === "") continue;
      const u = e.doc.resolve(c.pos), p = u.index(), f = c.node.type === a && Number(c.node.attrs.level) === r, m = f ? o : a;
      u.parent.canReplaceWith(p, p + 1, m) && (s = true, n && t.setNodeMarkup(c.pos, m, qu(m, c.node, f ? {} : {
        level: r
      })));
    }
    return s;
  }
  $o = function(e, t) {
    if (Po(e.state).length > 1) {
      let c = false;
      return e.chain().focus().command(({ state: u, tr: p, dispatch: f }) => (c = Uu(u, p, f, t), c)).run(), c;
    }
    const n = Wu(e), r = e.chain().focus().toggleHeading({
      level: t
    }).run();
    if (!r || n == null) return r;
    const a = e.state.doc.nodeAt(n);
    if (!(a == null ? void 0 : a.isTextblock)) return true;
    const o = n + a.nodeSize - 1, s = e.state.selection;
    return s.empty && s.from === o || e.commands.setTextSelection(o), true;
  };
  const Vu = Ns.extend({
    renderMarkdown(e, t) {
      return Fu(e, (n) => t.renderChildren(n));
    },
    addKeyboardShortcuts() {
      var _a2;
      const t = {
        ...((_a2 = this.parent) == null ? void 0 : _a2.call(this)) ?? {}
      };
      for (const n of this.options.levels) t[`Mod-${n}`] = () => $o(this.editor, n);
      return t;
    }
  }), A = {
    format: "\uC11C\uC2DD",
    heading: "\uC81C\uBAA9",
    block: "\uBE14\uB85D",
    insert: "\uC0BD\uC785",
    tool: "\uB3C4\uAD6C"
  };
  function Xu(e, t) {
    if (t >= 1 && t <= 6) {
      $o(e, t);
      return;
    }
    if (t >= 7 && t <= 10) {
      const n = e.commands;
      if (typeof n.toggleDeepHeading == "function") {
        n.toggleDeepHeading({
          level: t
        });
        return;
      }
      e.chain().focus().command(({ commands: r }) => r.toggleNode("deepHeading", "paragraph", {
        level: t
      })).run();
    }
  }
  function xe(e, t) {
    return {
      id: `heading-${e}`,
      title: `\uC81C\uBAA9 ${e}`,
      titleEn: `Heading ${e}`,
      keywords: [
        `h${e}`,
        `heading ${e}`,
        `heading${e}`,
        `\uC81C\uBAA9${e}`,
        `\uC81C\uBAA9 ${e}`,
        "#".repeat(e)
      ],
      group: "heading",
      groupLabel: A.heading,
      Icon: t,
      run: ({ editor: n }) => {
        Xu(n, e);
      }
    };
  }
  const Do = [
    {
      id: "bold",
      title: "\uAD75\uAC8C",
      titleEn: "Bold",
      keywords: [
        "bold",
        "\uAD75\uAC8C",
        "\uBCFC\uB4DC",
        "\uAC15\uC870",
        "strong"
      ],
      group: "format",
      groupLabel: A.format,
      Icon: Ui,
      run: ({ editor: e }) => {
        e.chain().focus().toggleBold().run();
      }
    },
    {
      id: "italic",
      title: "\uAE30\uC6B8\uC784",
      titleEn: "Italic",
      keywords: [
        "italic",
        "\uAE30\uC6B8\uC784",
        "\uC774\uD0E4\uB9AD",
        "em"
      ],
      group: "format",
      groupLabel: A.format,
      Icon: Vi,
      run: ({ editor: e }) => {
        e.chain().focus().toggleItalic().run();
      }
    },
    {
      id: "underline",
      title: "\uBC11\uC904",
      titleEn: "Underline",
      keywords: [
        "underline",
        "\uBC11\uC904",
        "\uC5B8\uB354\uB77C\uC778"
      ],
      group: "format",
      groupLabel: A.format,
      Icon: Xi,
      run: ({ editor: e }) => {
        e.chain().focus().toggleUnderline().run();
      }
    },
    {
      id: "strike",
      title: "\uCDE8\uC18C\uC120",
      titleEn: "Strikethrough",
      keywords: [
        "strike",
        "strikethrough",
        "\uCDE8\uC18C\uC120",
        "\uC0AD\uC81C\uC120"
      ],
      group: "format",
      groupLabel: A.format,
      Icon: Yi,
      run: ({ editor: e }) => {
        e.chain().focus().toggleStrike().run();
      }
    },
    {
      id: "code",
      title: "\uC778\uB77C\uC778 \uCF54\uB4DC",
      titleEn: "Inline code",
      keywords: [
        "code",
        "inline code",
        "\uC778\uB77C\uC778 \uCF54\uB4DC",
        "\uCF54\uB4DC"
      ],
      group: "format",
      groupLabel: A.format,
      Icon: Qi,
      run: ({ editor: e }) => {
        e.chain().focus().toggleCode().run();
      }
    },
    {
      id: "subscript",
      title: "\uC544\uB798 \uCCA8\uC790",
      titleEn: "Subscript",
      keywords: [
        "sub",
        "subscript",
        "\uC544\uB798\uCCA8\uC790",
        "\uC544\uB798 \uCCA8\uC790"
      ],
      group: "format",
      groupLabel: A.format,
      Icon: Gi,
      run: ({ editor: e }) => {
        e.chain().focus().toggleSubscript().run();
      }
    },
    {
      id: "superscript",
      title: "\uC704 \uCCA8\uC790",
      titleEn: "Superscript",
      keywords: [
        "sup",
        "superscript",
        "\uC704\uCCA8\uC790",
        "\uC704 \uCCA8\uC790"
      ],
      group: "format",
      groupLabel: A.format,
      Icon: Zi,
      run: ({ editor: e }) => {
        e.chain().focus().toggleSuperscript().run();
      }
    },
    xe(1, hl),
    xe(2, pl),
    xe(3, ml),
    xe(4, gl),
    xe(5, xl),
    xe(6, bl),
    xe(7, jt),
    xe(8, jt),
    xe(9, jt),
    xe(10, jt),
    {
      id: "paragraph",
      title: "\uBCF8\uBB38",
      titleEn: "Paragraph",
      keywords: [
        "paragraph",
        "\uBCF8\uBB38",
        "\uD14D\uC2A4\uD2B8",
        "text",
        "p"
      ],
      group: "block",
      groupLabel: A.block,
      Icon: ar,
      run: ({ editor: e }) => {
        e.chain().focus().setParagraph().run();
      }
    },
    {
      id: "bullet-list",
      title: "\uAE00\uBA38\uB9AC \uAE30\uD638 \uBAA9\uB85D",
      titleEn: "Bullet list",
      keywords: [
        "ul",
        "unordered",
        "bullet",
        "\uBAA9\uB85D",
        "\uB9AC\uC2A4\uD2B8",
        "\uAE00\uBA38\uB9AC"
      ],
      group: "block",
      groupLabel: A.block,
      Icon: Ji,
      run: ({ editor: e }) => {
        e.chain().focus().toggleBulletList().run();
      }
    },
    {
      id: "ordered-list",
      title: "\uBC88\uD638 \uBAA9\uB85D",
      titleEn: "Ordered list",
      keywords: [
        "ol",
        "ordered",
        "numbered",
        "\uBC88\uD638",
        "\uBC88\uD638 \uBAA9\uB85D"
      ],
      group: "block",
      groupLabel: A.block,
      Icon: el,
      run: ({ editor: e }) => {
        e.chain().focus().toggleOrderedList().run();
      }
    },
    {
      id: "task-list",
      title: "\uD560 \uC77C \uBAA9\uB85D",
      titleEn: "Task list",
      keywords: [
        "task",
        "todo",
        "checkbox",
        "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8",
        "\uD560 \uC77C",
        "\uCCB4\uD06C\uBC15\uC2A4",
        "check"
      ],
      group: "block",
      groupLabel: A.block,
      Icon: fa,
      run: ({ editor: e }) => {
        e.chain().focus().toggleTaskList().run();
      }
    },
    {
      id: "status-task",
      title: "\uC0C1\uD0DC \uD560 \uC77C",
      titleEn: "Status task",
      keywords: [
        "status",
        "doing",
        "in progress",
        "\uC9C4\uD589",
        "\uC0C1\uD0DC",
        "\uC0C1\uD0DC \uCCB4\uD06C\uBC15\uC2A4",
        "~"
      ],
      group: "block",
      groupLabel: A.block,
      Icon: fa,
      run: ({ editor: e }) => {
        const t = () => {
          e.chain().focus().command(({ tr: n, state: r, dispatch: a }) => {
            if (!a) return false;
            const o = r.selection.$from;
            for (let s = o.depth; s >= 0; s -= 1) if (o.node(s).type.name === "taskItem") return n.setNodeMarkup(o.before(s), void 0, {
              ...o.node(s).attrs,
              status: "doing",
              checked: false,
              kind: "status"
            }), a(n), true;
            return false;
          }).run();
        };
        e.isActive("taskList") || e.chain().focus().toggleTaskList().run(), t();
      }
    },
    {
      id: "blockquote",
      title: "\uC778\uC6A9",
      titleEn: "Quote",
      keywords: [
        "quote",
        "blockquote",
        "\uC778\uC6A9"
      ],
      group: "block",
      groupLabel: A.block,
      Icon: tl,
      run: ({ editor: e }) => {
        e.chain().focus().toggleBlockquote().run();
      }
    },
    {
      id: "code-block",
      title: "\uCF54\uB4DC \uBE14\uB85D",
      titleEn: "Code block",
      keywords: [
        "code block",
        "fence",
        "\uCF54\uB4DC \uBE14\uB85D",
        "\uD39C\uC2A4"
      ],
      group: "block",
      groupLabel: A.block,
      Icon: nl,
      run: ({ editor: e }) => {
        e.chain().focus().toggleCodeBlock().run();
      }
    },
    {
      id: "link",
      title: "\uB9C1\uD06C",
      titleEn: "Link",
      keywords: [
        "link",
        "url",
        "\uB9C1\uD06C",
        "\uD558\uC774\uD37C\uB9C1\uD06C"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: ha,
      run: ({ editor: e, app: t }) => {
        if (t == null ? void 0 : t.onUrlLink) {
          t.onUrlLink();
          return;
        }
        const n = e.getAttributes("link").href, r = window.prompt("URL", n || "https://");
        if (r !== null) {
          if (r === "") {
            e.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
          }
          e.chain().focus().extendMarkRange("link").setLink({
            href: r
          }).run();
        }
      }
    },
    {
      id: "docuhaim-link",
      title: "\uB178\uD2B8 \uB9C1\uD06C",
      titleEn: "Note link",
      keywords: [
        "docuhaim",
        "note link",
        "\uB178\uD2B8 \uB9C1\uD06C",
        "vault link",
        "\uD30C\uC77C \uB9C1\uD06C"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: ha,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onDocuhaimNoteLink) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "table",
      title: "\uD45C",
      titleEn: "Table",
      keywords: [
        "table",
        "\uD45C",
        "\uD14C\uC774\uBE14"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: rl,
      run: ({ editor: e }) => {
        e.chain().focus().insertTable({
          rows: 3,
          cols: 3,
          withHeaderRow: true
        }).run();
      }
    },
    {
      id: "mermaid",
      title: "Mermaid",
      titleEn: "Mermaid diagram",
      keywords: [
        "mermaid",
        "diagram",
        "\uB2E4\uC774\uC5B4\uADF8\uB7A8",
        "flowchart",
        "\uADF8\uB798\uD504"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: al,
      run: ({ editor: e, app: t }) => {
        if (t == null ? void 0 : t.onInsertMermaid) {
          t.onInsertMermaid();
          return;
        }
        e.chain().focus().insertContent("```mermaid\ngraph TD\n  A-->B\n```\n", {
          contentType: "markdown"
        }).run();
      }
    },
    {
      id: "katex",
      title: "\uC218\uC2DD",
      titleEn: "Math / KaTeX",
      keywords: [
        "math",
        "katex",
        "latex",
        "\uC218\uC2DD",
        "\uACF5\uC2DD",
        "formula"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: ol,
      run: ({ editor: e, app: t }) => {
        if (t == null ? void 0 : t.onInsertKatex) {
          t.onInsertKatex();
          return;
        }
        const n = e.commands;
        if (typeof n.insertBlockMath == "function") {
          n.insertBlockMath({
            latex: "E=mc^2"
          });
          return;
        }
        e.chain().focus().insertContent('<div data-type="block-math" data-latex="E=mc^2"></div>').run();
      }
    },
    {
      id: "page-break",
      title: "\uD398\uC774\uC9C0 \uB098\uB214",
      titleEn: "Page break",
      keywords: [
        "pgbr",
        "page break",
        "\uD398\uC774\uC9C0 \uB098\uB214",
        "\uC778\uC1C4"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: sl,
      run: ({ editor: e, app: t }) => {
        if (t == null ? void 0 : t.onInsertPageBreak) {
          t.onInsertPageBreak();
          return;
        }
        e.chain().focus().setPageBreak().run();
      }
    },
    {
      id: "image-link",
      title: "\uC774\uBBF8\uC9C0 \uB9C1\uD06C",
      titleEn: "Image link",
      keywords: [
        "image",
        "\uC774\uBBF8\uC9C0",
        "wiki image",
        "\uC774\uBBF8\uC9C0 \uB9C1\uD06C",
        "picture",
        "pic"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: Xt,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onImageLink) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "image-upload",
      title: "\uC774\uBBF8\uC9C0 \uC5C5\uB85C\uB4DC",
      titleEn: "Upload image",
      keywords: [
        "image",
        "upload",
        "\uC774\uBBF8\uC9C0",
        "\uC5C5\uB85C\uB4DC",
        "\uC0AC\uC9C4",
        "picture",
        "pic"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: Xt,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onImageUpload) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "image-clip",
      title: "\uC774\uBBF8\uC9C0 \uC798\uB77C\uC11C \uC5C5\uB85C\uB4DC",
      titleEn: "Crop & upload image",
      keywords: [
        "image",
        "crop",
        "clip",
        "\uC790\uB974\uAE30",
        "\uD06C\uB86D",
        "picture",
        "pic"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: Xt,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onImageClip) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "whiteboard",
      title: "\uD654\uC774\uD2B8\uBCF4\uB4DC \uB9CC\uB4E4\uAE30",
      titleEn: "Create whiteboard",
      keywords: [
        "whiteboard",
        "\uD654\uC774\uD2B8\uBCF4\uB4DC",
        "\uCE94\uBC84\uC2A4",
        "canvas",
        "picture"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: Xt,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onCreateWhiteboard) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "qrcode",
      title: "QRCode \uB9CC\uB4E4\uAE30",
      titleEn: "Create QR code",
      keywords: [
        "qr",
        "qrcode",
        "\uD050\uC54C",
        "\uD050\uC54C\uCF54\uB4DC"
      ],
      group: "insert",
      groupLabel: A.insert,
      Icon: uo,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onCreateQrCode) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "undo",
      title: "\uC2E4\uD589 \uCDE8\uC18C",
      titleEn: "Undo",
      keywords: [
        "undo",
        "revoke",
        "\uC2E4\uD589\uCDE8\uC18C",
        "\uB418\uB3CC\uB9AC\uAE30"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: lo,
      run: ({ editor: e }) => {
        e.chain().focus().undo().run();
      }
    },
    {
      id: "redo",
      title: "\uB2E4\uC2DC \uC2E4\uD589",
      titleEn: "Redo",
      keywords: [
        "redo",
        "next",
        "\uB2E4\uC2DC\uC2E4\uD589"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: co,
      run: ({ editor: e }) => {
        e.chain().focus().redo().run();
      }
    },
    {
      id: "heading-remap",
      title: "\uC81C\uBAA9 \uC218\uC900 \uC7AC\uB9E4\uD551",
      titleEn: "Remap heading levels",
      keywords: [
        "heading remap",
        "\uC81C\uBAA9 \uBCC0\uACBD",
        "\uD5E4\uB529",
        "\uC81C\uBAA9\uB9AC\uB9F5",
        "\uD5E4\uB529\uB9AC\uB9E4\uD551"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: jt,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onHeadingRemap) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "checklist-progress",
      title: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uC9C4\uD589\uB960",
      titleEn: "Checklist progress",
      keywords: [
        "checklist",
        "progress",
        "\uC9C4\uD589\uB960",
        "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: il,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onChecklistProgress) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "llm-assist",
      title: "AI \uB3C4\uC6B0\uBBF8",
      titleEn: "AI assistant",
      keywords: [
        "ai",
        "llm",
        "gemini",
        "openai",
        "\uC778\uACF5\uC9C0\uB2A5",
        "\uB3C4\uC6B0\uBBF8"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: ll,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onLlmAssist) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "export-pdf",
      title: "PDF \uD750\uB984 \uBCF4\uAE30",
      titleEn: "Export PDF flow",
      keywords: [
        "export",
        "pdf",
        "\uC778\uC1C4",
        "print",
        "\uB0B4\uBCF4\uB0B4\uAE30",
        "\uD750\uB984",
        "flow"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: cl,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onExportPdf) == null ? void 0 : _a2.call(e, "flow");
      }
    },
    {
      id: "export-pdf-pagedjs",
      title: "PDF Paged.js",
      titleEn: "Export PDF paged.js",
      keywords: [
        "export",
        "pdf",
        "\uC778\uC1C4",
        "print",
        "paged",
        "pagedjs",
        "\uD398\uC774\uC9C0"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: ul,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onExportPdf) == null ? void 0 : _a2.call(e, "pagedjs");
      }
    },
    {
      id: "find-replace",
      title: "\uCC3E\uAE30/\uBC14\uAFB8\uAE30",
      titleEn: "Find and replace",
      keywords: [
        "find",
        "replace",
        "search",
        "\uCC3E\uAE30",
        "\uBC14\uAFB8\uAE30",
        "\uAC80\uC0C9"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: fo,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onFindReplaceToggle) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "invisible-chars",
      title: "\uBE44\uAC00\uC2DC \uBB38\uC790",
      titleEn: "Invisible characters",
      keywords: [
        "invisible",
        "whitespace",
        "\uBE44\uAC00\uC2DC",
        "\uACF5\uBC31",
        "pilcrow",
        "\xB6"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: dl,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onInvisibleCharsToggle) == null ? void 0 : _a2.call(e);
      }
    },
    {
      id: "toc",
      title: "\uBAA9\uCC28",
      titleEn: "Table of contents",
      keywords: [
        "toc",
        "catalog",
        "\uBAA9\uCC28",
        "outline"
      ],
      group: "tool",
      groupLabel: A.tool,
      Icon: fl,
      run: ({ app: e }) => {
        var _a2;
        (_a2 = e == null ? void 0 : e.onTocToggle) == null ? void 0 : _a2.call(e);
      }
    }
  ];
  function Wa(e) {
    return e.normalize("NFKC").toLowerCase();
  }
  function Yu(e, t = Do) {
    const n = Wa(e).trim();
    if (!n) return [
      ...t
    ];
    const r = n.split(/\s+/).filter(Boolean);
    return t.filter((a) => {
      const o = Wa([
        a.id,
        a.title,
        a.titleEn,
        ...a.keywords
      ].join(`
`));
      return r.every((s) => o.includes(s));
    });
  }
  const Qu = h.forwardRef(function({ items: t, command: n }, r) {
    const [a, o] = h.useState(0), s = h.useRef(null), c = h.useRef([]);
    if (h.useEffect(() => {
      o(0);
    }, [
      t
    ]), h.useLayoutEffect(() => {
      var _a2;
      (_a2 = c.current[a]) == null ? void 0 : _a2.scrollIntoView({
        block: "nearest"
      });
    }, [
      a,
      t
    ]), h.useImperativeHandle(r, () => ({
      onKeyDown: ({ event: p }) => {
        if (t.length === 0 || p.shiftKey || p.altKey || p.metaKey || p.ctrlKey) return false;
        if (p.key === "ArrowUp") return o((f) => (f + t.length - 1) % t.length), true;
        if (p.key === "ArrowDown") return o((f) => (f + 1) % t.length), true;
        if (p.key === "Enter") {
          const f = t[a];
          return f && n(f), true;
        }
        return false;
      }
    })), t.length === 0) return l.jsx("div", {
      className: "w-[min(92vw,300px)] rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-500 shadow-lg dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-muted",
      role: "listbox",
      "aria-label": "\uC2AC\uB798\uC2DC \uBA85\uB839",
      children: "\uACB0\uACFC \uC5C6\uC74C"
    });
    let u = "";
    return l.jsx("div", {
      ref: s,
      className: "flex max-h-[min(60vh,360px)] w-[min(92vw,300px)] flex-col overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-odp-borderStrong dark:bg-odp-surface",
      role: "listbox",
      "aria-label": "\uC2AC\uB798\uC2DC \uBA85\uB839",
      children: t.map((p, f) => {
        const m = p.groupLabel !== u;
        u = p.groupLabel;
        const g = p.Icon, x = f === a;
        return l.jsxs("div", {
          children: [
            m ? l.jsx("div", {
              className: "px-2.5 pb-0.5 pt-1.5 text-[10px] font-semibold uppercase tracking-wide text-gray-400 dark:text-odp-muted",
              children: p.groupLabel
            }) : null,
            l.jsxs("button", {
              type: "button",
              ref: (w) => {
                c.current[f] = w;
              },
              role: "option",
              "aria-selected": x,
              className: `flex w-full items-center gap-2 px-2.5 py-1.5 text-left text-sm ${x ? "bg-blue-50 text-blue-900 dark:bg-blue-950/50 dark:text-blue-100" : "text-gray-800 hover:bg-gray-50 dark:text-odp-fg dark:hover:bg-odp-bgSoft"}`,
              onMouseEnter: () => o(f),
              onClick: () => {
                n(p);
              },
              children: [
                l.jsx(g, {
                  size: 14,
                  className: "shrink-0 text-gray-500 dark:text-odp-muted",
                  "aria-hidden": true
                }),
                l.jsx("span", {
                  className: "min-w-0 flex-1 truncate font-medium",
                  children: p.title
                }),
                l.jsx("span", {
                  className: "shrink-0 truncate text-xs text-gray-400 dark:text-odp-muted",
                  children: p.titleEn
                })
              ]
            })
          ]
        }, p.id);
      })
    });
  }), qa = new Ne("haimSlashCommands");
  function Gu(e) {
    const { $from: t } = e.selection;
    for (let n = t.depth; n > 0; n -= 1) {
      const r = t.node(n).type.name;
      if (r === "codeBlock" || r === "rawMarkdownBlock") return true;
    }
    return false;
  }
  function Ua(e, t) {
    ui.flushSync(() => {
      e.root.render(h.createElement(Qu, {
        ref: (n) => {
          e.listRef.current = n;
        },
        items: t.items,
        command: (n) => {
          t.command(n);
        }
      }));
    });
  }
  const Zu = Fe.create({
    name: "haimSlashCommands",
    addStorage() {
      return {
        getAppActions: () => null
      };
    },
    addProseMirrorPlugins() {
      return [
        As({
          pluginKey: qa,
          editor: this.editor,
          char: "/",
          allowSpaces: true,
          startOfLine: false,
          allowedPrefixes: [
            " "
          ],
          decorationClass: "haim-slash-decoration",
          placement: "bottom-start",
          offset: {
            mainAxis: 6,
            crossAxis: 0
          },
          dismissOnOutsideClick: true,
          floatingUi: {
            strategy: "fixed"
          },
          initialItems: [
            ...Do
          ],
          allow: ({ state: e, editor: t }) => t.isEditable && !Gu(e),
          items: ({ query: e }) => Yu(e),
          command: ({ editor: e, range: t, props: n }) => {
            var _a2, _b;
            e.chain().focus().deleteRange(t).run();
            const r = ((_b = (_a2 = e.storage.haimSlashCommands) == null ? void 0 : _a2.getAppActions) == null ? void 0 : _b.call(_a2)) ?? null;
            n.run({
              editor: e,
              app: r
            });
          },
          render: () => {
            let e = null;
            return {
              onStart: (t) => {
                const n = document.createElement("div");
                n.className = "haim-slash-menu-root", n.style.zIndex = "100010";
                const r = {
                  current: null
                }, a = ci.createRoot(n);
                e = {
                  el: n,
                  root: a,
                  listRef: r,
                  unmountFloating: null
                }, Ua(e, t), e.unmountFloating = t.mount(n);
              },
              onUpdate: (t) => {
                e && Ua(e, t);
              },
              onKeyDown: (t) => {
                var _a2;
                return t.event.key === "Escape" ? (Ps(t.view, qa), true) : ((_a2 = e == null ? void 0 : e.listRef.current) == null ? void 0 : _a2.onKeyDown(t)) ?? false;
              },
              onExit: () => {
                var _a2;
                const t = e;
                e = null, (_a2 = t == null ? void 0 : t.unmountFloating) == null ? void 0 : _a2.call(t), (t == null ? void 0 : t.root) && queueMicrotask(() => {
                  t.root.unmount();
                });
              }
            };
          }
        })
      ];
    }
  });
  function Ju(e, t) {
    try {
      const n = e.domAtPos(t), r = n.node instanceof Element ? n.node : n.node.parentElement;
      if (!r) return 22;
      const a = window.getComputedStyle(r), o = parseFloat(a.lineHeight);
      if (Number.isFinite(o) && o > 0) return o;
      const s = parseFloat(a.fontSize);
      if (Number.isFinite(s) && s > 0) return s * 1.4;
    } catch {
    }
    return 22;
  }
  function er(e) {
    for (let t = e.depth; t > 0; t -= 1) if (e.node(t).isTextblock) return t;
    return -1;
  }
  function ed(e, t, n, r) {
    const a = er(t);
    if (a < 0) return null;
    const o = n === "down" ? 1 : -1, s = n === "down" ? t.after(a) : t.before(a);
    let c;
    try {
      c = B.near(t.doc.resolve(Math.max(0, Math.min(t.doc.content.size, s))), o).head;
    } catch {
      return null;
    }
    const u = t.doc.resolve(c);
    if (er(u) === a) {
      const p = u.before(er(u)), f = t.before(a);
      if (p === f) return null;
    }
    try {
      const p = e.coordsAtPos(c), f = (p.top + p.bottom) / 2, m = e.posAtCoords({
        left: r,
        top: f
      });
      if (m && m.pos !== t.pos) return m.pos;
    } catch {
    }
    return c !== t.pos ? c : null;
  }
  function Va(e, t) {
    const { state: n } = e, { selection: r, doc: a } = n, o = t === "down" ? 1 : -1;
    let s = r.anchor, c = r.head;
    if (r instanceof to) {
      const x = B.near(a.resolve(t === "down" ? r.to : r.from), o);
      s = x.anchor, c = x.head;
    }
    let u;
    try {
      u = e.coordsAtPos(c);
    } catch {
      u = {
        left: 0,
        top: 0,
        bottom: 22
      };
    }
    const p = Ju(e, c), f = u.left;
    let m = c;
    const g = [
      0.2,
      0.55,
      1,
      1.5,
      2,
      2.75,
      3.5
    ];
    for (const x of g) {
      const w = t === "down" ? u.bottom + Math.max(2, p * x) : u.top - Math.max(2, p * x);
      let k = null;
      try {
        k = e.posAtCoords({
          left: f,
          top: w
        });
      } catch {
        k = null;
      }
      if (k) {
        if (t === "down" && k.pos > c) {
          m = k.pos;
          break;
        }
        if (t === "up" && k.pos < c) {
          m = k.pos;
          break;
        }
      }
    }
    if (m === c) {
      const x = ed(e, a.resolve(c), t, f);
      x != null && (m = x);
    }
    if (m === c) {
      const x = Math.max(1, Math.min(a.content.size, c + o));
      if (x !== c) try {
        m = B.near(a.resolve(x), o).head;
      } catch {
        return false;
      }
    }
    if (m = Math.max(0, Math.min(a.content.size, m)), m === c) return false;
    try {
      const x = n.tr.setSelection(B.create(a, s, m));
      return x.scrollIntoView(), e.dispatch(x), true;
    } catch {
      try {
        const x = B.near(a.resolve(m), o), w = n.tr.setSelection(B.create(a, s, x.head));
        return w.scrollIntoView(), e.dispatch(w), true;
      } catch {
        return false;
      }
    }
  }
  const td = Fe.create({
    name: "haimShiftArrowSelect",
    priority: 1e3,
    addKeyboardShortcuts() {
      return {
        "Shift-ArrowDown": ({ editor: e }) => Va(e.view, "down"),
        "Shift-ArrowUp": ({ editor: e }) => Va(e.view, "up")
      };
    }
  });
  function nd(e) {
    for (let t = e.depth; t > 0; t -= 1) if (e.node(t).isTextblock) return t;
    return -1;
  }
  function rd(e, t) {
    const { state: n } = e, r = n.schema.nodes.paragraph;
    if (!r) return false;
    const a = n.selection.$head, o = nd(a);
    if (o < 0) return false;
    const s = a.before(o), c = r.createAndFill();
    if (!c) return false;
    let u = n.tr.insert(s, c);
    try {
      u = u.setSelection(B.near(u.doc.resolve(s + 1)));
    } catch {
      return false;
    }
    return u.scrollIntoView(), (0, e.dispatch)(u), true;
  }
  const ad = Fe.create({
    name: "haimInsertLineAbove",
    priority: 1e3,
    addKeyboardShortcuts() {
      return {
        "Mod-Shift-Enter": ({ editor: e }) => rd(e.view)
      };
    }
  }), en = /[\p{L}\p{N}_]/u;
  function Ro(e, t) {
    try {
      const n = e.resolve(t);
      if (!n.parent.isTextblock) return null;
      const r = n.start(), a = n.parent.textContent;
      if (!a) return null;
      let o = Math.max(0, Math.min(a.length, t - r)), s = o;
      if (s > 0 && (s >= a.length || !en.test(a[s])) && (s = o - 1), s < 0 || s >= a.length || !en.test(a[s])) return null;
      let c = s, u = s + 1;
      for (; c > 0 && en.test(a[c - 1]); ) c -= 1;
      for (; u < a.length && en.test(a[u]); ) u += 1;
      return {
        from: r + c,
        to: r + u
      };
    } catch {
      return null;
    }
  }
  function od(e) {
    const t = [];
    return e.descendants((n, r) => n.isTextblock ? (t.length > 0 && t.push({
      pos: -1,
      ch: `
`
    }), n.forEach((a, o) => {
      if (a.isText && a.text) {
        const s = r + 1 + o;
        for (let c = 0; c < a.text.length; c += 1) t.push({
          pos: s + c,
          ch: a.text[c]
        });
      } else a.isText || t.push({
        pos: -1,
        ch: "\0"
      });
    }), false) : true), t;
  }
  function Ho(e, t, n = 1e3) {
    if (!t) return [];
    const r = od(e);
    if (!r.length) return [];
    const a = r.map((u) => u.ch).join(""), o = t;
    if (!o) return [];
    const s = [];
    let c = 0;
    for (; s.length < n; ) {
      const u = a.indexOf(o, c);
      if (u < 0) break;
      const p = u + o.length, f = r[u], m = r[p - 1];
      let g = false;
      for (let x = u; x < p; x += 1) if (r[x].pos < 0) {
        g = true;
        break;
      }
      !g && f && m && f.pos >= 0 && m.pos >= 0 && s.push({
        from: f.pos,
        to: m.pos + 1
      }), c = u + Math.max(1, o.length);
    }
    return s;
  }
  function sd(e, t, n, r, a) {
    const o = Ho(e, t);
    if (!o.length) return null;
    const s = (p) => r.some((f) => f.from === p.from && f.to === p.to), c = (p) => {
      if (!a) return true;
      const f = Ro(e, p.from);
      return !!(f && f.from === p.from && f.to === p.to);
    }, u = o.find((p) => p.from >= n && !s(p) && c(p));
    return u || (o.find((p) => !s(p) && c(p)) ?? null);
  }
  function rn(e, t) {
    if (t.from >= t.to) return "";
    try {
      return e.textBetween(t.from, t.to, `
`);
    } catch {
      return "";
    }
  }
  const Oe = new Ne("haimMultiCursor"), Pt = {
    ranges: [],
    mainIndex: 0,
    query: null,
    wholeWord: false
  }, Er = "set", gr = "clear";
  function be(e) {
    return Oe.getState(e) ?? Pt;
  }
  function id(e, t) {
    const n = [];
    for (const a of e) {
      const o = t.map(a.from, 1), s = t.map(a.to, -1);
      o <= s && n.push({
        from: o,
        to: s
      });
    }
    n.sort((a, o) => a.from - o.from || a.to - o.to);
    const r = [];
    for (const a of n) {
      const o = r[r.length - 1];
      o && a.from <= o.to ? o.to = Math.max(o.to, a.to) : r.push({
        ...a
      });
    }
    return r;
  }
  function ld(e, t) {
    if (t.ranges.length <= 1) return ra.empty;
    const n = t.ranges[t.mainIndex], r = [];
    for (let a = 0; a < t.ranges.length; a += 1) {
      const o = t.ranges[a];
      n && o.from === n.from && o.to === n.to || (o.from === o.to ? r.push(aa.widget(o.from, () => {
        const s = document.createElement("span");
        return s.className = "haim-multi-cursor", s.setAttribute("aria-hidden", "true"), s;
      }, {
        side: -1
      })) : r.push(aa.inline(o.from, o.to, {
        class: "haim-multi-selection"
      })));
    }
    return ra.create(e, r);
  }
  function xr(e, t, n, r) {
    const a = t.map((m, g) => ({
      r: m,
      i: g
    })).sort((m, g) => g.r.from - m.r.from || g.r.to - m.r.to);
    let o = e.tr;
    const s = [];
    for (const { r: m, i: g } of a) o = o.insertText(n, m.from, m.to), s.push({
      i: g,
      from: m.from,
      to: m.from + n.length
    });
    s.sort((m, g) => m.from - g.from);
    const c = s.map((m) => ({
      from: m.from,
      to: m.to
    })), u = Math.max(0, s.findIndex((m) => m.i === r)), p = c[u] ?? c[0];
    if (p) try {
      o = o.setSelection(B.create(o.doc, p.from, p.to));
    } catch {
    }
    const f = {
      ranges: c,
      mainIndex: u >= 0 ? u : 0,
      query: be(e).query,
      wholeWord: be(e).wholeWord
    };
    return o.setMeta(Oe, {
      type: Er,
      state: f
    }), o.scrollIntoView(), o;
  }
  function Xa(e, t) {
    const n = be(e.state);
    if (n.ranges.length <= 1) return false;
    if (n.ranges.some((o) => o.from !== o.to)) return e.dispatch(xr(e.state, n.ranges, "", n.mainIndex)), true;
    const a = [];
    for (const o of n.ranges) if (t === "backward") {
      if (o.from <= 1) {
        a.push(o);
        continue;
      }
      try {
        const s = e.state.doc.resolve(o.from), c = Math.max(s.start(), o.from - 1);
        a.push({
          from: c,
          to: o.from
        });
      } catch {
        a.push(o);
      }
    } else try {
      const s = e.state.doc.resolve(o.from), c = Math.min(s.end(), o.from + 1);
      a.push({
        from: o.from,
        to: c
      });
    } catch {
      a.push(o);
    }
    return e.dispatch(xr(e.state, a, "", n.mainIndex)), true;
  }
  function br(e, t, n = true) {
    const r = t.ranges[t.mainIndex] ?? t.ranges[0];
    let a = e.tr;
    if (r) try {
      a = a.setSelection(B.create(a.doc, r.from, r.to));
    } catch {
    }
    return a.setMeta(Oe, {
      type: Er,
      state: t
    }), n && a.scrollIntoView(), a;
  }
  function cd(e, t) {
    const n = be(e), { selection: r } = e, a = {
      from: r.from,
      to: r.to
    };
    let o, s;
    if (n.ranges.length > 0 ? (o = n.ranges.map((x, w) => w === n.mainIndex ? a : {
      ...x
    }), s = n.mainIndex) : (o = [
      a
    ], s = 0), o.some((x) => x.from === x.to)) {
      const x = o.map((M) => M.from !== M.to ? M : Ro(e.doc, M.from) ?? M);
      if (x.every((M, P) => M.from === o[P].from && M.to === o[P].to)) return false;
      const w = rn(e.doc, x[0]);
      return t && t(br(e, {
        ranges: x,
        mainIndex: s,
        query: w,
        wholeWord: true
      })), true;
    }
    const u = n.query ?? rn(e.doc, o[0]);
    if (!u || o.some((x) => rn(e.doc, x) !== u)) return false;
    const p = o[o.length - 1], f = sd(e.doc, u, p.to, o, n.wholeWord);
    if (!f) return false;
    const m = [
      ...o,
      f
    ], g = {
      ranges: m,
      mainIndex: m.length - 1,
      query: u,
      wholeWord: n.wholeWord
    };
    return t && t(br(e, g)), true;
  }
  function ud(e, t) {
    if (be(e).ranges.length > 1) return false;
    const { selection: r } = e;
    if (r.empty) return false;
    const a = rn(e.doc, {
      from: r.from,
      to: r.to
    });
    if (!a) return false;
    const o = Ho(e.doc, a);
    if (o.length <= 1) return false;
    let s = o.findIndex((u) => u.from === r.from && u.to === r.to);
    return s < 0 && (s = 0), t && t(br(e, {
      ranges: o,
      mainIndex: s,
      query: a,
      wholeWord: false
    })), true;
  }
  function dd() {
    return new Ie({
      key: Oe,
      state: {
        init: () => Pt,
        apply(e, t) {
          const n = e.getMeta(Oe);
          if ((n == null ? void 0 : n.type) === gr) return Pt;
          if ((n == null ? void 0 : n.type) === Er) return n.state;
          if (t.ranges.length === 0) return t;
          let r = t;
          if (e.docChanged) {
            const a = id(t.ranges, e.mapping);
            if (a.length === 0) return Pt;
            const o = Math.min(t.mainIndex, a.length - 1);
            r = {
              ...t,
              ranges: a,
              mainIndex: o
            };
          }
          if (e.selectionSet) {
            const { from: a, to: o } = e.selection, s = r.ranges.findIndex((c) => c.from === a && c.to === o);
            return s >= 0 ? {
              ...r,
              mainIndex: s
            } : Pt;
          }
          return r;
        }
      },
      props: {
        decorations(e) {
          return ld(e.doc, be(e));
        },
        handleTextInput(e, t, n, r) {
          const a = be(e.state);
          return a.ranges.length <= 1 ? false : (e.dispatch(xr(e.state, a.ranges, r, a.mainIndex)), true);
        },
        handleKeyDown(e, t) {
          return be(e.state).ranges.length <= 1 ? false : t.key === "Backspace" ? (t.preventDefault(), Xa(e, "backward")) : t.key === "Delete" ? (t.preventDefault(), Xa(e, "forward")) : false;
        },
        handleClick(e) {
          return be(e.state).ranges.length <= 1 || e.dispatch(e.state.tr.setMeta(Oe, {
            type: gr
          })), false;
        }
      }
    });
  }
  const fd = Fe.create({
    name: "haimMultiCursor",
    priority: 1e3,
    addCommands() {
      return {
        selectNextOccurrence: () => ({ state: e, dispatch: t }) => cd(e, t),
        selectAllOccurrences: () => ({ state: e, dispatch: t }) => ud(e, t),
        clearMultiCursor: () => ({ tr: e, dispatch: t }) => (t && (e.setMeta(Oe, {
          type: gr
        }), t(e)), true)
      };
    },
    addKeyboardShortcuts() {
      return {
        "Mod-d": ({ editor: e }) => e.commands.selectNextOccurrence(),
        "Mod-Shift-l": ({ editor: e }) => e.commands.selectAllOccurrences(),
        Escape: ({ editor: e }) => be(e.state).ranges.length <= 1 ? false : e.commands.clearMultiCursor()
      };
    },
    addProseMirrorPlugins() {
      return [
        dd()
      ];
    }
  }), hd = new Ne("haimSelectionInlineCode");
  function pd(e) {
    const { $from: t, $to: n } = e.state.selection;
    return t.parent.type.name === "codeBlock" || n.parent.type.name === "codeBlock";
  }
  function md(e, t, n) {
    return t.defaultPrevented || t.isComposing || !Wl(t) || e.state.selection.empty || e.state.selection.$from.pos === e.state.selection.$to.pos || pd(e) || !e.state.schema.marks.code ? false : n();
  }
  const gd = Fe.create({
    name: "haimSelectionInlineCode",
    priority: 1e3,
    addProseMirrorPlugins() {
      const e = this.editor;
      return [
        new Ie({
          key: hd,
          props: {
            handleKeyDown(t, n) {
              return md(t, n, () => e.commands.toggleCode());
            }
          }
        })
      ];
    }
  }), xd = Ae.create({
    name: "mathBlock",
    group: "block",
    atom: true,
    code: true,
    addAttributes() {
      return {
        latex: {
          default: ""
        },
        display: {
          default: true
        }
      };
    },
    parseHTML() {
      return [
        {
          tag: "div[data-haim-math]",
          getAttrs: (e) => e instanceof HTMLElement ? {
            latex: e.getAttribute("data-latex") || e.textContent || "",
            display: e.getAttribute("data-display") !== "false"
          } : false
        }
      ];
    },
    renderHTML({ node: e, HTMLAttributes: t }) {
      return [
        "div",
        ke(t, {
          "data-haim-math": "1",
          "data-latex": String(e.attrs.latex || ""),
          "data-display": e.attrs.display ? "true" : "false",
          class: "haim-math-block"
        }),
        String(e.attrs.latex || "")
      ];
    },
    renderMarkdown: (e) => {
      var _a2, _b;
      const t = String(((_a2 = e.attrs) == null ? void 0 : _a2.latex) || "").trim();
      return t ? ((_b = e.attrs) == null ? void 0 : _b.display) ? `$$
${t}
$$

` : `$${t}$

` : "";
    }
  });
  function Ya({ label: e, onClick: t, children: n }) {
    return l.jsxs(un, {
      children: [
        l.jsx(dn, {
          asChild: true,
          children: l.jsx("button", {
            type: "button",
            className: "inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fg dark:hover:bg-odp-bgSoft",
            "aria-label": e,
            onClick: (r) => {
              r.preventDefault(), r.stopPropagation(), t();
            },
            children: n
          })
        }),
        l.jsx(fn, {
          children: l.jsxs(hn, {
            side: "top",
            sideOffset: 6,
            className: "z-100001 max-w-[min(92vw,280px)] rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 shadow dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fg",
            children: [
              e,
              l.jsx(pn, {
                className: "fill-white dark:fill-odp-surface"
              })
            ]
          })
        })
      ]
    });
  }
  function Bo(e, t) {
    const [n, r] = h.useState(null), [a, o] = h.useState(false);
    return h.useEffect(() => {
      const s = String(e || "").trim();
      if (!s) {
        r(null), o(false);
        return;
      }
      try {
        const c = ql.renderToString(s, {
          throwOnError: false,
          displayMode: t,
          output: "html"
        });
        r(c), o(false);
      } catch {
        r(null), o(true);
      }
    }, [
      e,
      t
    ]), {
      html: n,
      error: a
    };
  }
  function bd({ node: e, updateAttributes: t, editor: n, selected: r }) {
    const a = String(e.attrs.latex || ""), o = n.isEditable, [s, c] = h.useState(false), [u, p] = h.useState(a), f = h.useRef(null), { html: m, error: g } = Bo(a, true);
    h.useEffect(() => {
      p(a);
    }, [
      a
    ]), h.useEffect(() => {
      var _a2;
      s && ((_a2 = f.current) == null ? void 0 : _a2.focus());
    }, [
      s
    ]);
    const x = () => {
      const k = u.trim();
      t({
        latex: k || a
      }), c(false);
    }, w = () => {
      p(a), c(false);
    };
    return s && o ? l.jsxs(de, {
      as: "div",
      className: `haim-math-block haim-math-block--editing${r ? " is-selected" : ""}`,
      "data-type": "block-math",
      contentEditable: false,
      children: [
        l.jsx("textarea", {
          ref: f,
          className: "haim-math-block__textarea",
          value: u,
          rows: Math.min(8, Math.max(2, u.split(`
`).length + 1)),
          onChange: (k) => p(k.target.value),
          onBlur: x,
          onKeyDown: (k) => {
            k.key === "Escape" && (k.preventDefault(), w()), k.key === "Enter" && (k.metaKey || k.ctrlKey) && (k.preventDefault(), x()), k.stopPropagation();
          },
          spellCheck: false
        }),
        l.jsx($t, {
          delayDuration: 250,
          skipDelayDuration: 0,
          children: l.jsx("div", {
            className: "haim-math-block__toolbar",
            children: l.jsx(Ya, {
              label: "\uBBF8\uB9AC\uBCF4\uAE30",
              onClick: x,
              children: l.jsx(Sr, {
                size: 14,
                "aria-hidden": true
              })
            })
          })
        })
      ]
    }) : l.jsxs(de, {
      as: "div",
      className: `haim-math-block${r ? " is-selected" : ""}${g ? " haim-math-block--error" : ""}`,
      "data-type": "block-math",
      "data-latex": a,
      contentEditable: false,
      onDoubleClick: () => {
        o && c(true);
      },
      children: [
        l.jsx($t, {
          delayDuration: 250,
          skipDelayDuration: 0,
          children: o ? l.jsx("div", {
            className: "haim-math-block__toolbar",
            children: l.jsx(Ya, {
              label: "\uC18C\uC2A4 \uD3B8\uC9D1",
              onClick: () => c(true),
              children: l.jsx(ho, {
                size: 14,
                "aria-hidden": true
              })
            })
          }) : null
        }),
        m ? l.jsx("div", {
          className: "haim-math-block__render",
          dangerouslySetInnerHTML: {
            __html: m
          }
        }) : l.jsx("div", {
          className: "haim-math-block__fallback",
          children: a || "\u2026"
        })
      ]
    });
  }
  function kd({ node: e, updateAttributes: t, editor: n, selected: r }) {
    const a = String(e.attrs.latex || ""), o = n.isEditable, [s, c] = h.useState(false), [u, p] = h.useState(a), f = h.useRef(null), { html: m, error: g } = Bo(a, false);
    h.useEffect(() => {
      p(a);
    }, [
      a
    ]), h.useEffect(() => {
      var _a2;
      s && ((_a2 = f.current) == null ? void 0 : _a2.focus());
    }, [
      s
    ]);
    const x = () => {
      const k = u.trim();
      t({
        latex: k || a
      }), c(false);
    }, w = () => {
      p(a), c(false);
    };
    return s && o ? l.jsx(de, {
      as: "span",
      className: `haim-math-inline haim-math-inline--editing${r ? " is-selected" : ""}`,
      "data-type": "inline-math",
      contentEditable: false,
      children: l.jsx("input", {
        ref: f,
        type: "text",
        className: "haim-math-inline__input",
        value: u,
        onChange: (k) => p(k.target.value),
        onBlur: x,
        onKeyDown: (k) => {
          k.key === "Enter" && (k.preventDefault(), x()), k.key === "Escape" && (k.preventDefault(), w()), k.stopPropagation();
        },
        spellCheck: false
      })
    }) : l.jsx(de, {
      as: "span",
      className: `haim-math-inline${r ? " is-selected" : ""}${g ? " haim-math-inline--error" : ""}`,
      "data-type": "inline-math",
      "data-latex": a,
      contentEditable: false,
      onDoubleClick: (k) => {
        k.preventDefault(), k.stopPropagation(), o && c(true);
      },
      children: m ? l.jsx("span", {
        dangerouslySetInnerHTML: {
          __html: m
        }
      }) : l.jsx("span", {
        className: "haim-math-inline__fallback",
        children: a || "?"
      })
    });
  }
  let wd, yd, Cd, _o, Sd;
  wd = $s.extend({
    addNodeView() {
      return ze(bd);
    }
  }).configure({
    katexOptions: {
      throwOnError: false,
      displayMode: true
    }
  });
  yd = Ds.extend({
    addNodeView() {
      return ze(kd);
    }
  }).configure({
    katexOptions: {
      throwOnError: false,
      displayMode: false
    }
  });
  gn = {
    "(": ")",
    "[": "]",
    "{": "}",
    "'": "'",
    '"': '"',
    "`": "`"
  };
  Cd = /* @__PURE__ */ new Set([
    "js",
    "javascript",
    "jsx",
    "mjs",
    "cjs",
    "ts",
    "typescript",
    "tsx"
  ]);
  _o = new Set(Object.values(gn));
  Sd = new Ne("haimCodeBlockBracketPairs");
  function st(e, t) {
    return t < 0 || t >= e.doc.content.size ? "" : e.doc.textBetween(t, t + 1);
  }
  function kr(e) {
    const { $from: t } = e.selection;
    return t.parent.type.name !== "codeBlock" ? "" : String(t.parent.attrs.language || "").trim().toLowerCase();
  }
  wr = function(e) {
    return Cd.has(String(e || "").trim().toLowerCase());
  };
  function Oo(e) {
    const { $from: t, $to: n } = e.selection;
    return t.parent.type.name !== "codeBlock" || n.parent.type.name !== "codeBlock" ? false : t.before(t.depth) === n.before(n.depth);
  }
  vd = function(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return null;
    const { key: t, code: n } = e;
    return t === "`" || n === "Backquote" && !e.shiftKey ? "`" : t in gn || _o.has(t) ? t : n === "Quote" ? e.shiftKey ? '"' : "'" : null;
  };
  function Qa(e) {
    return e ? /[\w$]/.test(e) : false;
  }
  function Md(e, t) {
    const { from: n } = e.selection, r = st(e, n - 1), a = st(e, n);
    return !(Qa(r) || Qa(a) || a === t);
  }
  function jd(e, t) {
    if (!Oo(e) || t === "`" && !wr(kr(e))) return null;
    const { selection: n } = e, { from: r, to: a, empty: o } = n, s = gn[t];
    if (s !== void 0) {
      if (!o) {
        const u = e.doc.textBetween(r, a), p = e.tr.insertText(`${t}${u}${s}`, r, a);
        return p.setSelection(B.create(p.doc, r + t.length, r + t.length + u.length)), p;
      }
      if ((t === "'" || t === '"' || t === "`") && !Md(e, t)) return st(e, r) === t ? e.tr.setSelection(B.create(e.doc, r + 1)) : null;
      const c = e.tr.insertText(`${t}${s}`, r, a);
      return c.setSelection(B.create(c.doc, r + t.length)), c;
    }
    return _o.has(t) && o && st(e, r) === t ? t === "`" && !wr(kr(e)) ? null : e.tr.setSelection(B.create(e.doc, r + 1)) : null;
  }
  function Ed(e) {
    if (!Oo(e)) return null;
    const { selection: t } = e;
    if (!t.empty) return null;
    const { from: n } = t, r = st(e, n - 1), a = st(e, n), o = gn[r];
    return !o || a !== o || r === "`" && !wr(kr(e)) ? null : e.tr.delete(n - 1, n + 1);
  }
  function Td(e, t) {
    if (t.defaultPrevented) return false;
    if (t.key === "Backspace") {
      if (t.ctrlKey || t.metaKey || t.altKey || t.isComposing) return false;
      const a = Ed(e.state);
      return a ? (e.dispatch(a), true) : false;
    }
    const n = vd(t);
    if (!n) return false;
    const r = jd(e.state, n);
    return r ? (e.dispatch(r), true) : false;
  }
  function Ld() {
    return new Ie({
      key: Sd,
      props: {
        handleKeyDown(e, t) {
          return Td(e, t);
        }
      }
    });
  }
  function Id(e) {
    var _a2;
    return ((_a2 = String(e ?? "").match(/^[ \t]*/)) == null ? void 0 : _a2[0]) ?? "";
  }
  function cn(e) {
    return /^[ \t]*$/.test(String(e ?? ""));
  }
  function zo(e) {
    const t = String(e ?? "").split(`
`);
    return t.length < 2 ? false : cn(t[t.length - 1]) && cn(t[t.length - 2]);
  }
  function xn(e) {
    const t = String(e ?? "").split(`
`);
    let n = 0, r = t.length;
    for (; n < r && cn(t[n]); ) n += 1;
    for (; r > n && cn(t[r - 1]); ) r -= 1;
    return t.slice(n, r).join(`
`);
  }
  Nd = function(e, t) {
    const n = String(e ?? ""), r = Math.max(0, Math.min(t, n.length)), a = n.lastIndexOf(`
`, r - 1) + 1, o = n.indexOf(`
`, r), s = n.slice(a, o === -1 ? n.length : o);
    return Id(s);
  };
  function bn(e) {
    return e.selection.$from.parent.type.name === "codeBlock";
  }
  function Ad(e) {
    if (!bn(e)) return null;
    const { $from: t, from: n, to: r } = e.selection, a = t.parent.textContent, s = `
${Nd(a, t.parentOffset)}`, c = e.tr.insertText(s, n, r);
    return c.setSelection(B.create(c.doc, n + s.length)), c;
  }
  function Pd(e) {
    if (!bn(e)) return null;
    const { $from: t } = e.selection, n = t.parent.textContent, r = t.parentOffset, a = n.lastIndexOf(`
`, r - 1) + 1, o = t.start() + a, s = e.tr.insertText(`
`, o);
    return s.setSelection(B.create(s.doc, o)), s;
  }
  function $d(e) {
    if (!bn(e)) return null;
    const { $from: t, empty: n } = e.selection;
    if (!n || !(t.parentOffset === t.parent.nodeSize - 2)) return null;
    const a = t.parent.textContent;
    if (!zo(a)) return null;
    const o = xn(a), s = t.start(), c = t.end(), u = e.tr.insertText(o, s, c);
    return u.setSelection(B.create(u.doc, s + o.length)), u;
  }
  function Dd(e, t) {
    const { $from: n, empty: r } = t.selection;
    if (!r || n.parent.type.name !== "codeBlock" || n.parentOffset !== n.parent.nodeSize - 2) return false;
    const a = n.parent.textContent;
    if (!zo(a)) return false;
    const o = xn(a), s = n.start(), c = n.end();
    return e.insertText(o, s, c), e.setSelection(B.create(e.doc, s + o.length)), true;
  }
  function Rd(e) {
    const { state: t } = e;
    if (!bn(t)) return false;
    if ($d(t)) return e.chain().command(({ tr: r, state: a }) => Dd(r, a)).exitCode().run();
    const n = Ad(t);
    return n ? (e.view.dispatch(n), true) : false;
  }
  function Hd(e) {
    const t = Pd(e.state);
    return t ? (e.view.dispatch(t), true) : false;
  }
  const Bd = new Ne("haimCodeBlockIndent");
  function _d(e) {
    const { $from: t } = e.selection;
    return t.parent.type.name !== "codeBlock" ? "" : String(t.parent.attrs.language || "");
  }
  function Tr(e) {
    return e.selection.$from.parent.type.name === "codeBlock";
  }
  function Lr(e, t, n) {
    const r = e.doc.resolve(t);
    if (r.parent.type.name !== "codeBlock") return [];
    const a = r.start(), o = r.end(), c = e.doc.textBetween(a, o, `
`, `
`).split(`
`), u = [];
    let p = a;
    for (let f = 0; f < c.length; f += 1) {
      const m = c[f] ?? "", g = f < c.length - 1 ? p + m.length + 1 : o;
      t < g && n > p && u.push(p), p = g;
    }
    return u;
  }
  function Ga(e, t) {
    var _a2;
    const n = ((_a2 = e.match(/^ */)) == null ? void 0 : _a2[0]) ?? "";
    return Math.min(n.length, t);
  }
  function Od(e, t) {
    if (!Tr(e)) return null;
    const n = Math.max(1, Math.round(t)), r = " ".repeat(n), { selection: a } = e, { from: o, to: s, empty: c } = a;
    if (c) {
      const g = e.tr.insertText(r, o);
      return g.setSelection(B.create(g.doc, o + r.length)), g;
    }
    const u = Lr(e, o, s);
    if (u.length === 0) return null;
    const p = e.tr;
    for (let g = u.length - 1; g >= 0; g -= 1) p.insertText(r, u[g]);
    const f = u[0], m = p.mapping.map(s);
    return p.setSelection(B.create(p.doc, f, m)), p;
  }
  function zd(e, t) {
    var _a2;
    if (!Tr(e)) return null;
    const n = Math.max(1, Math.round(t)), { selection: r, doc: a } = e, { $from: o, empty: s } = r;
    if (s) {
      const S = o.start(), E = o.end(), I = a.textBetween(S, E, `
`, `
`).split(`
`), H = o.pos - S;
      let G = 0, le = 0;
      for (let D = 0; D < I.length; D += 1) {
        const K = I[D] ?? "";
        if (le + K.length >= H) {
          G = D;
          break;
        }
        le += K.length + 1, D === I.length - 1 && (G = D);
      }
      const it = I[G] ?? "", oe = Ga(it, n);
      if (oe === 0) return e.tr;
      let T = S;
      for (let D = 0; D < G; D += 1) T += (((_a2 = I[D]) == null ? void 0 : _a2.length) ?? 0) + 1;
      const L = e.tr.delete(T, T + oe);
      return o.pos - T <= oe ? L.setSelection(B.create(L.doc, T)) : L.setSelection(B.create(L.doc, o.pos - oe)), L;
    }
    const { from: c, to: u } = r, p = Lr(e, c, u);
    if (p.length === 0) return null;
    const f = o.start(), m = o.end(), x = a.textBetween(f, m, `
`, `
`).split(`
`), w = /* @__PURE__ */ new Map();
    {
      let S = f;
      for (let E = 0; E < x.length; E += 1) {
        const R = x[E] ?? "";
        w.set(S, R), S += R.length + (E < x.length - 1 ? 1 : 0);
      }
    }
    const k = e.tr;
    let M = 0, P = 0;
    for (let S = p.length - 1; S >= 0; S -= 1) {
      const E = p[S], R = w.get(E) ?? "", I = Ga(R, n);
      I !== 0 && (k.delete(E, E + I), P += I, E < c && (M += I));
    }
    if (P === 0) return k;
    const O = Math.max(p[0], c - M), N = k.mapping.map(u);
    return k.setSelection(B.create(k.doc, O, Math.max(O, N))), k;
  }
  function Fd(e, t) {
    if (t.defaultPrevented || t.isComposing || t.key !== "Tab" || t.ctrlKey || t.metaKey || t.altKey || !Tr(e.state)) return false;
    const n = _d(e.state), r = Ul(n, Vl()), a = t.shiftKey ? zd(e.state, r) : Od(e.state, r);
    return a ? (e.dispatch(a), true) : false;
  }
  function Kd() {
    return new Ie({
      key: Bd,
      props: {
        handleKeyDown(e, t) {
          return Fd(e, t);
        }
      }
    });
  }
  function Wd(e) {
    return e.selection.$from.parent.type.name === "codeBlock";
  }
  function qd(e) {
    const { $from: t } = e.selection;
    return t.parent.type.name !== "codeBlock" ? "" : String(t.parent.attrs.language || "");
  }
  function Ud(e, t) {
    const r = e.doc.resolve(t).end(), a = e.doc.textBetween(t, r, `
`, `
`), o = a.indexOf(`
`);
    return o < 0 ? a : a.slice(0, o);
  }
  function Vd(e) {
    const { from: t, to: n, empty: r } = e.selection, a = e.selection.$from;
    if (a.parent.type.name !== "codeBlock") return [];
    if (r) {
      const s = a.start(), c = a.end(), p = e.doc.textBetween(s, c, `
`, `
`).split(`
`), f = a.pos - s;
      let m = s, g = 0;
      for (let x = 0; x < p.length; x += 1) {
        const w = p[x] ?? "";
        if (g + w.length >= f || x === p.length - 1) return [
          {
            from: m,
            text: w
          }
        ];
        g += w.length + 1, m += w.length + 1;
      }
      return [];
    }
    return Lr(e, t, n).map((s) => ({
      from: s,
      text: Ud(e, s)
    }));
  }
  function Xd(e) {
    return e.map((t) => {
      var _a2;
      const n = ((_a2 = /^\s*/.exec(t.text)) == null ? void 0 : _a2[0].length) ?? 0, r = t.from + n, a = t.from + t.text.length;
      return {
        from: r,
        to: a,
        content: t.text.slice(n)
      };
    });
  }
  function Yd(e, t) {
    const n = e.tr, r = Dl(t);
    for (const c of r) c.to != null && c.to !== c.from ? n.insertText(c.insert, c.from, c.to) : n.insertText(c.insert, c.from);
    const { from: a, to: o, empty: s } = e.selection;
    if (s) {
      const c = n.mapping.map(a, 1);
      n.setSelection(B.create(n.doc, c));
    } else {
      const c = n.mapping.map(a, -1), u = n.mapping.map(o, 1);
      n.setSelection(B.create(n.doc, c, Math.max(c, u)));
    }
    return n;
  }
  function Qd(e) {
    if (!Wd(e)) return null;
    const t = Vd(e);
    if (t.length === 0) return null;
    const n = Al(qd(e));
    let r = null;
    return n.line ? r = Pl(t, n.line) : n.block && (r = $l(Xd(t), n.block.open, n.block.close)), !r || r.length === 0 ? null : Yd(e, r);
  }
  function Gd(e) {
    const t = Qd(e.state);
    return t ? (e.view.dispatch(t), true) : false;
  }
  function Za(e) {
    return String(e || "").trim().toLowerCase() === "mermaid";
  }
  function Zd(e) {
    var _a2;
    return e && (((_a2 = e.closest(".haim-editor")) == null ? void 0 : _a2.classList.contains("haim-editor--dark")) || typeof document < "u" && document.documentElement.classList.contains("dark")) ? "dark" : "default";
  }
  const Fo = "z-100001 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-800 shadow dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fg", Jd = "z-100010 flex w-[min(92vw,16rem)] flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg dark:border-odp-borderStrong dark:bg-odp-bgSoft", ef = "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-7 pr-3 text-left text-xs text-gray-800 outline-none hover:bg-gray-100 focus-visible:bg-gray-100 data-[highlighted=true]:bg-gray-100 dark:text-odp-fg dark:hover:bg-odp-focusBg dark:focus-visible:bg-odp-focusBg dark:data-[highlighted=true]:bg-odp-focusBg";
  function yr({ label: e, onClick: t, active: n = false, expanded: r, children: a }) {
    return l.jsxs(un, {
      children: [
        l.jsx(dn, {
          asChild: true,
          children: l.jsx("button", {
            type: "button",
            className: `haim-code-block__action${n ? " is-copy-success" : ""}`,
            "aria-label": e,
            ...r !== void 0 ? {
              "aria-expanded": r
            } : {},
            onPointerDown: (o) => o.stopPropagation(),
            onMouseDown: (o) => o.stopPropagation(),
            onClick: t,
            children: a
          })
        }),
        l.jsx(fn, {
          children: l.jsxs(hn, {
            side: "bottom",
            sideOffset: 6,
            className: Fo,
            children: [
              e,
              l.jsx(pn, {
                className: "fill-white dark:fill-odp-surface"
              })
            ]
          })
        })
      ]
    });
  }
  function tf({ language: e, onChange: t }) {
    const n = h.useId(), r = h.useRef(null), [a, o] = h.useState(false), [s, c] = h.useState(""), [u, p] = h.useState(0), f = Xl(e), m = Yl(e), g = Ql(e), x = Gl(f, s), w = s.trim(), k = w.toLowerCase() === "plain" ? Zl : w, P = !!w && !x.some((S) => S.value.toLowerCase() === k.toLowerCase() || S.label.toLowerCase() === w.toLowerCase()) ? [
      {
        value: k,
        label: w,
        custom: true
      },
      ...x.map((S) => ({
        ...S,
        custom: false
      }))
    ] : x.map((S) => ({
      ...S,
      custom: false
    }));
    h.useEffect(() => {
      if (!a) return;
      c(""), p(0);
      const S = window.setTimeout(() => {
        var _a2;
        return (_a2 = r.current) == null ? void 0 : _a2.focus();
      }, 0);
      return () => window.clearTimeout(S);
    }, [
      a
    ]), h.useEffect(() => {
      p(0);
    }, [
      s
    ]);
    const O = h.useCallback((S) => {
      t(Jl(S)), o(false);
    }, [
      t
    ]), N = (S) => {
      if (S.key === "ArrowDown") {
        if (S.preventDefault(), !P.length) return;
        p((E) => (E + 1) % P.length);
        return;
      }
      if (S.key === "ArrowUp") {
        if (S.preventDefault(), !P.length) return;
        p((E) => (E - 1 + P.length) % P.length);
        return;
      }
      if (S.key === "Enter") {
        S.preventDefault();
        const E = P[u] ?? P[0];
        E ? O(E.value) : w && O(k);
        return;
      }
      S.key === "Escape" && (S.preventDefault(), o(false));
    };
    return l.jsxs(jl, {
      open: a,
      onOpenChange: o,
      children: [
        l.jsxs(un, {
          children: [
            l.jsx(dn, {
              asChild: true,
              children: l.jsx(El, {
                asChild: true,
                children: l.jsxs("button", {
                  type: "button",
                  className: "haim-code-block__lang-trigger",
                  "aria-label": "\uCF54\uB4DC \uC5B8\uC5B4",
                  "aria-haspopup": "listbox",
                  "aria-expanded": a,
                  onPointerDown: (S) => S.stopPropagation(),
                  children: [
                    l.jsx("span", {
                      className: "haim-code-block__lang-label",
                      children: g
                    }),
                    l.jsx("span", {
                      className: "haim-code-block__lang-chevron",
                      children: l.jsx(mo, {
                        size: 12,
                        "aria-hidden": true
                      })
                    })
                  ]
                })
              })
            }),
            l.jsx(fn, {
              children: l.jsxs(hn, {
                side: "bottom",
                sideOffset: 6,
                className: Fo,
                children: [
                  "\uC5B8\uC5B4 \uAC80\uC0C9",
                  l.jsx(pn, {
                    className: "fill-white dark:fill-odp-surface"
                  })
                ]
              })
            })
          ]
        }),
        l.jsx(Tl, {
          children: l.jsxs(Ll, {
            className: Jd,
            side: "bottom",
            align: "start",
            sideOffset: 4,
            onOpenAutoFocus: (S) => S.preventDefault(),
            onCloseAutoFocus: (S) => S.preventDefault(),
            onPointerDown: (S) => S.stopPropagation(),
            children: [
              l.jsxs("div", {
                className: "flex items-center gap-1.5 border-b border-gray-200 px-2 py-1.5 dark:border-odp-borderStrong",
                children: [
                  l.jsx(fo, {
                    size: 12,
                    className: "shrink-0 text-gray-400",
                    "aria-hidden": true
                  }),
                  l.jsx("input", {
                    ref: r,
                    type: "text",
                    value: s,
                    onChange: (S) => c(S.target.value),
                    onKeyDown: N,
                    placeholder: "\uC5B8\uC5B4 \uAC80\uC0C9\u2026",
                    "aria-label": "\uCF54\uB4DC \uC5B8\uC5B4 \uAC80\uC0C9",
                    "aria-controls": n,
                    "aria-autocomplete": "list",
                    autoComplete: "off",
                    spellCheck: false,
                    className: "min-w-0 flex-1 bg-transparent text-xs text-gray-800 outline-none placeholder:text-gray-400 dark:text-odp-fg"
                  })
                ]
              }),
              l.jsx("ul", {
                id: n,
                role: "listbox",
                "aria-label": "\uCF54\uB4DC \uC5B8\uC5B4",
                className: "max-h-56 overflow-y-auto p-1",
                children: P.length === 0 ? l.jsx("li", {
                  className: "cursor-default px-2 py-1.5 text-xs text-gray-500 dark:text-odp-muted",
                  children: "\uC77C\uCE58\uD558\uB294 \uC5B8\uC5B4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."
                }) : P.map((S, E) => {
                  const R = S.value === m, I = E === u;
                  return l.jsx("li", {
                    role: "presentation",
                    children: l.jsxs("button", {
                      type: "button",
                      role: "option",
                      "aria-selected": R,
                      "data-highlighted": I ? "true" : "false",
                      className: ef,
                      onMouseEnter: () => p(E),
                      onMouseDown: (H) => H.preventDefault(),
                      onClick: () => O(S.value),
                      children: [
                        R ? l.jsx("span", {
                          className: "absolute left-1.5 inline-flex items-center",
                          children: l.jsx(po, {
                            size: 12,
                            "aria-hidden": true
                          })
                        }) : null,
                        S.custom ? l.jsxs("span", {
                          children: [
                            "\uC0AC\uC6A9: ",
                            l.jsx("span", {
                              className: "font-mono",
                              children: S.label
                            })
                          ]
                        }) : S.label
                      ]
                    })
                  }, `${S.custom ? "custom:" : ""}${S.value}`);
                })
              })
            ]
          })
        })
      ]
    });
  }
  function nf({ language: e, collapsed: t, copied: n, editable: r, onCopy: a, onToggleCollapse: o, onLanguageChange: s, extra: c }) {
    return l.jsxs("div", {
      className: "haim-code-block__header",
      onPointerDown: (u) => u.stopPropagation(),
      onMouseDown: (u) => u.stopPropagation(),
      children: [
        r && s ? l.jsx(tf, {
          language: e,
          onChange: s
        }) : l.jsx("span", {
          className: "haim-code-block__lang",
          children: e || "plain"
        }),
        l.jsxs("div", {
          className: "haim-code-block__actions",
          children: [
            c,
            l.jsx(yr, {
              label: n ? "\uBCF5\uC0AC\uB428" : "\uBCF5\uC0AC",
              active: n,
              onClick: a,
              children: n ? l.jsx(po, {
                size: 14,
                "aria-hidden": true
              }) : l.jsx(or, {
                size: 14,
                "aria-hidden": true
              })
            }),
            l.jsx(yr, {
              label: t ? "\uD3BC\uCE58\uAE30" : "\uC811\uAE30",
              expanded: !t,
              onClick: o,
              children: t ? l.jsx(mo, {
                size: 14,
                "aria-hidden": true
              }) : l.jsx(kl, {
                size: 14,
                "aria-hidden": true
              })
            })
          ]
        })
      ]
    });
  }
  function rf({ node: e, editor: t, selected: n, updateAttributes: r }) {
    const a = String(e.attrs.language || ""), o = Za(a), s = e.textContent || "", [c, u] = h.useState(null), [p, f] = h.useState(false), [m, g] = h.useState(false), [x, w] = h.useState(false), [k, M] = h.useState(false), P = t.isEditable, O = h.useRef(null);
    h.useEffect(() => {
      var _a2;
      if (!o || m || x) return;
      let I = false;
      const H = Zd(((_a2 = t.view) == null ? void 0 : _a2.dom) ?? null);
      return ec(s, H).then((G) => {
        I || (G ? (u(G), f(false)) : (u(null), f(!!s.trim())));
      }), () => {
        I = true;
      };
    }, [
      o,
      m,
      x,
      s,
      t
    ]);
    const N = h.useCallback(() => {
      var _a2;
      const I = s, H = () => {
        M(true), window.setTimeout(() => M(false), 1500);
      };
      if (typeof navigator < "u" && ((_a2 = navigator.clipboard) == null ? void 0 : _a2.writeText)) {
        navigator.clipboard.writeText(I).then(H).catch(() => {
          try {
            const G = document.createElement("textarea");
            G.value = I, document.body.appendChild(G), G.select(), document.execCommand("copy"), G.remove(), H();
          } catch {
          }
        });
        return;
      }
      H();
    }, [
      s
    ]), S = h.useCallback((I) => {
      r({
        language: I
      }), Za(I) || (g(false), u(null), f(false));
    }, [
      r
    ]), E = l.jsx("pre", {
      className: "haim-mermaid-block__source-hidden",
      "aria-hidden": true,
      children: l.jsx(oa, {
        as: "code"
      })
    }), R = l.jsx(nf, {
      language: a,
      collapsed: x,
      copied: k,
      editable: P,
      onCopy: N,
      onToggleCollapse: () => w((I) => !I),
      ...P ? {
        onLanguageChange: S
      } : {},
      extra: o && P && !x ? l.jsx(yr, {
        label: m || p ? "\uCC28\uD2B8 \uBCF4\uAE30" : "\uC18C\uC2A4 \uD3B8\uC9D1",
        onClick: () => g((I) => !I),
        children: m || p ? l.jsx(Sr, {
          size: 14,
          "aria-hidden": true
        }) : l.jsx(ho, {
          size: 14,
          "aria-hidden": true
        })
      }) : null
    });
    return o && !m && c && !x ? l.jsxs(de, {
      as: "div",
      className: `haim-code-block haim-mermaid-block${n ? " is-selected" : ""}`,
      "data-language": "mermaid",
      children: [
        l.jsx($t, {
          delayDuration: 250,
          skipDelayDuration: 0,
          children: R
        }),
        l.jsx("div", {
          className: "haim-mermaid-block__chart",
          dangerouslySetInnerHTML: {
            __html: c
          },
          onDoubleClick: () => {
            P && g(true);
          }
        }),
        E
      ]
    }) : l.jsxs(de, {
      as: "div",
      className: `haim-code-block${o ? " haim-code-block--mermaid-edit" : ""}${n ? " is-selected" : ""}${x ? " is-collapsed" : ""}`,
      "data-language": a || void 0,
      children: [
        l.jsx($t, {
          delayDuration: 250,
          skipDelayDuration: 0,
          children: R
        }),
        x ? E : l.jsxs(l.Fragment, {
          children: [
            o && p ? l.jsx("div", {
              className: "haim-mermaid-block__error",
              children: "Mermaid \uB80C\uB354 \uC2E4\uD328"
            }) : null,
            l.jsxs("div", {
              className: "haim-code-block__body",
              children: [
                l.jsx(Ao, {
                  text: s,
                  className: "haim-code-block__line-numbers",
                  contentRootRef: O
                }),
                l.jsx("pre", {
                  ref: O,
                  className: a ? `language-${a}` : void 0,
                  children: l.jsx(oa, {
                    as: "code",
                    ...a ? {
                      className: `language-${a}`
                    } : {}
                  })
                })
              ]
            })
          ]
        })
      ]
    });
  }
  nh = function(e, t) {
    const { state: n } = e;
    n.selection;
    let r = n.tr, a = false;
    return n.doc.descendants((o, s) => {
      if (o.type.name !== "codeBlock") return;
      const c = o.textContent, u = xn(c);
      if (u === c) return;
      const p = s + 1, f = s + o.nodeSize - 1;
      r = r.insertText(u, r.mapping.map(p), r.mapping.map(f)), a = true;
    }), a ? (r.setMeta("addToHistory", false), r.setMeta("haimTrimCodeEdges", true), e.view.dispatch(r), true) : false;
  };
  const af = new Ne("haimTrimCodeEdges");
  function of() {
    return new Ie({
      key: af,
      appendTransaction(e, t, n) {
        if (!e.some((M) => M.selectionSet || M.docChanged) || e.some((M) => M.getMeta("haimTrimCodeEdges"))) return null;
        const r = t.selection.$from, a = n.selection.$from, o = r.parent.type.name === "codeBlock", s = a.parent.type.name === "codeBlock";
        if (!o || s) return null;
        const c = r.depth, u = r.node(c), p = r.before(c);
        if (u.type.name !== "codeBlock") return null;
        const f = u.textContent, m = xn(f);
        if (m === f) return null;
        const g = p + 1, x = p + u.nodeSize - 1;
        let w = g, k = x;
        for (const M of e) w = M.mapping.map(w), k = M.mapping.map(k);
        return n.tr.insertText(m, w, k).setMeta("addToHistory", false).setMeta("haimTrimCodeEdges", true);
      }
    });
  }
  const sf = tc(nc), lf = Rs.extend({
    priority: 1e3,
    addNodeView() {
      return ze(rf);
    },
    addKeyboardShortcuts() {
      var _a2;
      return {
        ...((_a2 = this.parent) == null ? void 0 : _a2.call(this)) ?? {},
        Enter: ({ editor: t }) => Rd(t),
        "Shift-Enter": ({ editor: t }) => Hd(t),
        "Mod-/": ({ editor: t }) => Gd(t)
      };
    },
    addProseMirrorPlugins() {
      var _a2;
      return [
        ...((_a2 = this.parent) == null ? void 0 : _a2.call(this)) ?? [],
        of(),
        Ld(),
        Kd()
      ];
    }
  }).configure({
    lowlight: sf,
    languageClassPrefix: "language-",
    enableTabIndentation: false,
    exitOnTripleEnter: false
  }), cf = Hs.extend({
    excludes: "code link"
  }), tr = "&nbsp;", nr = "\xA0", uf = Bs.extend({
    parseMarkdown: (e, t) => {
      var _a2;
      const n = Array.isArray(e == null ? void 0 : e.tokens) ? e.tokens : [], r = t.parseInline(n), a = n.length === 1 ? n[0] : null;
      return (a == null ? void 0 : a.type) === "text" && (a.raw === tr || a.text === tr || a.raw === nr || a.text === nr) && r.length === 1 && ((_a2 = r[0]) == null ? void 0 : _a2.type) === "text" && (r[0].text === tr || r[0].text === nr) ? t.createNode("paragraph", void 0, []) : t.createNode("paragraph", void 0, r);
    },
    renderMarkdown: (e, t) => {
      if (!e) return "";
      const n = Array.isArray(e.content) ? e.content : [];
      return n.length === 0 ? "" : t.renderChildren(n);
    }
  }), df = /^(\uFEFF?\s*(?:<!--\s*(?:note-cover|print-chrome|footnotes|document-settings|remote-image)\b[\s\S]*?-->\s*)+)/;
  rh = function(e) {
    const t = typeof e == "string" ? e : "", n = df.exec(t);
    if (!n) return {
      prefix: "",
      body: t
    };
    const r = n[1] ?? "";
    return {
      prefix: r,
      body: t.slice(r.length)
    };
  };
  ff = function(e, t) {
    return e ? t ? e.endsWith(`
`) ? `${e}${t}` : `${e}
${t}` : e : t;
  };
  const hf = 3;
  function an(e) {
    let t = 0;
    for (let n = 0; n < e.length; n += 1) e.charCodeAt(n) === 10 && (t += 1);
    return t;
  }
  function Ko(e) {
    const t = [
      0
    ];
    for (let n = 0; n < e.length; n += 1) e.charCodeAt(n) === 10 && t.push(n + 1);
    return (n) => {
      const r = Math.min(Math.max(0, n), e.length);
      let a = 0, o = t.length - 1;
      for (; a < o; ) {
        const s = a + o + 1 >> 1;
        (t[s] ?? 0) <= r ? a = s : o = s - 1;
      }
      return a;
    };
  }
  function pf(e, t) {
    return Ko(e)(t);
  }
  function mf(e) {
    if (!e) return 0;
    const t = "\0", n = ff(e, t), r = n.indexOf(t);
    return r < 0 ? 0 : pf(n, r);
  }
  function on(e, t) {
    try {
      return e({
        type: "doc",
        content: [
          t.toJSON()
        ]
      }).replace(/\n+$/, "");
    } catch {
      return t.textContent || "";
    }
  }
  function gf(e, t, n) {
    var _a2, _b;
    if (!t || !n || n.length === 0 || t.childCount !== e.childCount || n.length !== e.childCount) return false;
    for (let a = 0; a < e.childCount; a += 1) if (((_a2 = e.child(a)) == null ? void 0 : _a2.type.name) !== ((_b = t.child(a)) == null ? void 0 : _b.type.name)) return false;
    let r = 0;
    for (let a = 0; a < e.childCount; a += 1) if (e.child(a) !== t.child(a) && (r += 1, r > hf)) return false;
    return true;
  }
  function xf(e, t, n, r) {
    const a = [];
    let o = 0, s = 0;
    return e.forEach((c, u) => {
      const p = t.child(s), f = n[s], m = u + c.nodeSize;
      if (!f || !p) {
        const k = on(r, c), M = an(k);
        a.push({
          pos: u,
          to: m,
          line0: (f == null ? void 0 : f.line0) ?? 0,
          blockNewlines: M
        }), s += 1;
        return;
      }
      if (c.type.name === "noteCover") {
        a.push({
          pos: u,
          to: m,
          line0: 0,
          blockNewlines: 0
        }), s += 1;
        return;
      }
      if (c === p) {
        a.push({
          pos: u,
          to: m,
          line0: f.line0 + o,
          blockNewlines: f.blockNewlines
        }), s += 1;
        return;
      }
      const g = on(r, c), x = an(g), w = typeof f.blockNewlines == "number" ? f.blockNewlines : an(on(r, p));
      a.push({
        pos: u,
        to: m,
        line0: f.line0 + o,
        blockNewlines: x
      }), o += x - w, s += 1;
    }), a;
  }
  function bf(e, t, n) {
    const r = mf(n);
    let a = "";
    try {
      a = t(e.toJSON());
    } catch {
      a = "";
    }
    const o = Ko(a), s = [];
    let c = 0;
    return e.forEach((u, p) => {
      const f = p + u.nodeSize;
      if (u.type.name === "noteCover") {
        s.push({
          pos: p,
          to: f,
          line0: 0,
          blockNewlines: 0
        });
        return;
      }
      const m = on(t, u), g = an(m);
      let x = -1;
      if (m.length > 0 && a && (x = a.indexOf(m, c), x < 0)) {
        let k = c;
        for (; k < a.length && a.charCodeAt(k) === 10; ) k += 1;
        x = a.indexOf(m, k);
      }
      let w;
      if (x >= 0) w = r + o(x), c = x + Math.max(m.length, 1);
      else {
        for (; c < a.length && a.charCodeAt(c) === 10; ) c += 1;
        w = r + o(c), c = Math.min(a.length, c + Math.max(m.length, m ? 0 : 1));
      }
      s.push({
        pos: p,
        to: f,
        line0: w,
        blockNewlines: g
      });
    }), s;
  }
  function kf(e, t, n, r, a) {
    return gf(e, r, a) && r && a ? xf(e, r, a, t) : bf(e, t, n);
  }
  function wf(e) {
    return !e.enabled || !e.docChanged ? false : e.tipTapFocused;
  }
  function yf(e) {
    var _a2;
    const n = (_a2 = e.storage.markdown) == null ? void 0 : _a2.manager;
    return !n || typeof n.serialize != "function" ? null : (r) => n.serialize(r);
  }
  function Ja(e) {
    return e.map((t) => _s.Node(t.pos, t.to, {
      "data-line": String(t.line0)
    }));
  }
  const Cf = Fe.create({
    name: "haimSourceLine",
    addOptions() {
      return {
        getMetaPrefix: () => "",
        isEnabled: () => true
      };
    },
    addStorage() {
      return {
        lastDoc: null,
        lastEntries: []
      };
    },
    addDecorations() {
      const e = this.options.getMetaPrefix ?? (() => ""), t = this.options.isEnabled ?? (() => true), n = this.storage;
      return {
        update: "document",
        shouldUpdate: ({ editor: r, tr: a }) => {
          var _a2, _b;
          const o = t();
          return o ? wf({
            enabled: o,
            docChanged: a.docChanged,
            tipTapFocused: !!((_b = (_a2 = r.view) == null ? void 0 : _a2.hasFocus) == null ? void 0 : _b.call(_a2))
          }) ? false : a.docChanged : true;
        },
        create: ({ editor: r, state: a }) => {
          if (!t()) return n.lastDoc = null, n.lastEntries = [], [];
          const o = yf(r);
          if (!o) return [];
          if (n.lastDoc === a.doc && n.lastEntries.length > 0) return Ja(n.lastEntries);
          const s = e() || "", c = kf(a.doc, o, s, n.lastDoc, n.lastEntries);
          return n.lastDoc = a.doc, n.lastEntries = c, Ja(c);
        }
      };
    }
  });
  function Sf(e, t, n) {
    return new rr({
      find: e,
      handler: ({ state: r, range: a, match: o }) => {
        if (!n()) return null;
        let s = t, c = a.from;
        const u = a.to;
        if (o[1]) {
          const p = o[0].lastIndexOf(o[1]);
          s += o[0].slice(p + o[1].length), c += p;
          const f = c - u;
          f > 0 && (s = o[0].slice(p - f, p) + s, c = u);
        }
        r.tr.insertText(s, c, u);
      }
    });
  }
  const vf = [
    {
      find: /--$/,
      replace: "\u2014",
      ruleId: "emDash"
    },
    {
      find: /\.\.\.$/,
      replace: "\u2026",
      ruleId: "ellipsis"
    },
    {
      find: /(?:^|[\s{[(<'"\u2018\u201C])(")$/,
      replace: "\u201C",
      ruleId: "doubleQuotes"
    },
    {
      find: /"$/,
      replace: "\u201D",
      ruleId: "doubleQuotes"
    },
    {
      find: /(?:^|[\s{[(<'"\u2018\u201C])(')$/,
      replace: "\u2018",
      ruleId: "singleQuotes"
    },
    {
      find: /'$/,
      replace: "\u2019",
      ruleId: "singleQuotes"
    },
    {
      find: /<-$/,
      replace: "\u2190",
      ruleId: "leftArrow"
    },
    {
      find: /->$/,
      replace: "\u2192",
      ruleId: "rightArrow"
    },
    {
      find: /\(c\)$/,
      replace: "\xA9",
      ruleId: "copyright"
    },
    {
      find: /\(tm\)$/,
      replace: "\u2122",
      ruleId: "trademark"
    },
    {
      find: /\(sm\)$/,
      replace: "\u2120",
      ruleId: "servicemark"
    },
    {
      find: /\(r\)$/,
      replace: "\xAE",
      ruleId: "registeredTrademark"
    },
    {
      find: /(?:^|\s)(1\/2)\s$/,
      replace: "\xBD",
      ruleId: "oneHalf"
    },
    {
      find: /(?:^|\s)(1\/4)\s$/,
      replace: "\xBC",
      ruleId: "oneQuarter"
    },
    {
      find: /(?:^|\s)(3\/4)\s$/,
      replace: "\xBE",
      ruleId: "threeQuarters"
    },
    {
      find: /\+\/-$/,
      replace: "\xB1",
      ruleId: "plusMinus"
    },
    {
      find: /!=$/,
      replace: "\u2260",
      ruleId: "notEqual"
    },
    {
      find: /\d+\s?([*x])\s?\d+$/,
      replace: "\xD7",
      ruleId: "multiplication"
    },
    {
      find: /<<$/,
      replace: "\xAB",
      ruleId: "laquo"
    },
    {
      find: />>$/,
      replace: "\xBB",
      ruleId: "raquo"
    },
    {
      find: /\^2$/,
      replace: "\xB2",
      ruleId: "superscriptTwo"
    },
    {
      find: /\^3$/,
      replace: "\xB3",
      ruleId: "superscriptThree"
    }
  ], Mf = Fe.create({
    name: "haimTypography",
    addOptions() {
      return {
        initialRules: {
          ...io
        }
      };
    },
    addStorage() {
      return {
        rules: {
          ...this.options.initialRules
        }
      };
    },
    addCommands() {
      return {
        setHaimTypographyRules: (e) => () => (this.storage.rules = {
          ...e
        }, true)
      };
    },
    addInputRules() {
      return vf.map(({ find: e, replace: t, ruleId: n }) => Sf(e, t, () => !!this.storage.rules[n]));
    }
  });
  ah = function(e) {
    const t = (e == null ? void 0 : e.placeholder) ?? "\uB0B4\uC6A9\uC744 \uC785\uB825\uD558\uC138\uC694\u2026", r = ((e == null ? void 0 : e.profile) ?? "note") === "note", a = (e == null ? void 0 : e.getMetaPrefix) ?? (() => ""), o = (e == null ? void 0 : e.isSourceLineEnabled) ?? (() => true), s = (e == null ? void 0 : e.typographyRules) ?? io, u = [
      r ? sa.configure({
        code: false,
        heading: false,
        paragraph: false,
        codeBlock: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        listKeymap: false,
        link: false,
        trailingNode: false
      }) : sa.configure({
        code: false,
        heading: false,
        paragraph: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        listKeymap: false,
        link: false,
        trailingNode: false
      }),
      cf,
      Vu.configure({
        levels: [
          1,
          2,
          3,
          4,
          5,
          6
        ]
      }),
      uf,
      Zc,
      Cf.configure({
        getMetaPrefix: a,
        isEnabled: o
      }),
      Xc,
      Us.extend({
        parseHTML() {
          return [
            {
              tag: "img[src]:not([data-wiki-path])"
            }
          ];
        },
        addNodeView() {
          return ze(zc);
        }
      }).configure({
        inline: true,
        allowBase64: true
      }),
      Vs.configure({
        taskItem: false,
        taskList: false,
        orderedList: false
      }),
      nu,
      ou.configure({
        nested: true
      }),
      iu,
      Xs.configure({
        table: {
          resizable: r
        }
      }),
      Os,
      Ys.configure({
        types: [
          "heading",
          "paragraph"
        ]
      }),
      Qs.configure({
        multicolor: true
      }),
      ...r ? [
        lf
      ] : [],
      zs,
      Fs,
      Mf.configure({
        initialRules: s
      }),
      Gs.configure({
        placeholder: t,
        ...r ? {} : {
          showOnlyCurrent: false
        }
      }),
      Ks,
      Zs.configure({
        className: "haim-node-focused"
      }),
      Ws,
      qs,
      wd,
      yd,
      hu,
      xu,
      ku,
      bu,
      ...r ? [
        yu.configure({
          getMarkdown: (e == null ? void 0 : e.getNoteCoverMarkdown) ?? (e == null ? void 0 : e.getMetaPrefix) ?? (() => ""),
          getPresignedUrl: (e == null ? void 0 : e.getNoteCoverPresignedUrl) ?? null
        })
      ] : [],
      Ou,
      zu,
      xd,
      td,
      ad,
      fd,
      gd,
      ...r ? [
        Zu
      ] : []
    ];
    return r ? [
      ...u,
      Js,
      ri.configure({
        controls: true,
        nocookie: true
      }),
      ai.configure({
        persist: true
      }),
      ei,
      ti,
      cu,
      ni,
      oi.configure({
        injectCSS: true,
        visible: false
      }),
      si.configure({
        types: [
          "heading",
          "paragraph"
        ]
      }),
      ii.configure({
        getIndex: li
      }),
      du
    ] : u;
  };
  const Dt = /* @__PURE__ */ new WeakMap();
  jf = function(e) {
    if (!e) return "";
    const t = e.state.doc, n = Dt.get(e);
    if (n && n.doc === t) return n.markdown;
    const r = e, a = typeof r.getMarkdown == "function" ? r.getMarkdown() : "";
    return Dt.set(e, {
      doc: t,
      markdown: a
    }), a;
  };
  oh = function(e, t, n) {
    if (!e) return n("");
    const r = e.state.doc, a = Dt.get(e);
    if (a && a.doc === r && a.vaultPrefix === t && a.vaultMarkdown != null) return a.vaultMarkdown;
    const o = jf(e), s = n(o), c = Dt.get(e);
    return c && c.doc === r && (c.vaultPrefix = t, c.vaultMarkdown = s), s;
  };
  sh = function(e) {
    e && Dt.delete(e);
  };
});
export {
  gn as C,
  Hu as H,
  __tla,
  oh as a,
  $o as b,
  ah as c,
  vd as d,
  wr as e,
  Nd as f,
  jf as g,
  Ec as h,
  sh as i,
  ff as j,
  th as k,
  Ru as l,
  Yf as m,
  eh as n,
  Na as o,
  Du as p,
  Gf as q,
  Zf as r,
  rh as s,
  nh as t,
  To as u,
  Mo as v,
  Jf as w,
  Qf as x
};
