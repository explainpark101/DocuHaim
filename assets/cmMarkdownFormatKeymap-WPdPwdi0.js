var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { r as x, j as r } from "./vendor-react-BPvvDyqO.js";
import { A as gt, m as pt, a as ae } from "./vendor-motion-Bv-XITR_.js";
import { p as Be, s as bt, a as yt } from "./emojiShortcode-CkIllrlK.js";
import { ay as vt, N as jt, T as kt, f9 as Nt, fa as he, fb as St, fc as wt, fd as V, af as z, fe as Ct, ff as ge, fg as Y, O as pe, fh as Et, bI as Mt, fi as be, fj as Ft, e$ as ye, d as Dt, c as X, C as ve, fk as je, fl as ke, fm as Tt, fn as It, b1 as Lt, fo as At } from "./index-BERj-Ngp.js";
import { aS as Pt, i as Ne, aT as q, aU as Q, aV as _t, n as Rt, aW as Oe, x as Bt, y as $e, aX as Se, X as le, aY as Ot, C as ie, au as $t, aZ as Kt, a_ as zt, a$ as Ht, L as Wt } from "./vendor-lucide-BxR1KMEn.js";
import { v as Ke, w as ee, x as te, y as re, z as ne, A as se, p as Z, q as _, _ as Ut, a0 as Gt, a1 as Vt, a2 as Yt, a3 as Xt, a4 as qt, a5 as Qt, a7 as Zt, ai as Jt, a8 as er, S as tr, t as rr, B as nr, F as sr, L as or, D as ar } from "./vendor-radix-DkkvgW7s.js";
import { N as lr } from "./CoverSlide-BB_I2hn1.js";
import { t as ir, O as dr } from "./index-flVIUjar.js";
import { C as de, g as ze, E as ce, S as He, D as we, W as cr, I as We, J as O, K as F, L as Ue, M as $, V as Ge, N as Ve, P as H, k as W, n as ur, o as A, O as fr, y as mr, Q as xr, T as hr, U as gr } from "./vendor-codemirror-V7b8BJE-.js";
import { m as Ye } from "./appMarkdownItPlugins-C-Ytqm8A.js";
import { r as pr, l as br } from "./haimCodeTabSettings-B-S365oc.js";
import { r as yr, p as vr, a as jr } from "./codeBlockCommentTogglePlan-CqtyTrxY.js";
import { t as kr, a as Nr, b as Sr, c as wr, d as Cr, e as Er, f as Mr, g as Fr, i as Ce, w as Dr, h as Tr } from "./mdEditorSelectionWrap-eLDlbxst.js";
function Ir(e) {
  const t = String(e ?? "").split(`
`), n = [];
  let s = { name: "\uC77C\uBC18 / \uBBF8\uBD84\uB958", tasks: [] }, o = 0, a = 0;
  t.forEach((c, i) => {
    var _a;
    const g = c.match(/^(#{1,6})\s+(.*)/);
    if (g) {
      (s.tasks.length > 0 || s.name !== "\uC77C\uBC18 / \uBBF8\uBD84\uB958") && n.push(s), s = { name: (g[2] ?? "").trim(), tasks: [] };
      return;
    }
    const f = c.match(/^(\s*)([-*]|\d+\.)\s+\[([ xX~])\]\s+(.*)/);
    if (f) {
      const N = Math.floor((((_a = f[1]) == null ? void 0 : _a.length) ?? 0) / 2), p = Be(f[3]), y = p === "done", b = (f[4] ?? "").trim();
      o += 1, y && (a += 1), s.tasks.push({ id: `line-${i}`, lineIndex: i, indent: N, completed: y, status: p, text: b, rawLine: c });
    }
  }), s.tasks.length > 0 && n.push(s);
  const l = o > 0 ? Math.round(a / o * 100) : 0;
  return { categories: n, totalTasks: o, completedTasks: a, pendingTasks: o - a, percentage: l };
}
function Lr(e, t) {
  const n = String(e ?? "").split(`
`);
  if (t < 0 || t >= n.length) return e;
  const o = (n[t] ?? "").match(/^(\s*(?:[-*]|\d+\.)\s+)\[([ xX~])\](.*)$/);
  if (!o) return e;
  const a = vt(e), l = bt(yt(Be(o[2]), a), a);
  return n[t] = `${o[1]}[${l}]${o[3] ?? ""}`, n.join(`
`);
}
function Ar({ markdown: e = "", onMarkdownChange: t }) {
  const [n, s] = x.useState(""), [o, a] = x.useState("all"), [l, c] = x.useState({}), [i, g] = x.useState("dashboard"), f = x.useMemo(() => Ir(e), [e]), N = x.useMemo(() => f.categories.map((m) => m.name).join("\0"), [f.categories]);
  x.useEffect(() => {
    const m = {};
    for (const v of N ? N.split("\0") : []) v && (m[v] = true);
    c(m);
  }, [N]);
  const p = (m) => {
    typeof t == "function" && t(Lr(e, m));
  }, y = (m) => {
    c((v) => ({ ...v, [m]: !v[m] }));
  }, b = (m) => {
    const v = m.text.toLowerCase().includes(n.toLowerCase()), w = o === "all" ? true : o === "completed" ? m.completed : !m.completed;
    return v && w;
  };
  return r.jsxs("div", { className: "@container space-y-3 text-xs text-slate-100", children: [r.jsxs("div", { className: "grid grid-cols-2 gap-2 @[380px]:grid-cols-4", children: [r.jsxs("div", { className: "relative min-h-19 overflow-hidden rounded-xl border border-indigo-500/30 bg-linear-to-br from-indigo-900/40 via-slate-900 to-slate-900 p-3", children: [r.jsx("div", { className: "pointer-events-none absolute -right-2 -top-2 opacity-10", children: r.jsx(Pt, { className: "h-14 w-14 text-indigo-400 @[380px]:h-16 @[380px]:w-16" }) }), r.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-wider text-indigo-300", children: "\uC804\uCCB4 \uC9C4\uD589\uB960" }), r.jsx("div", { className: "my-1 flex items-baseline gap-1", children: r.jsxs("span", { className: "text-2xl font-extrabold text-white @[380px]:text-3xl", children: [f.percentage, "%"] }) }), r.jsx("div", { className: "h-1.5 w-full overflow-hidden rounded-full bg-slate-800", children: r.jsx("div", { className: "h-full bg-linear-to-r from-indigo-500 to-emerald-400 transition-all duration-700 ease-out", style: { width: `${f.percentage}%` } }) })] }), r.jsxs("div", { className: "flex min-h-19 flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 p-3", children: [r.jsxs("div", { className: "flex items-center justify-between text-slate-400", children: [r.jsx("span", { className: "text-[10px] font-medium", children: "\uCD1D \uD0DC\uC2A4\uD06C" }), r.jsx(Ne, { className: "h-3.5 w-3.5 text-slate-500" })] }), r.jsxs("div", { className: "mt-1 text-xl font-bold text-slate-100", children: [f.totalTasks, " ", r.jsx("span", { className: "text-[10px] font-normal text-slate-500", children: "\uAC1C" })] })] }), r.jsxs("div", { className: "flex min-h-19 flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 p-3", children: [r.jsxs("div", { className: "flex items-center justify-between text-emerald-400", children: [r.jsx("span", { className: "text-[10px] font-medium", children: "\uC644\uB8CC\uB428" }), r.jsx(q, { className: "h-3.5 w-3.5" })] }), r.jsxs("div", { className: "mt-1 text-xl font-bold text-emerald-400", children: [f.completedTasks, " ", r.jsx("span", { className: "text-[10px] font-normal text-slate-500", children: "\uAC1C" })] })] }), r.jsxs("div", { className: "flex min-h-19 flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 p-3", children: [r.jsxs("div", { className: "flex items-center justify-between text-amber-400", children: [r.jsx("span", { className: "text-[10px] font-medium", children: "\uC9C4\uD589 \uC608\uC815" }), r.jsx(Q, { className: "h-3.5 w-3.5" })] }), r.jsxs("div", { className: "mt-1 text-xl font-bold text-amber-400", children: [f.pendingTasks, " ", r.jsx("span", { className: "text-[10px] font-normal text-slate-500", children: "\uAC1C" })] })] })] }), r.jsxs("div", { className: "space-y-3 rounded-xl border border-slate-800 bg-slate-950 p-3", children: [r.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2", children: [r.jsxs("div", { className: "flex rounded-lg border border-slate-800 bg-slate-900 p-0.5", children: [r.jsxs("button", { type: "button", onClick: () => g("dashboard"), className: `inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition ${i === "dashboard" ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"}`, children: [r.jsx(_t, { className: "h-3 w-3" }), r.jsx("span", { children: "\uCE74\uD14C\uACE0\uB9AC" })] }), r.jsxs("button", { type: "button", onClick: () => g("checklist"), className: `inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition ${i === "checklist" ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"}`, children: [r.jsx(Ne, { className: "h-3 w-3" }), r.jsx("span", { children: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8" })] })] }), r.jsxs("div", { className: "flex min-w-0 flex-1 flex-wrap items-center justify-end gap-1.5", children: [r.jsxs("div", { className: "relative min-w-30 flex-1", children: [r.jsx(Rt, { className: "absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-500" }), r.jsx("input", { type: "text", value: n, onChange: (m) => s(m.target.value), placeholder: "\uAC80\uC0C9...", className: "w-full rounded-md border border-slate-800 bg-slate-900 py-1 pl-7 pr-2 text-[11px] text-slate-200 focus:border-indigo-500 focus:outline-none" })] }), r.jsxs("select", { value: o, onChange: (m) => a(m.target.value), className: "rounded-md border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 focus:border-indigo-500 focus:outline-none", children: [r.jsx("option", { value: "all", children: "\uC804\uCCB4" }), r.jsx("option", { value: "completed", children: "\uC644\uB8CC\uB9CC" }), r.jsx("option", { value: "pending", children: "\uBBF8\uC644\uB8CC\uB9CC" })] })] })] }), i === "dashboard" && r.jsx("div", { className: "max-h-[min(42vh,360px)] space-y-2 overflow-y-auto pr-0.5", children: f.categories.length === 0 ? r.jsxs("div", { className: "py-8 text-center text-slate-500", children: [r.jsx(Oe, { className: "mx-auto mb-2 h-8 w-8 opacity-40" }), r.jsx("p", { children: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uD56D\uBAA9\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4." }), r.jsx("code", { className: "mt-1 inline-block rounded bg-slate-900 px-1.5 py-0.5 text-[10px] text-indigo-400", children: "- [ ] \uD560 \uC77C" })] }) : f.categories.map((m, v) => {
    const w = m.tasks.length, S = m.tasks.filter((h) => h.completed).length, C = w > 0 ? Math.round(S / w * 100) : 0, E = !!l[m.name], u = m.tasks.filter(b);
    return n && u.length === 0 ? null : r.jsxs("div", { className: "overflow-hidden rounded-lg border border-slate-800/80 bg-slate-900/70", children: [r.jsxs("button", { type: "button", onClick: () => y(m.name), className: "flex w-full cursor-pointer items-center justify-between bg-slate-900/40 p-2.5 text-left hover:bg-slate-800/40", children: [r.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [r.jsx("span", { className: "shrink-0 text-slate-500", children: E ? r.jsx(Bt, { className: "h-3.5 w-3.5" }) : r.jsx($e, { className: "h-3.5 w-3.5" }) }), r.jsx("span", { className: "truncate text-[12px] font-semibold text-slate-200", children: m.name })] }), r.jsxs("div", { className: "flex shrink-0 items-center gap-2", children: [r.jsxs("span", { className: "text-[10px] font-medium text-slate-400", children: [r.jsx("strong", { className: "text-slate-200", children: S }), " /", " ", w] }), r.jsxs("span", { className: `rounded-full px-1.5 py-0.5 text-[10px] font-bold ${C === 100 ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border border-indigo-500/20 bg-indigo-500/10 text-indigo-400"}`, children: [C, "%"] })] })] }), E ? r.jsx("div", { className: "space-y-1 border-t border-slate-800/60 bg-slate-950/40 p-2", children: u.length === 0 ? r.jsx("p", { className: "py-1 pl-5 text-[11px] text-slate-500", children: "\uC870\uAC74\uC5D0 \uC77C\uCE58\uD558\uB294 \uD0DC\uC2A4\uD06C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4." }) : u.map((h) => r.jsxs("button", { type: "button", onClick: () => p(h.lineIndex), style: { paddingLeft: `${h.indent * 12 + 8}px` }, className: "flex w-full items-start gap-2 rounded-md px-1.5 py-1 text-left text-[11px] hover:bg-slate-800/50", children: [r.jsx("span", { className: "mt-0.5 shrink-0 text-slate-400", children: h.completed ? r.jsx(q, { className: "h-3.5 w-3.5 text-emerald-400" }) : h.status === "doing" ? r.jsx(Se, { className: "h-3.5 w-3.5 text-amber-400" }) : r.jsx(Q, { className: "h-3.5 w-3.5 text-slate-600" }) }), r.jsx("span", { className: `leading-relaxed ${h.completed ? "text-slate-500 line-through" : h.status === "doing" ? "text-amber-200/90" : "text-slate-300"}`, children: h.text })] }, h.id)) }) : null] }, `${m.name}-${v}`);
  }) }), i === "checklist" ? r.jsx("div", { className: "max-h-[min(42vh,360px)] space-y-3 overflow-y-auto pr-0.5", children: f.categories.map((m, v) => {
    const w = m.tasks.filter(b);
    return w.length === 0 ? null : r.jsxs("div", { className: "space-y-1", children: [r.jsxs("div", { className: "sticky top-0 border-b border-slate-800/80 bg-slate-950 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-400", children: [m.name, " (", w.length, ")"] }), w.map((S) => r.jsxs("button", { type: "button", onClick: () => p(S.lineIndex), style: { paddingLeft: `${S.indent * 10 + 6}px` }, className: "flex w-full items-start gap-2 rounded-md border border-slate-800/40 bg-slate-900/40 p-1.5 text-left text-[11px] hover:bg-slate-800/60", children: [r.jsx("span", { className: "mt-0.5 shrink-0", children: S.completed ? r.jsx(q, { className: "h-3.5 w-3.5 text-emerald-400" }) : S.status === "doing" ? r.jsx(Se, { className: "h-3.5 w-3.5 text-amber-400" }) : r.jsx(Q, { className: "h-3.5 w-3.5 text-slate-600" }) }), r.jsx("span", { className: `leading-relaxed ${S.completed ? "text-slate-500 line-through" : S.status === "doing" ? "text-amber-200/90" : "text-slate-200"}`, children: S.text })] }, S.id))] }, `${m.name}-list-${v}`);
  }) }) : null] })] });
}
const Pr = kt, _r = "s3haim_checklist_progress_sidebar_width", Rr = 360, Br = 260, Or = 560, $r = [0.32, 0.72, 0, 1], Kr = { type: "spring", stiffness: 420, damping: 36, mass: 0.85 };
function Xn({ open: e, onOpenChange: t, markdown: n, onMarkdownChange: s, overlay: o = false }) {
  const { width: a, isResizing: l, handleProps: c } = jt({ storageKey: _r, defaultWidth: Rr, minWidth: Br, maxWidth: Or, edge: "right", collapseBelowWidth: 180, onCollapseBelowMin: () => t == null ? void 0 : t(false) }), i = o ? ["absolute inset-y-0 right-0 z-30 flex flex-col overflow-hidden", "rounded-bl-md border border-slate-200/80 border-t-0 bg-white/95 shadow-lg", "dark:border-odp-borderStrong/80 dark:bg-odp-surface/95 dark:shadow-black/40"].join(" ") : "relative flex h-full shrink-0 flex-col overflow-hidden border-l border-slate-300 bg-white/95 dark:border-odp-borderStrong dark:bg-odp-surface/95", g = () => t == null ? void 0 : t(false);
  return r.jsx(gt, { initial: false, children: e ? r.jsx(pt.aside, { role: "complementary", "aria-label": "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uC9C4\uD589\uB960", className: i, style: o ? { width: a, willChange: "transform, opacity" } : { overflow: "hidden", willChange: "width, opacity" }, initial: o ? { x: "100%", opacity: 0.88 } : { width: 0, opacity: 0.85 }, animate: o ? { x: 0, opacity: 1 } : { width: a, opacity: 1 }, exit: o ? { x: "100%", opacity: 0.88 } : { width: 0, opacity: 0.85 }, transition: l ? { duration: 0 } : o ? { type: "tween", duration: 0.22, ease: $r } : Kr, children: r.jsxs("div", { className: "relative flex h-full min-h-0 w-full flex-col", style: o ? void 0 : { width: a }, children: [r.jsx(Pr, { edge: "left", handleProps: c, isResizing: l, visibleOnHover: true, label: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uD328\uB110 \uB108\uBE44 \uC870\uC808" }), r.jsxs("header", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-2.5 py-2 dark:border-odp-borderSoft", children: [r.jsxs("div", { className: "flex min-w-0 items-center gap-1.5 text-xs font-semibold tracking-wide text-gray-700 dark:text-odp-fgStrong", children: [r.jsx(Oe, { size: 14, className: "shrink-0 text-indigo-500 dark:text-indigo-300", "aria-hidden": true }), r.jsx("span", { className: "truncate", children: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uC9C4\uD589\uB960" })] }), r.jsx("button", { type: "button", "aria-label": "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uD328\uB110 \uB2EB\uAE30", onClick: g, className: "inline-flex h-6 w-6 items-center justify-center rounded text-gray-500 hover:bg-gray-100 dark:text-odp-muted dark:hover:bg-odp-bgSoft", children: r.jsx(le, { size: 14 }) })] }), r.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto p-2.5", children: String(n ?? "").trim() ? r.jsx(Ar, { markdown: n, onMarkdownChange: s }) : r.jsxs("p", { className: "rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-6 text-center text-xs text-slate-500 dark:border-odp-borderStrong dark:bg-odp-bgSoft dark:text-odp-muted", children: ["\uBB38\uC11C\uC5D0 \uCCB4\uD06C\uB9AC\uC2A4\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.", r.jsx("br", {}), "`- [ ]` \uD56D\uBAA9\uC744 \uCD94\uAC00\uD574 \uBCF4\uC138\uC694."] }) })] }) }, o ? "checklist-overlay" : "checklist-dock") : null });
}
function zr(e) {
  return e === "haim" ? "inline-flex h-7 w-7 items-center justify-center rounded border border-transparent text-gray-700 hover:bg-gray-100 disabled:opacity-40 dark:text-odp-fg dark:hover:bg-odp-bgSoft" : e === "md-toolbar" ? "md-editor-toolbar-item" : "inline-flex shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white p-1.5 text-gray-600 shadow-sm transition hover:bg-gray-50 hover:text-gray-900 disabled:opacity-40 dark:border-odp-borderSoft dark:bg-odp-surface dark:text-odp-muted dark:hover:bg-odp-bgSoft dark:hover:text-odp-fgStrong";
}
function qn({ disabled: e = false, onOpen: t, variant: n = "icon" }) {
  const s = n === "icon" ? 16 : 14;
  return r.jsx(Ke, { delayDuration: 250, skipDelayDuration: 0, children: r.jsxs(ee, { children: [r.jsx(te, { asChild: true, children: r.jsx("button", { type: "button", className: zr(n), disabled: e, "aria-label": "PDF\uB85C \uB0B4\uBCF4\uB0B4\uAE30", onMouseDown: (o) => {
    n === "haim" && o.preventDefault();
  }, onClick: () => t("flow"), children: r.jsx(Ot, { className: n === "md-toolbar" ? "md-editor-icon" : void 0, size: n === "md-toolbar" ? 16 : s, "aria-hidden": true }) }) }), r.jsx(re, { children: r.jsxs(ne, { side: "bottom", sideOffset: 6, className: "z-100001 max-w-[min(92vw,280px)] rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-800 shadow dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fg", children: ["PDF\uB85C \uB0B4\uBCF4\uB0B4\uAE30", r.jsx(se, { className: "fill-white dark:fill-odp-surface" })] }) })] }) });
}
const Hr = [{ value: "selection", title: "\uC120\uD0DD \uC601\uC5ED", description: "\uD604\uC7AC \uC120\uD0DD\uB41C \uD14D\uC2A4\uD2B8\uB9CC \uBCC0\uACBD" }, { value: "document", title: "\uC804\uCCB4 \uBB38\uC11C", description: "\uBB38\uC11C \uC804\uCCB4 heading\uC744 \uBCC0\uACBD" }], Wr = [{ value: "flat", title: "1. \uD615\uC2DD", description: "\uCD5C\uB300 heading\uC744 \uD55C \uC790\uB9AC \uBC88\uD638\uB85C \uC2DC\uC791" }, { value: "nested", title: "2.1. \uD615\uC2DD", description: "heading \uC218\uC900\uB9CC\uD07C \uBC88\uD638\uB97C \uBD99\uC784" }], Ur = (e) => ["relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-blue-400", e ? "border-blue-500 bg-blue-500 shadow-sm dark:border-blue-500 dark:bg-blue-500" : "border-transparent bg-gray-300 dark:border-odp-borderStrong dark:bg-odp-borderStrong"].join(" "), Gr = "block h-4 w-4 translate-x-0.5 rounded-full bg-white shadow transition-transform will-change-transform data-[state=checked]:translate-x-[1.125rem]", Ee = "z-100010 max-w-[min(92vw,320px)] rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 shadow-md dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fgStrong";
function Qn({ isOpen: e, markdown: t, selectedMarkdown: n = "", onClose: s, onApply: o }) {
  const a = n.length > 0, [l, c] = x.useState("document"), [i, g] = x.useState(1), [f, N] = x.useState(false), [p, y] = x.useState("nested"), [b, m] = x.useState("one"), [v, w] = x.useState(1), [S, C] = x.useState("1"), E = x.useRef(null), u = l === "selection" ? n : t, h = x.useMemo(() => Nt(u), [u]), I = b === "min" ? h ?? 1 : b === "custom" ? be(v) : 1;
  x.useEffect(() => {
    if (!e) return;
    const d = a ? "selection" : "document";
    c(d), g(he(d === "selection" ? n : t)), N(false), y("nested"), m("one"), w(1), C("1");
  }, [e, t, n, a]), x.useEffect(() => {
    b === "min" && h == null && m("one");
  }, [b, h]), x.useEffect(() => {
    var _a;
    !f || b !== "custom" || ((_a = E.current) == null ? void 0 : _a.focus());
  }, [f, b]), x.useEffect(() => {
    if (!e) return;
    const d = (k) => {
      const L = k;
      return (L == null ? void 0 : L.closest) ? !!L.closest('.cm-editor, .cm-content, .monaco-editor, .ProseMirror, [contenteditable="true"]') : false;
    }, j = () => {
      const k = document.activeElement;
      k && d(k) && typeof k.blur == "function" && k.blur();
    };
    j();
    const M = (k) => {
      var _a, _b;
      if (k.metaKey || k.ctrlKey || k.altKey) return;
      const L = ((_b = (_a = k.target) == null ? void 0 : _a.tagName) == null ? void 0 : _b.toLowerCase()) ?? "";
      if (L === "input" || L === "textarea" || L === "select") return;
      const G = k.key;
      if (G >= "1" && G <= "9") {
        const xe = Number(G);
        ge(xe) && (k.preventDefault(), k.stopPropagation(), k.stopImmediatePropagation(), g(xe));
        return;
      }
      k.key === "Escape" || k.key === "Enter" || d(k.target) && (k.preventDefault(), k.stopPropagation(), k.stopImmediatePropagation(), j());
    };
    return window.addEventListener("keydown", M, true), () => window.removeEventListener("keydown", M, true);
  }, [e]);
  const K = x.useMemo(() => St(u, i, { maxLevel: ye, renumberOutline: f, outlineStyle: p, outlineStart: I }), [u, i, f, p, I]), ut = (d) => {
    if (d !== "selection" && d !== "document" || d === "selection" && !a) return;
    c(d), g(he(d === "selection" ? n : t));
  }, fe = () => {
    if (!K.sourceMax) return;
    const d = Ft(u, i, { maxLevel: ye, renumberOutline: f, outlineStyle: p, outlineStart: I });
    d !== u && o(d, l), s();
  }, ft = wt(p, i), mt = V(1, p, i), me = h == null ? null : V(h, p, i), xt = (d) => {
    const j = d.trim();
    if (j === "") {
      C("");
      return;
    }
    const M = Y(j, p, i);
    if (M != null) {
      if (/^\d+$/.test(j)) {
        C(j), w(M);
        return;
      }
      C(String(M)), w(M);
    }
  }, ht = () => {
    const d = Y(S, p, i), j = be(d ?? v);
    w(j), C(String(j));
  }, U = (d) => ["flex-1 rounded-lg border-2 px-3 py-2 text-left outline-none transition-all duration-200", "focus-visible:ring-2 focus-visible:ring-blue-500/40", "disabled:cursor-not-allowed disabled:opacity-40", d ? "scale-100 border-blue-600 bg-blue-50 shadow-sm dark:border-blue-400 dark:bg-blue-950/30" : "scale-[0.92] border-gray-400 hover:border-gray-500 dark:border-odp-borderStrong dark:hover:border-gray-400"].join(" ");
  return r.jsx(z, { isOpen: e, onClose: s, onConfirm: fe, ignoreEnterInFields: true, contentClassName: "max-w-3xl max-h-[90vh]", children: r.jsx(Ke, { delayDuration: 250, skipDelayDuration: 0, children: r.jsxs("div", { className: "flex min-h-0 flex-1 flex-col", role: "dialog", "aria-modal": "true", "aria-labelledby": "heading-remap-title", children: [r.jsxs("header", { className: "shrink-0 border-b border-gray-100 px-6 py-4 dark:border-odp-borderSoft", children: [r.jsx("h2", { id: "heading-remap-title", className: "text-lg font-bold text-gray-800 dark:text-odp-fgStrong", children: "\uCD5C\uB300 heading \uBCC0\uACBD" }), r.jsxs("p", { className: "mt-1 text-sm text-gray-500 dark:text-odp-muted", children: ["\uAC10\uC9C0\uB41C \uCD5C\uB300 heading\uC744 \uC120\uD0DD\uD55C \uB2E8\uACC4\uB85C \uBC14\uAFB8\uACE0, \uD558\uC704 heading\uB3C4 \uAC19\uC740 \uAC04\uACA9\uC73C\uB85C \uC774\uB3D9\uD569\uB2C8\uB2E4.", " ", "\uC22B\uC790 \uD0A4 1\u20139\uB85C \uCD5C\uB300 heading\uC744 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4."] })] }), r.jsxs("div", { className: "min-h-0 flex-1 overflow-y-auto px-6 py-4", children: [r.jsxs("div", { className: "mt-4", children: [r.jsx("div", { className: "mb-2 text-xs font-medium text-gray-500 dark:text-odp-muted", children: "\uC801\uC6A9 \uBC94\uC704" }), r.jsx(Z, { className: "flex items-center gap-2", value: l, onValueChange: ut, "aria-label": "\uCD5C\uB300 heading \uC801\uC6A9 \uBC94\uC704", children: Hr.map((d) => {
    const j = l === d.value, M = d.value === "selection" && !a;
    return r.jsx(_, { value: d.value, disabled: M, className: ["flex-1 rounded-lg border-2 px-3 py-2.5 text-left outline-none transition-all duration-200", "focus-visible:ring-2 focus-visible:ring-blue-500/40", "disabled:cursor-not-allowed disabled:opacity-40", j ? "scale-100 border-blue-600 bg-blue-50 shadow-sm dark:border-blue-400 dark:bg-blue-950/30" : "scale-[0.92] border-gray-400 hover:border-gray-500 dark:border-odp-borderStrong dark:hover:border-gray-400"].join(" "), children: r.jsxs("div", { className: j ? "" : "opacity-50", children: [r.jsx("div", { className: "font-medium text-sm text-gray-800 dark:text-odp-fgStrong", children: d.title }), r.jsx("div", { className: "mt-0.5 text-[11px] leading-snug text-gray-500 dark:text-odp-muted", children: d.value === "selection" && !a ? "\uC120\uD0DD\uB41C \uD14D\uC2A4\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4" : d.description })] }) }, d.value);
  }) })] }), r.jsxs("div", { className: "mt-4", children: [r.jsx("label", { htmlFor: "editor-heading-max", className: "mb-2 block text-xs font-medium text-gray-500 dark:text-odp-muted", children: "\uCD5C\uB300 heading" }), r.jsxs(Ut, { value: String(i), onValueChange: (d) => {
    const j = Number(d);
    ge(j) && g(j);
  }, children: [r.jsxs(Gt, { id: "editor-heading-max", "aria-label": "\uCD5C\uB300 heading", className: "inline-flex w-full items-center justify-between gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fgStrong", children: [r.jsx(Vt, {}), r.jsx(Yt, { className: "text-gray-500", children: r.jsx($e, { size: 14 }) })] }), r.jsx(Xt, { children: r.jsx(qt, { className: "z-100010 max-h-60 min-w-(--radix-select-trigger-width) overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg dark:border-odp-borderStrong dark:bg-odp-bgSoft", position: "popper", sideOffset: 4, children: r.jsx(Qt, { className: "p-1", children: Ct.map((d) => r.jsxs(Zt, { value: String(d), className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-7 pr-3 text-sm text-gray-800 outline-none data-highlighted:bg-gray-100 dark:text-odp-fg dark:data-highlighted:bg-odp-focusBg", children: [r.jsx(Jt, { className: "absolute left-1.5 inline-flex items-center", children: r.jsx(ie, { size: 12 }) }), r.jsx(er, { children: `h${d}` })] }, d)) }) }) })] })] }), r.jsxs("div", { className: "mt-4 rounded-lg border border-gray-200 p-3 dark:border-odp-borderSoft", children: [r.jsxs("div", { className: "flex items-center justify-between gap-3", children: [r.jsxs("div", { className: "min-w-0", children: [r.jsx("div", { className: "text-sm font-medium text-gray-800 dark:text-odp-fgStrong", children: "outline \uBC88\uD638 \uB9DE\uCD94\uAE30" }), r.jsx("p", { className: "mt-0.5 text-[11px] leading-snug text-gray-500 dark:text-odp-muted", children: "\uC81C\uBAA9 \uC55E\uC758 1. / 2.1. \uAC19\uC740 \uBC88\uD638\uB97C \uD604\uC7AC heading \uC218\uC900\uC5D0 \uB9DE\uAC8C \uB2E4\uC2DC \uBD99\uC785\uB2C8\uB2E4." })] }), r.jsx(tr, { className: Ur(f), checked: f, onCheckedChange: N, "aria-label": "outline \uBC88\uD638 \uB9DE\uCD94\uAE30", children: r.jsx(rr, { className: Gr }) })] }), f ? r.jsxs("div", { className: "mt-3 space-y-3 border-t border-gray-100 pt-3 dark:border-odp-borderSoft/60", children: [r.jsxs("div", { children: [r.jsx("div", { className: "mb-2 text-xs font-medium text-gray-500 dark:text-odp-muted", children: "\uCD5C\uB300 heading \uBC88\uD638 \uD615\uC2DD" }), r.jsx(Z, { className: "flex items-center gap-2", value: p, onValueChange: (d) => {
    (d === "flat" || d === "nested") && y(d);
  }, "aria-label": "\uCD5C\uB300 heading \uBC88\uD638 \uD615\uC2DD", children: Wr.map((d) => {
    const j = p === d.value;
    return r.jsx(_, { value: d.value, className: ["flex-1 rounded-lg border-2 px-3 py-2 text-left outline-none transition-all duration-200", "focus-visible:ring-2 focus-visible:ring-blue-500/40", j ? "scale-100 border-blue-600 bg-blue-50 shadow-sm dark:border-blue-400 dark:bg-blue-950/30" : "scale-[0.92] border-gray-400 hover:border-gray-500 dark:border-odp-borderStrong dark:hover:border-gray-400"].join(" "), children: r.jsxs("div", { className: j ? "" : "opacity-50", children: [r.jsx("div", { className: "font-medium text-sm text-gray-800 dark:text-odp-fgStrong", children: d.title }), r.jsx("div", { className: "mt-0.5 text-[11px] leading-snug text-gray-500 dark:text-odp-muted", children: d.description })] }) }, d.value);
  }) })] }), r.jsxs("div", { children: [r.jsx("div", { className: "mb-2 text-xs font-medium text-gray-500 dark:text-odp-muted", children: "\uC2DC\uC791 \uBC88\uD638" }), r.jsxs(Z, { className: "flex flex-col gap-2 sm:flex-row sm:items-stretch", value: b, onValueChange: (d) => {
    d !== "one" && d !== "min" && d !== "custom" || d === "min" && h == null || m(d);
  }, "aria-label": "\uCD5C\uB300 heading \uC2DC\uC791 \uBC88\uD638", children: [r.jsx(_, { value: "one", className: U(b === "one"), children: r.jsxs("div", { className: b === "one" ? "" : "opacity-50", children: [r.jsxs("div", { className: "flex items-center gap-1.5 font-medium text-sm text-gray-800 dark:text-odp-fgStrong", children: [r.jsx($t, { size: 14, "aria-hidden": true }), "1\uBD80\uD130"] }), r.jsx("div", { className: "mt-0.5 text-[11px] leading-snug text-gray-500 dark:text-odp-muted", children: `\uCD5C\uB300 heading\uC774 ${mt} \uB85C \uC2DC\uC791` })] }) }), r.jsx(_, { value: "min", disabled: h == null, className: U(b === "min"), children: r.jsxs("div", { className: b === "min" ? "" : "opacity-50", children: [r.jsxs("div", { className: "flex items-center gap-1.5 font-medium text-sm text-gray-800 dark:text-odp-fgStrong", children: [r.jsx(Kt, { size: 14, "aria-hidden": true }), "\uCD5C\uC18C \uBC88\uD638\uBD80\uD130"] }), r.jsx("div", { className: "mt-0.5 text-[11px] leading-snug text-gray-500 dark:text-odp-muted", children: me ? `${l === "selection" ? "\uC120\uD0DD \uC601\uC5ED" : "\uBB38\uC11C"} \uBC88\uD638 \uC911 \uAC00\uC7A5 \uC791\uC740 ${me} \uBD80\uD130` : "\uBC88\uD638\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4" })] }) }), r.jsx(_, { value: "custom", className: U(b === "custom"), children: r.jsxs("div", { className: b === "custom" ? "" : "opacity-50", children: [r.jsxs("div", { className: "flex items-center gap-1.5 font-medium text-sm text-gray-800 dark:text-odp-fgStrong", children: [r.jsx(zt, { size: 14, "aria-hidden": true }), "\uC9C1\uC811 \uC785\uB825"] }), r.jsx("div", { className: "mt-0.5 text-[11px] leading-snug text-gray-500 dark:text-odp-muted", children: "\uC785\uB825\uD55C \uBC88\uD638\uBD80\uD130 \uD604\uC7AC \uD615\uC2DD\uC5D0 \uB9DE\uCDA4" })] }) })] }), b === "custom" ? r.jsx(nr, { className: "mt-2", onSubmit: (d) => d.preventDefault(), children: r.jsxs(sr, { name: "outline-custom-start", className: "flex flex-col gap-1", children: [r.jsx(or, { className: "text-xs font-medium text-gray-500 dark:text-odp-muted", children: "\uC2DC\uC791 \uBC88\uD638" }), r.jsxs("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [r.jsxs("div", { className: "inline-flex items-center gap-0.5", children: [r.jsx(ar, { asChild: true, children: r.jsx("input", { ref: E, id: "heading-remap-outline-start", type: "text", inputMode: "numeric", autoComplete: "off", "aria-label": "\uC9C1\uC811 \uC785\uB825\uD55C \uC2DC\uC791 \uBC88\uD638", "aria-describedby": "heading-remap-outline-format", value: S, onChange: (d) => xt(d.target.value), onBlur: ht, className: "w-16 rounded-md border border-gray-300 bg-white px-2 py-1.5 text-right text-sm tabular-nums text-gray-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-odp-borderStrong dark:bg-odp-surface dark:text-odp-fgStrong" }) }), r.jsx("span", { className: "font-mono text-sm text-gray-700 dark:text-odp-fg", "aria-hidden": true, children: ft })] }), r.jsx("span", { id: "heading-remap-outline-format", className: "text-[11px] text-gray-500 dark:text-odp-muted", children: `\uD615\uC2DD ${V(Y(S, p, i) ?? I, p, i)}` })] })] }) }) : null] })] }) : null] }), r.jsx("div", { className: "mt-4 min-h-0", children: K.rows.length ? r.jsx("div", { className: "rounded-md border border-gray-200 dark:border-odp-borderSoft", children: r.jsxs("table", { className: "w-full table-fixed border-collapse text-left text-sm", children: [r.jsx("thead", { className: "sticky top-0 z-1 bg-gray-50 dark:bg-odp-bgSoft", children: r.jsxs("tr", { className: "border-b border-gray-200 dark:border-odp-borderSoft", children: [r.jsx("th", { className: "px-3 py-2 font-medium text-gray-600 dark:text-odp-muted", children: "\uAE30\uC874 \uC81C\uBAA9" }), r.jsx("th", { className: "px-3 py-2 font-medium text-gray-600 dark:text-odp-muted", children: "\uBCC0\uACBD\uB420 \uC81C\uBAA9" }), r.jsx("th", { className: "w-24 px-3 py-2 font-medium text-gray-600 dark:text-odp-muted", children: "\uAE30\uC874" }), r.jsx("th", { className: "w-24 px-3 py-2 font-medium text-gray-600 dark:text-odp-muted", children: "\uBCC0\uACBD" })] }) }), r.jsx("tbody", { children: K.rows.map((d, j) => r.jsxs("tr", { className: "border-b border-gray-100 last:border-b-0 dark:border-odp-borderSoft/60", children: [r.jsx("td", { className: "max-w-0 truncate px-3 py-2 text-gray-800 dark:text-odp-fgStrong", children: r.jsxs(ee, { children: [r.jsx(te, { asChild: true, children: r.jsx("span", { className: "block truncate", children: d.text || "(\uC81C\uBAA9 \uC5C6\uC74C)" }) }), r.jsx(re, { children: r.jsxs(ne, { side: "top", sideOffset: 6, className: Ee, children: [d.text || "(\uC81C\uBAA9 \uC5C6\uC74C)", r.jsx(se, { className: "fill-white dark:fill-odp-surface" })] }) })] }) }), r.jsx("td", { className: "max-w-0 truncate px-3 py-2 text-gray-800 dark:text-odp-fgStrong", children: r.jsxs(ee, { children: [r.jsx(te, { asChild: true, children: r.jsx("span", { className: "block truncate", children: d.nextText || "(\uC81C\uBAA9 \uC5C6\uC74C)" }) }), r.jsx(re, { children: r.jsxs(ne, { side: "top", sideOffset: 6, className: Ee, children: [d.nextText || "(\uC81C\uBAA9 \uC5C6\uC74C)", r.jsx(se, { className: "fill-white dark:fill-odp-surface" })] }) })] }) }), r.jsxs("td", { className: "whitespace-nowrap px-3 py-2 text-gray-600 dark:text-odp-muted", children: ["h", d.from] }), r.jsxs("td", { className: "whitespace-nowrap px-3 py-2 text-gray-800 dark:text-odp-fgStrong", children: ["h", d.to] })] }, `${d.from}-${j}-${d.text}`)) })] }) }) : r.jsx("p", { className: "rounded-md border border-dashed border-gray-200 px-3 py-6 text-center text-sm text-gray-500 dark:border-odp-borderSoft dark:text-odp-muted", children: l === "selection" ? "\uC120\uD0DD \uC601\uC5ED\uC5D0 heading\uC774 \uC5C6\uC2B5\uB2C8\uB2E4." : "\uBB38\uC11C\uC5D0 heading\uC774 \uC5C6\uC2B5\uB2C8\uB2E4." }) })] }), r.jsxs("footer", { className: "flex shrink-0 justify-end gap-2 border-t border-gray-100 px-6 py-4 dark:border-odp-borderSoft", children: [r.jsxs(pe, { type: "button", variant: "secondary", size: "md", onClick: s, children: [r.jsx(Et, { size: 16 }), "\uCDE8\uC18C"] }), r.jsxs(pe, { type: "button", variant: "primary", size: "md", onClick: fe, disabled: !K.sourceMax, children: [r.jsx(Mt, { size: 16 }), "\uC801\uC6A9"] })] })] }) }) });
}
function Zn({ isOpen: e, onClose: t, onConfirm: n }) {
  const [s, o] = x.useState(""), [a, l] = x.useState(""), [c, i] = x.useState("");
  x.useEffect(() => {
    e && (o(""), l(""), i(""));
  }, [e]);
  const g = () => {
    const f = a.trim();
    if (!f) {
      i("\uC774\uBBF8\uC9C0 URL\uC744 \uC785\uB825\uD558\uC138\uC694.");
      return;
    }
    n({ desc: s.trim(), url: f }), t();
  };
  return r.jsx(z, { isOpen: e, onClose: t, onConfirm: g, ignoreEnterInFields: true, children: r.jsxs("div", { className: "flex flex-col gap-4 p-6", children: [r.jsx("h2", { className: "text-lg font-bold text-gray-800 dark:text-odp-fgStrong", children: "\uC774\uBBF8\uC9C0 \uB9C1\uD06C" }), r.jsxs("label", { className: "block", children: [r.jsx("span", { className: "mb-1 block text-sm font-medium text-gray-700 dark:text-odp-fgStrong", children: "\uC124\uBA85 (alt)" }), r.jsx("input", { type: "text", value: s, onChange: (f) => o(f.target.value), placeholder: "\uC120\uD0DD", className: "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-odp-borderStrong dark:bg-odp-bgSoft" })] }), r.jsxs("label", { className: "block", children: [r.jsx("span", { className: "mb-1 block text-sm font-medium text-gray-700 dark:text-odp-fgStrong", children: "URL" }), r.jsx("input", { type: "text", value: a, onChange: (f) => l(f.target.value), placeholder: "https://\u2026", className: "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-odp-borderStrong dark:bg-odp-bgSoft" })] }), c ? r.jsx("p", { className: "text-xs text-red-600 dark:text-red-300", children: c }) : null, r.jsxs("div", { className: "flex justify-end gap-2", children: [r.jsxs("button", { type: "button", onClick: t, className: "inline-flex items-center gap-1.5 rounded bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200 dark:bg-odp-bgSoft dark:text-odp-fgStrong dark:hover:bg-odp-focusBg", children: [r.jsx(le, { size: 16 }), "\uCDE8\uC18C"] }), r.jsxs("button", { type: "button", onClick: g, className: "inline-flex items-center gap-1.5 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700", children: [r.jsx(ie, { size: 16 }), "\uC0BD\uC785"] })] })] }) });
}
function Jn({ isOpen: e, file: t, onClose: n, onConfirm: s }) {
  const [o, a] = x.useState("");
  return x.useEffect(() => {
    if (!e || !t) {
      a("");
      return;
    }
    const l = URL.createObjectURL(t);
    return a(l), () => {
      URL.revokeObjectURL(l);
    };
  }, [e, t]), r.jsx(z, { isOpen: e && !!t, onClose: n, contentClassName: "max-w-2xl w-[min(96vw,42rem)] max-h-[90vh] h-[min(90vh,720px)]", resizeHeight: true, children: o ? r.jsx(lr, { imageSrc: o, ...(t == null ? void 0 : t.name) ? { fileName: t.name } : {}, onCancel: n, onConfirm: s }) : null });
}
const Vr = 8192, Yr = 16;
function Me(e) {
  return Math.min(Vr, Math.max(Yr, Math.round(e)));
}
function Xr(e) {
  const t = (e || "#ffffff").trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t) ? t : "#ffffff";
}
async function Fe(e) {
  const t = Me(e.width), n = Me(e.height), s = Xr(e.background ?? "#ffffff"), o = document.createElement("canvas");
  o.width = t, o.height = n;
  const a = o.getContext("2d");
  if (!a) throw new Error("Canvas 2D unavailable");
  a.clearRect(0, 0, t, n), a.fillStyle = s, a.fillRect(0, 0, t, n);
  const l = await new Promise((c) => {
    o.toBlob((i) => c(i), "image/png");
  });
  if (!l) throw new Error("Failed to encode whiteboard PNG");
  return new File([l], `whiteboard-${t}x${n}.png`, { type: "image/png" });
}
const qr = [{ id: "hd", label: "1280\xD7720", width: 1280, height: 720 }, { id: "fhd", label: "1920\xD71080", width: 1920, height: 1080 }, { id: "sq", label: "1080\xD71080", width: 1080, height: 1080 }, { id: "a4", label: "A4~", width: 794, height: 1123 }], Qr = [{ id: "white", label: "\uD770\uC0C9", value: "#ffffffff" }, { id: "paper", label: "\uD06C\uB9BC", value: "#fff8e7ff" }, { id: "gray", label: "\uD68C\uC0C9", value: "#f3f4f6ff" }, { id: "black", label: "\uAC80\uC815", value: "#111827ff" }, { id: "clear", label: "\uD22C\uBA85", value: "#00000000" }];
function es({ isOpen: e, onClose: t, onConfirm: n, disabled: s = false }) {
  const [o, a] = x.useState(1920), [l, c] = x.useState(1080), [i, g] = x.useState("#ffffffff"), [f, N] = x.useState(""), [p, y] = x.useState(false), [b, m] = x.useState("");
  x.useEffect(() => {
    e && (a(1920), c(1080), g("#ffffffff"), N(""), y(false));
  }, [e]);
  const v = Dt(X(i) || "#ffffffff");
  x.useEffect(() => {
    if (!e) {
      m("");
      return;
    }
    let u = false, h = "";
    return (async () => {
      try {
        const I = await Fe({ width: o, height: l, background: i });
        if (u) return;
        h = URL.createObjectURL(I), m(h);
      } catch {
        u || m("");
      }
    })(), () => {
      u = true, h && URL.revokeObjectURL(h);
    };
  }, [e, o, l, i]);
  const w = x.useMemo(() => {
    const h = Math.min(1, 220 / Math.max(o, l, 1));
    return { width: Math.max(24, Math.round(o * h)), height: Math.max(24, Math.round(l * h)) };
  }, [o, l]), S = async () => {
    if (!(s || p)) {
      if (o < 16 || l < 16) {
        N("\uD06C\uAE30\uB294 16px \uC774\uC0C1\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4.");
        return;
      }
      y(true), N("");
      try {
        const u = await Fe({ width: o, height: l, background: i });
        await n(u), t();
      } catch (u) {
        N(u instanceof Error ? u.message : "\uD654\uC774\uD2B8\uBCF4\uB4DC\uB97C \uB123\uB294 \uB370 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.");
      } finally {
        y(false);
      }
    }
  }, C = (u) => {
    u.key === "Enter" && (!(u.metaKey || u.ctrlKey) || u.altKey || u.shiftKey || u.nativeEvent.isComposing || u.keyCode === 229 || (u.preventDefault(), u.stopPropagation(), S()));
  }, E = p || s;
  return r.jsx(z, { isOpen: e, onClose: t, ignoreEnterInFields: true, children: r.jsxs("div", { className: "flex flex-col gap-4 p-6", children: [r.jsxs("div", { className: "flex items-center gap-2", children: [r.jsx(Ht, { size: 20, className: "text-gray-700 dark:text-odp-fgStrong", "aria-hidden": true }), r.jsx("h2", { className: "text-lg font-bold text-gray-800 dark:text-odp-fgStrong", children: "\uD654\uC774\uD2B8\uBCF4\uB4DC \uB9CC\uB4E4\uAE30" })] }), r.jsxs("p", { className: "text-xs leading-5 text-gray-500 dark:text-odp-muted", children: ["\uBE48 \uCE94\uBC84\uC2A4 PNG\uB97C \uB9CC\uB4E4\uC5B4 \uB178\uD2B8\uC5D0", " ", r.jsx("code", { className: "rounded bg-gray-100 px-1 dark:bg-odp-bgSoft", children: "![[path]]" }), " ", "\uB85C \uB123\uC740 \uB4A4, \uD06C\uAC8C \uBCF4\uAE30(\uB354\uBE14\uD074\uB9AD)\uC5D0\uC11C \uC5F0\uD544 \uBC84\uD2BC\uC744 \uB204\uB974\uBA74 \uADF8\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4."] }), r.jsx("div", { className: "flex flex-wrap gap-1.5", children: qr.map((u) => r.jsx("button", { type: "button", disabled: E, className: `rounded-md border px-2 py-1 text-[11px] ${o === u.width && l === u.height ? "border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-200" : "border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-odp-borderStrong dark:text-odp-muted dark:hover:bg-odp-bgSoft"}`, onClick: () => {
    a(u.width), c(u.height);
  }, children: u.label }, u.id)) }), r.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [r.jsxs("label", { className: "block", children: [r.jsx("span", { className: "mb-1 block text-sm font-medium text-gray-700 dark:text-odp-fgStrong", children: "\uB108\uBE44 (px)" }), r.jsx("input", { type: "number", min: 16, max: 8192, value: o, disabled: E, onChange: (u) => a(Number(u.target.value) || 16), onKeyDown: C, className: "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-50 dark:border-odp-borderStrong dark:bg-odp-bgSoft" })] }), r.jsxs("label", { className: "block", children: [r.jsx("span", { className: "mb-1 block text-sm font-medium text-gray-700 dark:text-odp-fgStrong", children: "\uB192\uC774 (px)" }), r.jsx("input", { type: "number", min: 16, max: 8192, value: l, disabled: E, onChange: (u) => c(Number(u.target.value) || 16), onKeyDown: C, className: "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-50 dark:border-odp-borderStrong dark:bg-odp-bgSoft" })] })] }), r.jsxs("div", { className: "flex flex-col gap-2", children: [r.jsx("span", { className: "text-sm font-medium text-gray-700 dark:text-odp-fgStrong", children: "\uBC30\uACBD\uC0C9" }), r.jsx("div", { className: "flex flex-wrap gap-1.5", children: Qr.map((u) => r.jsxs("button", { type: "button", disabled: E, "aria-label": u.label, className: `inline-flex h-8 items-center gap-1.5 rounded-md border px-2 text-[11px] ${i.toLowerCase() === u.value ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/40" : "border-gray-300 dark:border-odp-borderStrong"}`, onClick: () => g(u.value), children: [r.jsx("span", { className: "inline-block h-4 w-4 overflow-hidden rounded border border-black/10", style: ve, children: r.jsx("span", { className: "block h-full w-full", style: { backgroundColor: u.value } }) }), u.label] }, u.id)) }), r.jsxs("div", { className: "rounded-md border border-gray-200 p-3 dark:border-odp-borderStrong", children: [r.jsx("div", { className: "[&_.react-colorful]:h-36 [&_.react-colorful]:w-full", children: r.jsx(ir, { color: v, onChange: (u) => {
    const h = X(u.startsWith("#") ? u : `#${u}`);
    h && g(h);
  } }) }), r.jsx(dr, { alpha: true, prefixed: true, color: v, onChange: (u) => {
    const h = X(u.startsWith("#") ? u : `#${u}`);
    h && g(h);
  }, className: "mt-2 w-full rounded border border-gray-300 bg-white px-2 py-1.5 font-mono text-xs dark:border-odp-borderStrong dark:bg-odp-bgSoft" })] })] }), r.jsxs("div", { className: "flex flex-col items-center gap-2 rounded-md border border-dashed border-gray-300 p-4 dark:border-odp-borderStrong", style: ve, children: [b ? r.jsx("img", { src: b, alt: "\uD654\uC774\uD2B8\uBCF4\uB4DC \uBBF8\uB9AC\uBCF4\uAE30", style: { width: w.width, height: w.height }, className: "object-contain shadow-sm" }) : r.jsx("div", { className: "flex h-28 w-40 items-center justify-center text-xs text-gray-400", children: "\uBBF8\uB9AC\uBCF4\uAE30" }), r.jsxs("span", { className: "text-[10px] text-gray-500 dark:text-odp-muted", children: [o, " \xD7 ", l, "px"] })] }), f ? r.jsx("p", { className: "text-xs text-red-600 dark:text-red-400", children: f }) : null, r.jsxs("div", { className: "flex justify-end gap-2", children: [r.jsxs("button", { type: "button", onClick: t, disabled: p, className: "inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50 dark:border-odp-borderStrong dark:hover:bg-odp-bgSoft", children: [r.jsx(le, { size: 14, "aria-hidden": true }), "\uCDE8\uC18C"] }), r.jsxs("button", { type: "button", onClick: () => {
    S();
  }, disabled: E, className: "inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50", children: [p ? r.jsx(Wt, { size: 14, className: "animate-spin", "aria-hidden": true }) : r.jsx(ie, { size: 14, "aria-hidden": true }), "\uC0BD\uC785"] })] })] }) });
}
function ts() {
  const [e, t] = x.useState(je);
  x.useEffect(() => {
    const s = () => t(je());
    return window.addEventListener(ke, s), () => {
      window.removeEventListener(ke, s);
    };
  }, []);
  const n = x.useCallback((s) => {
    t((o) => {
      const a = typeof s == "function" ? s(o) : !!s;
      return Tt(a), a;
    });
  }, []);
  return [e, n];
}
const Zr = 48, De = /data:image\/([a-z0-9.+-]+);base64,([a-z0-9+/=]+)/gi, Xe = He.define(), qe = He.define(), Qe = new de();
function Jr(e) {
  const t = [];
  De.lastIndex = 0;
  let n;
  for (; (n = De.exec(e)) !== null; ) {
    const s = n[1] ?? "image", o = n[2] ?? "";
    if (o.length < Zr) continue;
    const a = n[0], l = a.length - o.length, c = n.index + l;
    t.push({ from: c, to: n.index + a.length, mime: s });
  }
  return t;
}
function en(e, t) {
  const n = Math.round(t * 3 / 4), s = n >= 1024 * 1024 ? `${(n / (1024 * 1024)).toFixed(1)}MB` : n >= 1024 ? `${Math.max(1, Math.round(n / 1024))}KB` : `${n}B`;
  return `\u2026${e} ${s}\u2026`;
}
class tn extends cr {
  constructor(t, n, s) {
    super(), this.label = t, this.from = n, this.to = s;
  }
  toDOM(t) {
    const n = document.createElement("span");
    return n.textContent = this.label, n.className = "cm-base64-image-fold", n.title = "Click to expand base64 image data", n.addEventListener("mousedown", (s) => {
      s.preventDefault(), s.stopPropagation(), t.dispatch({ selection: { anchor: this.from }, effects: Xe.of({ from: this.from, to: this.to }) }), t.focus();
    }), n.addEventListener("click", (s) => {
      s.preventDefault();
    }), n;
  }
  ignoreEvent() {
    return false;
  }
  eq(t) {
    return this.label === t.label && this.from === t.from && this.to === t.to;
  }
}
function rn(e, t, n) {
  return e.some((s) => s.from === t && s.to === n);
}
function Te(e, t) {
  const n = [], s = [];
  for (let o = 1; o <= e.doc.lines; o += 1) {
    const a = e.doc.line(o);
    for (const l of Jr(a.text)) {
      const c = a.from + l.from, i = a.from + l.to;
      if (rn(t, c, i)) {
        s.push({ from: c, to: i });
        continue;
      }
      n.push(we.replace({ widget: new tn(en(l.mime, i - c), c, i) }).range(c, i));
    }
  }
  return { deco: we.set(n, true), expanded: s };
}
const Ze = ze.define({ create(e) {
  return Te(e, []);
}, update(e, t) {
  let n = e.expanded;
  t.docChanged && n.length && (n = n.map(({ from: o, to: a }) => ({ from: t.changes.mapPos(o, 1), to: t.changes.mapPos(a, -1) })).filter(({ from: o, to: a }) => o < a));
  let s = n !== e.expanded;
  for (const o of t.effects) o.is(Xe) ? (n = [{ from: o.value.from, to: o.value.to }], s = true) : o.is(qe) && n.length > 0 && (n = [], s = true);
  return t.docChanged || s ? Te(t.state, n) : e;
}, provide: (e) => ce.decorations.from(e, (t) => t.deco) }), nn = ce.domEventHandlers({ mousedown(e, t) {
  const n = t.state.field(Ze, false);
  if (!n || n.expanded.length === 0) return false;
  const s = e.target;
  if (!(s instanceof Node) || !t.dom.contains(s)) return false;
  const o = t.posAtDOM(s, 0);
  return o !== -1 && n.expanded.some(({ from: a, to: l }) => o >= a && o <= l) || t.dispatch({ effects: qe.of(null) }), false;
} });
function Je() {
  return [Ze, nn];
}
function rs(e) {
  return Qe.of(e ? Je() : []);
}
function ns(e, t) {
  if (e) try {
    e.dispatch({ effects: Qe.reconfigure(t ? Je() : []) });
  } catch {
  }
}
const et = new de();
function sn(e, t, n) {
  let s = false;
  return Ve(e).between(t, n, () => {
    s = true;
  }), s;
}
function on(e) {
  const t = [], n = e.doc.toString();
  return $(e).iterate({ enter(s) {
    if (s.name !== "FencedCode") return;
    const o = Ye(n, s.from, s.to);
    o && t.push(o);
  } }), t;
}
function tt(e, t, n) {
  return e.some((s) => s.from === t && s.to === n);
}
const rt = ze.define({ create() {
  return [];
}, update(e, t) {
  let n = e;
  t.docChanged && n.length && (n = n.map(({ from: o, to: a }) => ({ from: t.changes.mapPos(o, 1), to: t.changes.mapPos(a, -1) })).filter(({ from: o, to: a }) => o < a));
  let s = n !== e;
  for (const o of t.effects) if (o.is(O)) tt(n, o.value.from, o.value.to) || (n = [...n, o.value], s = true);
  else if (o.is(F)) {
    const a = n.filter((l) => l.from !== o.value.from || l.to !== o.value.to);
    a.length !== n.length && (n = a, s = true);
  }
  return s ? n : e;
} });
function Ie(e) {
  const t = e.state.field(rt), n = [];
  for (const s of on(e.state)) tt(t, s.from, s.to) || sn(e.state, s.from, s.to) || n.push(F.of(s));
  n.length > 0 && e.dispatch({ effects: n });
}
const an = Ge.fromClass(class {
  constructor(e) {
    Ie(e);
  }
  update(e) {
    e.docChanged && Ie(e.view);
  }
}), ln = Ue.of((e, t) => {
  const n = e.doc.toString();
  let s = null;
  return $(e).iterate({ enter(o) {
    if (o.name !== "FencedCode" || e.doc.lineAt(o.from).from !== t) return;
    const l = Ye(n, o.from, o.to);
    if (l) return s = l, false;
  } }), s;
});
function nt() {
  return [rt, We(), ln, an];
}
function ss(e) {
  return et.of(e ? nt() : []);
}
function os(e, t) {
  if (e) try {
    e.dispatch({ effects: et.reconfigure(t ? nt() : []) });
  } catch {
  }
}
function dn(e) {
  var _a, _b;
  if (!(e == null ? void 0 : e.state)) return false;
  const t = (_b = (_a = e.state.selection) == null ? void 0 : _a.main) == null ? void 0 : _b.head;
  if (typeof t != "number") return false;
  const n = e.state.doc.lineAt(t);
  return e.dispatch({ changes: { from: n.from, to: n.from, insert: `
` }, selection: { anchor: n.from }, scrollIntoView: true }), true;
}
function as(e) {
  return e.altKey || !e.shiftKey || !(e.ctrlKey || e.metaKey) ? false : (e.key || "").toLowerCase() === "enter" ? true : e.code === "Enter" || e.code === "NumpadEnter";
}
const cn = { key: "Mod-Shift-Enter", preventDefault: true, run: dn }, ls = H.highest(W.of([cn]));
function un(e, t, n) {
  var _a, _b;
  let s = "";
  if ($(e).iterate({ from: t, to: n, enter(l) {
    if (l.name === "CodeInfo") return s = e.doc.sliceString(l.from, l.to).trim(), false;
  } }), s) return s;
  const o = e.doc.lineAt(t).text;
  return ((_b = (_a = /^`{3,}\s*([^\s`]+)/.exec(o)) == null ? void 0 : _a[1]) == null ? void 0 : _b.trim()) ?? "";
}
function D(e, t) {
  let s = $(e).resolveInner(t, -1);
  for (let o = s; o; o = o.parent) {
    if (o.name !== "FencedCode") continue;
    let a = -1, l = -1;
    for (let c = o.firstChild; c; c = c.nextSibling) if (c.name === "CodeText") {
      a = c.from, l = c.to;
      break;
    }
    return a < 0 || l < a || t < a || t > l ? null : { language: un(e, o.from, o.to), bodyFrom: a, bodyTo: l };
  }
  return null;
}
function st(e) {
  return pr(e, br());
}
function Le(e, t) {
  var _a;
  const n = ((_a = e.match(/^ */)) == null ? void 0 : _a[0]) ?? "";
  return Math.min(n.length, t);
}
function ue(e, t, n, s, o) {
  const a = [], l = e.doc.lineAt(Math.max(s, t)), c = Math.max(s, Math.min(o, n)), i = e.doc.lineAt(Math.max(t, Math.min(c, n)));
  for (let g = l.number; g <= i.number; g += 1) {
    const f = e.doc.line(g);
    f.from >= n || f.to < t || f.from < t || f.from >= n || s < f.to && o > f.from && a.push(f.from);
  }
  return a;
}
function fn(e, t) {
  const { from: n, to: s, empty: o } = e.selection.main, a = D(e, n);
  if (!a) return null;
  if (!o) {
    const p = D(e, Math.max(n, s - 1));
    if (!p || p.bodyFrom !== a.bodyFrom) return null;
  }
  const l = Math.max(1, Math.round(t)), c = " ".repeat(l);
  if (o) return { changes: { from: n, insert: c }, selection: A.cursor(n + c.length), userEvent: "input.indent" };
  const i = ue(e, a.bodyFrom, a.bodyTo, n, s);
  if (i.length === 0) return null;
  const g = i.map((p) => ({ from: p, insert: c })), f = i[0], N = s + i.length * c.length;
  return { changes: g, selection: A.range(f, N), userEvent: "input.indent" };
}
function mn(e, t) {
  const { from: n, to: s, empty: o } = e.selection.main, a = D(e, n);
  if (!a) return null;
  if (!o) {
    const y = D(e, Math.max(n, s - 1));
    if (!y || y.bodyFrom !== a.bodyFrom) return null;
  }
  const l = Math.max(1, Math.round(t)), c = o ? (() => {
    const y = e.doc.lineAt(n);
    return y.from < a.bodyFrom || y.from >= a.bodyTo ? [] : [y.from];
  })() : ue(e, a.bodyFrom, a.bodyTo, n, s);
  if (c.length === 0) return null;
  const i = [];
  let g = 0, f = 0;
  for (let y = c.length - 1; y >= 0; y -= 1) {
    const b = c[y], m = e.doc.lineAt(b), v = Le(m.text, l);
    v !== 0 && (i.push({ from: b, to: b + v, insert: "" }), f += v, b < n && (g += v));
  }
  if (f === 0) return { changes: [], userEvent: "delete.dedent" };
  if (o) {
    const y = c[0], b = n - y, m = Le(e.doc.lineAt(y).text, l), v = b <= m ? y : n - m;
    return { changes: i, selection: A.cursor(v), userEvent: "delete.dedent" };
  }
  const N = Math.max(c[0], n - g), p = Math.max(N, s - f);
  return { changes: i, selection: A.range(N, p), userEvent: "delete.dedent" };
}
function ot(e) {
  const t = D(e, e.selection.main.from);
  return t ? st(t.language) : null;
}
function xn(e) {
  const t = ot(e.state);
  if (t == null) return false;
  const n = fn(e.state, t);
  return n ? (e.dispatch(n), true) : false;
}
function hn(e) {
  const t = ot(e.state);
  if (t == null) return false;
  const n = mn(e.state, t);
  return n ? (e.dispatch(n), true) : false;
}
const gn = { key: "Tab", run: xn, shift: hn }, is = H.high(W.of([gn]));
function ds() {
  return ur.of(" ".repeat(st("")));
}
function pn(e) {
  const { from: t, to: n, empty: s } = e.selection.main, o = D(e, t);
  if (!o) return null;
  if (!s) {
    const c = D(e, Math.max(t, n - 1));
    if (!c || c.bodyFrom !== o.bodyFrom) return null;
  }
  const a = s ? (() => {
    const c = e.doc.lineAt(t);
    return c.from < o.bodyFrom || c.from >= o.bodyTo ? [] : [c.from];
  })() : ue(e, o.bodyFrom, o.bodyTo, t, n);
  if (a.length === 0) return null;
  const l = a.map((c) => {
    const i = e.doc.lineAt(c), g = Math.min(i.to, o.bodyTo);
    return { from: i.from, text: e.doc.sliceString(i.from, g) };
  });
  return { language: o.language, lines: l };
}
function bn(e) {
  return e.map((t) => {
    var _a;
    const n = ((_a = /^\s*/.exec(t.text)) == null ? void 0 : _a[0].length) ?? 0, s = t.from + n, o = t.from + t.text.length;
    return { from: s, to: o, content: t.text.slice(n) };
  });
}
function yn(e) {
  return e.map((t) => t.to != null && t.to !== t.from ? { from: t.from, to: t.to, insert: t.insert } : { from: t.from, insert: t.insert });
}
function vn(e) {
  const t = pn(e);
  if (!t) return null;
  const n = yr(t.language);
  let s = null;
  if (n.line ? s = vr(t.lines, n.line) : n.block && (s = jr(bn(t.lines), n.block.open, n.block.close)), !s || s.length === 0) return null;
  const o = yn(s), { from: a, to: l, empty: c } = e.selection.main, i = e.changes(o);
  return c ? { changes: i, selection: A.cursor(i.mapPos(a, 1)), userEvent: "input.comment" } : { changes: i, selection: A.range(i.mapPos(a, -1), i.mapPos(l, 1)), userEvent: "input.comment" };
}
function jn(e) {
  if (e.state.readOnly) return false;
  const t = vn(e.state);
  return t ? (e.dispatch(t), true) : false;
}
const kn = { key: "Mod-/", run: jn }, cs = H.high(W.of([kn])), at = new Lt("s3haim-note-cover-fold");
at.version(1).stores({ folds: "key, updatedAt" });
const lt = at.folds;
function Nn(e, t) {
  return `cover-fold:${It(e, t)}`;
}
function us(e) {
  return !(e == null ? void 0 : e.id) || e.type !== "s3" && e.type !== "local" && e.type !== "webdav" ? null : Nn(e.type, e.id);
}
async function Sn(e) {
  if (!e) return null;
  const t = await lt.get(e);
  return !t || typeof t.collapsed != "boolean" ? null : t.collapsed;
}
async function wn(e, t) {
  e && await lt.put({ key: e, collapsed: !!t, updatedAt: Date.now() });
}
function P(e) {
  const t = Math.min(e.length, 2e6);
  return At(e.sliceString(0, t));
}
function T(e) {
  const t = P(e.doc);
  if (!t) return null;
  const n = e.doc.lineAt(t.from);
  return n.to >= t.to ? null : { from: n.to, to: t.to };
}
function R(e, t) {
  let n = false;
  return Ve(e).between(t.from, t.to, () => {
    n = true;
  }), n;
}
function Cn(e, t) {
  return e.from === t.from && e.to === t.to;
}
function En(e, t) {
  const n = e.doc.lineAt(t);
  let s = false;
  return $(e).iterate({ from: n.from, to: Math.min(n.to, n.from + 1), enter(o) {
    const a = o.type.name;
    if (a.startsWith("ATXHeading") || a.startsWith("SetextHeading")) return s = true, false;
  } }), s;
}
function J(e, t) {
  const n = P(e.doc);
  if (n) {
    const a = e.doc.lineAt(n.from);
    if (t === a.from) {
      const l = T(e);
      if (l) return { ...l, kind: "cover" };
    }
    if (t >= n.from && t < n.to) return null;
  }
  if (!En(e, t)) return null;
  const s = e.doc.lineAt(t), o = gr(e, s.from, s.to);
  return !o || o.from >= o.to ? null : { ...o, kind: "heading" };
}
const B = hr.define({ combine: (e) => e[e.length - 1] ?? null }), it = new de();
function Mn(e) {
  return it.of(B.of(e));
}
function fs(e, t) {
  e.dispatch({ effects: it.reconfigure(B.of(t)) });
}
function Fn(e, t) {
  const n = document.createElement("button");
  n.type = "button", n.className = `cm-note-cover-fold-chevron cursor-pointer cm-fold-chevron--${t}`;
  const s = t === "cover" ? e ? "\uD45C\uC9C0 \uC811\uAE30" : "\uD45C\uC9C0 \uD3BC\uCE58\uAE30" : e ? "\uD5E4\uB529 \uC811\uAE30" : "\uD5E4\uB529 \uD3BC\uCE58\uAE30";
  n.setAttribute("aria-label", s), n.title = s, n.dataset.foldKind = t, n.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const o = n.querySelector("svg");
  return o && (o.style.transform = e ? "rotate(0deg)" : "rotate(-90deg)", o.style.transformOrigin = "50% 50%"), n;
}
class Ae extends xr {
  constructor(t, n) {
    super(), this.open = t, this.kind = n;
  }
  eq(t) {
    return this.open === t.open && this.kind === t.kind;
  }
  toDOM() {
    return Fn(this.open, this.kind);
  }
}
let oe = 0;
function dt(e, t) {
  const n = e.coordsAtPos(t.from), s = e.coordsAtPos(t.to);
  if (!n || !s) return null;
  const o = e.contentDOM.getBoundingClientRect(), a = Math.min(n.top, s.top), l = Math.max(n.bottom, s.bottom), c = Math.max(0, l - a);
  if (c < 2) return null;
  const i = document.createElement("div");
  return i.className = "cm-note-cover-fold-motion", i.style.cssText = ["position:fixed", `top:${a}px`, `left:${o.left}px`, `width:${Math.max(0, o.width)}px`, `height:${c}px`, "overflow:hidden", "pointer-events:none", "z-index:6", "background:var(--md-bk-color, var(--cm-background, #fff))"].join(";"), document.body.appendChild(i), i;
}
async function Dn(e, t) {
  const n = ++oe, s = dt(e, t);
  if (!s) {
    e.dispatch({ effects: F.of(t) });
    return;
  }
  try {
    await ae(s, { height: 0, opacity: 0.35 }, { duration: 0.22, ease: "easeInOut" });
  } catch {
  }
  n === oe && T(e.state) && e.dispatch({ effects: F.of(t) }), s.remove();
}
async function Tn(e, t) {
  ++oe, e.dispatch({ effects: O.of(t) });
  const n = T(e.state);
  if (!n) return;
  const s = dt(e, n);
  if (s) {
    try {
      await ae(s, { height: 0, opacity: 0 }, { duration: 0.22, ease: "easeInOut" });
    } catch {
    }
    s.remove();
  }
}
function ct(e, t) {
  var _a;
  const n = (_a = e == null ? void 0 : e.querySelector) == null ? void 0 : _a.call(e, "svg");
  n instanceof SVGElement && ae(n, { transform: t ? "rotate(0deg)" : "rotate(-90deg)" }, { duration: 0.18, ease: "easeInOut" });
}
function Pe(e, t) {
  const n = R(e.state, t);
  return e.dispatch({ effects: n ? O.of(t) : F.of(t) }), true;
}
function _e(e) {
  const t = T(e.state);
  if (!t) return false;
  const s = !R(e.state, t), o = e.dom.querySelector('.cm-note-cover-fold-chevron[data-fold-kind="cover"]');
  return ct(o, !s), (async () => {
    s ? await Dn(e, t) : await Tn(e, t);
    const a = e.state.facet(B);
    a && wn(a, s);
  })(), true;
}
function Re(e, t) {
  const n = T(e.state);
  if (!n) return;
  const s = R(e.state, n);
  t && !s ? e.dispatch({ effects: F.of(n) }) : !t && s && e.dispatch({ effects: O.of(n) });
}
function In() {
  return Ge.fromClass(class {
    constructor(e) {
      __publicField(this, "lastKey", null);
      __publicField(this, "hadCover", false);
      __publicField(this, "loadGen", 0);
      this.view = e, this.syncKeyAndMaybeRestore();
    }
    update(e) {
      const t = e.state.facet(B) !== this.lastKey, s = !!P(e.state.doc), o = s && !this.hadCover;
      this.hadCover = s, (t || o) && this.syncKeyAndMaybeRestore();
    }
    syncKeyAndMaybeRestore() {
      const e = this.view.state.facet(B);
      this.lastKey = e;
      const t = P(this.view.state.doc);
      if (this.hadCover = !!t, !t) return;
      if (!e) {
        Re(this.view, true);
        return;
      }
      const n = ++this.loadGen;
      Sn(e).then((s) => {
        n === this.loadGen && Re(this.view, s !== false);
      });
    }
  });
}
function Ln(e) {
  return e.transactions.some((t) => t.effects.some((n) => n.is(F) || n.is(O)));
}
function ms() {
  return [Mn(null), We({ preparePlaceholder(e, t) {
    const n = T(e);
    return n && Cn(n, t) ? "cover" : "heading";
  }, placeholderDOM(e, t, n) {
    const s = document.createElement("span");
    return s.className = "cm-foldPlaceholder", s.textContent = n === "cover" ? "\u2026\uD45C\uC9C0\u2026" : "\u2026", s.setAttribute("aria-hidden", "true"), s.onclick = t, s;
  } }), Ue.of((e, t) => {
    const n = P(e.doc);
    if (!n) return null;
    const s = e.doc.lineAt(n.from);
    return t !== s.from ? null : T(e);
  }), fr({ class: "cm-note-cover-fold-gutter", lineMarker(e, t) {
    const n = J(e.state, t.from);
    if (!n) return null;
    const s = !R(e.state, n);
    return new Ae(s, n.kind);
  }, lineMarkerChange: (e) => e.docChanged || e.viewportChanged || Ln(e), initialSpacer: () => new Ae(true, "heading"), domEventHandlers: { mousedown(e, t, n) {
    if (!(n instanceof MouseEvent) || n.button !== 0) return false;
    const s = J(e.state, t.from);
    if (!s) return false;
    if (s.kind === "cover") {
      if (!_e(e)) return false;
    } else {
      const o = n.target instanceof Element ? n.target.closest(".cm-note-cover-fold-chevron") : null;
      ct(o, R(e.state, s)), Pe(e, s);
    }
    return n.preventDefault(), n.stopPropagation(), true;
  } } }), mr({ domEventHandlers: { mousedown(e, t, n) {
    if (!(n instanceof MouseEvent) || n.button !== 0) return false;
    const s = P(e.state.doc);
    if (s && t.from >= s.from && t.from < s.to) return _e(e) ? (n.preventDefault(), true) : false;
    const o = J(e.state, t.from);
    return !o || o.kind !== "heading" ? false : (Pe(e, o), n.preventDefault(), true);
  } } }), In(), ce.theme({ ".cm-note-cover-fold-gutter": { width: "1.1rem" }, ".cm-note-cover-fold-gutter .cm-gutterElement": { display: "flex", alignItems: "center", justifyContent: "center", padding: "0" }, ".cm-note-cover-fold-chevron": { display: "inline-flex", alignItems: "center", justifyContent: "center", width: "1rem", height: "1rem", padding: "0", margin: "0", border: "none", background: "transparent", color: "inherit", opacity: "0.65", cursor: "pointer", lineHeight: "1" }, ".cm-note-cover-fold-chevron:hover": { opacity: "1" }, ".cm-note-cover-fold-chevron svg": { display: "block" } })];
}
function xs(e) {
  var _a, _b;
  if (!e) return [];
  const t = [], n = /* @__PURE__ */ new Set(), s = (o) => {
    if (!o || !o.size) return;
    const a = String(o.size);
    n.has(a) || (n.add(a), t.push(o));
  };
  if ((_a = e.files) == null ? void 0 : _a.length) for (const o of e.files) o && (((_b = o.type) == null ? void 0 : _b.startsWith("image/")) || !o.type && o.size > 0) && s(o);
  if (e.items) for (const o of e.items) {
    if (o.kind !== "file") continue;
    const a = o.type || "";
    (a.startsWith("image/") || a === "") && s(o.getAsFile());
  }
  return t;
}
function An(e, t) {
  return t != null && e === t;
}
function hs(e) {
  const t = e.externalValue ?? "";
  return (e.liveMarkdown ?? "") === t ? false : e.userEdited ? !(!e.fileChanged && An(t, e.lastEmittedMd) || !e.fileChanged && e.localInputActive) : true;
}
function gs(e) {
  const t = e.markdown ?? "", n = e.parentMarkdown ?? "";
  return !(t === n || t === "" && n !== "" && !e.userEdited);
}
const Pn = [{ key: "Ctrl-b", mac: "Cmd-b", preventDefault: true, run: kr }, { key: "Ctrl-i", mac: "Cmd-i", preventDefault: true, run: Nr }, { key: "Ctrl-u", mac: "Cmd-u", preventDefault: true, run: wr, shift: Sr }, { key: "Ctrl-o", mac: "Cmd-o", preventDefault: true, run: Cr }, { key: "Shift-Ctrl-s", mac: "Shift-Cmd-s", preventDefault: true, run: Er }, { key: "Ctrl-ArrowUp", mac: "Cmd-ArrowUp", preventDefault: true, run: Mr }, { key: "Ctrl-ArrowDown", mac: "Cmd-ArrowDown", preventDefault: true, run: Fr }, ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((e) => ({ key: `Ctrl-${e}`, mac: `Cmd-${e}`, preventDefault: true, run: (t) => Ce(t, e) })), { key: "Ctrl-0", mac: "Cmd-0", preventDefault: true, run: (e) => Ce(e, 10) }, { any: (e, t) => (t.ctrlKey || t.metaKey) && t.altKey && t.code === "KeyC" ? Dr(e) : Tr(t, e) }], ps = H.high(W.of(Pn));
export {
  Xn as C,
  qn as E,
  Qn as H,
  Zn as I,
  Pn as M,
  es as W,
  Jn as a,
  ns as b,
  os as c,
  fs as d,
  dn as e,
  xs as f,
  us as g,
  ls as h,
  as as i,
  cs as j,
  ms as k,
  rs as l,
  ss as m,
  D as n,
  is as o,
  ps as p,
  ds as q,
  hs as r,
  gs as s,
  ts as u
};
