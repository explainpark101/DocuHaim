const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MarkdownEditor-l_sJgKLK.js","assets/vendor-aws-hJDgVEKM.js","assets/vendor-react-BPvvDyqO.js","assets/mdEditorConfig-DAWrQYaT.js","assets/appMarkdownItPlugins-C-Ytqm8A.js","assets/vendor-md-editor-1ccdjpui.js","assets/vendor-markdown-it-Dg5Isw3B.js","assets/vendor-codemirror-V7b8BJE-.js","assets/index-BERj-Ngp.js","assets/vendor-lucide-BxR1KMEn.js","assets/bootSplash-Z2krRgC9.js","assets/core-BUhCcD2K.js","assets/vendor-zip-Bez6qchM.js","assets/vendor-motion-Bv-XITR_.js","assets/vendor-radix-DkkvgW7s.js","assets/index-Du0GVjXs.css","assets/wikiImageResolver-BZVOQZHM.js","assets/wikiImageSettings-Cji60Ojw.js","assets/emojiShortcode-CkIllrlK.js","assets/styleResolve-CNnpK7b1.js","assets/mermaidTheme-Deyx0OD8.js","assets/mdEditorConfig-CeHOjxvR.css","assets/editor-image-align-CUEhFApg.css","assets/code-copy-BP7T9DEM.css","assets/previewSelectionSync-CR47qWxc.js","assets/Kbd-Cnuyx3cZ.js","assets/cmMarkdownFormatKeymap-WPdPwdi0.js","assets/CoverSlide-BB_I2hn1.js","assets/vendor-image-crop-ROMAbiiY.js","assets/cropPadImage-DbBwbxYj.js","assets/index-flVIUjar.js","assets/haimCodeTabSettings-B-S365oc.js","assets/codeBlockCommentTogglePlan-CqtyTrxY.js","assets/mdEditorSelectionWrap-eLDlbxst.js","assets/MdEditorToolbarTooltips-zKY4lJ8w.js","assets/useHaimTableEdit-CuahxbNN.js","assets/TableEditModal-C1VtUN4O.js","assets/TableStyleTemplateEditor-C0pe1scQ.js","assets/useLazyMermaidRender-BEGREvhj.js","assets/lazyMermaid-BcnyKPEC.js","assets/useWikiImageHydration-CHAYeql3.js","assets/previewMirrorEdit-CVq-K7Q0.js","assets/style-Dxkw9fjQ.css","assets/HaimEditor-BpzuAulI.js","assets/vendor-tiptap-DDCn1DJy.js","assets/vendor-katex-NqpuB_gR.js","assets/vendor-katex-BEb3btRr.css","assets/vendor-highlight-Dm7Q9DxH.js","assets/markdownCache-CR0AzcZn.js","assets/downloadImageSrc-DUrngAtU.js","assets/pretextMeasure-CjJHEvjB.js","assets/toHtml-BW77vqik.js","assets/haimCodeBlockLanguages-BStQPvla.js","assets/markdownIo-BOp-ks4m.js","assets/createAppMarkdownIt-Bss-l5qv.js","assets/haimDualSyncDebounceSettings-BQZIsgtA.js","assets/SettingsCollapsibleHeading-B3jUaF6G.js","assets/style-De6nmyOU.css","assets/code-hljs-themes-BhXo3lwq.css"])))=>i.map(i=>d[i]);
import { _ as d } from "./vendor-aws-hJDgVEKM.js";
import { r as o, j as e, __tla as __tla_0 } from "./vendor-react-BPvvDyqO.js";
import { J as s, K as a, M as E, __tla as __tla_1 } from "./index-BERj-Ngp.js";
import { L as p } from "./vendor-lucide-BxR1KMEn.js";
import { __tla as __tla_2 } from "./bootSplash-Z2krRgC9.js";
import "./core-BUhCcD2K.js";
import "./vendor-zip-Bez6qchM.js";
import "./vendor-motion-Bv-XITR_.js";
import "./vendor-markdown-it-Dg5Isw3B.js";
import "./vendor-radix-DkkvgW7s.js";
let H;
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
  })()
]).then(async () => {
  const l = o.lazy(() => d(() => import("./MarkdownEditor-l_sJgKLK.js").then(async (m) => {
    await m.__tla;
    return m;
  }), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42]))), u = o.lazy(() => d(() => import("./HaimEditor-BpzuAulI.js").then(async (m) => {
    await m.__tla;
    return m;
  }).then((t) => t.H), __vite__mapDeps([43,1,2,7,44,14,45,46,47,48,13,30,8,9,10,11,12,6,15,49,25,32,24,31,27,28,29,16,17,18,50,51,19,33,52,39,20,53,54,4,5,26,55,56,36,37,40,57,58,22])));
  function f() {
    return e.jsxs("div", {
      className: "flex h-full min-h-0 flex-1 flex-col items-center justify-center gap-3 bg-white dark:bg-odp-surface",
      children: [
        e.jsx(p, {
          size: 18,
          className: "animate-spin text-gray-400 dark:text-gray-500",
          "aria-hidden": true
        }),
        e.jsx("div", {
          className: "text-sm text-gray-500 dark:text-odp-muted",
          children: "\uC5D0\uB514\uD130 \uB85C\uB529 \uC911\u2026"
        })
      ]
    });
  }
  H = function({ engine: t, ...n }) {
    const [m, i] = o.useState(() => t ?? s());
    o.useEffect(() => {
      if (t) {
        i(t);
        return;
      }
      const r = () => i(s());
      return r(), window.addEventListener(a, r), window.addEventListener("storage", r), () => {
        window.removeEventListener(a, r), window.removeEventListener("storage", r);
      };
    }, [
      t
    ]);
    const c = m === E ? u : l;
    return e.jsx(o.Suspense, {
      fallback: e.jsx(f, {}),
      children: e.jsx(c, {
        ...n
      })
    });
  };
});
export {
  __tla,
  H as default
};
