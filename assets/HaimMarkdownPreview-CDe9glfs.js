import { r as i, j as d } from "./vendor-react-BPvvDyqO.js";
import { u as _, E as L } from "./vendor-tiptap-fs3E1wXX.js";
import { c as g } from "./markdownCache-CQVqKLRU.js";
import { m as R, s as x } from "./markdownIo-0EFq-Y5d.js";
import "./vendor-katex-NqpuB_gR.js";
import "./vendor-radix-DkkvgW7s.js";
import "./vendor-aws-hJDgVEKM.js";
import "./vendor-highlight-Dm7Q9DxH.js";
import "./vendor-codemirror-V7b8BJE-.js";
import "./vendor-motion-Bv-XITR_.js";
import "./index-flVIUjar.js";
import "./index-CpwVLNEO.js";
import "./vendor-lucide-BxR1KMEn.js";
import "./bootSplash-Z2krRgC9.js";
import "./core-BUhCcD2K.js";
import "./vendor-zip-Bez6qchM.js";
import "./vendor-markdown-it-Dg5Isw3B.js";
import "./downloadImageSrc-CWtUMjFW.js";
import "./Kbd-Cnuyx3cZ.js";
import "./codeBlockCommentTogglePlan-BF4XZbkO.js";
import "./previewSelectionSync-CR47qWxc.js";
import "./haimCodeTabSettings-B-S365oc.js";
import "./CoverSlide-C_2rcPNT.js";
import "./vendor-image-crop-ROMAbiiY.js";
import "./cropPadImage-C1FD4RW3.js";
import "./wikiImageResolver-ByhuPwXG.js";
import "./wikiImageSettings-Cji60Ojw.js";
import "./emojiShortcode-DPhGgcrh.js";
import "./pretextMeasure-CjJHEvjB.js";
import "./toHtml-TzR3qoQk.js";
import "./styleResolve-ek2l0gc3.js";
import "./mdEditorSelectionWrap-4RQOKfJ-.js";
import "./haimCodeBlockLanguages-BStQPvla.js";
import "./lazyMermaid-BcnyKPEC.js";
import "./mermaidTheme-Deyx0OD8.js";
import "./createAppMarkdownIt-dCs6XGVq.js";
import "./appMarkdownItPlugins-hotn_JNn.js";
import "./vendor-md-editor-1ccdjpui.js";
const S = ".haim-code-block", A = ".haim-mermaid-block", j = [".haim-mermaid-block__source-hidden", ".haim-code-block__header", ".haim-code-block__action", ".haim-code-block__actions", ".haim-line-numbers", ".haim-prose-line-numbers"].join(", ");
function C(m) {
  const p = m.querySelectorAll(S);
  for (const t of p) {
    if (t.classList.contains("haim-mermaid-block")) continue;
    t.classList.add("md-editor-code");
    const s = t.querySelector("pre code");
    s && s.classList.add("md-editor-code-block");
  }
  const f = m.querySelectorAll(A);
  for (const t of f) {
    t.classList.add("md-editor-mermaid"), t.classList.remove("md-editor-code");
    for (const s of t.querySelectorAll(j)) s.remove();
    t.querySelector("svg") && t.setAttribute("data-processed", "");
  }
}
function N(m, p) {
  return m;
}
function xe({ id: m, value: p, modelValue: f, theme: t = "light", mdHeadingId: s, className: b = "" }) {
  const o = String(p ?? f ?? ""), n = i.useRef(""), w = i.useRef(o);
  w.current = o;
  const u = i.useRef(null), l = t === "dark", v = i.useMemo(() => g({ placeholder: "", profile: "note", getMetaPrefix: () => n.current, getNoteCoverMarkdown: () => n.current || w.current || "" }), []), c = i.useMemo(() => R(o), []);
  n.current || (n.current = c.prefix);
  const e = _({ extensions: v, content: c.content, contentType: "markdown", editable: false, immediatelyRender: false, editorProps: { attributes: { class: `haim-editor-prose prose dark:prose-invert max-w-none focus:outline-none min-h-[2rem] py-1 px-0 ${l ? "haim-editor--dark" : ""}` } }, onCreate: ({ editor: r }) => {
    n.current = c.prefix, o !== N(c.prefix, c.content) && x(r, o, n, { emitUpdate: false });
  } }, [v]);
  return i.useEffect(() => {
    if (!e) return;
    x(e, o, n, { emitUpdate: false });
    const r = e.storage.noteCover;
    r && (r.revision += 1);
    try {
      e.view.dispatch(e.state.tr.setMeta("noteCoverMeta", Date.now()));
    } catch {
    }
  }, [e, o]), i.useEffect(() => {
    e && e.view.dom.classList.toggle("haim-editor--dark", l);
  }, [e, l]), i.useLayoutEffect(() => {
    const r = u.current;
    if (!r || !e) return;
    const h = () => C(r);
    h();
    const a = new MutationObserver(() => h());
    return a.observe(r, { childList: true, subtree: true }), () => a.disconnect();
  }, [e, o]), i.useLayoutEffect(() => {
    const r = u.current;
    if (!r || !s) return;
    r.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((a, E) => {
      const y = E + 1, M = Number(a.tagName.slice(1)) || 1, k = s({ text: a.textContent || "", level: M, index: y });
      k && a.id !== k && (a.id = k);
    });
  }, [e, o, s]), d.jsx("div", { id: m, className: `haim-markdown-preview-host ${b}`.trim(), children: d.jsx("div", { ref: u, className: "md-editor-preview haim-markdown-preview", "data-haim-markdown-preview": "", ...e ? { "data-haim-preview-ready": "" } : {}, children: d.jsx("div", { className: `haim-editor ${l ? "haim-editor--dark" : ""}`.trim(), "data-haim-preview-only": "", children: e ? d.jsx(L, { editor: e, className: "haim-editor-content" }) : d.jsx("pre", { className: "m-0 whitespace-pre-wrap break-words font-[inherit] text-[inherit] leading-[inherit]", children: o }) }) }) });
}
export {
  xe as default
};
