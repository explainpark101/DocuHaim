import { r as f, a as nn, j as r } from "./vendor-react-BPvvDyqO.js";
import { z as rn, b9 as ot, ba as In, db as on, dc as Oe, b7 as te, dd as sn, de as $n, df as an, dg as ln, p as cn, dh as Hn, di as zn, dj as On, dk as st, dl as Fn, dm as Wn, dn as Bn, dp as Un, A as Kn, dq as Tt, dr as Xn, ds as qn, af as Yn, ac as Ge, ab as Ve, ap as Gn, H as Ze, G as Vn, dt as Zn, du as Dt, dv as Jn, dw as Qn } from "./index-BERj-Ngp.js";
import { a2 as ze, T as ye, U as er, R as tr, X as nr, C as rr, a3 as Lt, a4 as Je, a5 as At, a6 as or, a7 as sr, a8 as ar, a9 as _t, aa as lr, ab as ir, ac as cr, ad as ur, ae as dr, a as fr } from "./vendor-lucide-BxR1KMEn.js";
import { H as hr, I as pr, J as gr, K as mr, M as It, B as xr, F as ie, L as he, S as br, t as wr, D as Ie, v as yr, N as vr, O as Cr, Q as kr, U as Sr, V as $t, w as Er, x as jr, y as Mr, z as Nr, A as Rr } from "./vendor-radix-DkkvgW7s.js";
import { H as Qe, T as Pr } from "./TableStyleTemplateEditor-C0pe1scQ.js";
import { r as Tr, a as Dr } from "./styleResolve-CNnpK7b1.js";
function Lr(e) {
  if (!e) return null;
  if (e.classList.contains("md-editor-preview")) return e;
  const l = e.querySelector("[data-export-pdf-pages]");
  return l instanceof Element ? l : e.querySelector(".md-editor-preview") ?? e.querySelector("#export-pdf-preview .md-editor-preview") ?? e.querySelector("[data-export-pdf-preview] .md-editor-preview") ?? e.querySelector(".ProseMirror") ?? (e.classList.contains("ProseMirror") ? e : null) ?? null;
}
function Ar(e, l, o) {
  const s = rn(e);
  if (!s.length) return null;
  const i = [...o.querySelectorAll("table")], a = i.indexOf(l);
  let c = a >= 0 ? s[a] : void 0;
  if (!c) {
    const p = i.filter((d) => d.getAttribute("data-haim-table") === "1").indexOf(l);
    p >= 0 && (c = s.filter((b) => b.meta != null)[p]);
  }
  return !c && s.length === 1 && (c = s[0]), c ?? null;
}
function _r(e, l) {
  const s = rn(e)[l.tableIndex];
  if (!s) return { markdown: e, updated: false };
  const i = Math.max(48, Math.round(l.widthPx)), a = Math.max(32, Math.round(l.heightPx)), u = { ...s.meta ?? ot(), width: "fit", boxWidth: `${i}px`, boxHeight: `${a}px` }, p = In(e, s, u, s.grid);
  return { markdown: p, updated: p !== e };
}
function Ir(e, l) {
  return [...l.querySelectorAll("table")].indexOf(e);
}
function $r(e, l) {
  const o = {};
  for (const [s, i] of Object.entries(e)) {
    const a = Oe(s);
    if (!a) continue;
    const c = a.r >= l ? a.r + 1 : a.r;
    o[te(c, a.c)] = i;
  }
  return o;
}
function Hr(e, l) {
  const o = {};
  for (const [s, i] of Object.entries(e)) {
    const a = Oe(s);
    if (!a) continue;
    const c = a.c >= l ? a.c + 1 : a.c;
    o[te(a.r, c)] = i;
  }
  return o;
}
function zr(e, l) {
  const o = {};
  for (const [s, i] of Object.entries(e)) {
    const a = Oe(s);
    if (!a || a.r === l) continue;
    const c = a.r > l ? a.r - 1 : a.r;
    o[te(c, a.c)] = i;
  }
  return o;
}
function Or(e, l) {
  const o = {};
  for (const [s, i] of Object.entries(e)) {
    const a = Oe(s);
    if (!a || a.c === l) continue;
    const c = a.c > l ? a.c - 1 : a.c;
    o[te(a.r, c)] = i;
  }
  return o;
}
function Fr(e, l) {
  return e.map((o) => o.r >= l ? { ...o, r: o.r + 1 } : o.r + o.rowspan > l ? { ...o, rowspan: o.rowspan + 1 } : o);
}
function Wr(e, l) {
  return e.map((o) => o.c >= l ? { ...o, c: o.c + 1 } : o.c + o.colspan > l ? { ...o, colspan: o.colspan + 1 } : o);
}
function ve(e) {
  return e.rowspan < 1 || e.colspan < 1 || e.rowspan === 1 && e.colspan === 1 ? null : e;
}
function Br(e, l) {
  const o = [];
  for (const s of e) {
    if (s.r > l) {
      const i = ve({ ...s, r: s.r - 1 });
      i && o.push(i);
      continue;
    }
    if (s.r === l) {
      if (s.rowspan <= 1) continue;
      const i = ve({ ...s, rowspan: s.rowspan - 1 });
      i && o.push(i);
      continue;
    }
    if (s.r < l && s.r + s.rowspan > l) {
      const i = ve({ ...s, rowspan: s.rowspan - 1 });
      i && o.push(i);
      continue;
    }
    o.push(s);
  }
  return o;
}
function Ur(e, l) {
  const o = [];
  for (const s of e) {
    if (s.c > l) {
      const i = ve({ ...s, c: s.c - 1 });
      i && o.push(i);
      continue;
    }
    if (s.c === l) {
      if (s.colspan <= 1) continue;
      const i = ve({ ...s, colspan: s.colspan - 1 });
      i && o.push(i);
      continue;
    }
    if (s.c < l && s.c + s.colspan > l) {
      const i = ve({ ...s, colspan: s.colspan - 1 });
      i && o.push(i);
      continue;
    }
    o.push(s);
  }
  return o;
}
function Kr(e, l, o) {
  const s = l.merges.filter((u) => u.r === o && u.rowspan > 1);
  if (s.length === 0) return { grid: e, meta: l };
  const i = e.rows.map((u) => [...u]), a = { ...l.cells }, c = o + 1;
  for (const u of s) {
    const p = i[o], d = i[c];
    if (!p || !d) continue;
    for (; d.length <= u.c; ) d.push("");
    for (; p.length <= u.c; ) p.push("");
    const b = p[u.c] ?? "";
    b && (d[u.c] = b, p[u.c] = "");
    const j = te(o, u.c), M = te(c, u.c), S = a[j];
    S && (a[M] = { ...S }, delete a[j]);
  }
  return { grid: { rows: i, aligns: [...e.aligns] }, meta: { ...l, cells: a } };
}
function Xr(e, l, o) {
  const s = l.merges.filter((c) => c.c === o && c.colspan > 1);
  if (s.length === 0) return { grid: e, meta: l };
  const i = e.rows.map((c) => [...c]), a = { ...l.cells };
  for (const c of s) {
    const u = i[c.r];
    if (!u) continue;
    for (; u.length <= c.c + 1; ) u.push("");
    const p = u[c.c] ?? "";
    p && (u[c.c + 1] = p, u[c.c] = "");
    const d = te(c.r, o), b = te(c.r, o + 1), j = a[d];
    j && (a[b] = { ...j }, delete a[d]);
  }
  return { grid: { rows: i, aligns: [...e.aligns] }, meta: { ...l, cells: a } };
}
function qr(e, l, o) {
  const s = Math.max(1, ...e.rows.map((b) => b.length), e.aligns.length, 1), i = e.rows.length, a = Math.max(0, Math.min(o, i)), c = Array.from({ length: s }, () => ""), u = [...e.rows.slice(0, a), c, ...e.rows.slice(a)];
  let p = l.headerRows, d = l.footerRows;
  return a < p ? p += 1 : d > 0 && a >= i - d && (d += 1), { grid: { rows: u, aligns: [...e.aligns] }, meta: (() => {
    var _a;
    const b = { ...l, headerRows: p, footerRows: d, merges: Fr(l.merges, a), cells: $r(l.cells, a) };
    if ((_a = l.rowHeights) == null ? void 0 : _a.length) {
      const j = on(l.rowHeights, a);
      j && (b.rowHeights = j);
    }
    return b;
  })() };
}
function Yr(e, l, o) {
  const s = Math.max(1, ...e.rows.map((u) => u.length), e.aligns.length, 1), i = Math.max(0, Math.min(o, s)), a = e.rows.map((u) => {
    const p = [...u];
    for (; p.length < s; ) p.push("");
    return p.splice(i, 0, ""), p;
  });
  a.length === 0 && a.push(Array.from({ length: s + 1 }, () => ""));
  const c = [...e.aligns];
  for (; c.length < s; ) c.push(null);
  return c.splice(i, 0, null), { grid: { rows: a, aligns: c }, meta: (() => {
    var _a;
    const u = { ...l, merges: Wr(l.merges, i), cells: Hr(l.cells, i) };
    if ((_a = l.colWidths) == null ? void 0 : _a.length) {
      const p = on(l.colWidths, i);
      p && (u.colWidths = p);
    }
    return u;
  })() };
}
function Gr(e, l, o) {
  var _a;
  const s = e.rows.length;
  if (s <= 1) return { grid: e, meta: l };
  if (o < 0 || o >= s) return { grid: e, meta: l };
  const i = Kr(e, l, o), a = [...i.grid.rows.slice(0, o), ...i.grid.rows.slice(o + 1)];
  let c = i.meta.headerRows, u = i.meta.footerRows;
  o < c ? c = Math.max(0, c - 1) : u > 0 && o >= s - u && (u = Math.max(0, u - 1));
  const p = a.length;
  c + u > p && (u = Math.max(0, p - c));
  const d = { ...i.meta, headerRows: c, footerRows: u, merges: Br(i.meta.merges, o), cells: zr(i.meta.cells, o) };
  if ((_a = i.meta.rowHeights) == null ? void 0 : _a.length) {
    const b = sn(i.meta.rowHeights, o);
    b ? d.rowHeights = b : delete d.rowHeights;
  }
  return { grid: { rows: a, aligns: [...i.grid.aligns] }, meta: d };
}
function Vr(e, l, o) {
  var _a;
  const s = Math.max(1, ...e.rows.map((p) => p.length), e.aligns.length, 1);
  if (s <= 1) return { grid: e, meta: l };
  if (o < 0 || o >= s) return { grid: e, meta: l };
  const i = Xr(e, l, o), a = i.grid.rows.map((p) => {
    const d = [...p];
    for (; d.length < s; ) d.push("");
    return d.splice(o, 1), d;
  }), c = [...i.grid.aligns];
  for (; c.length < s; ) c.push(null);
  c.splice(o, 1);
  const u = { ...i.meta, merges: Ur(i.meta.merges, o), cells: Or(i.meta.cells, o) };
  if ((_a = i.meta.colWidths) == null ? void 0 : _a.length) {
    const p = sn(i.meta.colWidths, o);
    p ? u.colWidths = p : delete u.colWidths;
  }
  return { grid: { rows: a, aligns: c }, meta: u };
}
function Zr(e, l, o) {
  const s = [...new Set(o.filter((a) => Number.isInteger(a) && a >= 0))].sort((a, c) => c - a);
  let i = { grid: e, meta: l };
  for (const a of s) {
    if (i.grid.rows.length <= 1) break;
    i = Gr(i.grid, i.meta, a);
  }
  return i;
}
function Jr(e, l, o) {
  const s = [...new Set(o.filter((a) => Number.isInteger(a) && a >= 0))].sort((a, c) => c - a);
  let i = { grid: e, meta: l };
  for (const a of s) {
    if (Math.max(1, ...i.grid.rows.map((u) => u.length), i.grid.aligns.length, 1) <= 1) break;
    i = Vr(i.grid, i.meta, a);
  }
  return i;
}
const Qr = ".export-pdf-cover-stack", Ht = ".export-pdf-overlay-portal";
function lt(e) {
  if (!e || typeof window > "u") return 1;
  let l = 1, o = e;
  for (; o; ) {
    const s = window.getComputedStyle(o).zoom;
    if (s && s !== "normal") {
      const i = Number.parseFloat(s);
      Number.isFinite(i) && i > 0 && (l *= i);
    }
    o = o.parentElement;
  }
  return l;
}
function zt(e, l) {
  const o = l > 0 ? l : 1;
  return e / o;
}
function Ot(e, l) {
  const o = l > 0 ? l : 1;
  return e / o;
}
function at(e, l, o) {
  if (l < 1) return true;
  const s = l * (o > 0 ? o : 1);
  return Math.abs(e - s) <= Math.abs(e - l);
}
function eo(e) {
  return e.closest(Qr);
}
function to(e) {
  if (!e) return null;
  const l = e instanceof Element ? e.querySelector(Ht) : null;
  return l instanceof HTMLElement ? l : e instanceof HTMLElement && e.matches(Ht) ? e : null;
}
function no(e, l) {
  const o = lt(e), s = o > 0 ? o : 1, i = e.getBoundingClientRect(), a = l.getBoundingClientRect(), c = e.offsetWidth, u = e.offsetHeight;
  return at(i.width, c, o) ? { left: (i.left - a.left) / s, top: (i.top - a.top) / s, width: c, height: u } : { left: i.left - a.left, top: i.top - a.top, width: c, height: u };
}
function ro(e) {
  const l = lt(e), o = e.getBoundingClientRect(), s = e.offsetWidth, i = e.offsetHeight, a = at(o.width, s, l) ? zt(o.width, l) : s, c = at(o.height, i, l) ? zt(o.height, l) : i;
  return { width: Math.max(1, Math.round(a)), height: Math.max(1, Math.round(c)) };
}
function oo(e) {
  if (e instanceof HTMLElement) {
    const o = eo(e);
    if (o) return { ...no(e, o), positioning: "zoom-root-absolute" };
  }
  const l = e.getBoundingClientRect();
  return { left: l.left, top: l.top, width: l.width, height: l.height, positioning: "viewport-fixed" };
}
function so(e, l) {
  var _a, _b;
  let o = 0, s = false, i = null;
  const a = (d) => {
    i && d && i.left === d.left && i.top === d.top && i.width === d.width && i.height === d.height && i.positioning === d.positioning || (i = d, l(d));
  }, c = () => {
    if (s) return;
    const d = e();
    if (!(d == null ? void 0 : d.isConnected)) {
      a(null);
      return;
    }
    const b = oo(d);
    if (b.width < 1 || b.height < 1) {
      a(null);
      return;
    }
    a(b);
  }, u = () => {
    s || (c(), o = requestAnimationFrame(u));
  }, p = () => {
    s || c();
  };
  return o = requestAnimationFrame(u), window.addEventListener("scroll", p, true), window.addEventListener("resize", p), (_a = window.visualViewport) == null ? void 0 : _a.addEventListener("scroll", p), (_b = window.visualViewport) == null ? void 0 : _b.addEventListener("resize", p), () => {
    var _a2, _b2;
    s = true, cancelAnimationFrame(o), window.removeEventListener("scroll", p, true), window.removeEventListener("resize", p), (_a2 = window.visualViewport) == null ? void 0 : _a2.removeEventListener("scroll", p), (_b2 = window.visualViewport) == null ? void 0 : _b2.removeEventListener("resize", p);
  };
}
const ao = ["nw", "ne", "sw", "se"], lo = { nw: { left: 0, top: 0, cursor: "nwse-resize", transform: "translate(-50%, -50%)" }, ne: { left: "100%", top: 0, cursor: "nesw-resize", transform: "translate(-50%, -50%)" }, sw: { left: 0, top: "100%", cursor: "nesw-resize", transform: "translate(-50%, -50%)" }, se: { left: "100%", top: "100%", cursor: "nwse-resize", transform: "translate(-50%, -50%)" } };
function io(e) {
  return Lr(e);
}
function qo({ containerRef: e, getMarkdown: l, setMarkdown: o, enabled: s = true }) {
  const [i, a] = f.useState(null), [c, u] = f.useState(null), p = f.useRef(null), d = f.useRef(false);
  p.current = i;
  const b = f.useCallback(() => {
    a(null), u(null), p.current = null;
  }, []);
  f.useEffect(() => {
    s || b();
  }, [b, s]), f.useEffect(() => {
    if (!(i == null ? void 0 : i.table)) {
      u(null);
      return;
    }
    const y = i.table;
    return so(() => y.isConnected ? y : null, (k) => {
      if (!k) {
        b();
        return;
      }
      u(k);
    });
  }, [i, b]), f.useEffect(() => {
    if (!s) return;
    const y = e.current;
    if (!y) return;
    const k = (D) => {
      var _a, _b, _c, _d;
      if (d.current) return;
      const R = D.target;
      if (!R || ((_a = R.closest) == null ? void 0 : _a.call(R, "[data-haim-table-resize-handle]")) || ((_b = R.closest) == null ? void 0 : _b.call(R, "[data-transform-handle]"))) return;
      const B = io(y);
      if (!B) return;
      if (!B.contains(R)) {
        b();
        return;
      }
      const I = (_c = R.closest) == null ? void 0 : _c.call(R, "table");
      if (!I || !B.contains(I)) {
        b();
        return;
      }
      if ((_d = R.closest) == null ? void 0 : _d.call(R, "a, button, input, textarea, select")) return;
      const $ = Ir(I, B);
      if ($ < 0) return;
      const E = ro(I), A = { table: I, tableIndex: $, widthPx: Math.max(48, E.width), heightPx: Math.max(32, E.height) };
      p.current = A, a(A);
    };
    return y.addEventListener("pointerdown", k, true), () => y.removeEventListener("pointerdown", k, true);
  }, [b, e, s]);
  const j = f.useCallback((y, k) => {
    y.preventDefault(), y.stopPropagation();
    const D = p.current;
    if (!(D == null ? void 0 : D.table)) return;
    d.current = true;
    const R = y.clientX, B = y.clientY, I = D.widthPx, $ = D.heightPx, E = $ > 0 ? I / $ : 1, A = y.pointerType === "touch";
    let w = false;
    const _ = (O) => {
      const P = lt(D.table), F = Ot(O.clientX - R, P), V = Ot(O.clientY - B, P);
      (Math.abs(F) > 1 || Math.abs(V) > 1) && (w = true);
      let T = I, z = $;
      if (k.includes("e") && (T = I + F), k.includes("w") && (T = I - F), k.includes("s") && (z = $ + V), k.includes("n") && (z = $ - V), T = Math.max(48, T), z = Math.max(32, z), A || O.shiftKey) {
        const se = Math.abs((T - I) / Math.max(1, I)), N = Math.abs((z - $) / Math.max(1, $));
        se >= N ? z = Math.max(32, T / Math.max(1e-4, E)) : T = Math.max(48, z * E);
      }
      T = Math.max(48, Math.round(T)), z = Math.max(32, Math.round(z)), $n(D.table, T, z);
      const K = { ...D, widthPx: T, heightPx: z };
      p.current = K, a(K);
    }, re = () => {
      document.removeEventListener("pointermove", _, true), document.removeEventListener("pointerup", re, true), document.removeEventListener("pointercancel", re, true), d.current = false;
      const O = p.current;
      if (!O || !w || O.widthPx === I && O.heightPx === $) return;
      const P = _r(l(), { tableIndex: O.tableIndex, widthPx: O.widthPx, heightPx: O.heightPx });
      P.updated && o(P.markdown);
    };
    document.addEventListener("pointermove", _, true), document.addEventListener("pointerup", re, true), document.addEventListener("pointercancel", re, true);
  }, [l, o]);
  if (!s || !i || !c || typeof document > "u") return null;
  const M = c.positioning === "zoom-root-absolute" ? to(e.current) : null, S = !!M;
  return nn.createPortal(r.jsx("div", { className: `pointer-events-none z-100040 border-2 border-blue-500 print:hidden ${S ? "absolute" : "fixed"}`, style: { left: c.left, top: c.top, width: c.width, height: c.height }, "data-haim-table-resize-overlay": "", children: ao.map((y) => r.jsx("button", { type: "button", "aria-label": `\uD45C \uD06C\uAE30 \uC870\uC808 ${y}`, "data-haim-table-resize-handle": y, className: "pointer-events-auto absolute h-3.5 w-3.5 rounded-sm border-2 border-blue-500 bg-white shadow-sm dark:bg-odp-surface", style: lo[y], onPointerDown: (k) => j(k, y) }, y)) }), S ? M : document.body);
}
const co = "z-100050 min-w-[168px] overflow-hidden rounded-lg border border-gray-200 bg-white p-1 shadow-lg dark:border-odp-borderStrong dark:bg-odp-bgSoft", Ft = "flex cursor-pointer select-none items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-800 outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[highlighted]:bg-gray-100 dark:text-odp-fg dark:data-[highlighted]:bg-odp-surface", Wt = "flex cursor-pointer select-none items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[highlighted]:bg-red-50 dark:text-red-400 dark:data-[highlighted]:bg-red-950/40", $e = "h-3.5 w-3.5 shrink-0";
function Yo({ containerRef: e, getMarkdown: l, setMarkdown: o, onEditTable: s, onEditFailed: i, findPreviewRoot: a, mobileMenuTitle: c = "\uBBF8\uB9AC\uBCF4\uAE30 \uD45C", mobileMenuSubtitle: u = "\uB9C8\uD06C\uB2E4\uC6B4 \uD14C\uC774\uBE14" }) {
  const p = an(), [d, b] = f.useState(false), [j, M] = f.useState(null), [S, y] = f.useState(null), k = f.useRef(null);
  k.current = j;
  const D = f.useCallback((w) => {
    M(w), b(true);
  }, []);
  f.useEffect(() => {
    const w = e.current;
    if (!w) return;
    const _ = () => {
      const N = e.current;
      return N ? a ? a(N) : N.querySelector(".md-editor-preview") : null;
    }, re = (N) => {
      var _a, _b, _c, _d, _e, _f;
      if ((_b = (_a = N.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, "[data-haim-table-resize-handle], [data-haim-table-resize-overlay]")) return;
      const H = _(), W = ((_d = (_c = N.target) == null ? void 0 : _c.closest) == null ? void 0 : _d.call(_c, 'table[data-haim-table="1"]')) ?? ((_f = (_e = N.target) == null ? void 0 : _e.closest) == null ? void 0 : _f.call(_e, "table"));
      !(W instanceof HTMLTableElement) || !(H == null ? void 0 : H.contains(W)) || W.getAttribute("data-haim-table") === "1" && (N.preventDefault(), N.stopPropagation(), D({ table: W, previewRoot: H, x: N.clientX, y: N.clientY }));
    };
    let O = null, P = null, F = false, V = null;
    const T = () => {
      O && clearTimeout(O), O = null, P = null, V = null;
    }, z = (N) => {
      var _a, _b;
      if (N.pointerType === "mouse") return;
      const H = _();
      if (!H) return;
      const W = (_b = (_a = N.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, 'table[data-haim-table="1"]');
      !(W instanceof HTMLTableElement) || !H.contains(W) || (T(), F = false, V = W, P = { x: N.clientX, y: N.clientY }, O = setTimeout(() => {
        F = true, Hn();
        const ae = _();
        V && ae && D({ table: V, previewRoot: ae, x: (P == null ? void 0 : P.x) ?? N.clientX, y: (P == null ? void 0 : P.y) ?? N.clientY });
      }, zn));
    }, ne = (N) => {
      if (!P) return;
      const H = N.clientX - P.x, W = N.clientY - P.y;
      H * H + W * W > 100 && T();
    }, K = (N) => {
      F && (N.preventDefault(), N.stopPropagation()), T(), F = false;
    }, se = (N) => {
      var _a, _b;
      const H = _(), W = (_b = (_a = N.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, "table");
      W && (H == null ? void 0 : H.contains(W)) && window.matchMedia("(pointer: coarse)").matches && N.preventDefault();
    };
    return w.addEventListener("contextmenu", re, true), w.addEventListener("pointerdown", z), w.addEventListener("pointermove", ne), w.addEventListener("pointerup", K), w.addEventListener("pointercancel", K), w.addEventListener("contextmenu", se, true), () => {
      T(), w.removeEventListener("contextmenu", re, true), w.removeEventListener("pointerdown", z), w.removeEventListener("pointermove", ne), w.removeEventListener("pointerup", K), w.removeEventListener("pointercancel", K), w.removeEventListener("contextmenu", se, true);
    };
  }, [e, a, D]);
  const R = () => {
    const w = k.current;
    if (!w) return;
    s(w.table, w.previewRoot) || (i == null ? void 0 : i());
  }, B = () => {
    const w = k.current;
    if (!w) return;
    const _ = Ar(l(), w.table, w.previewRoot);
    if (!_) {
      i == null ? void 0 : i();
      return;
    }
    y(_);
  }, I = () => {
    if (!S) return;
    const w = Fn(l(), S);
    o(w), y(null);
  }, $ = j ?? { x: 0, y: 0 }, E = () => {
    b(false), M(null);
  }, A = r.jsxs(r.Fragment, { children: [r.jsxs("button", { type: "button", className: p ? On : Ft, onClick: () => {
    R(), E();
  }, children: [r.jsx(ze, { className: $e, "aria-hidden": true }), "\uD45C \uD3B8\uC9D1\uAE30"] }), r.jsxs("button", { type: "button", className: p ? st : Wt, onClick: () => {
    B(), E();
  }, children: [r.jsx(ye, { className: $e, "aria-hidden": true }), "\uD45C \uC0AD\uC81C"] })] });
  return r.jsxs(r.Fragment, { children: [p ? r.jsx(ln, { open: d, onOpenChange: (w) => {
    b(w), w || M(null);
  }, title: c, subtitle: u, children: A }) : r.jsxs(hr, { open: d, onOpenChange: (w) => {
    b(w), w || M(null);
  }, modal: true, children: [r.jsx(pr, { asChild: true, children: r.jsx("button", { type: "button", "aria-hidden": true, tabIndex: -1, className: "pointer-events-none fixed h-px w-px opacity-0", style: { left: $.x, top: $.y } }) }), r.jsx(gr, { children: r.jsxs(mr, { className: co, side: "bottom", align: "start", sideOffset: 2, collisionPadding: 12, onCloseAutoFocus: (w) => w.preventDefault(), children: [r.jsxs(It, { className: Ft, onSelect: R, children: [r.jsx(ze, { className: $e, "aria-hidden": true }), "\uD45C \uD3B8\uC9D1\uAE30"] }), r.jsxs(It, { className: Wt, onSelect: B, children: [r.jsx(ye, { className: $e, "aria-hidden": true }), "\uD45C \uC0AD\uC81C"] })] }) })] }), r.jsx(cn, { isOpen: S !== null, variant: "danger", title: "\uD45C \uC0AD\uC81C", message: "\uC774 \uD45C\uB97C \uB9C8\uD06C\uB2E4\uC6B4\uC5D0\uC11C \uC0AD\uC81C\uD560\uAE4C\uC694?", confirmLabel: "\uC0AD\uC81C", cancelLabel: "\uCDE8\uC18C", onConfirm: I, onCancel: () => y(null) })] });
}
const Bt = 80, uo = 350;
function Ut(e) {
  return JSON.stringify(e);
}
function Kt(e) {
  try {
    const l = JSON.parse(e);
    return !l || typeof l != "object" || !l.meta || typeof l.meta != "object" || !l.grid || !Array.isArray(l.grid.rows) ? null : l;
  } catch {
    return null;
  }
}
function fo(e) {
  return !Array.isArray(e) || e.length === 0 ? [] : e.length <= Bt ? e : e.slice(e.length - Bt);
}
function ho(e, l, o) {
  const s = Array.isArray(e) && e.length > 0 ? e : [];
  if (s.length === 0) return { stack: [o], index: 0, changed: true };
  const i = Math.max(0, Math.min(l, s.length - 1));
  if (s[i] === o) return { stack: s, index: i, changed: false };
  const a = s.slice(0, i + 1);
  a.push(o);
  const c = fo(a);
  return { stack: c, index: c.length - 1, changed: true };
}
function po({ enabled: e, historyKey: l, meta: o, grid: s, applySnapshot: i }) {
  const a = f.useRef([]), c = f.useRef(0), u = f.useRef(false), p = f.useRef(false), d = f.useRef(null), b = f.useRef(null), j = f.useRef(i);
  j.current = i;
  const [M, S] = f.useState(0), y = f.useCallback(() => S((w) => w + 1), []), k = f.useCallback(() => {
    d.current && (clearTimeout(d.current), d.current = null);
  }, []), D = f.useCallback(() => Ut({ meta: o, grid: s }), [s, o]), R = f.useCallback(() => {
    k();
    const w = b.current;
    if (w == null) return;
    b.current = null;
    const _ = ho(a.current, c.current, w);
    _.changed && (a.current = _.stack, c.current = _.index, y());
  }, [y, k]);
  f.useEffect(() => {
    if (!e) {
      k(), b.current = null, a.current = [], c.current = 0, p.current = false, y();
      return;
    }
    if (l <= 0) return;
    k(), b.current = null;
    const w = Ut({ meta: o, grid: s });
    a.current = [w], c.current = 0, p.current = true, y();
  }, [e, l, y, k]), f.useEffect(() => {
    if (!e || !p.current || u.current) return;
    const w = D();
    if (a.current[c.current] !== w) return b.current = w, k(), d.current = setTimeout(() => {
      d.current = null, R();
    }, uo), () => {
      k();
    };
  }, [k, D, e, R, s, o]);
  const B = f.useCallback(() => {
    !e || !p.current || u.current || (b.current = D(), R());
  }, [D, e, R]), I = f.useCallback(() => {
    if (R(), c.current <= 0) return false;
    c.current -= 1;
    const w = a.current[c.current], _ = w ? Kt(w) : null;
    return _ ? (u.current = true, j.current(_), y(), requestAnimationFrame(() => {
      u.current = false;
    }), true) : false;
  }, [y, R]), $ = f.useCallback(() => {
    if (R(), c.current >= a.current.length - 1) return false;
    c.current += 1;
    const w = a.current[c.current], _ = w ? Kt(w) : null;
    return _ ? (u.current = true, j.current(_), y(), requestAnimationFrame(() => {
      u.current = false;
    }), true) : false;
  }, [y, R]), E = e && p.current && c.current > 0, A = e && p.current && c.current < a.current.length - 1;
  return { undo: I, redo: $, canUndo: E, canRedo: A, recordNow: B, flushPendingRecord: R };
}
const go = ["thead", "tbody", "tfoot"], et = 10, Xt = 36, qt = 44, Ce = 4, He = 14, mo = "h-3.5 w-3.5 shrink-0", L = "h-3 w-3 shrink-0", tt = "__none__", xo = (e) => ["relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-blue-400", e ? "border-blue-500 bg-blue-500 shadow-sm dark:border-blue-500 dark:bg-blue-500" : "border-transparent bg-gray-300 dark:border-odp-borderStrong dark:bg-odp-borderStrong"].join(" "), bo = "block h-4 w-4 translate-x-0.5 rounded-full bg-white shadow transition-transform will-change-transform data-[state=checked]:translate-x-[1.125rem]", Yt = 288, un = 200, wo = 480, yo = 380, vo = 560, Gt = 16, Ne = 6, Co = [{ value: "full", label: "\uD398\uC774\uC9C0 \uC804\uCCB4 (full)" }, { value: "fit", label: "\uB0B4\uC6A9\uB9CC\uD07C (fit)" }], ko = [{ value: "left", label: "\uC67C\uCABD" }, { value: "right", label: "\uC624\uB978\uCABD" }], So = "pointer-events-none z-100050 max-w-[240px] rounded-md border border-gray-200 bg-white px-2 py-1 text-[11px] leading-snug text-gray-800 shadow-md dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fgStrong", Eo = "z-100050 min-w-[168px] overflow-hidden rounded-lg border border-gray-200 bg-white p-1 shadow-lg dark:border-odp-borderStrong dark:bg-odp-bgSoft", Vt = "flex cursor-pointer select-none items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-40 data-[highlighted]:bg-red-50 dark:text-red-400 dark:data-[highlighted]:bg-red-950/40", dn = typeof navigator < "u" && (/Mac|iPhone|iPad|iPod/i.test(navigator.platform) || /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent ?? "")), ge = dn ? "\u2318" : "Ctrl", jo = `${ge}+E`, Mo = `${ge}+Shift+E`, No = `${ge}+Shift+>`, Ro = `${ge}+Shift+<`, nt = `${ge}+Z`, rt = dn ? `${ge}+Shift+Z` : `${ge}+Y`, Po = 14;
function To(e, l, o = Po) {
  const s = (e || "").trim(), i = /^(\d+(?:\.\d+)?)(px|%|em|rem|pt)?$/i.exec(s), a = ((i == null ? void 0 : i[2]) || "px").toLowerCase(), c = i ? Number(i[1]) : o, u = a === "em" || a === "rem" ? 0.1 : 1, p = a === "em" || a === "rem" ? 0.5 : a === "%" ? 50 : 8;
  let d = (Number.isFinite(c) ? c : o) + l * u;
  return d = Math.max(p, d), a === "em" || a === "rem" ? d = Math.round(d * 10) / 10 : d = Math.round(d), `${d}${a}`;
}
function pe({ icon: e, children: l }) {
  return r.jsxs("span", { className: "inline-flex items-center gap-1", children: [r.jsx("span", { className: "inline-flex shrink-0 text-gray-400 dark:text-odp-muted", "aria-hidden": true, children: e }), l] });
}
function we(e) {
  return Math.min(wo, Math.max(un, Math.round(e)));
}
function Zt({ onDelta: e, ariaLabel: l }) {
  const o = f.useRef(0);
  return r.jsx("div", { role: "separator", "aria-orientation": "vertical", "aria-label": l, className: "group relative hidden w-1.5 shrink-0 cursor-col-resize touch-none select-none landscape:flex", onPointerDown: (s) => {
    s.preventDefault(), s.stopPropagation(), s.currentTarget.setPointerCapture(s.pointerId), o.current = s.clientX;
  }, onPointerMove: (s) => {
    if (!s.currentTarget.hasPointerCapture(s.pointerId)) return;
    const i = s.clientX - o.current;
    o.current = s.clientX, i !== 0 && e(i);
  }, onPointerUp: (s) => {
    s.currentTarget.hasPointerCapture(s.pointerId) && s.currentTarget.releasePointerCapture(s.pointerId);
  }, onPointerCancel: (s) => {
    s.currentTarget.hasPointerCapture(s.pointerId) && s.currentTarget.releasePointerCapture(s.pointerId);
  }, children: r.jsx("span", { className: "absolute inset-y-2 left-1/2 w-px -translate-x-1/2 rounded-full bg-gray-300 transition-colors group-hover:bg-blue-400 group-active:bg-blue-500 dark:bg-odp-borderStrong dark:group-hover:bg-blue-400", "aria-hidden": true }) });
}
function Do(e, l) {
  return e === 0 ? "\uB354\uBE14\uD074\uB9AD: \uB9E8 \uC704\uC5D0 \uD589 \uCD94\uAC00" : e === l ? "\uB354\uBE14\uD074\uB9AD: \uB9E8 \uC544\uB798\uC5D0 \uD589 \uCD94\uAC00" : `\uB354\uBE14\uD074\uB9AD: ${e}\uD589 \uC704\uC5D0 \uD589 \uCD94\uAC00`;
}
function Lo(e, l) {
  return e === 0 ? "\uB354\uBE14\uD074\uB9AD: \uB9E8 \uC55E\uC5D0 \uC5F4 \uCD94\uAC00" : e === l ? "\uB354\uBE14\uD074\uB9AD: \uB9E8 \uB4A4\uC5D0 \uC5F4 \uCD94\uAC00" : `\uB354\uBE14\uD074\uB9AD: ${e}\uC5F4 \uC55E\uC5D0 \uC5F4 \uCD94\uAC00`;
}
function Jt(e) {
  return e === "row" ? "\uB4DC\uB798\uADF8: \uD589 \uB192\uC774 \uC870\uC808" : "\uB4DC\uB798\uADF8: \uC5F4 \uB108\uBE44 \uC870\uC808";
}
function Qt(e, l, o, s, i, a) {
  const c = s.left - i.left, u = l - i.top, p = s.width, d = Math.min(Math.max(o - i.left, c), c + p);
  return { kind: "row", index: e, x: d, y: u, edge: { left: c, top: u - Ce / 2, width: p, height: Ce }, ghost: { left: c, top: u - Xt / 2, width: p, height: Xt }, label: Do(e, a) };
}
function en(e, l, o, s, i, a) {
  const c = s.top - i.top, u = l - i.left, p = s.height, d = Math.min(Math.max(o - i.top, c), c + p);
  return { kind: "col", index: e, x: u, y: d, edge: { left: u - Ce / 2, top: c, width: Ce, height: p }, ghost: { left: u - qt / 2, top: c, width: qt, height: p }, label: Lo(e, a) };
}
function Ao({ tip: e, onDoubleClick: l, style: o }) {
  return r.jsxs(Er, { open: true, children: [r.jsx(jr, { asChild: true, children: r.jsx("button", { type: "button", "aria-label": e, style: o, onClick: (s) => {
    s.preventDefault(), s.stopPropagation();
  }, onDoubleClick: (s) => {
    s.preventDefault(), s.stopPropagation(), l();
  }, onMouseDown: (s) => {
    s.preventDefault(), s.stopPropagation();
  }, onPointerDown: (s) => {
    s.preventDefault(), s.stopPropagation();
  }, "data-haim-edge-add": "", className: "haim-table-insert-btn pointer-events-auto absolute z-30 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blue-400/80 bg-white text-blue-600 shadow-sm hover:bg-blue-50 dark:border-blue-400/70 dark:bg-odp-surface dark:text-blue-300 dark:hover:bg-blue-950/60", children: r.jsx(fr, { className: "h-3 w-3", "aria-hidden": true }) }) }), r.jsx(Mr, { children: r.jsxs(Nr, { className: So, side: "top", sideOffset: 8, children: [e, r.jsx(Rr, { className: "fill-white dark:fill-odp-surface" })] }) })] });
}
function _o({ insert: e, tip: l, allowResize: o, onDoubleClickInsert: s, onResizePointerDown: i }) {
  const a = e.kind === "row", c = a ? { left: e.edge.left, top: e.edge.top + Ce / 2 - He / 2, width: e.edge.width, height: He } : { left: e.edge.left + Ce / 2 - He / 2, top: e.edge.top, width: He, height: e.edge.height };
  return r.jsx("div", { role: "presentation", title: l, "data-haim-edge-hit": "", className: `pointer-events-auto absolute z-[25] ${o ? a ? "cursor-row-resize" : "cursor-col-resize" : "cursor-pointer"}`, style: { left: c.left, top: c.top, width: c.width, height: c.height }, onMouseDown: (u) => {
    u.preventDefault(), u.stopPropagation();
  }, onPointerDown: (u) => {
    if (u.preventDefault(), u.stopPropagation(), u.button !== 0 || u.detail >= 2 || !o) return;
    const p = u.clientX, d = u.clientY, b = u;
    let j = false;
    const M = () => {
      document.removeEventListener("pointermove", S, true), document.removeEventListener("pointerup", y, true), document.removeEventListener("pointercancel", y, true);
    }, S = (k) => {
      j || Math.abs(k.clientX - p) < 3 && Math.abs(k.clientY - d) < 3 || (j = true, M(), i(b));
    }, y = () => {
      M();
    };
    document.addEventListener("pointermove", S, true), document.addEventListener("pointerup", y, true), document.addEventListener("pointercancel", y, true);
  }, onDoubleClick: (u) => {
    u.preventDefault(), u.stopPropagation(), s();
  } });
}
function Io({ insert: e }) {
  const l = `${e.kind}-${e.index}`;
  return r.jsxs("div", { "data-haim-insert-preview": "", className: "contents", children: [r.jsx("div", { "aria-hidden": true, className: `pointer-events-none absolute z-10 rounded-sm border border-transparent bg-blue-400/[0.04] dark:bg-blue-400/[0.06] ${e.kind === "row" ? "haim-table-insert-ghost-row" : "haim-table-insert-ghost-col"}`, style: { left: e.ghost.left, top: e.ghost.top, width: e.ghost.width, height: e.ghost.height } }, `ghost-${l}`), r.jsx("div", { "aria-hidden": true, className: "haim-table-insert-glow pointer-events-none absolute z-[11] rounded-full", style: { left: e.edge.left, top: e.edge.top, width: e.edge.width, height: e.edge.height } }, `glow-${l}`)] });
}
function $o({ kind: e, indices: l, table: o, wrap: s, colCount: i }) {
  const [a, c] = f.useState([]);
  return f.useEffect(() => {
    if (!o || !s || !l.length) {
      c([]);
      return;
    }
    const u = () => {
      const p = s.getBoundingClientRect(), d = o.getBoundingClientRect(), b = [];
      if (e === "row") for (const j of l) {
        const M = o.rows[j];
        if (!M) continue;
        const S = M.getBoundingClientRect();
        b.push({ left: d.left - p.left, top: S.top - p.top, width: d.width, height: Math.max(1, S.height) });
      }
      else {
        const j = fn(o, i);
        for (const M of l) {
          const S = j[M], y = j[M + 1];
          S == null || y == null || b.push({ left: S - p.left, top: d.top - p.top, width: Math.max(1, y - S), height: d.height });
        }
      }
      c(b);
    };
    return u(), window.addEventListener("resize", u), () => window.removeEventListener("resize", u);
  }, [i, l, e, o, s]), a.length ? r.jsx("div", { "data-haim-delete-preview": "", className: "pointer-events-none absolute inset-0 z-20", "aria-hidden": true, children: a.map((u, p) => r.jsx("div", { className: "absolute rounded-sm bg-red-500/25 ring-1 ring-inset ring-red-500/50 dark:bg-red-500/30 dark:ring-red-400/40", style: { left: u.left, top: u.top, width: u.width, height: u.height } }, `${e}-${l[p] ?? p}`)) }) : null;
}
function Ho(e) {
  const l = [...e.rows];
  if (!l.length) return [];
  const o = [];
  for (let s = 0; s < l.length; s += 1) o.push(l[s].getBoundingClientRect().top);
  return o.push(l[l.length - 1].getBoundingClientRect().bottom), o;
}
function fn(e, l) {
  const o = e.getBoundingClientRect(), s = [];
  for (let c = 0; c < l; c += 1) {
    const u = e.querySelectorAll(`[data-edit-c="${c}"]`);
    let p = null;
    u.forEach((d) => {
      const b = d.getBoundingClientRect();
      (p == null || b.left < p) && (p = b.left);
    }), p != null ? s.push(p) : s.push(o.left + o.width * c / Math.max(l, 1));
  }
  let i = o.right;
  return e.querySelectorAll(`[data-edit-c="${l - 1}"]`).forEach((c) => {
    const u = c.getBoundingClientRect();
    u.right > i && (i = u.right);
  }), s.push(i), s;
}
function zo(e, l, o) {
  var _a, _b;
  if (!o.length || typeof document > "u") return null;
  const i = (_b = (_a = document.elementFromPoint(e, l)) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, "td[data-edit-r][data-edit-c]");
  if (!i) return null;
  const a = Number(i.getAttribute("data-edit-r")), c = Number(i.getAttribute("data-edit-c"));
  return !Number.isInteger(a) || !Number.isInteger(c) ? null : Qn(o, a, c);
}
function tn(e, l, o) {
  return e === "col" ? o.colspan > 1 && o.c < l && l < o.c + o.colspan : o.rowspan > 1 && o.r < l && l < o.r + o.rowspan;
}
function Re(e, l, o, s, i, a, c) {
  const u = e.getBoundingClientRect(), p = l.getBoundingClientRect(), d = et + 2;
  if (o < u.left - d || o > u.right + d || s < u.top - d || s > u.bottom + d) return null;
  const b = Ho(e), j = fn(e, a), M = zo(o, s, c);
  let S = null;
  for (let k = 0; k < b.length; k += 1) {
    if (M && tn("row", k, M)) continue;
    const D = b[k], R = Math.abs(s - D);
    R <= et && o >= u.left - d && o <= u.right + d && (!S || R < S.dist) && (S = { index: k, dist: R, y: D });
  }
  let y = null;
  for (let k = 0; k < j.length; k += 1) {
    if (M && tn("col", k, M)) continue;
    const D = j[k], R = Math.abs(o - D);
    R <= et && s >= u.top - d && s <= u.bottom + d && (!y || R < y.dist) && (y = { index: k, dist: R, x: D });
  }
  return S && y ? S.dist <= y.dist ? Qt(S.index, S.y, o, u, p, i) : en(y.index, y.x, s, u, p, a) : S ? Qt(S.index, S.y, o, u, p, i) : y ? en(y.index, y.x, s, u, p, a) : null;
}
function Go({ isOpen: e, initialMeta: l, initialGrid: o, onClose: s, onSave: i }) {
  var _a, _b, _c, _d, _e2, _f;
  const [a, c] = f.useState(ot()), [u, p] = f.useState(o), [d, b] = f.useState(null), [j, M] = f.useState(false), [S, y] = f.useState("thead"), [k, D] = f.useState([]), [R, B] = f.useState(false), [I, $] = f.useState(null), [E, A] = f.useState(null), [w, _] = f.useState(false), [re, O] = f.useState(0), [P, F] = f.useState(null), [V, T] = f.useState(null), z = f.useRef(null), [ne, K] = f.useState(null), se = ne !== null, N = an(), [H, W] = f.useState(Yt), [ae, it] = f.useState(Yt), [me, xe] = f.useState(false), [ce, Fe] = f.useState(false), [Pe, hn] = f.useState(() => typeof window < "u" ? window.innerWidth : 1280), [Te, pn] = f.useState(() => typeof window < "u" ? window.matchMedia("(orientation: landscape)").matches : true), De = f.useRef(null), ue = f.useRef(null), oe = f.useRef(null), gn = f.useRef(null), We = f.useRef(false), le = f.useRef(null), Z = f.useRef(null), Le = f.useRef(false), ke = f.useRef(false), Ae = f.useRef({ x: 0, y: 0 });
  gn.current = E, We.current = j, Z.current = d, Le.current = me, ke.current = se, z.current = V;
  const ct = f.useRef(l), ut = f.useRef(o);
  ct.current = l, ut.current = o, f.useEffect(() => {
    if (!e) return;
    const t = ct.current, n = ut.current;
    c(t ? { ...t } : ot()), p({ rows: n.rows.map((h) => [...h]), aligns: [...n.aligns] }), b(null), M(false), le.current = null, A(null), xe(false), Fe(false), K(null), T(null), O((h) => h + 1), Wn().then((h) => D(h.templates)), Bn().then((h) => Un(h));
  }, [e]);
  const mn = f.useCallback((t) => {
    c(t.meta), p({ rows: t.grid.rows.map((n) => [...n]), aligns: [...t.grid.aligns ?? []] }), b(null), M(false), le.current = null, A(null);
  }, []), { undo: Be, redo: Ue, canUndo: xn, canRedo: bn, recordNow: dt } = po({ enabled: e, historyKey: re, meta: a, grid: u, applySnapshot: mn }), ft = f.useRef(false);
  f.useEffect(() => {
    ft.current && !w && dt(), ft.current = w;
  }, [w, dt]), f.useEffect(() => {
    if (!e) return;
    const t = (n) => {
      if (!(n.metaKey || n.ctrlKey) || n.altKey) return;
      const m = n.key.toLowerCase(), g = m === "z" && !n.shiftKey, v = m === "y" || m === "z" && n.shiftKey;
      !g && !v || (n.preventDefault(), n.stopPropagation(), n.stopImmediatePropagation(), v ? Ue() : Be());
    };
    return window.addEventListener("keydown", t, true), () => window.removeEventListener("keydown", t, true);
  }, [e, Ue, Be]), f.useEffect(() => {
    if (!e || typeof window > "u") return;
    const t = window.matchMedia("(orientation: landscape)"), n = () => {
      hn(window.innerWidth), pn(t.matches);
    };
    return n(), window.addEventListener("resize", n), t.addEventListener("change", n), () => {
      window.removeEventListener("resize", n), t.removeEventListener("change", n);
    };
  }, [e]);
  const Se = f.useMemo(() => Kn(a.merges), [a.merges]), X = u.rows.length, U = Math.max(1, ...u.rows.map((t) => t.length), u.aligns.length), J = f.useMemo(() => {
    if (!d) return [];
    const t = [], n = Math.min(d.r0, d.r1), h = Math.min(d.c0, d.c1), m = Math.max(d.r0, d.r1), g = Math.max(d.c0, d.c1);
    for (let v = n; v <= m; v += 1) for (let C = h; C <= g; C += 1) Se.has(`${v},${C}`) || t.push({ r: v, c: C });
    return t;
  }, [d, Se]), q = J[0] ?? null, ht = !!q, pt = f.useRef(H), gt = f.useRef(ae);
  pt.current = H, gt.current = ae;
  const Ke = f.useMemo(() => {
    const t = Pe * 0.95;
    return Math.max(un, t - Gt - Ne - yo);
  }, [Pe]), wn = f.useCallback((t) => {
    const n = pt.current, h = gt.current, m = n + h;
    let g = we(n + t), v = we(m - g);
    g = we(m - v), v = we(m - g), W(g), it(v);
  }, []), yn = f.useCallback((t) => {
    it((n) => {
      const h = we(n + t);
      if (H + Ne + h <= Ke) return h;
      const g = Ke - H - Ne;
      return we(g);
    });
  }, [Ke, H]), vn = f.useMemo(() => {
    const t = Pe * 0.95;
    if (!Te) return { width: t, maxWidth: "95dvw", height: "95dvh", maxHeight: "95dvh" };
    const n = H + Ne + ae;
    return { width: Math.min(t, Gt + n + Ne + vo), maxWidth: "95dvw", height: "95dvh", maxHeight: "95dvh" };
  }, [ae, Te, H, Pe]), Cn = f.useMemo(() => q ? a.cells[te(q.r, q.c)] ?? {} : {}, [a.cells, q]), kn = f.useCallback((t) => {
    J.length && c((n) => {
      const h = { ...n.cells };
      for (const { r: m, c: g } of J) {
        const v = te(m, g);
        Tt(t) ? delete h[v] : h[v] = t;
      }
      return { ...n, cells: h };
    });
  }, [J]), de = f.useCallback((t) => {
    p(t.grid), c(t.meta), b(null), M(false), le.current = null, A(null);
  }, []), Q = f.useRef(u), Ee = f.useRef(a);
  Q.current = u, Ee.current = a;
  const mt = f.useCallback((t) => {
    de(qr(Q.current, Ee.current, t));
  }, [de]), xt = f.useCallback((t) => {
    de(Yr(Q.current, Ee.current, t));
  }, [de]), bt = f.useCallback((t) => {
    const n = Z.current;
    let h, m;
    if (n) h = Math.min(n.r0, n.r1), m = Math.max(n.r0, n.r1), t != null && (t < h || t > m) && (h = t, m = t);
    else if (t != null) h = t, m = t;
    else {
      const C = z.current;
      (C == null ? void 0 : C.kind) === "row" && C.indices.length && (T(null), F({ kind: "row", indices: [...C.indices] }));
      return;
    }
    const g = [];
    for (let C = h; C <= m; C += 1) g.push(C);
    const v = Q.current.rows.length;
    v <= 1 || g.length === 0 || g.length >= v || (T(null), F({ kind: "row", indices: g }));
  }, []), wt = f.useCallback((t) => {
    const n = Z.current;
    let h, m;
    if (n) h = Math.min(n.c0, n.c1), m = Math.max(n.c0, n.c1), t != null && (t < h || t > m) && (h = t, m = t);
    else if (t != null) h = t, m = t;
    else {
      const C = z.current;
      (C == null ? void 0 : C.kind) === "col" && C.indices.length && (T(null), F({ kind: "col", indices: [...C.indices] }));
      return;
    }
    const g = [];
    for (let C = h; C <= m; C += 1) g.push(C);
    const v = Math.max(1, ...Q.current.rows.map((C) => C.length), Q.current.aligns.length, 1);
    v <= 1 || g.length === 0 || g.length >= v || (T(null), F({ kind: "col", indices: g }));
  }, []), yt = f.useCallback((t) => {
    const n = Z.current;
    let h, m;
    n ? (h = Math.min(n.r0, n.r1), m = Math.max(n.r0, n.r1), (t < h || t > m) && (h = t, m = t)) : (h = t, m = t);
    const g = [];
    for (let C = h; C <= m; C += 1) g.push(C);
    const v = Q.current.rows.length;
    if (v <= 1 || g.length === 0 || g.length >= v) {
      T(null);
      return;
    }
    T({ kind: "row", indices: g });
  }, []), vt = f.useCallback((t) => {
    const n = Z.current;
    let h, m;
    n ? (h = Math.min(n.c0, n.c1), m = Math.max(n.c0, n.c1), (t < h || t > m) && (h = t, m = t)) : (h = t, m = t);
    const g = [];
    for (let C = h; C <= m; C += 1) g.push(C);
    const v = Math.max(1, ...Q.current.rows.map((C) => C.length), Q.current.aligns.length, 1);
    if (v <= 1 || g.length === 0 || g.length >= v) {
      T(null);
      return;
    }
    T({ kind: "col", indices: g });
  }, []), be = f.useCallback(() => {
    T(null);
  }, []), Sn = f.useCallback(() => {
    P && (P.kind === "row" ? de(Zr(Q.current, Ee.current, P.indices)) : de(Jr(Q.current, Ee.current, P.indices)), F(null), T(null));
  }, [de, P]), En = !!(d && !(d.r0 === d.r1 && d.c0 === d.c1)), Xe = f.useCallback(() => {
    !d || d.r0 === d.r1 && d.c0 === d.c1 || c((t) => ({ ...t, merges: Xn(t.merges, d.r0, d.c0, d.r1, d.c1) }));
  }, [d]), qe = f.useCallback(() => {
    d && c((t) => ({ ...t, merges: qn(t.merges, d.r0, d.c0, d.r1, d.c1) }));
  }, [d]), Ct = f.useCallback((t) => {
    J.length && c((n) => {
      var _a2;
      const h = { ...n.cells }, m = (_a2 = n.style) == null ? void 0 : _a2.fontSize;
      for (const { r: g, c: v } of J) {
        const C = te(g, v), Y = h[C] ?? {};
        h[C] = { ...Y, fontSize: To(Y.fontSize ?? m, t) };
      }
      return { ...n, cells: h };
    });
  }, [J]);
  f.useEffect(() => {
    if (!e) return;
    const t = (n) => {
      if (!(!(n.metaKey || n.ctrlKey) || n.altKey)) {
        if (n.shiftKey) {
          const h = n.code === "Period" || n.key === ">" || n.key === ".", m = n.code === "Comma" || n.key === "<" || n.key === ",";
          if (h || m) {
            if (!J.length) return;
            n.preventDefault(), n.stopPropagation(), Ct(h ? 1 : -1);
            return;
          }
        }
        n.code !== "KeyE" && n.key.toLowerCase() !== "e" || (n.preventDefault(), n.stopPropagation(), n.shiftKey ? qe() : Xe());
      }
    };
    return window.addEventListener("keydown", t, true), () => window.removeEventListener("keydown", t, true);
  }, [e, Xe, Ct, J.length, qe]);
  const jn = f.useCallback((t) => {
    var _a2, _b2;
    if (ke.current) {
      A(null);
      return;
    }
    if (j || w) {
      j && A(null);
      return;
    }
    if ((_b2 = (_a2 = t.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-haim-edge-add], [data-haim-edge-hit]")) return;
    const n = oe.current, h = ue.current;
    if (!n || !h) return;
    const m = Re(n, h, t.clientX, t.clientY, X, U, a.merges);
    A((g) => m ? g && g.kind === m.kind && g.index === m.index ? g.x === m.x && g.y === m.y ? g : { ...g, x: m.x, y: m.y } : m : null);
  }, [U, w, a.merges, j, X]), Mn = f.useCallback((t, n) => {
    var _a2, _b2;
    if (n.index === 0 || ke.current) return;
    t.preventDefault(), t.stopPropagation();
    const h = oe.current;
    if (!h) return;
    const m = n.index - 1;
    let g = 0, v = 0;
    if (n.kind === "col") {
      const x = (_a2 = h.querySelector(`[data-edit-c="${m}"]`)) == null ? void 0 : _a2.getBoundingClientRect();
      if (!x) return;
      g = x.left;
    } else {
      const x = (_b2 = h.rows[m]) == null ? void 0 : _b2.getBoundingClientRect();
      if (!x) return;
      v = x.top;
    }
    _(true), M(false), A(null);
    const C = (fe) => {
      let x = 24;
      n.kind === "col" ? x = fe.clientX - g : x = fe.clientY - v, x = Math.max(24, Math.round(x)), c((G) => n.kind === "col" ? { ...G, colWidths: Dt(G.colWidths, m, x) } : { ...G, rowHeights: Dt(G.rowHeights, m, x) });
    }, Y = () => {
      document.removeEventListener("pointermove", C, true), document.removeEventListener("pointerup", Y, true), document.removeEventListener("pointercancel", Y, true), _(false);
    };
    document.addEventListener("pointermove", C, true), document.addEventListener("pointerup", Y, true), document.addEventListener("pointercancel", Y, true);
  }, []), kt = f.useCallback((t, n, h) => {
    p((m) => {
      const g = Math.max(1, ...m.rows.map((Y) => Y.length), m.aligns.length), v = m.rows.map((Y) => [...Y]);
      for (; v.length <= t; ) v.push(Array(g).fill(""));
      const C = [...v[t] ?? Array(g).fill("")];
      for (; C.length < g; ) C.push("");
      return C[n] = h, v[t] = C, { ...m, rows: v };
    });
  }, []), St = f.useCallback((t, n) => {
    const h = oe.current;
    if (!h) return;
    const m = h.querySelector(`td[data-edit-r="${t}"][data-edit-c="${n}"] input`);
    m && (b({ r0: t, c0: n, r1: t, c1: n }), le.current = { r: t, c: n }, M(false), A(null), requestAnimationFrame(() => {
      m.focus(), m.select();
    }));
  }, []), je = f.useCallback((t, n) => {
    b({ r0: t, c0: n, r1: t, c1: n }), le.current = { r: t, c: n }, M(false), A(null);
  }, []), Et = f.useCallback(() => {
    var _a2;
    b(null), M(false), le.current = null;
    const t = document.activeElement;
    ((_a2 = t == null ? void 0 : t.closest) == null ? void 0 : _a2.call(t, "td[data-edit-r]")) && t.blur();
  }, []), jt = f.useCallback((t, n) => {
    const h = le.current;
    if (!h) {
      je(t, n);
      return;
    }
    b({ r0: h.r, c0: h.c, r1: t, c1: n }), M(false), A(null);
  }, [je]), Ye = f.useCallback((t, n) => {
    var _a2;
    b({ r0: t, c0: n, r1: t, c1: n }), le.current = { r: t, c: n }, M(true), A(null);
    const h = document.activeElement;
    ((_a2 = h == null ? void 0 : h.closest) == null ? void 0 : _a2.call(h, "td[data-edit-r]")) && h.blur();
  }, []), Nn = f.useCallback((t, n) => {
    We.current && b((h) => h && { ...h, r1: t, c1: n });
  }, []);
  f.useEffect(() => {
    if (!j) return;
    const t = () => M(false);
    return window.addEventListener("mouseup", t, true), window.addEventListener("pointerup", t, true), () => {
      window.removeEventListener("mouseup", t, true), window.removeEventListener("pointerup", t, true);
    };
  }, [j]), f.useEffect(() => {
    if (!e) return;
    const t = (g) => {
      var _a2, _b2, _c2;
      const v = g;
      if (!v) return false;
      const C = ((_b2 = (_a2 = v.tagName) == null ? void 0 : _a2.toLowerCase) == null ? void 0 : _b2.call(_a2)) ?? "";
      return C === "input" || C === "textarea" || C === "select" || v.isContentEditable ? true : !!((_c2 = v.closest) == null ? void 0 : _c2.call(v, 'input, textarea, select, [contenteditable="true"]'));
    }, n = (g) => {
      g.code !== "Space" && g.key !== " " || g.repeat || t(g.target) || Z.current || (g.preventDefault(), xe(true));
    }, h = (g) => {
      g.code !== "Space" && g.key !== " " || xe(false);
    }, m = () => xe(false);
    return window.addEventListener("keydown", n, true), window.addEventListener("keyup", h, true), window.addEventListener("blur", m), () => {
      window.removeEventListener("keydown", n, true), window.removeEventListener("keyup", h, true), window.removeEventListener("blur", m), xe(false);
    };
  }, [e]), f.useEffect(() => {
    d && xe(false);
  }, [d]);
  const Mt = f.useCallback(() => {
    Fe(false);
  }, []), Rn = f.useCallback((t) => {
    const n = De.current;
    if (!n) return;
    const h = t.button === 1, m = t.button === 0 && me && !Z.current;
    if (h || m) {
      t.preventDefault(), t.stopPropagation(), A(null), Ae.current = { x: t.clientX, y: t.clientY }, Fe(true), n.setPointerCapture(t.pointerId);
      return;
    }
  }, [me]), Pn = f.useCallback((t) => {
    if (!ce) return;
    const n = De.current;
    if (!n) return;
    const h = t.clientX - Ae.current.x, m = t.clientY - Ae.current.y;
    Ae.current = { x: t.clientX, y: t.clientY }, n.scrollLeft -= h, n.scrollTop -= m;
  }, [ce]), Nt = f.useCallback((t) => {
    if (!ce) return;
    const n = De.current;
    (n == null ? void 0 : n.hasPointerCapture(t.pointerId)) && n.releasePointerCapture(t.pointerId), Mt();
  }, [Mt, ce]), Tn = f.useCallback((t) => {
    if (t.button !== 0 || me || ce) return;
    const n = t.target;
    n && (n.closest("[data-haim-table-sidebars]") || n.closest("[data-haim-table-canvas] table, [data-haim-edge-hit], [data-haim-edge-add], [data-haim-insert-preview]") || Z.current && Et());
  }, [Et, ce, me]), _e = f.useCallback((t, n, h, m) => {
    let g = t + h, v = n + m;
    for (; g >= 0 && g < X && v >= 0 && v < U; ) {
      if (!Se.has(`${g},${v}`)) {
        St(g, v);
        return;
      }
      g += h, v += m;
    }
  }, [U, Se, St, X]), Dn = f.useCallback((t, n, h) => {
    if (t.nativeEvent.isComposing) return;
    if (t.key === "Enter") {
      t.preventDefault(), t.stopPropagation(), t.shiftKey ? _e(n, h, -1, 0) : _e(n, h, 1, 0);
      return;
    }
    if (!t.altKey) return;
    let m = 0, g = 0;
    if (t.key === "ArrowUp") m = -1;
    else if (t.key === "ArrowDown") m = 1;
    else if (t.key === "ArrowLeft") g = -1;
    else if (t.key === "ArrowRight") g = 1;
    else return;
    t.preventDefault(), t.stopPropagation(), _e(n, h, m, g);
  }, [_e]), Ln = f.useMemo(() => {
    var _a2;
    return q ? ((_a2 = u.rows[q.r]) == null ? void 0 : _a2[q.c]) ?? "" : "";
  }, [u.rows, q]), Rt = f.useMemo(() => a.templateId ? k.find((t) => t.id === a.templateId) ?? null : null, [a.templateId, k]), An = f.useCallback((t, n) => {
    const h = Tr({ row: t, col: n, rowCount: X, colCount: U, meta: a, template: Rt }), m = {};
    return h.bg && (m.backgroundColor = h.bg), h.color && (m.color = h.color), h.fontFamily && (m.fontFamily = h.fontFamily), h.fontSize && (m.fontSize = h.fontSize), h.fontWeight && (m.fontWeight = h.fontWeight), m;
  }, [Rt, U, a, X]), Pt = (t, n) => {
    if (!d) return false;
    const h = Math.min(d.r0, d.r1), m = Math.min(d.c0, d.c1), g = Math.max(d.r0, d.r1), v = Math.max(d.c0, d.c1);
    return t >= h && t <= g && n >= m && n <= v;
  }, _n = (t) => t === "thead" ? r.jsx(Je, { className: L, "aria-hidden": true }) : t === "tfoot" ? r.jsx(At, { className: L, "aria-hidden": true }) : r.jsx(_t, { className: L, "aria-hidden": true });
  return r.jsxs(r.Fragment, { children: [r.jsxs(Yn, { isOpen: e, onClose: () => {
    if (P !== null) {
      F(null);
      return;
    }
    s();
  }, overlayClassName: "p-[2.5dvh]", contentClassName: "h-[95dvh] max-h-[95dvh] max-w-[95dvw]", contentStyle: vn, resizeHeight: true, children: [r.jsxs(xr, { className: "flex h-full min-h-0 flex-col", onSubmit: (t) => t.preventDefault(), onPointerDownCapture: Tn, children: [r.jsxs("header", { className: "flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-gray-100 px-3 py-2 dark:border-odp-border", children: [r.jsxs("h2", { className: "inline-flex items-center gap-1.5 text-sm font-bold text-gray-800 dark:text-odp-fgStrong", children: [r.jsx(ze, { className: mo, "aria-hidden": true }), "\uD45C \uD3B8\uC9D1"] }), r.jsxs("div", { className: "flex items-center gap-2", children: [r.jsxs("button", { type: "button", disabled: !xn, title: `\uC2E4\uD589 \uCDE8\uC18C (${nt})`, "aria-label": `\uC2E4\uD589 \uCDE8\uC18C (${nt})`, onClick: () => Be(), className: "inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-100 disabled:opacity-40 dark:text-odp-muted dark:hover:bg-odp-bgSoft", children: [r.jsx(er, { className: L, "aria-hidden": true }), "\uC2E4\uD589 \uCDE8\uC18C"] }), r.jsxs("button", { type: "button", disabled: !bn, title: `\uB2E4\uC2DC \uC2E4\uD589 (${rt})`, "aria-label": `\uB2E4\uC2DC \uC2E4\uD589 (${rt})`, onClick: () => Ue(), className: "inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-100 disabled:opacity-40 dark:text-odp-muted dark:hover:bg-odp-bgSoft", children: [r.jsx(tr, { className: L, "aria-hidden": true }), "\uB2E4\uC2DC \uC2E4\uD589"] }), r.jsxs("button", { type: "button", onClick: s, className: "inline-flex items-center gap-1 rounded px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100 dark:text-odp-muted dark:hover:bg-odp-bgSoft", children: [r.jsx(nr, { className: L, "aria-hidden": true }), "\uCDE8\uC18C"] }), r.jsxs("button", { type: "button", onClick: () => i(a, u), className: "inline-flex items-center gap-1 rounded bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700", children: [r.jsx(rr, { className: L, "aria-hidden": true }), "\uC801\uC6A9"] })] })] }), r.jsxs("div", { className: "flex min-h-0 flex-1 flex-col landscape:flex-row", children: [r.jsxs("div", { "data-haim-table-sidebars": "", className: "order-2 flex max-h-[42%] min-h-0 w-full shrink-0 flex-col gap-2 overflow-hidden border-t border-gray-100 bg-gray-50/80 p-2 dark:border-odp-border dark:bg-odp-bgSoft/40 portrait:max-h-[42%] landscape:order-1 landscape:max-h-none landscape:w-auto landscape:flex-row landscape:gap-0 landscape:border-t-0 landscape:border-r-0", children: [r.jsxs("aside", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto rounded-lg border border-gray-200 bg-white dark:border-odp-borderStrong dark:bg-odp-surface landscape:flex-none landscape:shrink-0", style: Te ? { width: H } : void 0, children: [r.jsx("div", { className: "sticky top-0 z-[1] border-b border-gray-100 bg-white px-2.5 py-1.5 dark:border-odp-border dark:bg-odp-surface", children: r.jsxs("h3", { className: "inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 dark:text-odp-fgStrong", children: [r.jsx(ze, { className: L, "aria-hidden": true }), "\uD45C \xB7 \uADF8\uB8F9"] }) }), r.jsxs("div", { className: "space-y-2 p-2.5", children: [r.jsxs("div", { className: "flex flex-wrap gap-2", children: [r.jsxs(ie, { name: "template", className: "flex min-w-0 flex-1 flex-col gap-0.5 text-[10px] text-gray-500 dark:text-odp-muted", children: [r.jsx(he, { asChild: true, children: r.jsx("span", { children: r.jsx(pe, { icon: r.jsx(Lt, { className: L }), children: "\uD15C\uD50C\uB9BF" }) }) }), r.jsx(Ge, { "aria-label": "\uD45C \uD15C\uD50C\uB9BF", value: a.templateId ?? tt, onValueChange: (t) => {
    if (t === tt) {
      c((h) => {
        const m = { ...h };
        return delete m.templateId, m;
      });
      return;
    }
    const n = k.find((h) => h.id === t);
    n && c((h) => Dr(h, n));
  }, options: [{ value: tt, label: "\uD15C\uD50C\uB9BF \uC5C6\uC74C" }, ...k.map((t) => ({ value: t.id, label: t.name }))], className: "w-full min-w-0" })] }), r.jsxs("button", { type: "button", className: "mt-auto inline-flex h-8 items-center gap-1 self-end rounded-md bg-gray-100 px-2 text-[11px] dark:bg-odp-bgSoft", onClick: () => {
    $({ id: `template-${Date.now().toString(36)}`, name: "\uC0C8 \uD15C\uD50C\uB9BF", sections: {}, rules: [] }), B(true);
  }, children: [r.jsx(Lt, { className: L, "aria-hidden": true }), "\uAD00\uB9AC"] })] }), r.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [r.jsxs(ie, { name: "noHeader", className: "col-span-2 flex flex-col gap-0.5 text-[10px] text-gray-500 dark:text-odp-muted", children: [r.jsx(he, { asChild: true, children: r.jsx("span", { children: r.jsx(pe, { icon: r.jsx(Je, { className: L }), children: "noHeader" }) }) }), r.jsxs("label", { className: "flex cursor-pointer items-center justify-between gap-2 rounded-md border border-gray-200 bg-white px-2 py-1.5 dark:border-odp-borderSoft dark:bg-odp-surface", children: [r.jsx("span", { className: "min-w-0 text-[11px] leading-snug text-gray-600 dark:text-odp-muted", children: "thead/th \uC5C6\uC774 \uBAA8\uB450 tbody/td" }), r.jsx(br, { className: xo(!!a.noHeader), checked: !!a.noHeader, onCheckedChange: (t) => c((n) => {
    if (t) return { ...n, noHeader: true };
    const { noHeader: h, ...m } = n;
    return m;
  }), "aria-label": "noHeader", children: r.jsx(wr, { className: bo }) })] })] }), r.jsxs(ie, { name: "headerRows", className: `flex flex-col gap-0.5 text-[10px] text-gray-500 dark:text-odp-muted ${a.noHeader ? "opacity-40" : ""}`, children: [r.jsx(he, { asChild: true, children: r.jsx("span", { children: r.jsx(pe, { icon: r.jsx(Je, { className: L }), children: "headerRows" }) }) }), r.jsx(Ie, { asChild: true, children: r.jsx("input", { type: "number", min: 0, max: X, value: a.headerRows, disabled: !!a.noHeader, onChange: (t) => c((n) => ({ ...n, headerRows: Math.max(0, Number(t.target.value) || 0) })), className: Ve }) })] }), r.jsxs(ie, { name: "footerRows", className: "flex flex-col gap-0.5 text-[10px] text-gray-500 dark:text-odp-muted", children: [r.jsx(he, { asChild: true, children: r.jsx("span", { children: r.jsx(pe, { icon: r.jsx(At, { className: L }), children: "footerRows" }) }) }), r.jsx(Ie, { asChild: true, children: r.jsx("input", { type: "number", min: 0, max: X, value: a.footerRows, onChange: (t) => c((n) => ({ ...n, footerRows: Math.max(0, Number(t.target.value) || 0) })), className: Ve }) })] }), r.jsxs(ie, { name: "width", className: "flex flex-col gap-0.5 text-[10px] text-gray-500 dark:text-odp-muted", children: [r.jsx(he, { asChild: true, children: r.jsx("span", { children: r.jsx(pe, { icon: r.jsx(or, { className: L }), children: "\uB108\uBE44" }) }) }), r.jsx(Ge, { "aria-label": "\uD45C \uB108\uBE44", value: a.width, onValueChange: (t) => c((n) => ({ ...n, width: t === "fit" ? "fit" : "full" })), options: [...Co], className: "w-full" })] }), r.jsxs(ie, { name: "align", className: `flex flex-col gap-0.5 text-[10px] text-gray-500 dark:text-odp-muted ${a.width !== "fit" ? "opacity-40" : ""}`, children: [r.jsx(he, { asChild: true, children: r.jsx("span", { children: r.jsx(pe, { icon: a.align === "right" ? r.jsx(sr, { className: L }) : r.jsx(ar, { className: L }), children: "\uC815\uB82C" }) }) }), r.jsx(Ge, { "aria-label": "\uD45C \uC815\uB82C", value: a.align, disabled: a.width !== "fit", onValueChange: (t) => c((n) => ({ ...n, align: t === "right" ? "right" : "left" })), options: [...ko], className: "w-full" })] })] }), r.jsxs("div", { className: "space-y-1 border-t border-gray-100 pt-2 dark:border-odp-border", children: [r.jsx("p", { className: "text-[10px] font-medium text-gray-600 dark:text-odp-muted", children: "\uD45C \uAE30\uBCF8 \uD3F0\uD2B8\xB7\uC2A4\uD0C0\uC77C" }), r.jsx("p", { className: "text-[10px] text-gray-400 dark:text-odp-muted", children: "\uC140\xB7\uADF8\uB8F9 \uAC12\uC774 \uC788\uC73C\uBA74 \uADF8\uCABD\uC774 \uC6B0\uC120\uD569\uB2C8\uB2E4." }), r.jsx(Qe, { compact: true, idPrefix: "table-edit-table", value: a.style ?? {}, onChange: (t) => c((n) => ({ ...n, style: Tt(t) ? {} : t })) })] }), r.jsxs("div", { className: "space-y-1 border-t border-gray-100 pt-2 dark:border-odp-border", children: [r.jsxs("p", { className: "inline-flex items-center gap-1 text-[10px] font-medium text-gray-600 dark:text-odp-muted", children: [r.jsx(_t, { className: L, "aria-hidden": true }), "\uADF8\uB8F9 \uC2A4\uD0C0\uC77C"] }), r.jsx("p", { className: "text-[10px] text-gray-400 dark:text-odp-muted", children: "thead / tbody / tfoot \uAD6C\uC5ED" }), r.jsx("div", { className: "mb-1 flex flex-wrap gap-1", children: go.map((t) => r.jsxs("button", { type: "button", onClick: () => y(t), className: `inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] ${S === t ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-odp-bgSoft"}`, children: [_n(t), t] }, t)) }), r.jsx(Qe, { compact: true, idPrefix: `table-edit-${S}`, value: a.sections[S] ?? {}, onChange: (t) => c((n) => ({ ...n, sections: { ...n.sections, [S]: t } })) })] })] })] }), r.jsx(Zt, { ariaLabel: "\uD45C \uC0AC\uC774\uB4DC\uBC14\uC640 \uC140 \uC0AC\uC774\uB4DC\uBC14 \uC0AC\uC774 \uB108\uBE44 \uC870\uC808", onDelta: wn }), r.jsx("aside", { "aria-hidden": !ht, className: `flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto rounded-lg border border-blue-200 bg-white dark:border-blue-900/50 dark:bg-odp-surface landscape:flex-none landscape:shrink-0 ${ht ? "" : "pointer-events-none portrait:hidden landscape:invisible"}`, style: Te ? { width: ae } : void 0, children: q ? r.jsxs(r.Fragment, { children: [r.jsx("div", { className: "sticky top-0 z-[1] border-b border-blue-100 bg-white px-2.5 py-1.5 dark:border-blue-900/40 dark:bg-odp-surface", children: r.jsxs("h3", { className: "inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 dark:text-odp-fgStrong", children: [r.jsx(lr, { className: L, "aria-hidden": true }), "\uC140", r.jsxs("span", { className: "font-normal text-gray-400 dark:text-odp-muted", children: ["(", q.r + 1, "\uD589 ", q.c + 1, "\uC5F4", J.length > 1 ? ` \xB7 ${J.length}\uCE78` : "", ")"] })] }) }), r.jsxs("div", { className: "space-y-2 p-2.5", children: [r.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [r.jsxs("button", { type: "button", disabled: !En, title: `\uBCD1\uD569 (${jo})`, className: "inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-gray-100 px-2 py-1.5 text-[11px] disabled:opacity-40 dark:bg-odp-bgSoft", onClick: Xe, children: [r.jsx(ir, { className: L, "aria-hidden": true }), "\uBCD1\uD569"] }), r.jsxs("button", { type: "button", disabled: !d, title: `\uBCD1\uD569 \uD574\uC81C (${Mo})`, className: "inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-gray-100 px-2 py-1.5 text-[11px] disabled:opacity-40 dark:bg-odp-bgSoft", onClick: qe, children: [r.jsx(cr, { className: L, "aria-hidden": true }), "\uBCD1\uD569 \uD574\uC81C"] })] }), r.jsxs("p", { className: "text-[10px] text-gray-400 dark:text-odp-muted", children: ["\uAE00\uC790 \uD06C\uAE30: ", No, " / ", Ro] }), r.jsxs(ie, { name: "cell-text", className: "flex flex-col gap-0.5 text-[10px] text-gray-500 dark:text-odp-muted", children: [r.jsx(he, { asChild: true, children: r.jsx("span", { children: r.jsx(pe, { icon: r.jsx(ur, { className: L }), children: "\uC140 \uD14D\uC2A4\uD2B8" }) }) }), r.jsx(Ie, { asChild: true, children: r.jsx("input", { type: "text", value: Ln, onChange: (t) => kt(q.r, q.c, t.target.value), placeholder: "\uC140 \uB0B4\uC6A9 \uC785\uB825", className: Gn }) })] }), r.jsx(Qe, { compact: true, idPrefix: "table-edit-cell", value: Cn, onChange: kn })] })] }) : null }), r.jsx(Zt, { ariaLabel: "\uC0AC\uC774\uB4DC\uBC14\uC640 \uD45C \uC0AC\uC774 \uB108\uBE44 \uC870\uC808", onDelta: yn })] }), r.jsxs("div", { ref: De, "data-haim-table-canvas": "", className: `order-1 flex min-h-0 min-w-0 flex-1 flex-col overflow-auto border-t border-gray-100 p-3 landscape:order-2 landscape:border-t-0 landscape:border-l dark:border-odp-border ${ce ? "cursor-grabbing select-none" : me && !d ? "cursor-grab select-none" : ""}`, onMouseLeave: () => {
    w || A(null);
  }, onPointerDown: Rn, onPointerMove: Pn, onPointerUp: Nt, onPointerCancel: Nt, onAuxClick: (t) => {
    t.button === 1 && t.preventDefault();
  }, children: [r.jsxs("p", { className: "mb-2 inline-flex shrink-0 items-center gap-1 text-[10px] text-gray-400", children: [r.jsx(dr, { className: L, "aria-hidden": true }), "\uB354\uBE14\uD074\uB9AD \uB4DC\uB798\uADF8\xB7Shift+\uD074\uB9AD: \uBC94\uC704 \uC120\uD0DD \xB7 \uC6B0\uD074\uB9AD: \uD589/\uC5F4 \uC0AD\uC81C \xB7 \uD720\uD074\uB9AD/\uC2A4\uD398\uC774\uC2A4+\uB4DC\uB798\uADF8: \uD328\uB2DD \xB7 ", nt, "/", rt, ": \uC2E4\uD589 \uCDE8\uC18C/\uB2E4\uC2DC \uC2E4\uD589 \xB7 \uD14C\uB450\uB9AC \uB354\uBE14\uD074\uB9AD: \uD589\xB7\uC5F4 \uCD94\uAC00"] }), r.jsx("div", { ref: ue, className: "relative inline-block min-w-full p-5", "data-haim-inserting": (E == null ? void 0 : E.kind) ?? void 0, onMouseMove: jn, onMouseLeave: () => {
    w || A(null);
  }, children: r.jsxs(yr, { delayDuration: 0, skipDelayDuration: 0, children: [r.jsxs("table", { ref: oe, className: `border-collapse text-sm ${((_a = a.colWidths) == null ? void 0 : _a.some((t) => t && t.trim())) ? "w-max max-w-full" : "w-full"}`, style: { tableLayout: ((_b = a.colWidths) == null ? void 0 : _b.some((t) => t && t.trim())) || ((_c = a.rowHeights) == null ? void 0 : _c.some((t) => t && t.trim())) ? "fixed" : void 0, ...((_d = a.style) == null ? void 0 : _d.fontFamily) ? { fontFamily: a.style.fontFamily } : {}, ...((_e2 = a.style) == null ? void 0 : _e2.fontSize) ? { fontSize: a.style.fontSize } : {}, ...((_f = a.style) == null ? void 0 : _f.fontWeight) ? { fontWeight: a.style.fontWeight } : {} }, children: [r.jsx("colgroup", { children: Array.from({ length: U }, (t, n) => {
    const h = Ze(a.colWidths, n);
    return r.jsx("col", { style: h ? { width: h } : void 0 }, n);
  }) }), r.jsx("tbody", { children: u.rows.map((t, n) => {
    const h = Ze(a.rowHeights, n);
    return r.jsx("tr", { style: h ? { height: h } : void 0, children: Array.from({ length: U }, (m, g) => {
      if (Se.has(`${n},${g}`)) return null;
      const v = Vn(a.merges, n, g), C = Pt(n, g), Y = Ze(a.colWidths, g), fe = r.jsx("td", { "data-edit-r": n, "data-edit-c": g, colSpan: v == null ? void 0 : v.colspan, rowSpan: v == null ? void 0 : v.rowspan, className: `min-h-11 cursor-pointer border-2 border-gray-300 p-0 transition-[box-shadow,outline-color] dark:border-odp-borderStrong ${Y ? "" : "min-w-28"} ${C ? "relative z-[1] outline outline-2 outline-offset-[-2px] outline-blue-500 ring-0" : "hover:relative hover:z-[1] hover:outline hover:outline-2 hover:outline-offset-[-2px] hover:outline-blue-400/70"}`, onContextMenu: () => {
        Pt(n, g) || je(n, g), N && (K({ r: n, c: g }), A(null));
      }, onMouseDown: (x) => {
        var _a2, _b2;
        if (x.button === 1 || x.button !== 0 || ke.current || Le.current && !Z.current) return;
        if ((_b2 = (_a2 = x.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-haim-edge-hit], [data-haim-edge-add]")) {
          x.preventDefault();
          return;
        }
        {
          const ee = oe.current, Me = ue.current;
          if (ee && Me && Re(ee, Me, x.clientX, x.clientY, X, U, a.merges)) {
            x.preventDefault();
            return;
          }
        }
        if (x.shiftKey) {
          x.preventDefault(), jt(n, g);
          return;
        }
        if (x.detail >= 2) {
          x.preventDefault(), Ye(n, g);
          return;
        }
        je(n, g);
      }, onDoubleClick: (x) => {
        const G = oe.current, ee = ue.current;
        if (G && ee && Re(G, ee, x.clientX, x.clientY, X, U, a.merges)) {
          x.preventDefault(), x.stopPropagation();
          return;
        }
        x.preventDefault(), Ye(n, g);
      }, onMouseEnter: () => {
        Nn(n, g);
      }, children: r.jsx(ie, { name: `cell-${n}-${g}`, className: "contents", children: r.jsx(Ie, { asChild: true, children: r.jsx("input", { type: "text", value: t[g] ?? "", onChange: (x) => kt(n, g, x.target.value), onKeyDown: (x) => Dn(x, n, g), onMouseDown: (x) => {
        var _a2, _b2;
        if (x.button !== 1 && x.button === 0 && !ke.current && !(Le.current && !Z.current)) {
          if ((_b2 = (_a2 = x.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-haim-edge-hit], [data-haim-edge-add]")) {
            x.preventDefault(), x.stopPropagation();
            return;
          }
          {
            const G = oe.current, ee = ue.current;
            if (G && ee && Re(G, ee, x.clientX, x.clientY, X, U, a.merges)) {
              x.preventDefault(), x.stopPropagation();
              return;
            }
          }
          if (x.shiftKey) {
            x.preventDefault(), x.stopPropagation(), jt(n, g);
            return;
          }
          if (x.detail >= 2) {
            x.preventDefault();
            return;
          }
          x.stopPropagation();
        }
      }, onDoubleClick: (x) => {
        const G = oe.current, ee = ue.current;
        if (G && ee && Re(G, ee, x.clientX, x.clientY, X, U, a.merges)) {
          x.preventDefault(), x.stopPropagation();
          return;
        }
        x.preventDefault(), x.stopPropagation(), Ye(n, g);
      }, onFocus: () => {
        We.current || Le.current && !Z.current || je(n, g);
      }, className: `${Ve} h-full min-h-11 w-full cursor-pointer border-transparent bg-transparent px-2 text-sm focus:cursor-text focus:border-gray-300 focus:bg-white/90 dark:focus:bg-odp-bgSoft/90 ${Y ? "" : "min-w-28"}`, style: { ...An(n, g), ...h ? { height: h } : {} } }) }) }) }, g);
      return N ? fe : r.jsxs(vr, { onOpenChange: (x) => {
        K(x ? { r: n, c: g } : null), x ? A(null) : be();
      }, children: [r.jsx(Cr, { asChild: true, children: fe }), r.jsx(kr, { children: r.jsxs(Sr, { className: Eo, onCloseAutoFocus: (x) => x.preventDefault(), children: [r.jsxs($t, { className: Vt, disabled: X <= 1, onPointerEnter: () => yt(n), onPointerLeave: be, onFocus: () => yt(n), onBlur: be, onSelect: () => {
        bt(n);
      }, children: [r.jsx(ye, { className: L, "aria-hidden": true }), "\uD589 \uC0AD\uC81C"] }), r.jsxs($t, { className: Vt, disabled: U <= 1, onPointerEnter: () => vt(g), onPointerLeave: be, onFocus: () => vt(g), onBlur: be, onSelect: () => {
        wt(g);
      }, children: [r.jsx(ye, { className: L, "aria-hidden": true }), "\uC5F4 \uC0AD\uC81C"] })] }) })] }, g);
    }) }, n);
  }) })] }), V ? r.jsx($o, { kind: V.kind, indices: V.indices, table: oe.current, wrap: ue.current, colCount: U }) : null, N && ne ? r.jsxs(ln, { open: se, onOpenChange: (t) => {
    t || (K(null), be());
  }, title: `${ne.r + 1}\uD589 ${ne.c + 1}\uC5F4`, subtitle: "\uD45C \uD3B8\uC9D1 \uC140", children: [r.jsxs("button", { type: "button", className: st, disabled: X <= 1, onClick: () => {
    bt(ne.r), K(null);
  }, children: [r.jsx(ye, { className: L, "aria-hidden": true }), "\uD589 \uC0AD\uC81C"] }), r.jsxs("button", { type: "button", className: st, disabled: U <= 1, onClick: () => {
    wt(ne.c), K(null);
  }, children: [r.jsx(ye, { className: L, "aria-hidden": true }), "\uC5F4 \uC0AD\uC81C"] })] }) : null, E && !se ? r.jsxs(r.Fragment, { children: [r.jsx(Io, { insert: E }, `preview-${E.kind}-${E.index}`), r.jsx(_o, { insert: E, allowResize: E.index !== 0, tip: E.index === 0 ? E.label : `${E.label} \xB7 ${Jt(E.kind)}`, onDoubleClickInsert: () => {
    const { kind: t, index: n } = E;
    t === "row" ? mt(n) : xt(n);
  }, onResizePointerDown: (t) => Mn(t, E) }, `hit-${E.kind}-${E.index}`), r.jsx(Ao, { tip: E.index === 0 ? E.label : `${E.label} \xB7 ${Jt(E.kind)}`, onDoubleClick: () => {
    const { kind: t, index: n } = E;
    t === "row" ? mt(n) : xt(n);
  }, style: { left: E.x, top: E.y } }, `btn-${E.kind}-${E.index}`)] }) : null] }) })] })] })] }), r.jsx(Pr, { isOpen: R, template: I, onClose: () => {
    B(false), $(null);
  }, onSave: (t) => {
    const h = [...Jn().templates.filter((m) => m.id !== (I == null ? void 0 : I.id) && m.id !== t.id), t];
    Zn({ templates: h }).then((m) => {
      D(m.templates), B(false), $(null);
    });
  } })] }), typeof document < "u" ? nn.createPortal(r.jsx("div", { className: "relative z-[100060]", children: r.jsx(cn, { isOpen: P !== null, variant: "danger", title: (P == null ? void 0 : P.kind) === "col" ? "\uC5F4 \uC0AD\uC81C" : "\uD589 \uC0AD\uC81C", message: (P == null ? void 0 : P.kind) === "col" ? P.indices.length > 1 ? `\uC120\uD0DD\uD55C ${P.indices.length}\uAC1C \uC5F4\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?` : `${(P.indices[0] ?? 0) + 1}\uC5F4\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?` : P ? P.indices.length > 1 ? `\uC120\uD0DD\uD55C ${P.indices.length}\uAC1C \uD589\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?` : `${(P.indices[0] ?? 0) + 1}\uD589\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?` : "", confirmLabel: "\uC0AD\uC81C", cancelLabel: "\uCDE8\uC18C", onConfirm: Sn, onCancel: () => F(null) }) }), document.body) : null] });
}
export {
  qo as H,
  Yo as P,
  Go as T,
  to as a,
  lt as b,
  Lr as f,
  ro as g,
  Ar as r,
  so as s,
  Ot as v
};
