import { a as T } from "./previewSelectionSync-CR47qWxc.js";
import { s as _ } from "./haimCodeTabSettings-B-S365oc.js";
import { i as I, C as P } from "./CoverSlide-YkRMiIfn.js";
import { r as S, j as v } from "./vendor-react-BPvvDyqO.js";
import { bd as B, be as D, bf as j, bg as O, bh as F } from "./index-CU9hBJmj.js";
const R = "h1, h2, h3, h4, h5, h6", p = 2, $ = "md-preview-heading-folded", x = "md-preview-heading-section-hidden";
function E(t) {
  const n = String(t || "").trim();
  return !(!n.startsWith("#") || I(n));
}
function m(t) {
  const n = String(t || "").trim();
  if (!n.startsWith("#")) return "";
  const o = n.slice(1);
  if (!o) return "";
  try {
    return decodeURIComponent(o);
  } catch {
    return o;
  }
}
function C(t) {
  return String(t || "").trim().toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function w(t) {
  return String(t || "").trim().toLowerCase().replace(/\s+/g, " ");
}
function d(t, n, o) {
  const i = String(n || "").trim();
  if (!i) return false;
  const l = String(o || "").trim();
  if (l && (l === i || l === encodeURIComponent(i))) return true;
  const e = String(t || "").trim();
  if (!e) return false;
  if (w(e) === w(i)) return true;
  const r = C(i), s = C(e);
  return !!(r && s && r === s);
}
function g() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}
function z(t) {
  for (let n = 0; n < 8; n += 1) {
    const o = getComputedStyle(t);
    if (!(t.classList.contains(x) || t.hasAttribute("hidden") || o.display === "none")) break;
    let l = false, e = t;
    for (; e && !l; ) {
      if (e instanceof HTMLElement && (e.classList.contains(x) || e.hasAttribute("hidden"))) {
        let s = e.previousElementSibling;
        for (; s; ) {
          if (s instanceof HTMLElement && s.classList.contains($)) {
            const c = s.querySelector(":scope > .md-preview-heading-fold-chevron");
            c instanceof HTMLButtonElement && (c.click(), l = true);
            break;
          }
          s = s.previousElementSibling;
        }
      }
      e = e.parentElement;
    }
    if (!l) break;
  }
}
function M(t) {
  z(t);
  const n = g(), o = T(t);
  if (o) {
    const l = t.previousElementSibling ? 0 : Number.parseFloat(getComputedStyle(t).marginBlockStart || "0") || 0, e = t.getBoundingClientRect(), r = o.getBoundingClientRect(), s = o.scrollTop + (e.top - r.top) - p - l;
    o.scrollTo({ top: Math.max(0, s), behavior: n });
    return;
  }
  let i = t.parentElement;
  for (; i; ) {
    const l = getComputedStyle(i).overflowY;
    if (l === "auto" || l === "scroll" || l === "overlay") {
      _(i, t, { behavior: n });
      return;
    }
    i = i.parentElement;
  }
  t.scrollIntoView({ block: "start", behavior: n });
}
function q(t, n) {
  if (!t || typeof t.querySelectorAll != "function") return null;
  const o = m(n);
  if (!o) return null;
  try {
    const l = t.querySelector(`#${CSS.escape(o)}`);
    if (l instanceof HTMLElement) return l;
  } catch {
  }
  const i = t.querySelectorAll(R);
  for (const l of i) if (l instanceof HTMLElement && !l.closest("[data-note-cover-placeholder], [data-note-cover-preview]") && d(l.textContent || "", o, l.id || null)) return l;
  return null;
}
function re(t, n) {
  if (!E(t)) return false;
  if (!m(t)) {
    const l = n instanceof Element ? n : n && "firstElementChild" in n ? n.firstElementChild : null, e = l instanceof Element ? T(l) : null;
    return e ? (e.scrollTo({ top: 0, behavior: g() }), true) : false;
  }
  const i = q(n, t);
  return i ? (M(i), true) : false;
}
function G(t, n) {
  if (!t || t.isDestroyed) return null;
  const o = m(n);
  if (!o) return null;
  let i = null;
  return t.state.doc.descendants((l, e) => {
    if (i) return false;
    if (l.type.name === "heading") {
      const r = Number(l.attrs.level) || 1, s = l.textContent.trim(), c = l.attrs.id != null ? String(l.attrs.id) : null;
      return d(s, o, c) && (i = { pos: e, level: Math.min(6, Math.max(1, r)), text: s }), false;
    }
    if (l.type.name === "deepHeading") {
      const r = Number(l.attrs.level) || 7, s = l.textContent.trim(), c = l.attrs.id != null ? String(l.attrs.id) : null;
      return d(s, o, c) && (i = { pos: e, level: Math.min(10, Math.max(7, r)), text: s }), false;
    }
  }), i;
}
function le(t, n, o) {
  if (!t || t.isDestroyed || !E(n)) return false;
  const i = m(n), l = g();
  if (!i) {
    const r = t.view.dom.parentElement;
    let s = r instanceof HTMLElement ? r : t.view.dom;
    for (; s; ) {
      const c = getComputedStyle(s).overflowY;
      if (c === "auto" || c === "scroll" || c === "overlay") return s.scrollTo({ top: 0, behavior: l }), true;
      s = s.parentElement;
    }
    return false;
  }
  const e = G(t, n);
  if (!e) return false;
  try {
    t.chain().focus().setTextSelection(e.pos + 1).run();
    const r = t.view.nodeDOM(e.pos), s = r instanceof HTMLElement ? r : r instanceof Node && r.parentElement ? r.parentElement : null;
    return s ? (o || M(s), true) : false;
  } catch {
    return false;
  }
}
function U(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function se(t, n) {
  if (!t || !E(n)) return false;
  const o = m(n), i = g(), l = t.scrollDOM;
  if (!o) return l.scrollTo({ top: 0, behavior: i }), true;
  const e = t.state.doc;
  for (let s = 1; s <= e.lines; s += 1) {
    const c = e.line(s), h = /^(#{1,10})\s+(.+?)\s*$/.exec(c.text);
    if (!h) continue;
    const A = (h[2] || "").trim();
    if (!d(A, o)) continue;
    t.dispatch({ selection: { anchor: c.from } });
    const y = t.coordsAtPos(c.from);
    if (y) {
      const b = l.getBoundingClientRect(), N = l.scrollTop + (y.top - b.top) - p;
      l.scrollTo({ top: Math.max(0, N), behavior: i });
    } else {
      const b = t.lineBlockAt(c.from);
      l.scrollTo({ top: Math.max(0, b.top - p), behavior: i });
    }
    return true;
  }
  const r = new RegExp(`^${U(o)}\\s*$`, "i");
  for (let s = 1; s <= e.lines; s += 1) {
    const c = e.line(s);
    if (!r.test(c.text.trim())) continue;
    t.dispatch({ selection: { anchor: c.from } });
    const h = t.lineBlockAt(c.from);
    return l.scrollTo({ top: Math.max(0, h.top - p), behavior: i }), true;
  }
  return false;
}
function ie({ cover: t, getPresignedUrl: n }) {
  const o = B(t.pageSizeId) ? t.pageSizeId : D, i = S.useMemo(() => ({ ...j(), pageSizeId: o }), [o]), l = S.useMemo(() => O(o), [o]), e = S.useMemo(() => F(i), [i]);
  return v.jsx("div", { className: "md-note-cover-preview-light w-full bg-white text-gray-900", "data-note-cover-preview": "1", "data-color-mode": "light", "data-cover-page-size": o, style: e, children: v.jsx(P, { cover: t, getPresignedUrl: n, className: "md-note-cover-preview-slide mx-auto max-w-full shadow-[0_4px_16px_rgba(15,23,42,0.1)]", style: { width: "100%", height: "auto", aspectRatio: `${l.widthMm} / ${l.heightMm}` } }) });
}
const K = { js: "javascript", mjs: "javascript", cjs: "javascript", jsx: "javascript", ts: "typescript", tsx: "typescript", py: "python", sh: "bash", zsh: "bash", ksh: "bash", yml: "yaml", md: "markdown", htm: "xml", html: "xml", svg: "xml", cs: "csharp", "c++": "cpp", "c#": "csharp", rb: "ruby", rs: "rust", kt: "kotlin", ps1: "powershell", pwsh: "powershell" }, u = "//", f = "#", L = "--", V = ";", W = "%%", Y = "'", a = { open: "/*", close: "*/" }, k = { open: "<!--", close: "-->" }, X = { javascript: { line: u, block: a }, typescript: { line: u, block: a }, java: { line: u, block: a }, c: { line: u, block: a }, cpp: { line: u, block: a }, csharp: { line: u, block: a }, go: { line: u, block: a }, rust: { line: u, block: a }, kotlin: { line: u, block: a }, swift: { line: u, block: a }, php: { line: u, block: a }, "php-template": { line: u, block: a }, objectivec: { line: u, block: a }, arduino: { line: u, block: a }, less: { line: u, block: a }, scss: { line: u, block: a }, json: { line: u, block: a }, wasm: { line: u, block: a }, python: { line: f }, "python-repl": { line: f }, ruby: { line: f }, bash: { line: f }, shell: { line: f }, yaml: { line: f }, makefile: { line: f }, r: { line: f }, perl: { line: f }, graphql: { line: f }, powershell: { line: f }, sql: { line: L }, lua: { line: L }, ini: { line: V }, vbnet: { line: Y }, mermaid: { line: W }, css: { block: a }, xml: { block: k }, markdown: { block: k } }, H = { line: u, block: a };
function Z(t) {
  const n = String(t ?? "").trim().toLowerCase();
  return n ? K[n] ?? n : "";
}
function ce(t) {
  const n = Z(t);
  if (!n) return { ...H };
  const o = X[n];
  return o ? { ...o } : { ...H };
}
function ae(t, n) {
  var _a;
  if (!n || t.length === 0) return null;
  const o = [];
  let i = 1e9;
  for (const e of t) {
    const r = ((_a = /^\s*/.exec(e.text)) == null ? void 0 : _a[0].length) ?? 0, s = r === e.text.length, c = e.text.slice(r, r + n.length) === n ? r : -1;
    r < e.text.length && r < i && (i = r), o.push({ from: e.from, text: e.text, comment: c, indent: r, empty: s, single: false });
  }
  if (i < 1e9) for (const e of o) e.indent < e.text.length && (e.indent = i);
  if (o.length === 1 && (o[0].single = true), o.some((e) => e.comment < 0 && (!e.empty || e.single))) {
    const e = [];
    for (const r of o) (r.single || !r.empty) && e.push({ from: r.from + r.indent, insert: `${n} ` });
    return e.length > 0 ? e : null;
  }
  if (o.some((e) => e.comment >= 0)) {
    const e = [];
    for (const r of o) {
      if (r.comment < 0) continue;
      let s = r.from + r.comment, c = s + n.length;
      r.text[r.comment + n.length] === " " && (c += 1), e.push({ from: s, to: c, insert: "" });
    }
    return e.length > 0 ? e : null;
  }
  return null;
}
function J(t, n, o) {
  var _a, _b;
  const { from: i, to: l, content: e } = t;
  if (e.length < n.length + o.length) return null;
  const r = ((_a = /^\s*/.exec(e)) == null ? void 0 : _a[0].length) ?? 0, s = ((_b = /\s*$/.exec(e)) == null ? void 0 : _b[0].length) ?? 0, c = e.length - s - o.length;
  return e.slice(r, r + n.length) === n && c >= r + n.length && e.slice(c, c + o.length) === o ? { openPos: i + r + n.length, openMargin: /\s/.test(e.charAt(r + n.length)) ? 1 : 0, closePos: l - s - o.length, closeMargin: c > 0 && /\s/.test(e.charAt(c - 1)) ? 1 : 0 } : null;
}
function ue(t, n, o) {
  if (!n || !o || t.length === 0) return null;
  const i = t.map((e) => J(e, n, o));
  if (!i.every((e) => e)) {
    const e = [];
    for (let r = 0; r < t.length; r += 1) {
      if (i[r]) continue;
      const s = t[r];
      e.push({ from: s.from, insert: `${n} ` }, { from: s.to, insert: ` ${o}` });
    }
    return e.length > 0 ? e : null;
  }
  const l = [];
  for (let e = 0; e < i.length; e += 1) {
    const r = i[e];
    r && l.push({ from: r.openPos - n.length, to: r.openPos + r.openMargin, insert: "" }, { from: r.closePos - r.closeMargin, to: r.closePos + o.length, insert: "" });
  }
  return l.length > 0 ? l : null;
}
function fe(t) {
  return [...t].sort((n, o) => o.from - n.from || (o.to ?? o.from) - (n.to ?? n.from));
}
export {
  ie as N,
  ue as a,
  se as b,
  le as c,
  fe as d,
  E as i,
  ae as p,
  ce as r,
  re as s
};
