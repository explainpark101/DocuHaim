const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-md-editor-1ccdjpui.js","assets/vendor-react-BPvvDyqO.js","assets/vendor-markdown-it-Dg5Isw3B.js","assets/vendor-codemirror-V7b8BJE-.js","assets/vendor-aws-hJDgVEKM.js","assets/index-CU9hBJmj.js","assets/vendor-lucide-BxR1KMEn.js","assets/bootSplash-Z2krRgC9.js","assets/core-BUhCcD2K.js","assets/vendor-zip-Bez6qchM.js","assets/vendor-motion-Bv-XITR_.js","assets/vendor-radix-DkkvgW7s.js","assets/index-Du0GVjXs.css"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { _ as mn } from "./vendor-aws-hJDgVEKM.js";
import { j as h, f as pn, r as u, c as er, a as tr, __tla as __tla_0 } from "./vendor-react-BPvvDyqO.js";
import { ensureMdEditorConfig as nr, __tla as __tla_1 } from "./mdEditorConfig-Dy_ufICF.js";
import { dP as rr, dQ as hn, fp as gn, af as or, bE as wn, fq as ir, fr as sr, fs as ar, ft as cr, fu as lr, fv as bn, b1 as yn, fn as vn, dO as ur, fw as dr, fx as fr, fy as mr, fz as pr, fA as En, fB as hr, fC as gr, fD as _t, fE as jt, fF as wr, fG as br, N as yr, fH as vr, fI as ze, fJ as Er, fK as kr, fL as Ot, fM as Kt, fN as ut, fO as dt, fP as xr, fQ as Ft, fR as Cr, fS as Sr, fT as Mr, Q as Rr, fU as Tr, fV as Ar, fW as Pr, T as Lr, f5 as Dr, fX as Nr, p as Bt, fY as Ir, fZ as ft, b8 as Hr, f_ as _r, f$ as jr, g0 as Or, g1 as Kr, g2 as Fr, fk as Vt, g3 as Br, g4 as Vr, __tla as __tla_2 } from "./index-CU9hBJmj.js";
import { a as ye, i as $r, s as qr, b as zr, c as He, f as $t, m as mt, d as qt, e as zt, h as Wt, r as Wr, j as Yt, k as be, l as pt, n as ht } from "./previewSelectionSync-CR47qWxc.js";
import { h as Yr, K as Gr, __tla as __tla_3 } from "./vendor-md-editor-1ccdjpui.js";
import { g as Xr } from "./Kbd-Cnuyx3cZ.js";
import { S as Ur, aW as Qr, b0 as Zr, b1 as Jr, b2 as eo, ad as to, b3 as no, V as ro, X as oo, C as io, L as so } from "./vendor-lucide-BxR1KMEn.js";
import { v as ao, w as co, x as lo, y as uo, z as fo, A as mo, S as po, t as ho } from "./vendor-radix-DkkvgW7s.js";
import { E as go, s as wo, u as bo, g as yo, C as vo, I as Eo, a as ko, W as xo, H as Co, b as So, c as Mo, d as Ro, i as To, e as Ao, f as Po, M as Lo, h as Do, j as No, k as Io, l as Ho, m as _o } from "./cmMarkdownFormatKeymap-DgKSzAyL.js";
import { M as jo } from "./MdEditorToolbarTooltips-zKY4lJ8w.js";
import { u as Oo, a as Ko, P as Fo } from "./useHaimTableEdit-WjuCe1UU.js";
import { u as Bo, M as Vo } from "./useLazyMermaidRender-BEGREvhj.js";
import { o as kn, V as $o, X as gt, Y as Gt, u as qo, r as zo, P as Wo, k as xn, Z as Yo, _ as Go, $ as Xo, a0 as Uo, b as Qo, j as Zo, E as Xt, a1 as Jo, a2 as ei, a3 as ti, a4 as ni, a5 as ri, a6 as oi, a7 as ii, a8 as si, a9 as ai, aa as ci, ab as li, ac as ui, ad as di, ae as fi, af as mi, ag as pi, ah as hi } from "./vendor-codemirror-V7b8BJE-.js";
import { e as gi } from "./appMarkdownItPlugins-BnPhIxHo.js";
import { T as wi, P as bi, H as yi } from "./TableEditModal-DHBWdI0_.js";
import { N as vi, s as Ei } from "./codeBlockCommentTogglePlan-BHIfgZ7B.js";
import { a as ki } from "./vendor-motion-Bv-XITR_.js";
import { b as xi, W as Ci, __tla as __tla_4 } from "./CoverSlide-YkRMiIfn.js";
import { u as Si } from "./useWikiImageHydration-CKZryffS.js";
import { a as _e, c as Mi, b as Ri, d as Ti, e as wt, i as bt, f as Ut, g as Ai } from "./previewMirrorEdit-Bmu99vKY.js";
import { h as Pi, j as Li, k as Di } from "./mdEditorSelectionWrap-BI08Ou-l.js";
import "./vendor-markdown-it-Dg5Isw3B.js";
import "./wikiImageResolver-CPxq0gez.js";
import "./wikiImageSettings-Cji60Ojw.js";
import "./emojiShortcode-BKE1tnXs.js";
import "./styleResolve-m5Yhk_qz.js";
import "./mermaidTheme-Deyx0OD8.js";
import { __tla as __tla_5 } from "./bootSplash-Z2krRgC9.js";
import "./core-BUhCcD2K.js";
import "./vendor-zip-Bez6qchM.js";
import "./index-flVIUjar.js";
import "./haimCodeTabSettings-B-S365oc.js";
import { __tla as __tla_6 } from "./lazyMermaid-BcnyKPEC.js";
import "./TableStyleTemplateEditor-yq8ODw3X.js";
import "./vendor-image-crop-ROMAbiiY.js";
import "./cropPadImage-wuzYaEXD.js";
let Na;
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
  })(),
  (() => {
    try {
      return __tla_5;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_6;
    } catch {
    }
  })()
]).then(async () => {
  const Qt = ".md-editor-catalog-link", Ni = "md-preview-heading-folded", Zt = "md-preview-heading-section-hidden", Ii = 2;
  function Hi(e, n) {
    const a = e.getBoundingClientRect(), s = n.getBoundingClientRect();
    return a.top - s.top + n.scrollTop;
  }
  function _i(e) {
    for (let n = 0; n < 8; n += 1) {
      const a = getComputedStyle(e);
      if (!(e.classList.contains(Zt) || e.hasAttribute("hidden") || a.display === "none")) break;
      let d = false, o = e;
      for (; o && !d; ) {
        if (o instanceof HTMLElement && (o.classList.contains(Zt) || o.hasAttribute("hidden"))) {
          let m = o.previousElementSibling;
          for (; m; ) {
            if (m instanceof HTMLElement && m.classList.contains(Ni)) {
              const b = m.querySelector(":scope > .md-preview-heading-fold-chevron");
              b instanceof HTMLButtonElement && (b.click(), d = true);
              break;
            }
            m = m.previousElementSibling;
          }
        }
        o = o.parentElement;
      }
      if (!d) break;
    }
  }
  function ji(e, n) {
    const a = (s) => {
      var _a;
      if (s.button !== 0) return;
      const d = s.target;
      if (!(d instanceof Element)) return;
      const o = d.closest(Qt);
      if (!(o instanceof HTMLElement) || !e.contains(o)) return;
      const m = Array.from(e.querySelectorAll(Qt)).indexOf(o);
      if (m < 0) return;
      const b = n.mdHeadingId({
        index: m + 1
      }), j = n.getEditorRoot(), E = ((_a = j == null ? void 0 : j.querySelector) == null ? void 0 : _a.call(j, `#${CSS.escape(b)}`)) ?? null;
      if (!E || j && !j.contains(E)) return;
      s.preventDefault(), s.stopPropagation(), typeof s.stopImmediatePropagation == "function" && s.stopImmediatePropagation(), _i(E);
      const N = ye(E);
      if (!N) {
        E.scrollIntoView({
          block: "start",
          behavior: "smooth"
        });
        return;
      }
      const T = E.previousElementSibling ? 0 : Number.parseFloat(getComputedStyle(E).marginBlockStart || "0") || 0, A = Hi(E, N) - Ii - T;
      N.scrollTo({
        top: Math.max(0, A),
        behavior: "smooth"
      });
    };
    return e.addEventListener("click", a, true), () => {
      e.removeEventListener("click", a, true);
    };
  }
  function Oi({ onToggle: e }) {
    var _a;
    const a = !!((_a = rr()) == null ? void 0 : _a.open), s = `${Xr()}+L`, o = `${a ? "AI \uB3C4\uC6B0\uBBF8 \uB2EB\uAE30" : "AI \uB3C4\uC6B0\uBBF8"} (${s})`;
    return h.jsx(ao, {
      delayDuration: 250,
      skipDelayDuration: 0,
      children: h.jsxs(co, {
        children: [
          h.jsx(lo, {
            asChild: true,
            children: h.jsx("button", {
              type: "button",
              className: [
                "md-editor-toolbar-item",
                a ? "md-editor-toolbar-active bg-violet-200! hover:bg-violet-300! dark:bg-violet-800/85! dark:hover:bg-violet-700/90!" : ""
              ].filter(Boolean).join(" "),
              onClick: () => e == null ? void 0 : e(),
              "aria-label": o,
              "aria-pressed": a,
              children: h.jsx(Ur, {
                className: "md-editor-icon",
                size: 16
              })
            })
          }),
          h.jsx(uo, {
            children: h.jsxs(fo, {
              side: "bottom",
              sideOffset: 6,
              className: "z-100001 max-w-[min(92vw,280px)] rounded-md border border-violet-200/80 bg-white px-2 py-1 text-xs text-violet-950 shadow-md dark:border-violet-800/60 dark:bg-odp-surface dark:text-violet-50",
              children: [
                o,
                h.jsx(mo, {
                  className: "fill-white dark:fill-odp-surface"
                })
              ]
            })
          })
        ]
      })
    });
  }
  function Ki({ onOpen: e }) {
    return h.jsx("button", {
      type: "button",
      className: "md-editor-toolbar-item",
      onClick: () => {
        e == null ? void 0 : e();
      },
      title: "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uC9C4\uD589\uB960",
      "aria-label": "\uCCB4\uD06C\uB9AC\uC2A4\uD2B8 \uC9C4\uD589\uB960",
      children: h.jsx(Qr, {
        className: "md-editor-icon",
        size: 16
      })
    });
  }
  function Fi({ value: e = "", theme: n = "light", currentFile: a = null, disabled: s }) {
    const d = pn(), o = hn(), y = u.useCallback((m) => {
      s || gn({
        currentFile: a,
        editorContent: e,
        theme: n,
        navigate: d,
        paginationMode: m,
        openInFocusedPane: (b) => {
          var _a;
          return !!((o == null ? void 0 : o.workspaceTabsEnabled) && ((_a = o.openExportPdfInFocusedPane) == null ? void 0 : _a.call(o, b)));
        }
      });
    }, [
      d,
      e,
      n,
      s,
      a,
      o
    ]);
    return h.jsx(go, {
      variant: "md-toolbar",
      disabled: !!s,
      onOpen: y
    });
  }
  function Bi({ editorRef: e }) {
    const n = u.useCallback(() => {
      var _a, _b, _c, _d;
      const a = ((_a = e.current) == null ? void 0 : _a.value) ?? e.current;
      if (!a) return;
      const s = `

<pgbr/>

`;
      if (typeof a.insert == "function") {
        a.insert(() => ({
          targetValue: s,
          select: false,
          deviationStart: 0,
          deviationEnd: 0
        })), (_b = a.focus) == null ? void 0 : _b.call(a);
        return;
      }
      const d = (_c = a.getEditorView) == null ? void 0 : _c.call(a);
      d && (d.dispatch(d.state.replaceSelection(s)), (_d = d.focus) == null ? void 0 : _d.call(d));
    }, [
      e
    ]);
    return h.jsx("button", {
      type: "button",
      className: "md-editor-toolbar-item",
      onClick: n,
      title: "Insert print page break (<pgbr/>)",
      "aria-label": "Insert print page break",
      children: h.jsx(Zr, {
        className: "md-editor-icon",
        size: 16
      })
    });
  }
  function Vi({ onOpen: e }) {
    return h.jsx("button", {
      type: "button",
      className: "md-editor-toolbar-item",
      title: "\uCD5C\uB300 heading \uBCC0\uACBD",
      "aria-label": "\uCD5C\uB300 heading \uBCC0\uACBD",
      onClick: () => e(),
      children: h.jsx(Jr, {
        className: "md-editor-icon",
        size: 16
      })
    });
  }
  function xt({ checked: e = false, onChange: n, theme: a = "light", title: s, ariaLabel: d, icon: o }) {
    const y = a === "dark", m = d || s;
    return h.jsx("span", {
      className: "md-editor-toolbar-item inline-flex items-center !w-auto !min-w-0 px-1",
      title: s,
      children: h.jsxs("label", {
        className: "inline-flex shrink-0 cursor-pointer select-none items-center gap-1",
        onMouseDown: (b) => {
          b.preventDefault();
        },
        children: [
          h.jsx(o, {
            className: `md-editor-icon shrink-0 ${y ? "text-odp-muted" : "text-gray-500"}`,
            size: 16,
            "aria-hidden": true
          }),
          h.jsx(po, {
            checked: e,
            onCheckedChange: (b) => n == null ? void 0 : n(!!b),
            "aria-label": m,
            className: [
              "relative h-4 w-7 rounded-full border-0 outline-none transition-colors",
              "focus-visible:ring-2 focus-visible:ring-blue-400",
              e ? "bg-blue-600 dark:bg-blue-500" : y ? "bg-odp-borderStrong" : "bg-gray-300"
            ].join(" "),
            children: h.jsx(ho, {
              className: [
                "block h-3 w-3 translate-x-0.5 rounded-full bg-white shadow transition-transform",
                "data-[state=checked]:translate-x-3.5"
              ].join(" ")
            })
          })
        ]
      })
    });
  }
  function $i({ checked: e = false, onChange: n, theme: a = "light" }) {
    return h.jsx(xt, {
      checked: e,
      onChange: n,
      theme: a,
      icon: eo,
      title: e ? "\uBAA9\uCC28 \uC81C\uBAA9 \uC904\uBC14\uAFC8 \uCF1C\uC9D0" : "\uBAA9\uCC28 \uC81C\uBAA9 \uB9D0\uC904\uC784(...)",
      ariaLabel: "\uBAA9\uCC28 \uC81C\uBAA9 \uC904\uBC14\uAFC8"
    });
  }
  function qi({ checked: e = true, onChange: n, theme: a = "light" }) {
    return h.jsx(xt, {
      checked: e,
      onChange: n,
      theme: a,
      icon: to,
      title: e ? "\uC790\uB3D9\uC644\uC131 \uCD94\uCC9C \uCF1C\uC9D0" : "\uC790\uB3D9\uC644\uC131 \uCD94\uCC9C \uAEBC\uC9D0",
      ariaLabel: "\uC790\uB3D9\uC644\uC131 \uCD94\uCC9C"
    });
  }
  function zi({ checked: e = false, onChange: n, theme: a = "light" }) {
    return h.jsx(xt, {
      checked: e,
      onChange: n,
      theme: a,
      icon: no,
      title: e ? "Mirror Edit on \u2014 dual caret + instant preview sync" : "Mirror Edit off",
      ariaLabel: "Mirror Edit"
    });
  }
  function Wi({ onRequestLink: e, onRequestUpload: n, onRequestClip: a, onRequestWhiteboard: s, disabled: d = false }) {
    const [o, y] = u.useState(false), m = u.useRef(null), b = u.useRef(null), j = u.useCallback(() => y(false), []);
    return h.jsxs(h.Fragment, {
      children: [
        h.jsx(Yr, {
          title: "\uC774\uBBF8\uC9C0",
          visible: o,
          onChange: y,
          disabled: d,
          overlay: h.jsxs("ul", {
            className: "md-editor-menu",
            role: "menu",
            onClick: j,
            children: [
              h.jsx("li", {
                className: "md-editor-menu-item md-editor-menu-item-image",
                role: "menuitem",
                tabIndex: 0,
                onClick: () => e(),
                onKeyDown: (E) => {
                  (E.key === "Enter" || E.key === " ") && (E.preventDefault(), e());
                },
                children: "\uB9C1\uD06C \uCD94\uAC00"
              }),
              h.jsx("li", {
                className: "md-editor-menu-item md-editor-menu-item-image",
                role: "menuitem",
                tabIndex: 0,
                onClick: () => {
                  var _a;
                  return (_a = m.current) == null ? void 0 : _a.click();
                },
                onKeyDown: (E) => {
                  var _a;
                  (E.key === "Enter" || E.key === " ") && (E.preventDefault(), (_a = m.current) == null ? void 0 : _a.click());
                },
                children: "\uC774\uBBF8\uC9C0 \uC5C5\uB85C\uB4DC"
              }),
              h.jsx("li", {
                className: "md-editor-menu-item md-editor-menu-item-image",
                role: "menuitem",
                tabIndex: 0,
                onClick: () => {
                  var _a;
                  return (_a = b.current) == null ? void 0 : _a.click();
                },
                onKeyDown: (E) => {
                  var _a;
                  (E.key === "Enter" || E.key === " ") && (E.preventDefault(), (_a = b.current) == null ? void 0 : _a.click());
                },
                children: "\uC798\uB77C\uC11C \uC5C5\uB85C\uB4DC"
              }),
              typeof s == "function" ? h.jsx("li", {
                className: "md-editor-menu-item md-editor-menu-item-image",
                role: "menuitem",
                tabIndex: 0,
                onClick: () => s(),
                onKeyDown: (E) => {
                  (E.key === "Enter" || E.key === " ") && (E.preventDefault(), s());
                },
                children: "\uD654\uC774\uD2B8\uBCF4\uB4DC"
              }) : null
            ]
          }),
          children: h.jsx(ro, {
            className: "md-editor-icon",
            size: 16,
            "aria-hidden": true
          })
        }),
        h.jsx("input", {
          ref: m,
          type: "file",
          accept: "image/*",
          multiple: true,
          className: "hidden",
          tabIndex: -1,
          "aria-hidden": true,
          onChange: (E) => {
            const N = Array.from(E.target.files || []);
            E.target.value = "", N.length && n(N);
          }
        }),
        h.jsx("input", {
          ref: b,
          type: "file",
          accept: "image/*",
          className: "hidden",
          tabIndex: -1,
          "aria-hidden": true,
          onChange: (E) => {
            var _a;
            const N = (_a = E.target.files) == null ? void 0 : _a[0];
            E.target.value = "", N && a(N);
          }
        })
      ]
    });
  }
  function Yi({ isOpen: e, onClose: n, onConfirm: a }) {
    const [s, d] = u.useState(""), [o, y] = u.useState(""), [m, b] = u.useState(""), j = u.useRef(null);
    u.useEffect(() => {
      if (!e) return;
      d(""), y(""), b("");
      const T = window.setTimeout(() => {
        var _a;
        return (_a = j.current) == null ? void 0 : _a.focus();
      }, 40);
      return () => window.clearTimeout(T);
    }, [
      e
    ]);
    const E = () => {
      const T = s.trim(), A = o.trim();
      if (!T && !A) {
        b("\uAC01\uC8FC \uC81C\uBAA9 \uB610\uB294 URL\uC744 \uC785\uB825\uD558\uC138\uC694.");
        return;
      }
      a({
        line1: T,
        line2: A
      }), n();
    }, N = (T) => {
      T.key === "Enter" && (!(T.metaKey || T.ctrlKey) || T.altKey || T.shiftKey || T.nativeEvent.isComposing || T.keyCode === 229 || (T.preventDefault(), T.stopPropagation(), E()));
    };
    return h.jsx(or, {
      isOpen: e,
      onClose: n,
      ignoreEnterInFields: true,
      children: h.jsxs("div", {
        className: "flex flex-col gap-4 p-6",
        children: [
          h.jsx("h2", {
            className: "text-lg font-bold text-gray-800 dark:text-odp-fgStrong",
            children: "\uAC01\uC8FC \uC0BD\uC785"
          }),
          h.jsxs("p", {
            className: "text-xs leading-5 text-gray-500 dark:text-odp-muted",
            children: [
              "\uCCAB \uC904\uC740 \uC81C\uBAA9, \uB458\uC9F8 \uC904\uC740 URL\uC785\uB2C8\uB2E4. \uBCF8\uBB38 \uCEE4\uC11C\uC5D0",
              " ",
              h.jsx("code", {
                className: "rounded bg-gray-100 px-1 dark:bg-odp-bgSoft",
                children: "[^N]"
              }),
              "\uC774 \uB4E4\uC5B4\uAC00\uACE0, \uBB38\uC11C \uD558\uB2E8 Sources\uC5D0 \uB450 \uC904\uC774 \uCD94\uAC00\uB429\uB2C8\uB2E4. Ctrl+Enter \uB610\uB294 \u2318+Enter\uB85C \uC0BD\uC785\uD569\uB2C8\uB2E4."
            ]
          }),
          h.jsxs("label", {
            className: "block",
            children: [
              h.jsx("span", {
                className: "mb-1 block text-sm font-medium text-gray-700 dark:text-odp-fgStrong",
                children: "\uC81C\uBAA9 (1\uC904)"
              }),
              h.jsx("input", {
                ref: j,
                type: "text",
                value: s,
                onChange: (T) => {
                  d(T.target.value), m && b("");
                },
                onKeyDown: N,
                placeholder: "\uC608: docs.docker.com - Compose services",
                className: "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-odp-borderStrong dark:bg-odp-bgSoft"
              })
            ]
          }),
          h.jsxs("label", {
            className: "block",
            children: [
              h.jsx("span", {
                className: "mb-1 block text-sm font-medium text-gray-700 dark:text-odp-fgStrong",
                children: "URL (2\uC904)"
              }),
              h.jsx("input", {
                type: "text",
                value: o,
                onChange: (T) => {
                  y(T.target.value), m && b("");
                },
                onKeyDown: N,
                placeholder: "https://\u2026",
                className: "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40 dark:border-odp-borderStrong dark:bg-odp-bgSoft"
              })
            ]
          }),
          m ? h.jsx("p", {
            className: "text-xs text-red-600 dark:text-red-300",
            children: m
          }) : null,
          h.jsxs("div", {
            className: "flex justify-end gap-2",
            children: [
              h.jsxs("button", {
                type: "button",
                onClick: n,
                className: "inline-flex items-center gap-1.5 rounded bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200 dark:bg-odp-bgSoft dark:text-odp-fgStrong dark:hover:bg-odp-focusBg",
                children: [
                  h.jsx(oo, {
                    size: 16
                  }),
                  "\uCDE8\uC18C"
                ]
              }),
              h.jsxs("button", {
                type: "button",
                onClick: E,
                className: "inline-flex items-center gap-1.5 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700",
                children: [
                  h.jsx(io, {
                    size: 16
                  }),
                  "\uC0BD\uC785"
                ]
              })
            ]
          })
        ]
      })
    });
  }
  function Gi() {
    const [e, n] = u.useState(wn);
    u.useEffect(() => ir((s) => {
      n(s);
    }), []);
    const a = u.useCallback((s) => {
      n((d) => {
        const o = typeof s == "function" ? s(d) : !!s;
        return sr(o), o;
      });
    }, []);
    return [
      e,
      a
    ];
  }
  function Xi() {
    const [e, n] = u.useState(ar);
    u.useEffect(() => cr((s) => {
      n(s);
    }), []);
    const a = u.useCallback((s) => {
      n((d) => {
        const o = typeof s == "function" ? s(d) : !!s;
        return lr(o), o;
      });
    }, []);
    return [
      e,
      a
    ];
  }
  const Ui = `<br/>
`;
  function Qi(e) {
    if (!$r() || !(e == null ? void 0 : e.state)) return false;
    const n = e.state.selection.main, a = Ui;
    return e.dispatch({
      changes: {
        from: n.from,
        to: n.to,
        insert: a
      },
      selection: kn.cursor(n.from + a.length),
      scrollIntoView: true
    }), true;
  }
  const Qe = /* @__PURE__ */ new WeakMap(), Ct = /* @__PURE__ */ new Set(), Cn = "\uD45C\uC9C0 \uBD88\uB7EC\uC624\uB294 \uC911\u2026", Zi = "\uD45C\uC9C0";
  function St(e) {
    const n = Qe.get(e);
    if (Ct.delete(e), !!n) {
      Qe.delete(e);
      try {
        n.unmount();
      } catch {
      }
    }
  }
  function Jt(e, n) {
    if (!e) return;
    const a = e.querySelector(".md-note-cover-placeholder__fallback");
    if (!a) return;
    const s = a.querySelector(".md-note-cover-placeholder__fallback-text");
    if (s) {
      s.textContent = n;
      return;
    }
    a.textContent = n;
  }
  function Ji(e) {
    if (!e) return;
    let n = e.querySelector(".md-note-cover-placeholder__fallback");
    if (n || (n = document.createElement("span"), n.className = "md-note-cover-placeholder__fallback", e.appendChild(n)), n.querySelector(".md-note-cover-placeholder__spinner")) return;
    n.replaceChildren();
    const a = document.createElement("span");
    a.className = "md-note-cover-placeholder__spinner", a.setAttribute("aria-hidden", "true");
    const s = document.createElement("span");
    s.className = "md-note-cover-placeholder__fallback-text", s.textContent = Cn, n.append(a, s);
  }
  function en(e, n) {
    e && (e.classList.toggle("md-note-cover-placeholder--pending", n === "pending"), e.classList.toggle("md-note-cover-placeholder--ready", n === "ready"), e.classList.toggle("md-note-cover-placeholder--empty", n === "empty"), n === "pending" ? (Ji(e), Jt(e, Cn)) : n === "empty" && Jt(e, Zi));
  }
  function es(e, n, a) {
    if (!e.isConnected) return;
    let s = Qe.get(e);
    s || (s = er.createRoot(e), Qe.set(e, s)), Ct.add(e), s.render(u.createElement(vi, {
      cover: n,
      getPresignedUrl: a ?? void 0
    }));
  }
  function Et(e) {
    for (const n of [
      ...Ct
    ]) (!e.has(n) || !n.isConnected) && St(n);
  }
  function ts(e, n, a, s) {
    if (!e || typeof e.querySelectorAll != "function") return 0;
    const { cover: d } = bn(n ?? ""), o = Array.from(e.querySelectorAll("[data-note-cover-mount]")).filter((m) => m.isConnected), y = new Set(o);
    if (Et(y), !(d == null ? void 0 : d.enabled)) {
      for (const m of o) {
        St(m);
        const b = m.closest("[data-note-cover-placeholder]");
        en(b, "empty");
      }
      return 0;
    }
    for (const m of o) {
      const b = m.closest("[data-note-cover-placeholder]");
      en(b, "ready"), es(m, d, a);
    }
    return o.length;
  }
  function ns(e) {
    if (!e || typeof e.querySelectorAll != "function") {
      Et(/* @__PURE__ */ new Set());
      return;
    }
    const n = Array.from(e.querySelectorAll("[data-note-cover-mount]"));
    for (const a of n) St(a);
    Et(/* @__PURE__ */ new Set());
  }
  const rs = "h1, h2, h3, h4, h5, h6", Sn = "md-preview-heading-fold-chevron", tn = "md-preview-heading-foldable", We = "md-preview-heading-folded", os = "md-preview-heading-section-hidden", Ue = "data-md-preview-heading-fold";
  function is(e) {
    if (!e) return false;
    const n = e.tagName;
    return n === "H1" || n === "H2" || n === "H3" || n === "H4" || n === "H5" || n === "H6";
  }
  function nn(e) {
    const n = e.getAttribute("data-heading-level");
    if (n) {
      const s = Number(n);
      if (Number.isFinite(s) && s >= 1) return s;
    }
    const a = Number(e.tagName.slice(1));
    return Number.isFinite(a) && a >= 1 ? a : 6;
  }
  function ss(e, n) {
    return e.id || `md-preview-heading-${n}`;
  }
  function Mn(e) {
    const n = nn(e), a = [];
    let s = e.nextElementSibling;
    for (; s && !(is(s) && nn(s) <= n || s.hasAttribute("data-note-cover-placeholder")); ) s instanceof HTMLElement && a.push(s), s = s.nextElementSibling;
    return a;
  }
  function as(e) {
    return !!e.closest("[data-note-cover-placeholder], [data-note-cover-preview]");
  }
  function Rn(e) {
    return Array.from(e.querySelectorAll(rs)).filter((n) => !(!(n instanceof HTMLElement) || as(n)));
  }
  function cs(e) {
    if (!e || typeof e.querySelectorAll != "function") return false;
    const n = Rn(e);
    for (const a of n) if (a.getAttribute(Ue) !== "1" && Mn(a).length > 0) return true;
    return false;
  }
  function ls(e) {
    const n = document.createElement("button");
    n.type = "button", n.className = `${Sn} cursor-pointer`, n.setAttribute("aria-label", e ? "\uD5E4\uB529 \uC811\uAE30" : "\uD5E4\uB529 \uD3BC\uCE58\uAE30"), n.title = e ? "\uD5E4\uB529 \uC811\uAE30" : "\uD5E4\uB529 \uD3BC\uCE58\uAE30", n.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    const a = n.querySelector("svg");
    return a && (a.style.transform = e ? "rotate(0deg)" : "rotate(-90deg)", a.style.transformOrigin = "50% 50%"), n;
  }
  function us(e, n) {
    const a = e.querySelector("svg");
    a instanceof SVGElement && (ki(a, {
      transform: n ? "rotate(0deg)" : "rotate(-90deg)"
    }, {
      duration: 0.18,
      ease: "easeInOut"
    }), e.setAttribute("aria-label", n ? "\uD5E4\uB529 \uC811\uAE30" : "\uD5E4\uB529 \uD3BC\uCE58\uAE30"), e.title = n ? "\uD5E4\uB529 \uC811\uAE30" : "\uD5E4\uB529 \uD3BC\uCE58\uAE30");
  }
  function yt(e, n) {
    for (const a of e) a.classList.toggle(os, n), n ? a.setAttribute("hidden", "") : a.removeAttribute("hidden");
  }
  function ds(e, n = {}) {
    if (!e || typeof e.querySelectorAll != "function") return () => {
    };
    const a = new Set(Array.from(n.collapsedIds ?? []).filter((o) => typeof o == "string" && o)), s = [];
    return Rn(e).forEach((o, y) => {
      var _a;
      if (o.getAttribute(Ue) === "1") return;
      const m = Mn(o);
      if (m.length === 0) return;
      const b = ss(o, y);
      o.id || (o.id = b), o.setAttribute(Ue, "1"), o.classList.add(tn), (_a = o.querySelector(`:scope > .${Sn}`)) == null ? void 0 : _a.remove();
      const E = !a.has(b), N = ls(E);
      o.insertBefore(N, o.firstChild);
      const T = (D) => {
        o.classList.toggle(We, D), yt(m, D), us(N, !D);
      };
      E || (o.classList.add(We), yt(m, true));
      const A = (D) => {
        var _a2;
        D.preventDefault(), D.stopPropagation();
        const W = !o.classList.contains(We);
        T(W), W ? a.add(b) : a.delete(b), (_a2 = n.onCollapsedChange) == null ? void 0 : _a2.call(n, Array.from(a));
      };
      N.addEventListener("click", A), s.push(() => {
        N.removeEventListener("click", A), N.remove(), o.classList.remove(tn, We), o.removeAttribute(Ue), yt(m, false);
      });
    }), () => {
      for (const o of s) o();
    };
  }
  const Tn = new yn("s3haim-preview-heading-fold");
  Tn.version(1).stores({
    folds: "key, updatedAt"
  });
  const An = Tn.folds;
  function fs(e, n) {
    return `heading-fold:${vn(e, n)}`;
  }
  function ms(e) {
    return !(e == null ? void 0 : e.id) || e.type !== "s3" && e.type !== "local" && e.type !== "webdav" ? null : fs(e.type, e.id);
  }
  async function ps(e) {
    if (!e) return null;
    const n = await An.get(e);
    return !n || !Array.isArray(n.collapsedIds) ? null : n.collapsedIds.filter((a) => typeof a == "string" && a.length > 0);
  }
  async function hs(e, n) {
    e && await An.put({
      key: e,
      collapsedIds: Array.from(new Set(n.filter(Boolean))),
      updatedAt: Date.now()
    });
  }
  const Ze = /* @__PURE__ */ new Set();
  function gs(e) {
    return Ze.add(e), () => {
      Ze.delete(e);
    };
  }
  function ws(e) {
    if (!(!e.selectionSet && !e.docChanged) && !(e.view.composing || e.view.compositionStarted) && Ze.size !== 0) for (const n of Ze) try {
      n(e.view, e);
    } catch {
    }
  }
  function bs() {
    return $o.fromClass(class {
      constructor() {
        __publicField(this, "raf", 0);
      }
      update(e) {
        e.docChanged && (e.view.composing || e.view.compositionStarted || (this.raf && cancelAnimationFrame(this.raf), this.raf = requestAnimationFrame(() => {
          this.raf = 0, ys(e.view);
        })));
      }
      destroy() {
        this.raf && cancelAnimationFrame(this.raf);
      }
    });
  }
  function ys(e) {
    const n = e.contentDOM;
    n && n.offsetHeight;
  }
  const vs = [
    0,
    16,
    48,
    100,
    180,
    320
  ];
  function Es(e) {
    let n = [], a = null, s = null, d = false, o = false;
    function y() {
      for (const A of n) clearTimeout(A);
      n = [];
    }
    function m() {
      if (o) return false;
      const A = e.getPreviewRoot(), D = e.getView();
      return !A || !D || _e(A) ? false : qr(D, A, {
        allowCollapsed: true
      });
    }
    function b() {
      d || o || (d = true, requestAnimationFrame(() => {
        d = false, m();
      }));
    }
    function j(A) {
      a && s === A || (a == null ? void 0 : a.disconnect(), s = A, a = new MutationObserver((D) => {
        D.some((X) => {
          const Z = [
            ...X.addedNodes,
            ...X.removedNodes
          ];
          return Z.length === 0 ? X.type === "characterData" || X.type === "attributes" : Z.some((te) => {
            var _a, _b;
            return te instanceof Element ? !(te.hasAttribute("data-preview-caret-mirror") || te.hasAttribute("data-preview-sel-mirror") || ((_a = te.classList) == null ? void 0 : _a.contains("s3haim-preview-caret-mirror")) || ((_b = te.classList) == null ? void 0 : _b.contains("s3haim-preview-sel-mirror"))) : true;
          });
        }) && b();
      }), a.observe(A, {
        childList: true,
        subtree: true,
        characterData: true
      }));
    }
    function E(A) {
      if (o) return;
      const D = e.getPreviewRoot();
      if (D && j(D), m(), !!(A == null ? void 0 : A.withRetries)) {
        y();
        for (const W of vs) n.push(setTimeout(() => {
          if (o) return;
          const X = e.getPreviewRoot();
          X && j(X), m();
        }, W));
      }
    }
    function N() {
      o = true, y(), a == null ? void 0 : a.disconnect(), a = null, s = null, d = false;
    }
    const T = e.getPreviewRoot();
    return T && j(T), E({
      withRetries: true
    }), {
      schedule: E,
      stop: N
    };
  }
  const rn = [
    0,
    16,
    48,
    120,
    280
  ], ks = 50, xs = 40, on = 32, Cs = 32;
  function sn(e) {
    return !!(e == null ? void 0 : e.isConnected);
  }
  function kt(e, n) {
    const a = e.getBoundingClientRect(), s = n.getBoundingClientRect();
    return a.top - s.top + n.scrollTop;
  }
  function an(e, n) {
    const a = Math.max(0, n);
    Math.abs(e.scrollTop - a) < 0.5 || (e.scrollTop = a, Math.abs(e.scrollTop - a) > 1 && e.scrollTo(0, a));
  }
  function Pn(e) {
    const n = [];
    for (const s of e.querySelectorAll("[data-line]")) s instanceof HTMLElement && n.push(s);
    const a = n.filter((s) => {
      let d = s.parentElement;
      for (; d && d !== e; ) {
        if (d.hasAttribute("data-line")) return false;
        d = d.parentElement;
      }
      return true;
    });
    return a.length > 0 ? a : n;
  }
  function Ss(e, n) {
    let a = null, s = -1;
    for (const d of Pn(e)) {
      const o = Number(d.getAttribute("data-line"));
      Number.isFinite(o) && o <= n && o >= s && (a = d, s = o);
    }
    return a;
  }
  function Ms(e, n, a) {
    let s = null, d = -1, o = -1 / 0;
    for (const y of Pn(e)) {
      const m = Number(y.getAttribute("data-line"));
      if (!Number.isFinite(m)) continue;
      const b = kt(y, n);
      b <= a && b >= o && (s = y, d = m, o = b);
    }
    return !s || d < 0 ? null : {
      el: s,
      line0: d
    };
  }
  function Rs(e, n) {
    var _a;
    const a = (_a = e == null ? void 0 : e.dom) == null ? void 0 : _a.closest(".md-editor");
    if (a instanceof HTMLElement) return a;
    const s = n == null ? void 0 : n.closest(".md-editor");
    return s instanceof HTMLElement ? s : null;
  }
  function Ts(e) {
    let n = false, a = [], s = null, d = 0, o = null, y = 0, m = 0, b = null, j = null, E = null, N = null, T = null, A = "none", D = false;
    function W() {
      for (const M of a) clearTimeout(M);
      a = [];
    }
    function X() {
      s != null && (clearTimeout(s), s = null), d = 0;
    }
    function Z() {
      o != null && (clearTimeout(o), o = null);
    }
    function te() {
      y && cancelAnimationFrame(y), m && cancelAnimationFrame(m), y = 0, m = 0;
    }
    function L(M) {
      Z(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          o = setTimeout(() => {
            o = null, A === M && (A = "none");
          }, Cs);
        });
      });
    }
    function ue(M) {
      return M.scrollDOM;
    }
    function oe(M) {
      return sn(N) ? N : sn(j) ? j : ye(M);
    }
    function ie(M) {
      if (!(M instanceof Node)) return null;
      const k = e.getView(), H = e.getPreviewRoot();
      if (k && (M === k.scrollDOM || k.dom.contains(M))) return "editor";
      if (H) {
        const F = H.closest(".md-editor-preview-wrapper") ?? H;
        if (M === F || F.contains(M)) return "preview";
      }
      return null;
    }
    function Q(M, k) {
      if (M !== "preview" || !(k instanceof HTMLElement)) return;
      const H = e.getPreviewRoot();
      if (!H) return;
      const F = ye(H);
      F && (k === F || k.contains(F)) && (N = k);
    }
    function ve(M, k) {
      if (!(k instanceof HTMLElement)) return false;
      if (M === "editor") {
        const ae = e.getView();
        return !!(ae && (k === ae.scrollDOM || k.contains(ae.scrollDOM)));
      }
      const H = e.getPreviewRoot(), F = H ? ye(H) : null;
      return !!(F && (k === F || k.contains(F)));
    }
    function se() {
      if (D) return false;
      const M = e.getPreviewRoot(), k = e.getView();
      if (!M || !k || A === "preview" || A !== "none" && A !== "follow") return false;
      A = "follow";
      const H = zr(k, M);
      return L("follow"), H;
    }
    function he() {
      n || D || (n = true, requestAnimationFrame(() => {
        n = false, se();
      }));
    }
    function C() {
      const M = e.getPreviewRoot(), k = e.getView();
      if (!M || !k) return;
      const H = ue(k), F = oe(M);
      if (!F) return;
      const ae = H.scrollTop, fe = k.lineBlockAtHeight(ae), ke = k.state.doc.lineAt(fe.from).number - 1, me = Ss(M, ke);
      if (!me) return;
      const B = fe.height > 0 ? Math.max(0, Math.min(1, (ae - fe.top) / fe.height)) : 0, Me = kt(me, F) + me.offsetHeight * B - on;
      an(F, Me);
    }
    function v() {
      const M = e.getPreviewRoot(), k = e.getView();
      if (!M || !k) return;
      const H = ue(k), F = oe(M);
      if (!F) return;
      const ae = F.scrollTop + on, fe = Ms(M, F, ae);
      if (!fe) return;
      const { el: ke, line0: me } = fe, B = Math.min(Math.max(1, me + 1), k.state.doc.lines), Pe = k.state.doc.line(B), Me = k.lineBlockAt(Pe.from), Je = kt(ke, F), et = ke.offsetHeight > 0 ? Math.max(0, Math.min(1, (ae - Je) / ke.offsetHeight)) : 0;
      an(H, Me.top + Me.height * et);
    }
    function P() {
      if (!D && !(A === "preview" || A === "follow")) {
        A = "editor";
        try {
          C();
        } finally {
          L("editor");
        }
      }
    }
    function U() {
      if (!D && !(A === "editor" || A === "follow")) {
        A = "preview";
        try {
          v();
        } finally {
          L("preview");
        }
      }
    }
    function Y() {
      D || A === "preview" || A === "follow" || y || (y = requestAnimationFrame(() => {
        y = 0, P();
      }));
    }
    function q() {
      D || A === "editor" || A === "follow" || m || (m = requestAnimationFrame(() => {
        m = 0, U();
      }));
    }
    function O(M) {
      const k = ie(M.target);
      !k || !ve(k, M.target) || (Q(k, M.target), k === "editor" ? Y() : q());
    }
    function J(M) {
      const k = ie(M.target);
      k && requestAnimationFrame(() => {
        const H = e.getView(), F = e.getPreviewRoot();
        k === "editor" && H ? Y() : k === "preview" && F && (Q("preview", ye(F)), q());
      });
    }
    function G(M) {
      const k = M.target;
      if (k instanceof HTMLImageElement && (T == null ? void 0 : T.contains(k))) {
        he(), W();
        for (const H of rn) a.push(setTimeout(() => se(), H));
      }
    }
    function Ee(M) {
      const k = M.scrollDOM;
      return k instanceof HTMLElement ? (b === k || (b && b.removeEventListener("scroll", O), b = k, k.addEventListener("scroll", O, {
        passive: true
      })), true) : false;
    }
    function Oe(M) {
      const k = ye(M);
      return k ? (j === k || (j && j.removeEventListener("scroll", O), j = k, N = k, k.addEventListener("scroll", O, {
        passive: true
      })), true) : false;
    }
    function Re(M, k) {
      const H = Rs(M, k);
      return H ? (E === H || (E && (E.removeEventListener("scroll", O, true), E.removeEventListener("wheel", J, true), E.removeEventListener("touchmove", J, true)), E = H, H.addEventListener("scroll", O, {
        capture: true,
        passive: true
      }), H.addEventListener("wheel", J, {
        capture: true,
        passive: true
      }), H.addEventListener("touchmove", J, {
        capture: true,
        passive: true
      })), true) : false;
    }
    function Te(M) {
      T !== M && (T && (T.removeEventListener("load", G, true), T.removeEventListener("error", G, true)), T = M, M.addEventListener("load", G, true), M.addEventListener("error", G, true));
    }
    function _() {
      D || s != null || d >= xs || (s = setTimeout(() => {
        if (s = null, d += 1, D) return;
        ee() || _();
      }, ks));
    }
    function ee() {
      if (D) return false;
      const M = e.getView(), k = e.getPreviewRoot();
      let H = true;
      return M && Ee(M) || (H = false), k ? (Oe(k) || (H = false), Te(k)) : H = false, Re(M, k) || (H = false), H;
    }
    function Se(M) {
      if (!D && (ee() || _(), se(), !!(M == null ? void 0 : M.withRetries))) {
        W();
        for (const k of rn) a.push(setTimeout(() => {
          D || (ee() || _(), se());
        }, k));
      }
    }
    function Ae() {
      D = true, W(), X(), Z(), te(), b && (b.removeEventListener("scroll", O), b = null), j && (j.removeEventListener("scroll", O), j = null), E && (E.removeEventListener("scroll", O, true), E.removeEventListener("wheel", J, true), E.removeEventListener("touchmove", J, true), E = null), T && (T.removeEventListener("load", G, true), T.removeEventListener("error", G, true), T = null), N = null, n = false, A = "none";
    }
    return X(), ee() || _(), Se({
      withRetries: true
    }), {
      schedule: Se,
      stop: Ae
    };
  }
  const je = new yn("s3haim-editor-undo-history");
  je.version(1).stores({
    histories: "key, updatedAt"
  });
  const cn = 100, Ln = 10080 * 60 * 1e3, As = 500;
  function Ps(e, n) {
    return vn(e, n);
  }
  function Ls(e) {
    return !(e == null ? void 0 : e.id) || e.type !== "s3" && e.type !== "local" ? null : Ps(e.type, e.id);
  }
  async function Ds(e) {
    if (!e) return null;
    const n = await je.histories.get(e);
    return n ? typeof n.updatedAt == "number" && Date.now() - n.updatedAt > Ln ? (await je.histories.delete(e), null) : !Array.isArray(n.stack) || n.stack.length === 0 ? null : n : null;
  }
  function Mt(e) {
    return Array.isArray(e) ? e.length <= cn ? e : e.slice(e.length - cn) : [
      ""
    ];
  }
  async function ln({ key: e, stack: n, index: a }) {
    if (!e) return;
    const s = Mt(n), d = Math.max(0, Math.min(a ?? s.length - 1, s.length - 1));
    await je.histories.put({
      key: e,
      stack: s,
      index: d,
      updatedAt: Date.now()
    });
  }
  async function Ns() {
    const e = Date.now() - Ln;
    await je.histories.where("updatedAt").below(e).delete();
  }
  function Ye(e, n, a) {
    const s = Array.isArray(e) && e.length > 0 ? [
      ...e
    ] : [
      ""
    ];
    let d = Math.max(0, Math.min(n, s.length - 1));
    const o = a ?? "";
    if (s[d] === o) return {
      stack: s,
      index: d
    };
    const y = s.lastIndexOf(o);
    if (y >= 0) return {
      stack: s,
      index: y
    };
    const m = s.slice(0, d + 1);
    m.push(o);
    const b = Mt(m);
    return {
      stack: b,
      index: b.length - 1
    };
  }
  function Is(e, n, a) {
    const s = a ?? "", d = Array.isArray(e) && e.length > 0 ? e : [
      ""
    ], o = Math.max(0, Math.min(n, d.length - 1));
    if (d[o] === s) return {
      stack: d,
      index: o,
      changed: false
    };
    for (let b = o - 1; b >= 0; b -= 1) if (d[b] === s) return {
      stack: d,
      index: b,
      changed: true
    };
    for (let b = o + 1; b < d.length; b += 1) if (d[b] === s) return {
      stack: d,
      index: b,
      changed: true
    };
    const y = d.slice(0, o + 1);
    y.push(s);
    const m = Mt(y);
    return {
      stack: m,
      index: m.length - 1,
      changed: true
    };
  }
  function Hs(e, n, a) {
    if (!(e == null ? void 0 : e.state) || !Array.isArray(n) || n.length === 0) return a == null ? void 0 : a(), false;
    const s = n[n.length - 1] ?? "";
    if (n.length === 1) return e.state.doc.toString() !== s && e.dispatch({
      changes: {
        from: 0,
        to: e.state.doc.length,
        insert: s
      },
      annotations: [
        gt.addToHistory.of(false)
      ]
    }), a == null ? void 0 : a(), true;
    e.dispatch({
      changes: {
        from: 0,
        to: e.state.doc.length,
        insert: n[0] ?? ""
      },
      annotations: [
        gt.addToHistory.of(false),
        Gt.of("full")
      ]
    }), a == null ? void 0 : a();
    for (let o = 1; o < n.length; o += 1) {
      const y = n[o] ?? "";
      e.dispatch({
        changes: {
          from: 0,
          to: e.state.doc.length,
          insert: y
        },
        annotations: [
          Gt.of("full")
        ]
      });
    }
    return e.state.doc.toString() !== s && e.dispatch({
      changes: {
        from: 0,
        to: e.state.doc.length,
        insert: s
      },
      annotations: [
        gt.addToHistory.of(false)
      ]
    }), true;
  }
  function un(e) {
    return e && typeof e.resetHistory == "function" ? () => e.resetHistory() : null;
  }
  function dn(e) {
    var _a;
    return e ? ((_a = e.getEditorView) == null ? void 0 : _a.call(e)) ?? null : null;
  }
  function vt(e) {
    const n = e == null ? void 0 : e.current;
    return (n == null ? void 0 : n.value) ?? n ?? null;
  }
  function _s(e, n) {
    return e ?? "";
  }
  function js({ currentFile: e, value: n, onChange: a, editorRef: s, enabled: d = true, isUserEdit: o }) {
    const y = d ? Ls(e) : null, m = u.useRef([
      ""
    ]), b = u.useRef(0), j = u.useRef(null), E = u.useRef(n ?? ""), N = u.useRef(false), T = u.useRef(false), A = u.useRef(null), D = u.useRef(null), W = u.useRef(n), X = u.useRef(false), Z = u.useRef(null), te = u.useRef(0), L = u.useRef(n), ue = u.useRef(o);
    ue.current = o, W.current = n;
    const oe = u.useCallback(async (v, P, U) => {
      if (v) try {
        await ln({
          key: v,
          stack: P,
          index: U
        });
      } catch (Y) {
        console.warn("[editor-undo-history] save failed:", Y);
      }
    }, []), ie = u.useCallback((v, P, U) => {
      v && (D.current && clearTimeout(D.current), D.current = setTimeout(() => {
        D.current = null, oe(v, P, U);
      }, 300));
    }, [
      oe
    ]), Q = u.useCallback(() => {
      A.current && (clearTimeout(A.current), A.current = null);
    }, []), ve = u.useCallback((v) => {
      const P = Ye(m.current, b.current, v ?? "");
      return m.current = P.stack, b.current = P.index, P;
    }, []), se = u.useCallback((v) => {
      const P = vt(s), U = dn(P), Y = un(P);
      if (!U) return false;
      const q = ++te.current;
      N.current = true, T.current = true;
      try {
        Hs(U, v, Y ?? void 0);
      } finally {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            te.current === q && (N.current = false, T.current = false);
          });
        });
      }
      return true;
    }, [
      s
    ]), he = u.useCallback((v, P) => {
      var _a, _b;
      const U = W.current ?? "", Y = ((_a = P == null ? void 0 : P.stack) == null ? void 0 : _a.length) ? P.stack : [
        U
      ], q = ((_b = P == null ? void 0 : P.stack) == null ? void 0 : _b.length) ? P.index ?? P.stack.length - 1 : 0, O = Ye(Y, q, U);
      m.current = O.stack, b.current = O.index, X.current = false, L.current = U, E.current = U;
      const J = O.stack.slice(0, O.index + 1), G = (Ee) => {
        if (j.current === v) {
          if (se(J)) {
            Z.current = v;
            return;
          }
          if (Ee <= 0) {
            Z.current = v, T.current = false, N.current = false;
            return;
          }
          setTimeout(() => G(Ee - 1), 50);
        }
      };
      G(40), ie(v, O.stack, O.index);
    }, [
      se,
      ie
    ]);
    return u.useEffect(() => {
      d && Ns().catch(() => {
      });
    }, [
      d
    ]), u.useEffect(() => {
      j.current === y && (E.current = n ?? "");
    }, [
      n,
      y
    ]), u.useEffect(() => {
      var _a;
      if (!d) return;
      const v = j.current, P = y;
      if (Q(), D.current && (clearTimeout(D.current), D.current = null), v === P) return;
      if (v) {
        const O = _s(E.current, W.current ?? ""), J = ve(O);
        oe(v, J.stack, J.index);
      }
      j.current = P, Z.current = null, X.current = false, T.current = true, E.current = W.current ?? "";
      const U = vt(s);
      if ((_a = un(U)) == null ? void 0 : _a(), !P) {
        m.current = [
          W.current ?? ""
        ], b.current = 0, Z.current = null, T.current = false;
        return;
      }
      const Y = ++te.current;
      let q = false;
      return (async () => {
        let O = null;
        try {
          O = await Ds(P);
        } catch (J) {
          console.warn("[editor-undo-history] load failed:", J);
        }
        q || te.current !== Y || j.current === P && he(P, O);
      })(), () => {
        q = true;
      };
    }, [
      d,
      y,
      s,
      Q,
      ve,
      oe,
      he
    ]), u.useEffect(() => {
      if (!d || !y || Z.current !== y || X.current || N.current || T.current || n === L.current) return;
      const v = n ?? "";
      L.current = v, E.current = v;
      const P = Ye(m.current, b.current, v);
      m.current = P.stack, b.current = P.index, se(P.stack.slice(0, P.index + 1)), ie(y, P.stack, P.index);
    }, [
      d,
      y,
      n,
      se,
      ie
    ]), u.useEffect(() => {
      if (d) return () => {
        Q(), D.current && (clearTimeout(D.current), D.current = null);
        const v = j.current;
        if (!v) return;
        const P = Ye(m.current, b.current, E.current ?? W.current ?? "");
        ln({
          key: v,
          stack: P.stack,
          index: P.index
        }).catch(() => {
        });
      };
    }, [
      d,
      Q
    ]), {
      onChange: u.useCallback((v) => {
        var _a;
        if (N.current || T.current || Z.current !== j.current) return;
        const P = W.current ?? "", U = X.current || !!((_a = ue.current) == null ? void 0 : _a.call(ue));
        if (!wo({
          markdown: v,
          parentMarkdown: P,
          userEdited: U
        })) {
          if (v === "" && P !== "") {
            const Y = dn(vt(s));
            if (Y && Y.state.doc.toString() !== P) {
              N.current = true;
              try {
                Y.dispatch({
                  changes: {
                    from: 0,
                    to: Y.state.doc.length,
                    insert: P
                  }
                });
              } finally {
                queueMicrotask(() => {
                  N.current = false;
                });
              }
            }
          }
          return;
        }
        L.current = v, E.current = v, X.current = true, a == null ? void 0 : a(v), !(!d || !j.current) && (Q(), A.current = setTimeout(() => {
          if (A.current = null, N.current || T.current) return;
          const Y = j.current;
          if (!Y) return;
          const q = Is(m.current, b.current, v);
          q.changed && (m.current = q.stack, b.current = q.index, ie(Y, q.stack, q.index));
        }, As));
      }, [
        d,
        a,
        Q,
        ie
      ])
    };
  }
  const Os = "s3haim_md_editor_toc_width", Ks = 360;
  function fn(e) {
    const n = typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform), a = [];
    (n ? e.metaKey : e.ctrlKey) && a.push("mod"), e.altKey && a.push("alt"), e.shiftKey && a.push("shift");
    const s = (e.key || "").toLowerCase();
    return !s || s === "shift" || s === "control" || s === "alt" || s === "meta" || (a.push(s), a.length <= 1) ? null : a.join("+");
  }
  function Ge(e) {
    return !e || typeof e != "string" ? "" : e.toLowerCase().replace(/\bctrl\b/g, "mod").replace(/\bmeta\b/g, "mod").trim();
  }
  const Fs = di({
    nonTightLists: false
  });
  function Bs(e) {
    var _a, _b;
    if (!(e == null ? void 0 : e.state)) return;
    const { state: n } = e, a = (_b = (_a = n.selection) == null ? void 0 : _a.main) == null ? void 0 : _b.head;
    if (typeof a != "number") return;
    const s = n.doc.lineAt(a);
    if (!/^(\s*)([-+*]|\d+[.)]|\[[ xX]\])/.test(s.text) || s.number < 2) return;
    const d = n.doc.line(s.number - 1);
    if (d.text.trim() !== "") return;
    const o = s.from - d.from;
    e.dispatch({
      changes: {
        from: d.from,
        to: s.from,
        insert: ""
      },
      selection: kn.cursor(a - o)
    });
  }
  function Vs(e) {
    return Fs(e) ? (Bs(e), true) : Qi(e) ? true : ni(e);
  }
  const $s = Wo.highest(xn.of([
    {
      key: "Enter",
      run: Vs
    }
  ]));
  function Xe(e, n) {
    return Br() ? n(e) : false;
  }
  const qs = [
    {
      key: "Alt-h",
      preventDefault: true,
      run: (e) => Xe(e, fi)
    },
    {
      key: "Alt-j",
      preventDefault: true,
      run: (e) => Xe(e, mi)
    },
    {
      key: "Alt-k",
      preventDefault: true,
      run: (e) => Xe(e, pi)
    },
    {
      key: "Alt-l",
      preventDefault: true,
      run: (e) => Xe(e, hi)
    }
  ];
  await nr();
  const { MdEditor: zs, config: Ws } = await mn(async () => {
    const { MdEditor: e, config: n } = await import("./vendor-md-editor-1ccdjpui.js").then(async (m) => {
      await m.__tla;
      return m;
    }).then((a) => a.i);
    return {
      MdEditor: e,
      config: n
    };
  }, __vite__mapDeps([0,1,2,3,4]));
  Ws({
    editorConfig: {
      languageUserDefined: {
        "ko-KR": Gr
      },
      renderDelay: En() ? 500 : 0
    },
    codeMirrorExtensions(e, { keyBindings: n }) {
      const a = [
        ...e
      ].filter((o) => o.type !== "keymap" && o.type !== "linkShortener" && o.type !== "lineNumbers"), s = (n || []).filter((o) => {
        const y = String((o == null ? void 0 : o.key) || "").toLowerCase(), m = String((o == null ? void 0 : o.mac) || "").toLowerCase();
        return y !== "mod-f" && y !== "ctrl-d" && y !== "mod-d" && m !== "cmd-d" && y !== "ctrl-b" && y !== "mod-b" && m !== "cmd-b" && y !== "ctrl-u" && y !== "mod-u" && m !== "cmd-u" && y !== "ctrl-o" && y !== "mod-o" && m !== "cmd-o" && y !== "ctrl-arrowup" && y !== "mod-arrowup" && m !== "cmd-arrowup" && y !== "ctrl-arrowdown" && y !== "mod-arrowdown" && m !== "cmd-arrowdown" && !/^ctrl-[0-9]$/.test(y) && !/^mod-[0-9]$/.test(y) && !/^cmd-[0-9]$/.test(m);
      }), d = [
        {
          key: "ArrowLeft",
          run: (o) => Yt(o, -1)
        },
        {
          key: "ArrowRight",
          run: (o) => Yt(o, 1)
        },
        {
          key: "Ctrl-ArrowLeft",
          mac: "Alt-ArrowLeft",
          run: (o) => be(o, -1, oi),
          shift: (o) => be(o, -1, ri)
        },
        {
          key: "Ctrl-ArrowRight",
          mac: "Alt-ArrowRight",
          run: (o) => be(o, 1, si),
          shift: (o) => be(o, 1, ii)
        },
        {
          key: "Alt-ArrowLeft",
          mac: "Ctrl-ArrowLeft",
          run: (o) => be(o, -1, ci),
          shift: (o) => be(o, -1, ai)
        },
        {
          key: "Alt-ArrowRight",
          mac: "Ctrl-ArrowRight",
          run: (o) => be(o, 1, ui),
          shift: (o) => be(o, 1, li)
        },
        ...qs,
        {
          key: "Alt--",
          preventDefault: true,
          run: Li
        },
        {
          key: "Ctrl-Tab",
          run: Di
        },
        {
          key: "Ctrl-f",
          mac: "Cmd-f",
          preventDefault: true,
          run: Yo
        },
        {
          key: "Ctrl-d",
          mac: "Cmd-d",
          preventDefault: true,
          run: (o) => (Uo(o), true)
        },
        ...Lo,
        {
          key: "Mod-Alt-ArrowUp",
          run: Go
        },
        {
          key: "Mod-Alt-ArrowDown",
          run: Xo
        },
        ...s
      ];
      return a.some((o) => o.type === "drawSelection") || a.push({
        type: "drawSelection",
        extension: Qo()
      }), a.push({
        type: "cmGlyphRepaintFix",
        extension: bs()
      }), a.push({
        type: "markdownSingleNewlineEnter",
        extension: $s
      }, {
        type: "insertLineAbove",
        extension: Do
      }, {
        type: "codeFenceToggleComment",
        extension: No
      }, {
        type: "lineNumbers",
        extension: Io()
      }, {
        type: "allowMultipleSelections",
        extension: Zo.allowMultipleSelections.of(true)
      }, {
        type: "clickAddsSelectionRange",
        extension: Xt.clickAddsSelectionRange.of((o) => {
          const y = /Mac|iPod|iPhone|iPad/.test(navigator.platform);
          return o.altKey || (y ? o.metaKey : o.ctrlKey);
        })
      }, {
        type: "multiCursorPreview",
        extension: Jo({
          minSelectionLength: 2,
          maxMatches: 200
        })
      }, {
        type: "keymap",
        extension: xn.of(d)
      }, {
        type: "base64ImageFold",
        extension: Ho(Vt())
      }, {
        type: "mermaidBase64Fold",
        extension: _o(Vt())
      }, {
        type: "autocompleteGate",
        extension: Xt.updateListener.of((o) => {
          ws(o), !wn() && ei(o.state) === "active" && ti(o.view);
        })
      }), a;
    },
    markdownItPlugins(e) {
      return gi(e);
    }
  });
  Na = function({ value: e, onChange: n, onSave: a, theme: s = "light", currentFile: d = null, previewOnly: o = false, isMobileLayout: y = false, onUploadImage: m, isUploadingEditorImage: b = false, uploadImagePercent: j = 0, onCancelUploadImage: E, onResolveWikiImageUrl: N, snippetConfig: T = {
    snippets: []
  }, llmProviderProfiles: A = [], getImgbbApiKey: D, onOpenViewPath: W, onRequestConvertAllImagesToWiki: X, onRegisterConvertAllImagesToWiki: Z, isActiveFile: te = true, isSurfaceLive: L = true }) {
    var _a, _b;
    const ue = ur(), oe = pn(), ie = hn(), { showAlert: Q } = dr(), ve = u.useId(), se = u.useMemo(() => fr(ve), [
      ve
    ]), he = u.useMemo(() => mr(se), [
      se
    ]), C = u.useRef(null), v = u.useRef(null), P = u.useRef(0), U = u.useRef(""), Y = `${(d == null ? void 0 : d.type) || ""}:${(d == null ? void 0 : d.id) || ""}`;
    U.current !== Y && (U.current = Y, P.current = 0);
    const q = u.useRef(null), O = u.useRef(null), J = u.useRef(T), G = u.useRef(e), Ee = u.useRef(d), Oe = u.useRef(s), Re = u.useRef("");
    u.useEffect(() => {
      G.current = e, Ee.current = d, Oe.current = s;
    }, [
      e,
      d,
      s
    ]), u.useEffect(() => {
      const t = v.current;
      if (!t) return;
      const r = () => {
        P.current = Date.now();
      };
      return t.addEventListener("beforeinput", r, true), () => t.removeEventListener("beforeinput", r, true);
    }, []), u.useEffect(() => {
      if (!L) return;
      const { issues: t } = bn(e ?? "");
      if (!t.length) {
        Re.current = "";
        return;
      }
      const r = pr(t);
      r !== Re.current && (Re.current = r, Q({
        title: "Cover syntax error",
        message: `note-cover has invalid syntax.

${r}`
      }));
    }, [
      e,
      Q,
      L
    ]);
    const Te = u.useCallback((t = {}) => {
      const r = G.current ?? "", i = Ee.current;
      gn({
        currentFile: i,
        editorContent: r,
        theme: Oe.current === "dark" ? "dark" : "light",
        navigate: oe,
        openCoverEdit: !!t.openCoverEdit,
        ...t.paginationMode === "flow" || t.paginationMode === "pagedjs" ? {
          paginationMode: t.paginationMode
        } : {},
        openInFocusedPane: (c) => {
          var _a2;
          return !!((ie == null ? void 0 : ie.workspaceTabsEnabled) && ((_a2 = ie.openExportPdfInFocusedPane) == null ? void 0 : _a2.call(ie, c)));
        }
      });
    }, [
      oe,
      ie
    ]), { onChange: _ } = js({
      currentFile: d,
      value: e,
      onChange: n,
      editorRef: C,
      enabled: !o,
      isUserEdit: () => Date.now() - P.current < 1e3
    }), ee = Oo({
      getMarkdown: () => G.current ?? "",
      setMarkdown: (t) => {
        typeof n == "function" && n(t);
      }
    }), Se = u.useRef(ee.openAtOffset), Ae = u.useRef(ee.openPreviewTable);
    u.useEffect(() => {
      Se.current = ee.openAtOffset, Ae.current = ee.openPreviewTable;
    }, [
      ee.openAtOffset,
      ee.openPreviewTable
    ]);
    const M = u.useRef(null), [k, H] = u.useState(false), [F, ae] = u.useState(null), fe = u.useRef(() => {
    }), [ke, me] = u.useState(false), [B, Pe] = u.useState(null), [Me, Je] = u.useState(0), [et, Rt] = u.useState(false), [Dn, Tt] = u.useState(false), At = u.useRef({
      from: 0,
      to: 0
    }), tt = u.useRef(_);
    u.useEffect(() => {
      tt.current = _;
    }, [
      _
    ]);
    const [Pt, Ke] = u.useState(null), [Nn, nt] = u.useState(false), [ce, Le] = u.useState(null), [In, xe] = u.useState(false), [De, rt] = u.useState(null), [Hn, ot] = u.useState(false), [pe, Lt] = u.useState(null), [Fe, it] = u.useState(null), ge = u.useRef(null), [st, Dt] = Ko(), [at] = bo(), [Nt, It] = Gi(), [_n, Be] = Xi(), de = u.useMemo(() => En(), []), le = de ? false : _n, ct = u.useRef(null);
    u.useEffect(() => {
      if (o) return;
      const t = () => {
        var _a2, _b2, _c;
        const l = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
        l && (ct.current = l.state.selection);
      }, r = (c) => {
        !(c.metaKey || c.ctrlKey) || c.altKey || c.shiftKey || c.key.toLowerCase() === "k" && t();
      };
      window.addEventListener("keydown", r, true);
      const i = hr(t);
      return () => {
        window.removeEventListener("keydown", r, true), i();
      };
    }, [
      o
    ]), u.useEffect(() => {
      if (o || !L) return;
      const t = () => {
        var _a2;
        return ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current;
      }, r = () => {
        var _a2, _b2;
        const w = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2), x = ct.current;
        !w || !x || w.dispatch({
          selection: x,
          scrollIntoView: true
        });
      }, i = (f) => {
        var _a2;
        const w = t();
        w && (r(), (_a2 = w.focus) == null ? void 0 : _a2.call(w), typeof w.execCommand == "function" && w.execCommand(f));
      }, c = () => {
        var _a2, _b2, _c;
        const f = t();
        if (!f) return;
        const w = `

<pgbr/>

`;
        if (typeof f.insert == "function") {
          f.insert(() => ({
            targetValue: w,
            select: false,
            deviationStart: 0,
            deviationEnd: 0
          })), (_a2 = f.focus) == null ? void 0 : _a2.call(f);
          return;
        }
        const x = (_b2 = f.getEditorView) == null ? void 0 : _b2.call(f);
        x && (x.dispatch(x.state.replaceSelection(w)), (_c = x.focus) == null ? void 0 : _c.call(x));
      }, l = (f = {}) => {
        Te(f);
      }, p = {};
      for (const f of gr) f.directive && (p[f.id] = () => i(f.directive));
      return p["editor-revoke"] = () => {
        var _a2, _b2;
        r();
        const f = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2);
        f && (f.focus(), qo(f));
      }, p["editor-next"] = () => {
        var _a2, _b2;
        r();
        const f = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2);
        f && (f.focus(), zo(f));
      }, p["editor-llm-assist"] = () => _t(ue), p["editor-export-pdf"] = () => l({
        paginationMode: "flow"
      }), p["editor-export-pdf-pagedjs"] = () => l({
        paginationMode: "flow"
      }), p["editor-pgbr"] = () => {
        r(), c();
      }, p["editor-heading-remap"] = () => {
        r(), fe.current();
      }, p["editor-checklist-progress"] = () => me(true), p["editor-table-edit"] = () => {
        var _a2, _b2;
        r();
        const f = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2);
        if (!f) return;
        const { from: w, to: x } = f.state.selection.main;
        Se.current(w, x) || Q({
          title: "No table",
          message: "No haim-table found at the cursor or selection position."
        });
      }, p["editor-image-upload"] = () => {
        const f = document.createElement("input");
        f.type = "file", f.accept = "image/*", f.multiple = true, f.onchange = () => {
          var _a2;
          const w = Array.from(f.files || []);
          w.length && ((_a2 = M.current) == null ? void 0 : _a2.call(M, w));
        }, f.click();
      }, p["editor-image-clip"] = () => {
        const f = document.createElement("input");
        f.type = "file", f.accept = "image/*", f.onchange = () => {
          var _a2;
          const w = (_a2 = f.files) == null ? void 0 : _a2[0];
          w && Ke(w);
        }, f.click();
      }, p["editor-create-whiteboard"] = () => {
        typeof m != "function" || b || nt(true);
      }, p["editor-convert-all-images-to-wiki"] = () => {
        typeof X == "function" && X();
      }, p["editor-catalog"] = () => {
        const f = v.current;
        if (!f) return;
        const w = f.querySelector([
          '.md-editor-toolbar-item[aria-label="\uCE74\uD0C8\uB85C\uADF8"]',
          '.md-editor-toolbar-item[aria-label="catalog"]',
          '.md-editor-toolbar-item[aria-label="\u76EE\u5F55"]',
          '.md-editor-toolbar-item[data-md-tip="\uCE74\uD0C8\uB85C\uADF8"]',
          '.md-editor-toolbar-item[data-md-tip="catalog"]',
          '.md-editor-toolbar-item[data-md-tip="\u76EE\u5F55"]'
        ].join(", "));
        if (w instanceof HTMLElement) {
          w.click();
          return;
        }
        const x = f.querySelectorAll(".md-editor-toolbar-item");
        for (const R of x) {
          const z = R.getAttribute("aria-label") || R.getAttribute("data-md-tip") || R.getAttribute("title") || "";
          if (/카탈로그|catalog|目录|목차/i.test(z)) {
            R instanceof HTMLElement && R.click();
            break;
          }
        }
      }, p["editor-insert-footnote"] = () => {
        jt({
          mode: "footnote-insert"
        });
      }, p["editor-insert-circle-number"] = (f) => {
        var _a2, _b2, _c;
        const w = typeof f == "string" ? f : "";
        if (!w) {
          jt({
            mode: "circle-number"
          });
          return;
        }
        r();
        const R = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2);
        R && (R.dispatch(R.state.replaceSelection(w)), (_c = R.focus) == null ? void 0 : _c.call(R));
      }, p["editor-insert-snippet"] = (f) => {
        var _a2, _b2, _c;
        const w = typeof f == "string" ? f : "";
        if (!w) return;
        r();
        const R = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2);
        R && (R.dispatch(R.state.replaceSelection(w)), (_c = R.focus) == null ? void 0 : _c.call(R));
      }, p["editor-version-history"] = () => {
        !(d == null ? void 0 : d.id) || !(d == null ? void 0 : d.type) || mn(async () => {
          const { openNoteVersionHistory: f } = await import("./index-CU9hBJmj.js").then(async (m2) => {
            await m2.__tla;
            return m2;
          }).then((w) => w.oe);
          return {
            openNoteVersionHistory: f
          };
        }, __vite__mapDeps([5,4,1,6,7,8,9,10,2,11,12])).then(({ openNoteVersionHistory: f }) => {
          f({
            path: d.id,
            storageType: d.type,
            currentText: typeof e == "string" ? e : void 0
          });
        });
      }, wr(p);
    }, [
      o,
      L,
      Te,
      Q,
      X,
      ue,
      d,
      e
    ]);
    const lt = ue == null ? void 0 : ue.registerEditorBridge;
    u.useEffect(() => {
      if (o || !te || !lt) return;
      const t = () => {
        const r = C.current;
        if (!r) return null;
        if (typeof r.getEditorView == "function" || typeof r.getSelectedText == "function") return r;
        const i = r.value;
        return i && (typeof i.getEditorView == "function" || typeof i.getSelectedText == "function") ? i : null;
      };
      return lt({
        editorRef: C,
        getEditorApi: t,
        hasKeyboardFocus: () => {
          var _a2, _b2, _c;
          return !!((_c = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2)) == null ? void 0 : _c.hasFocus);
        },
        onChange: _,
        getMarkdown: () => {
          var _a2, _b2, _c, _d, _e2, _f;
          return ((_f = (_e2 = (_d = (_c = (_b2 = (_a2 = t()) == null ? void 0 : _a2.getEditorView) == null ? void 0 : _b2.call(_a2)) == null ? void 0 : _c.state) == null ? void 0 : _d.doc) == null ? void 0 : _e2.toString) == null ? void 0 : _f.call(_e2)) ?? G.current ?? "";
        },
        documentKey: (d == null ? void 0 : d.type) && (d == null ? void 0 : d.id) ? `${d.type}:${d.id}` : void 0
      });
    }, [
      o,
      te,
      lt,
      _,
      d == null ? void 0 : d.type,
      d == null ? void 0 : d.id
    ]), u.useEffect(() => {
      if (o || !L) return;
      const t = () => {
        var _a2, _b2, _c;
        return ((_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2)) ?? null;
      }, r = () => {
        const c = t(), l = ct.current;
        !c || !l || c.dispatch({
          selection: l,
          scrollIntoView: true
        });
      }, i = (c, l) => {
        var _a2, _b2;
        const p = t();
        p && (p.dispatch({
          changes: {
            from: 0,
            to: p.state.doc.length,
            insert: c
          },
          selection: {
            anchor: l
          },
          scrollIntoView: true
        }), (_a2 = p.focus) == null ? void 0 : _a2.call(p)), (_b2 = tt.current) == null ? void 0 : _b2.call(tt, c);
      };
      return br({
        getMarkdown: () => {
          var _a2;
          return ((_a2 = t()) == null ? void 0 : _a2.state.doc.toString()) ?? G.current ?? "";
        },
        insertExisting: (c) => {
          r();
          const l = t(), p = (l == null ? void 0 : l.state.doc.toString()) ?? G.current ?? "", f = l == null ? void 0 : l.state.selection.main, w = Vr(p, (f == null ? void 0 : f.from) ?? 0, (f == null ? void 0 : f.to) ?? 0, c);
          i(w.next, w.caret);
        },
        openCompose: () => {
          var _a2;
          r();
          const l = (_a2 = t()) == null ? void 0 : _a2.state.selection.main;
          At.current = {
            from: (l == null ? void 0 : l.from) ?? 0,
            to: (l == null ? void 0 : l.to) ?? 0
          }, Tt(true);
        }
      });
    }, [
      o,
      L
    ]);
    const { width: Ve, isResizing: jn, handleProps: On } = yr({
      storageKey: Os,
      defaultWidth: Ks,
      minWidth: 160,
      collapseBelowWidth: 80,
      maxWidth: 640,
      edge: "right",
      onCollapseBelowMin: () => {
        var _a2, _b2, _c;
        (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.toggleCatalog) == null ? void 0 : _c.call(_b2, false);
      }
    }), $e = u.useMemo(() => {
      const { meta: t } = vr(e ?? "");
      return t;
    }, [
      e
    ]), Kn = u.useMemo(() => {
      const t = $e == null ? void 0 : $e.fonts;
      if (!t) return {};
      const r = {}, i = ze(t.body), c = ze(t.heading), l = ze(t.bold), p = ze(t.code, "mono");
      return i && (r["--print-font-body"] = i), c && (r["--print-font-heading"] = c), l && (r["--print-font-bold"] = l), p && (r["--print-font-code"] = p), r;
    }, [
      $e
    ]);
    u.useEffect(() => {
      J.current = T || {
        snippets: []
      };
    }, [
      T
    ]), u.useEffect(() => {
      if (!L) return;
      const t = () => {
        var _a2, _b2, _c;
        const l = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
        return l ? (So(l, at), Mo(l, at), true) : false;
      };
      if (t()) return;
      const r = window.setTimeout(t, 50), i = window.setTimeout(t, 250);
      return () => {
        window.clearTimeout(r), window.clearTimeout(i);
      };
    }, [
      at,
      L
    ]), u.useEffect(() => {
      if (!L) {
        Lt(null);
        return;
      }
      const t = v.current;
      if (!t) return;
      const r = () => {
        const c = t.querySelector(".md-editor-catalog-fixed, .md-editor-catalog-flat");
        Lt((l) => l === c ? l : c);
      };
      r();
      const i = new MutationObserver(r);
      return i.observe(t, {
        childList: true,
        subtree: true
      }), () => i.disconnect();
    }, [
      L
    ]), u.useEffect(() => {
      const t = v.current;
      t && t.style.setProperty("--md-catalog-width", `${Ve}px`);
    }, [
      Ve
    ]), u.useLayoutEffect(() => {
      if (!L || !pe) {
        it(null);
        return;
      }
      const t = () => {
        const c = pe.getBoundingClientRect();
        if (c.width <= 0 || c.height <= 0) {
          it(null);
          return;
        }
        it({
          top: c.top,
          left: c.left,
          height: c.height
        });
      };
      t();
      const r = new ResizeObserver(t);
      r.observe(pe);
      const i = v.current;
      return i && r.observe(i), window.addEventListener("resize", t), window.addEventListener("scroll", t, true), () => {
        r.disconnect(), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, true);
      };
    }, [
      pe,
      Ve,
      L
    ]), u.useEffect(() => {
      if (!(!L || !pe)) return ji(pe, {
        getEditorRoot: () => v.current,
        mdHeadingId: (t) => he(t)
      });
    }, [
      pe,
      he,
      L
    ]), Si(v, e, N, (d == null ? void 0 : d.id) ?? null, {
      enabled: L
    }), Bo(v, {
      layoutKey: s,
      enabled: L
    }), u.useEffect(() => {
      if (!L) return;
      const t = v.current;
      if (!t || !e) return;
      let r = 0, i = false;
      const c = () => {
        if (!i) {
          i = true;
          try {
            ts(t, e, N, {
              load: true
            });
          } finally {
            queueMicrotask(() => {
              i = false;
            });
          }
        }
      }, l = () => {
        if (i) return;
        const R = t.querySelectorAll("[data-note-cover-mount]");
        !R.length || !(t.querySelector(".md-note-cover-placeholder--pending") || [
          ...R
        ].some((I) => I.childNodes.length === 0)) || r || (r = window.requestAnimationFrame(() => {
          r = 0, c();
        }));
      }, f = [
        0,
        80,
        280,
        600,
        1100,
        2e3
      ].map((R) => setTimeout(c, R)), w = t.querySelector(".md-editor-preview") || t, x = typeof MutationObserver < "u" ? new MutationObserver(l) : null;
      return x == null ? void 0 : x.observe(w, {
        childList: true,
        subtree: true
      }), () => {
        r && window.cancelAnimationFrame(r), f.forEach((R) => clearTimeout(R)), x == null ? void 0 : x.disconnect(), ns(t);
      };
    }, [
      e,
      N,
      d == null ? void 0 : d.id,
      L
    ]), u.useEffect(() => {
      if (o) return;
      const t = yo(d), r = () => {
        var _a2, _b2, _c;
        const l = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
        return l ? (Ro(l, t), true) : false;
      };
      if (r()) return;
      const i = [
        50,
        200,
        500,
        1e3
      ].map((c) => setTimeout(r, c));
      return () => i.forEach((c) => clearTimeout(c));
    }, [
      d == null ? void 0 : d.id,
      d == null ? void 0 : d.type,
      o
    ]), u.useEffect(() => {
      var _a2, _b2, _c;
      if (o) return;
      const r = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
      Er(r);
    }, [
      d == null ? void 0 : d.id,
      o
    ]), u.useEffect(() => {
      if (o) return;
      const t = (d == null ? void 0 : d.type) && (d == null ? void 0 : d.id) ? `${d.type}:${d.id}` : null;
      let r = null, i = null;
      const c = () => {
        var _a2, _b2, _c;
        const f = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
        return !f || f === i ? !!f : (r == null ? void 0 : r(), i = f, r = Ir(f, t), true);
      };
      if (c()) return () => {
        r == null ? void 0 : r();
      };
      const l = [
        50,
        200,
        500,
        1e3
      ].map((p) => setTimeout(c, p));
      return () => {
        l.forEach((p) => clearTimeout(p)), r == null ? void 0 : r();
      };
    }, [
      o,
      d == null ? void 0 : d.id,
      d == null ? void 0 : d.type
    ]), u.useEffect(() => {
      if (!L) return;
      const t = v.current;
      if (!t) return;
      const r = ms(d), i = {
        current: []
      };
      let c = false, l = null, p = null, f = [];
      const w = () => t.querySelector(".md-editor-preview"), x = () => {
        if (c) return;
        const I = w();
        if (!I || !cs(I)) return;
        const ne = ds(I, {
          collapsedIds: i.current,
          onCollapsedChange: (S) => {
            i.current = S, r && hs(r, S);
          }
        }), g = l;
        l = () => {
          g == null ? void 0 : g(), ne();
        };
      }, R = (I) => {
        !I || p || typeof MutationObserver > "u" || (p = new MutationObserver(x), p.observe(I, {
          childList: true,
          subtree: true
        }));
      };
      return (async () => {
        if (r) {
          const I = await ps(r);
          if (c) return;
          I && (i.current = I);
        }
        c || (R(w()), x(), f = [
          80,
          250,
          600
        ].map((I) => setTimeout(() => {
          c || (R(w()), x());
        }, I)));
      })(), () => {
        c = true, f.forEach((I) => clearTimeout(I)), p == null ? void 0 : p.disconnect(), p = null, l == null ? void 0 : l(), l = null;
      };
    }, [
      d == null ? void 0 : d.id,
      d == null ? void 0 : d.type,
      L
    ]), u.useEffect(() => {
      var _a2, _b2, _c;
      if (!o) return;
      (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.togglePreviewOnly) == null ? void 0 : _c.call(_b2, true);
    }, [
      o
    ]), u.useEffect(() => {
      if (!y || o || !(d == null ? void 0 : d.id)) return;
      Be(false);
      const t = () => {
        var _a2, _b2, _c;
        (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.togglePreviewOnly) == null ? void 0 : _c.call(_b2, true);
      };
      t();
      const r = [
        80,
        240,
        600
      ].map((i) => setTimeout(t, i));
      return () => {
        r.forEach((i) => clearTimeout(i));
      };
    }, [
      y,
      o,
      d == null ? void 0 : d.id,
      Be
    ]), u.useEffect(() => {
      if (o || de || !L) return;
      const t = v.current;
      if (!t) return;
      const r = () => t.querySelector(".md-editor-preview"), i = () => le;
      let c = null;
      const l = (g) => g instanceof Element ? wt(g) ? true : !!g.closest("a, button, input, textarea, select, .md-editor-code-action, [data-transform-handle]") : false, p = (g) => {
        var _a2, _b2, _c, _d, _e2, _f;
        const S = r();
        if (!S || _e(S)) return;
        if (!i()) {
          const V = (_a2 = window.getSelection) == null ? void 0 : _a2.call(window);
          (V == null ? void 0 : V.rangeCount) && S.contains(V.getRangeAt(0).commonAncestorContainer) && !V.getRangeAt(0).collapsed ? mt(S, {
            allowCollapsed: false
          }) : He(S);
          return;
        }
        const K = (_b2 = window.getSelection) == null ? void 0 : _b2.call(window);
        if (!K || K.rangeCount === 0) {
          if (!(g instanceof Element) || !g.closest("td, th")) return;
        } else {
          const V = K.getRangeAt(0);
          if (!S.contains(V.commonAncestorContainer) && !(g instanceof Element && g.closest("td, th"))) return;
        }
        const $ = (_e2 = (_d = ((_c = C.current) == null ? void 0 : _c.value) ?? C.current) == null ? void 0 : _d.getEditorView) == null ? void 0 : _e2.call(_d);
        $ && ((K == null ? void 0 : K.rangeCount) && S.contains(K.getRangeAt(0).commonAncestorContainer) && mt(S, {
          allowCollapsed: true
        }), qt($, S, {
          focus: true,
          target: g
        }), pt(), (_f = O.current) == null ? void 0 : _f.schedule({
          withRetries: true
        }));
      }, f = (g) => g.button === 2 || g.button === 0 && g.ctrlKey, w = (g, S) => zt(S, g.clientX, g.clientY) ? true : Wt(g.clientX, g.clientY) ? Wr(S) : false, x = (g) => {
        var _a2, _b2, _c, _d;
        const S = r();
        if (!S) return;
        const K = g.target;
        if (!(K instanceof Node)) return;
        if (S.contains(K) && f(g)) {
          w(g, S);
          return;
        }
        if (S.contains(K)) {
          c = {
            x: g.clientX,
            y: g.clientY
          }, !wt(K) && !i() && He(S);
          return;
        }
        if (c = null, (_d = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2)) == null ? void 0 : _d.dom.contains(K)) {
          if (f(g)) return;
          ht(), i() || He(S);
        }
      }, R = (g) => {
        const S = r();
        !S || !(g.target instanceof Node) || !S.contains(g.target) || w(g, S);
      }, z = (g) => {
        var _a2, _b2, _c;
        if (f(g)) return;
        const S = r();
        if (!(!S || !(g.target instanceof Node) || !S.contains(g.target)) && !l(g.target)) {
          if (bt(t)) {
            const K = !!(c && Math.hypot(g.clientX - c.x, g.clientY - c.y) > 6);
            if (c = null, !i() || K) return;
            const $ = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2), V = g.target instanceof Element ? $t(g.target, S) : null;
            $ && V && (pt(), Ut(V, $, S, g.clientX, g.clientY));
            return;
          }
          c = null, requestAnimationFrame(() => p(g.target));
        }
      }, I = (g) => {
        var _a2, _b2, _c, _d;
        const S = r();
        if (!(!S || !(g.target instanceof Node) || !S.contains(g.target)) && !l(g.target)) {
          if (bt(t)) {
            if (!i()) return;
            const re = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2), $ = (_d = g.changedTouches) == null ? void 0 : _d[0], V = g.target instanceof Element ? $t(g.target, S) : null;
            re && V && $ && (pt(), Ut(V, re, S, $.clientX, $.clientY));
            return;
          }
          requestAnimationFrame(() => p(g.target));
        }
      }, ne = (g) => {
        var _a2, _b2, _c, _d, _e2;
        if (!i() || g.isComposing || g.keyCode === 229 || g.key === "Process" || (g.metaKey || g.ctrlKey) && (g.key === "s" || g.key === "S" || g.code === "KeyS") || wt(g.target)) return;
        const S = r();
        if (!S || _e(S) || bt(t)) return;
        const K = g.target, re = K instanceof Node && S.contains(K), $ = (_a2 = window.getSelection) == null ? void 0 : _a2.call(window), V = ($ == null ? void 0 : $.rangeCount) > 0 && S.contains($.getRangeAt(0).commonAncestorContainer);
        if (!re && !V) return;
        const Ce = (_d = (_c = ((_b2 = C.current) == null ? void 0 : _b2.value) ?? C.current) == null ? void 0 : _c.getEditorView) == null ? void 0 : _d.call(_c);
        Ce && (Ce.hasFocus || (V ? (mt(S, {
          allowCollapsed: true
        }), qt(Ce, S, {
          focus: true
        }), (_e2 = O.current) == null ? void 0 : _e2.schedule({
          withRetries: true
        })) : Ce.focus()));
      };
      return t.addEventListener("mousedown", x, true), t.addEventListener("contextmenu", R, true), t.addEventListener("mouseup", z), t.addEventListener("touchend", I, {
        passive: true
      }), t.addEventListener("keydown", ne, true), () => {
        He(r()), t.removeEventListener("mousedown", x, true), t.removeEventListener("contextmenu", R, true), t.removeEventListener("mouseup", z), t.removeEventListener("touchend", I), t.removeEventListener("keydown", ne, true);
      };
    }, [
      o,
      le,
      de,
      L
    ]), u.useEffect(() => {
      var _a2, _b2, _c, _d;
      if (o || !L) {
        (_a2 = q.current) == null ? void 0 : _a2.stop(), q.current = null, (_b2 = O.current) == null ? void 0 : _b2.stop(), O.current = null, ht();
        return;
      }
      const t = v.current, r = () => {
        var _a3;
        return (_a3 = t ?? v.current) == null ? void 0 : _a3.querySelector(".md-editor-preview");
      }, i = () => {
        var _a3, _b3, _c2;
        return (_c2 = (_b3 = ((_a3 = C.current) == null ? void 0 : _a3.value) ?? C.current) == null ? void 0 : _b3.getEditorView) == null ? void 0 : _c2.call(_b3);
      };
      (_c = q.current) == null ? void 0 : _c.stop();
      const c = Ts({
        getPreviewRoot: r,
        getView: i
      });
      q.current = c, (_d = O.current) == null ? void 0 : _d.stop(), O.current = null, le ? O.current = Es({
        getPreviewRoot: r,
        getView: i
      }) : ht();
      const l = gs((p, f) => {
        var _a3;
        const w = i();
        !w || p !== w || (c.schedule({
          withRetries: f.docChanged
        }), le && ((_a3 = O.current) == null ? void 0 : _a3.schedule({
          withRetries: f.docChanged
        })));
      });
      return () => {
        var _a3, _b3;
        l(), (_a3 = O.current) == null ? void 0 : _a3.stop(), O.current = null, (_b3 = q.current) == null ? void 0 : _b3.stop(), q.current = null;
      };
    }, [
      o,
      le,
      L
    ]), u.useEffect(() => {
      if (o || !L) return;
      const t = kr(d);
      if (!t) return;
      const r = v.current;
      let i = 0, c = 0, l = Ot(t);
      const p = () => {
        var _a2, _b2, _c;
        return ((_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2)) ?? null;
      }, f = () => {
        const g = p();
        if (!(g == null ? void 0 : g.scrollDOM)) return null;
        const S = r == null ? void 0 : r.querySelector(".md-editor-preview"), K = S ? ye(S) : null;
        return {
          editorTop: g.scrollDOM.scrollTop,
          editorLeft: g.scrollDOM.scrollLeft,
          previewTop: (K == null ? void 0 : K.scrollTop) ?? 0,
          previewLeft: (K == null ? void 0 : K.scrollLeft) ?? 0
        };
      }, w = (g) => {
        const S = p();
        if (!(S == null ? void 0 : S.scrollDOM)) return false;
        S.scrollDOM.scrollTop = g.editorTop, S.scrollDOM.scrollLeft = g.editorLeft;
        const K = r == null ? void 0 : r.querySelector(".md-editor-preview"), re = K ? ye(K) : null;
        return re && (re.scrollTop = g.previewTop, re.scrollLeft = g.previewLeft), true;
      }, x = () => {
        const g = f();
        g && (l = g, ft(t, g));
      }, R = () => {
        if (l) {
          ft(t, l);
          return;
        }
        x();
      }, z = () => {
        i && window.clearTimeout(i), i = window.setTimeout(() => {
          i = 0, x();
        }, 80);
      }, I = Ot(t);
      if (I) {
        l = I;
        const g = ++c, S = (K) => {
          if (c === g) {
            if (w(I)) {
              l = I, ft(t, I);
              return;
            }
            K <= 0 || window.setTimeout(() => S(K - 1), 50);
          }
        };
        S(40);
      }
      const ne = () => z();
      return r == null ? void 0 : r.addEventListener("scroll", ne, true), () => {
        c += 1, i && window.clearTimeout(i), r == null ? void 0 : r.removeEventListener("scroll", ne, true), R();
      };
    }, [
      o,
      d == null ? void 0 : d.type,
      d == null ? void 0 : d.id,
      L
    ]), u.useEffect(() => {
      if (o || de || !le || !L) {
        Mi();
        return;
      }
      const t = v.current;
      if (t) return Ri(t, {
        getPreviewRoot: () => t.querySelector(".md-editor-preview"),
        getView: () => {
          var _a2, _b2, _c;
          return (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
        },
        isEnabled: () => le && L
      });
    }, [
      o,
      le,
      de,
      L
    ]), u.useEffect(() => {
      var _a2, _b2, _c;
      const r = (_a2 = v.current) == null ? void 0 : _a2.querySelector(".md-editor-preview");
      if (Ti(), !!r && ((_b2 = q.current) == null ? void 0 : _b2.schedule({
        withRetries: true
      }), !de)) {
        if (le && !_e(r)) {
          (_c = O.current) == null ? void 0 : _c.schedule({
            withRetries: true
          });
          return;
        }
        le || He(r);
      }
    }, [
      e,
      d == null ? void 0 : d.id,
      le,
      de
    ]), u.useEffect(() => {
      if (o || !L) return;
      const t = () => {
        var _a2;
        const r = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current;
        return (r == null ? void 0 : r.domEventHandlers) ? (r.domEventHandlers({
          paste: (i, c) => {
            const l = i.clipboardData;
            if (!l || !c) return;
            const p = Po(l);
            if (p.length && typeof m == "function") {
              if (b) return i.preventDefault(), false;
              i.preventDefault();
              const w = c;
              return m(p).then((x) => {
                var _a3, _b2, _c;
                if (!(x == null ? void 0 : x.length)) return;
                const R = x.map((ne) => `![[${ne}]]`).join(`
`), I = ((_c = (_b2 = ((_a3 = C.current) == null ? void 0 : _a3.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2)) ?? w;
                I && I.dispatch(I.state.replaceSelection(R));
              }), false;
            }
            const f = l.getData("text/plain") ?? "";
            if (f) return i.preventDefault(), c.dispatch(c.state.replaceSelection(f)), false;
          },
          keydown: (i, c) => {
            var _a3;
            if (!c) return;
            if (Pi(i, c)) return i.preventDefault(), i.stopPropagation(), true;
            if (To(i)) return i.preventDefault(), i.stopPropagation(), Ao(c), true;
            const l = fn(i);
            if (!l || l === "mod+s") return;
            const f = ((_a3 = J.current) == null ? void 0 : _a3.snippets) || [], w = Ge(l), x = f.find((R) => Ge(R.prefix) === w && (R.body || "").trim());
            if (x) return i.preventDefault(), i.stopPropagation(), c.dispatch(c.state.replaceSelection(x.body)), false;
          }
        }), true) : false;
      };
      if (!t()) {
        const r = setTimeout(t, 100);
        return () => clearTimeout(r);
      }
    }, [
      o,
      m,
      b,
      L
    ]), u.useEffect(() => {
      if (o) return;
      const t = (r) => {
        var _a2, _b2, _c, _d, _e2, _f;
        const i = fn(r);
        if (!i || i === "mod+s") return;
        const l = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
        if (!l) return;
        const p = v.current, f = r.target;
        if (!(p == null ? void 0 : p.contains(f)) && !((_d = l.dom) == null ? void 0 : _d.contains(f))) return;
        const x = ((_e2 = J.current) == null ? void 0 : _e2.snippets) || [], R = Ge(i), z = x.find((I) => Ge(I.prefix) === R && (I.body || "").trim());
        z && (r.preventDefault(), r.stopPropagation(), (_f = r.stopImmediatePropagation) == null ? void 0 : _f.call(r), l.dispatch(l.state.replaceSelection(z.body)));
      };
      return document.addEventListener("keydown", t, true), () => document.removeEventListener("keydown", t, true);
    }, [
      o,
      T
    ]), u.useEffect(() => {
      if (typeof a != "function") return;
      const t = (r) => {
        var _a2, _b2, _c, _d, _e2;
        if (!(r.ctrlKey || r.metaKey) || r.altKey || r.key !== "s" && r.key !== "S" && r.code !== "KeyS") return;
        const i = v.current;
        if (!i) return;
        const c = r.target, l = c instanceof Node && i.contains(c), p = i.querySelector(".md-editor-preview"), f = (_a2 = window.getSelection) == null ? void 0 : _a2.call(window), w = !!(p && (f == null ? void 0 : f.rangeCount) && p.contains(f.getRangeAt(0).commonAncestorContainer));
        if (!l && !w && !_e(p)) return;
        r.preventDefault(), r.stopPropagation(), (_b2 = r.stopImmediatePropagation) == null ? void 0 : _b2.call(r);
        const R = (_e2 = (_d = ((_c = C.current) == null ? void 0 : _c.value) ?? C.current) == null ? void 0 : _d.getEditorView) == null ? void 0 : _e2.call(_d);
        Ai(R), a();
      };
      return document.addEventListener("keydown", t, true), () => document.removeEventListener("keydown", t, true);
    }, [
      a
    ]), u.useEffect(() => {
      const t = v.current;
      if (!t) return;
      const r = (i) => {
        var _a2, _b2, _c, _d, _e2, _f, _g, _h, _i2;
        const c = t.querySelector(".md-editor-preview"), l = (_b2 = (_a2 = i.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "table");
        if (l && c && c.contains(l) || c && (zt(c, i.clientX, i.clientY) || Wt(i.clientX, i.clientY))) return;
        const p = (_d = (_c = i.target) == null ? void 0 : _c.closest) == null ? void 0 : _d.call(_c, ".cm-editor");
        if (p && t.contains(p)) {
          const z = (_g = (_f = ((_e2 = C.current) == null ? void 0 : _e2.value) ?? C.current) == null ? void 0 : _f.getEditorView) == null ? void 0 : _g.call(_f);
          if (z) {
            const { from: I, to: ne } = z.state.selection.main, g = G.current ?? "";
            if (Hr(g, I, ne)) {
              i.preventDefault(), Se.current(I, ne);
              return;
            }
          }
        }
        const f = (_i2 = (_h = i.target) == null ? void 0 : _h.closest) == null ? void 0 : _i2.call(_h, "img[data-wiki-path], img[data-md-src]");
        if (!f || !t.contains(f)) return;
        const w = _r(f);
        if (!w.kind || !w.key) return;
        i.preventDefault();
        const x = w.kind === "wiki" ? jr(t, f, w.key) : Or(t, f, w.key);
        Pe({
          kind: w.kind,
          key: w.key,
          width: w.width,
          height: w.height,
          occurrence: x,
          imageSrc: f.currentSrc || f.src || ""
        });
      };
      return t.addEventListener("contextmenu", r), () => t.removeEventListener("contextmenu", r);
    }, [
      Q
    ]), u.useEffect(() => {
      const t = v.current;
      if (!t) return;
      const r = (i) => {
        var _a2, _b2, _c, _d;
        if ((_b2 = (_a2 = i.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-haim-table-resize-handle], [data-haim-table-resize-overlay]")) return;
        const c = t.querySelector(".md-editor-preview"), l = (_d = (_c = i.target) == null ? void 0 : _c.closest) == null ? void 0 : _d.call(_c, "table");
        if (!l || !c || !c.contains(l)) return;
        i.preventDefault(), i.stopPropagation(), Ae.current(l, c) || Q({
          title: "No table",
          message: "No haim-table found at this position. Click inside a table cell and try again."
        });
      };
      return t.addEventListener("dblclick", r, true), () => t.removeEventListener("dblclick", r, true);
    }, [
      Q
    ]), u.useEffect(() => {
      const t = v.current;
      if (t) return xi(t);
    }, []), u.useEffect(() => {
      const t = () => {
        Je((r) => r + 1);
      };
      return window.addEventListener(Kt, t), () => {
        window.removeEventListener(Kt, t);
      };
    }, []), u.useEffect(() => {
      const t = v.current;
      if (!t) return;
      const r = (l) => {
        (l.classList.contains("md-note-cover-placeholder--ready") || l.classList.contains("md-note-cover-placeholder--empty") || l.classList.contains("md-note-cover-placeholder--pending")) && ot(true);
      }, i = (l) => {
        var _a2, _b2, _c, _d, _e2, _f;
        const p = (_b2 = (_a2 = l.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-note-cover-placeholder]");
        if (p && t.contains(p)) {
          l.preventDefault(), l.stopPropagation(), r(p);
          return;
        }
        const f = (_d = (_c = l.target) == null ? void 0 : _c.closest) == null ? void 0 : _d.call(_c, "[data-chat-saved-note]");
        if (f && t.contains(f)) {
          l.preventDefault(), l.stopPropagation(), oe(Kr({
            id: f.getAttribute("data-chat-id") || "",
            href: f.getAttribute("data-chat-href") || f.getAttribute("href") || ""
          }));
          return;
        }
        const w = (_f = (_e2 = l.target) == null ? void 0 : _e2.closest) == null ? void 0 : _f.call(_e2, "a[href]");
        if (!w || !t.contains(w) || l.metaKey || l.ctrlKey || l.shiftKey || l.altKey || typeof l.button == "number" && l.button !== 0 || w.hasAttribute("data-md-footnote-to")) return;
        const x = w.getAttribute("href") || "", R = Fr(x, {
          currentViewPath: (d == null ? void 0 : d.type) ? d.id : null
        });
        if (R.kind === "hash") {
          l.preventDefault(), l.stopPropagation(), Ei(x, t);
          return;
        }
        if (R.kind !== "app") return;
        if (l.preventDefault(), l.stopPropagation(), R.viewPath && typeof W == "function") {
          W(R.viewPath);
          return;
        }
        const z = R.search || "", I = R.hash || "";
        oe(`${R.pathname || "/"}${z}${I}`);
      }, c = (l) => {
        var _a2, _b2;
        if (l.key !== "Enter" && l.key !== " ") return;
        const p = (_b2 = (_a2 = l.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-note-cover-placeholder]");
        !p || !t.contains(p) || (l.preventDefault(), l.stopPropagation(), r(p));
      };
      return t.addEventListener("click", i), t.addEventListener("keydown", c), () => {
        t.removeEventListener("click", i), t.removeEventListener("keydown", c);
      };
    }, [
      oe,
      d == null ? void 0 : d.id,
      d == null ? void 0 : d.type,
      W
    ]);
    const Fn = u.useCallback(({ width: t, height: r }) => {
      const i = B;
      if (!(i == null ? void 0 : i.key) || typeof _ != "function") return;
      const c = i.kind === "wiki" ? ut(e, {
        path: i.key,
        occurrence: i.occurrence ?? 0,
        width: t,
        height: r
      }) : dt(e, {
        src: i.key,
        occurrence: i.occurrence ?? 0,
        width: t,
        height: r
      });
      c.updated && c.markdown !== e && _(c.markdown);
    }, [
      B,
      _,
      e
    ]), Bn = u.useCallback(async ({ file: t }) => {
      var _a2;
      const r = B;
      if (!(r == null ? void 0 : r.key) || typeof m != "function") throw new Error("Upload handler not available.");
      const c = (_a2 = await m([
        t
      ])) == null ? void 0 : _a2[0];
      if (!c) throw new Error("Upload succeeded but no path was returned.");
      if (typeof _ != "function") return;
      const l = r.kind === "wiki" ? xr(e, {
        path: r.key,
        occurrence: r.occurrence ?? 0,
        nextPath: c
      }) : Ft(e, {
        src: r.key,
        occurrence: r.occurrence ?? 0,
        nextPath: c
      });
      l.updated && l.markdown !== e && _(l.markdown);
    }, [
      _,
      m,
      e,
      B
    ]), Vn = u.useCallback(async ({ width: t, height: r }) => {
      var _a2;
      const i = B;
      if (!(i == null ? void 0 : i.key) || i.kind !== "markdown") throw new Error("Cannot convert: not a markdown image.");
      if (typeof _ != "function") throw new Error("Cannot apply change.");
      const c = await Cr({
        markdownSrc: i.key,
        displaySrc: i.imageSrc,
        currentNotePath: (d == null ? void 0 : d.id) ?? null
      });
      let l = "";
      if (c.mode === "path") l = c.path;
      else {
        if (typeof m != "function") throw new Error("Upload handler not available.");
        if (l = ((_a2 = await m([
          c.file
        ])) == null ? void 0 : _a2[0]) || "", !l) throw new Error("Upload succeeded but no path was returned.");
      }
      const p = Ft(e, {
        src: i.key,
        occurrence: i.occurrence ?? 0,
        nextPath: l,
        width: t,
        height: r
      });
      p.updated && p.markdown !== e && _(p.markdown);
    }, [
      d == null ? void 0 : d.id,
      _,
      m,
      e,
      B
    ]), $n = u.useCallback(async ({ width: t, height: r }) => {
      const i = B;
      if (!(i == null ? void 0 : i.key) || !(i == null ? void 0 : i.kind)) throw new Error("Cannot convert: image target is missing.");
      if (typeof _ != "function") throw new Error("Cannot apply change.");
      const c = typeof D == "function" ? String(await Promise.resolve(D()) || "").trim() : "";
      if (!c) throw new Error("ImgBB API key is missing. Please add it in settings.");
      const l = Sr({
        path: i.key,
        imageSrc: i.imageSrc
      });
      if (!l) throw new Error("Cannot determine image source URL for upload.");
      const f = (await Mr({
        apiKey: c,
        image: l,
        name: Rr(i.key) ? "image" : void 0
      })).url, w = i.occurrence ?? 0;
      let x = e;
      const R = i.kind === "wiki" ? ut(x, {
        path: i.key,
        occurrence: w,
        width: t,
        height: r
      }) : dt(x, {
        src: i.key,
        occurrence: w,
        width: t,
        height: r
      });
      R.updated && (x = R.markdown);
      const z = await Tr(x, {
        kind: i.kind === "wiki" ? "wiki" : "markdown",
        key: i.key,
        occurrence: w
      }, f);
      if (!z.updated && x === e) throw new Error("ImgBB upload succeeded but markdown could not be updated.");
      _(z.markdown);
    }, [
      D,
      _,
      e,
      B
    ]);
    u.useEffect(() => {
      if (typeof Z == "function") return Z(async () => {
        if (o) throw new Error("Cannot convert images in preview-only mode.");
        if (typeof _ != "function") throw new Error("Cannot apply change.");
        if (!Ar(e)) return {
          markdown: e,
          converted: 0,
          failed: []
        };
        const t = await Pr(e, {
          currentNotePath: (d == null ? void 0 : d.id) ?? null,
          uploadFiles: async (r) => {
            if (typeof m != "function") throw new Error("Upload handler not available.");
            return m(r);
          }
        });
        return t.markdown !== e && _(t.markdown), t;
      }), () => Z(null);
    }, [
      d == null ? void 0 : d.id,
      _,
      Z,
      m,
      o,
      e
    ]);
    const we = u.useCallback((t) => {
      const r = v.current;
      if (!r || !(t == null ? void 0 : t.kind) || !(t == null ? void 0 : t.key)) return null;
      const i = t.kind === "wiki" ? "img[data-wiki-path]" : "img[data-md-src]";
      return [
        ...r.querySelectorAll(i)
      ].filter((p) => (t.kind === "wiki" ? p.getAttribute("data-wiki-path") : p.getAttribute("data-md-src")) === t.key)[t.occurrence ?? 0] ?? null;
    }, []), Ht = u.useCallback(({ kind: t, key: r, occurrence: i, widthPx: c, heightPx: l }) => {
      if (!r || typeof _ != "function") return false;
      const p = Number.isFinite(c) ? `${Math.round(c)}px` : null, f = Number.isFinite(l) ? `${Math.round(l)}px` : null, w = t === "wiki" ? ut(e, {
        path: r,
        occurrence: i,
        width: p,
        height: f
      }) : dt(e, {
        src: r,
        occurrence: i,
        width: p,
        height: f
      });
      return w.updated && w.markdown !== e ? (_(w.markdown), true) : false;
    }, [
      _,
      e
    ]), qn = u.useCallback(() => {
      const t = B;
      if (!(t == null ? void 0 : t.kind) || !(t == null ? void 0 : t.key)) return;
      const r = we(t);
      if (!r) return;
      const i = r.getBoundingClientRect(), c = Math.max(24, Math.round(i.width)), l = Math.max(24, Math.round(i.height)), p = {
        kind: t.kind,
        key: t.key,
        occurrence: t.occurrence ?? 0,
        widthPx: c,
        heightPx: l,
        originalWidthPx: c,
        originalHeightPx: l
      };
      r.style.width = `${c}px`, r.style.height = `${l}px`, ge.current = p, Le(p), xe(false);
    }, [
      we,
      B
    ]);
    u.useEffect(() => {
      if (!ce) {
        rt(null);
        return;
      }
      const t = we(ce);
      if (!t) {
        Le(null), rt(null);
        return;
      }
      let r = 0;
      const i = () => {
        const c = t.getBoundingClientRect();
        rt({
          left: c.left,
          top: c.top,
          width: c.width,
          height: c.height
        }), r = requestAnimationFrame(i);
      };
      return r = requestAnimationFrame(i), () => cancelAnimationFrame(r);
    }, [
      ce,
      we
    ]), u.useEffect(() => {
      if (!ce) return;
      const t = we(ce);
      if (!t) return;
      const r = (l) => {
        var _a2, _b2;
        const p = (_b2 = (_a2 = l.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-transform-handle]");
        if (!p) return;
        l.preventDefault();
        const f = p.getAttribute("data-transform-handle");
        if (!f) return;
        const w = l.pointerType === "touch", x = ge.current || ce, R = l.clientX, z = l.clientY, I = x.heightPx > 0 ? x.widthPx / x.heightPx : 1, ne = (S) => {
          const K = S.clientX - R, re = S.clientY - z;
          let $ = x.widthPx, V = x.heightPx;
          if (f.includes("e") && ($ = x.widthPx + K), f.includes("w") && ($ = x.widthPx - K), f.includes("s") && (V = x.heightPx + re), f.includes("n") && (V = x.heightPx - re), $ = Math.max(24, $), V = Math.max(24, V), w || S.shiftKey) {
            const Zn = Math.abs(($ - x.widthPx) / Math.max(1, x.widthPx)), Jn = Math.abs((V - x.heightPx) / Math.max(1, x.heightPx));
            Zn >= Jn ? V = Math.max(24, $ / Math.max(1e-4, I)) : $ = Math.max(24, V * I);
          }
          $ = Math.max(24, Math.round($)), V = Math.max(24, Math.round(V)), t.style.width = `${$}px`, t.style.height = `${V}px`;
          const Ce = {
            ...ge.current || x,
            widthPx: $,
            heightPx: V
          };
          ge.current = Ce, Le(Ce);
        }, g = () => {
          document.removeEventListener("pointermove", ne, true), document.removeEventListener("pointerup", g, true);
        };
        document.addEventListener("pointermove", ne, true), document.addEventListener("pointerup", g, true);
      }, i = (l) => {
        l.key === "Enter" && (l.preventDefault(), xe(true));
      }, c = (l) => {
        var _a2, _b2, _c, _d;
        const p = (_b2 = (_a2 = l.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, "[data-transform-handle]"), f = (_d = (_c = l.target) == null ? void 0 : _c.closest) == null ? void 0 : _d.call(_c, "img[data-wiki-path], img[data-md-src]");
        p || f === t || xe(true);
      };
      return document.addEventListener("pointerdown", r, true), document.addEventListener("pointerdown", c, true), document.addEventListener("keydown", i, true), () => {
        document.removeEventListener("pointerdown", r, true), document.removeEventListener("pointerdown", c, true), document.removeEventListener("keydown", i, true);
      };
    }, [
      ce,
      we
    ]);
    const zn = u.useCallback(() => {
      const t = ge.current || ce;
      t && (Ht(t), Le(null), ge.current = null, xe(false));
    }, [
      Ht,
      ce
    ]), Wn = u.useCallback(() => {
      const t = ge.current || ce;
      if (!t) return;
      const r = we(t);
      r && (r.style.width = `${t.originalWidthPx}px`, r.style.height = `${t.originalHeightPx}px`), Le(null), ge.current = null, xe(false);
    }, [
      we,
      ce
    ]), Ne = u.useCallback((t) => {
      var _a2, _b2, _c, _d;
      const r = String(t || "");
      if (!r) return;
      const i = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current;
      if (typeof (i == null ? void 0 : i.insert) == "function") {
        i.insert(() => ({
          targetValue: r,
          select: false,
          deviationStart: 0,
          deviationEnd: 0
        })), (_b2 = i.focus) == null ? void 0 : _b2.call(i);
        return;
      }
      const c = (_c = i == null ? void 0 : i.getEditorView) == null ? void 0 : _c.call(i);
      c && (c.dispatch(c.state.replaceSelection(r)), (_d = c.focus) == null ? void 0 : _d.call(c));
    }, []), Ie = u.useCallback(async (t) => {
      if (!(t == null ? void 0 : t.length) || typeof m != "function" || b) return;
      const r = await m(t);
      (r == null ? void 0 : r.length) && Ne(`${r.map((i) => `![[${i}]]`).join(`
`)}
`);
    }, [
      Ne,
      b,
      m
    ]);
    u.useEffect(() => {
      M.current = Ie;
    }, [
      Ie
    ]);
    const Yn = u.useCallback(async (t) => {
      var _a2;
      if (!t || typeof m != "function") throw new Error("Upload handler not available.");
      const i = (_a2 = await m([
        t
      ])) == null ? void 0 : _a2[0];
      if (!i) throw new Error("Upload succeeded but no path was returned.");
      Ne(`![[${i}]]
`), Ke(null);
    }, [
      Ne,
      m
    ]), qe = u.useCallback(() => {
      var _a2, _b2, _c;
      const r = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2);
      let i = null;
      if (r) {
        const { from: c, to: l } = r.state.selection.main;
        c !== l && (i = {
          from: c,
          to: l,
          text: r.state.doc.sliceString(c, l)
        });
      }
      ae(i), H(true);
    }, []);
    u.useEffect(() => {
      fe.current = qe;
    }, [
      qe
    ]);
    const Gn = u.useMemo(() => [
      h.jsx(Fi, {
        value: e,
        theme: s,
        currentFile: d,
        language: "ko-KR"
      }, "export-pdf"),
      h.jsx(Bi, {
        editorRef: C
      }, "insert-pgbr"),
      h.jsx(Vi, {
        onOpen: qe
      }, "heading-remap"),
      h.jsx(Oi, {
        onToggle: () => {
          _t(ue);
        }
      }, "llm-assist"),
      h.jsx(Ki, {
        onOpen: () => {
          me(true);
        }
      }, "checklist-progress"),
      h.jsx($i, {
        checked: st,
        onChange: Dt,
        theme: s
      }, "toc-title-wrap"),
      h.jsx(qi, {
        checked: Nt,
        onChange: It,
        theme: s
      }, "editor-autocomplete"),
      de ? null : h.jsx(zi, {
        checked: le,
        onChange: Be,
        theme: s
      }, "mirror-edit"),
      h.jsx(Wi, {
        disabled: typeof m != "function",
        onRequestLink: () => Rt(true),
        onRequestUpload: (t) => {
          Ie(t);
        },
        onRequestClip: (t) => Ke(t),
        onRequestWhiteboard: () => {
          typeof m == "function" && nt(true);
        }
      }, "image-toolbar")
    ], [
      e,
      s,
      d,
      st,
      Dt,
      Nt,
      It,
      de,
      le,
      Be,
      m,
      Ie,
      qe,
      ue
    ]), Xn = u.useMemo(() => [
      "bold",
      "underline",
      "italic",
      "-",
      "strikeThrough",
      "sub",
      "sup",
      "quote",
      "unorderedList",
      "orderedList",
      "task",
      "-",
      "codeRow",
      "code",
      "link",
      9,
      "table",
      "mermaid",
      "katex",
      1,
      2,
      3,
      4,
      "-",
      "revoke",
      "next",
      0,
      "=",
      6,
      7,
      ...de ? [] : [
        8
      ],
      "pageFullscreen",
      "fullscreen",
      "previewOnly",
      "preview",
      "htmlPreview",
      ...pe ? [
        5
      ] : [],
      "catalog"
    ], [
      pe,
      de
    ]), Un = u.useMemo(() => {
      if (typeof m == "function") return async (t, r) => {
        if (b) return;
        const i = await m(t);
        (i == null ? void 0 : i.length) && r(i.map((c) => `![[${c}]]`));
      };
    }, [
      m,
      b
    ]);
    return h.jsxs("div", {
      ref: v,
      className: `h-full w-full flex flex-col relative${st ? " toc-titles-wrap" : ""}`,
      style: {
        "--md-catalog-width": `${Ve}px`,
        ...Kn
      },
      ...L ? {} : {
        inert: true
      },
      children: [
        ($e == null ? void 0 : $e.webfontCss) ? h.jsx("style", {
          "data-s3haim-document-webfonts": "1",
          children: $e.webfontCss
        }) : null,
        Fe && tr.createPortal(h.jsx(Lr, {
          handleProps: On,
          isResizing: jn,
          visibleOnHover: true,
          label: "TOC resize handle",
          style: {
            position: "fixed",
            top: Fe.top,
            left: Fe.left,
            height: Fe.height,
            bottom: "auto",
            zIndex: 10003
          }
        }), document.body),
        b && h.jsxs("div", {
          className: "absolute top-0 left-0 right-0 bottom-0 z-10 flex items-center justify-center gap-2 py-2 text-sm bg-blue-300/40 dark:bg-blue-800/50 text-blue-700 dark:text-blue-300 border-b border-blue-500/20",
          "aria-live": "polite",
          children: [
            h.jsx(so, {
              size: 16,
              className: "animate-spin shrink-0"
            }),
            h.jsxs("span", {
              children: [
                "Uploading image... ",
                Math.max(0, Math.min(100, Math.round(j))),
                "%"
              ]
            }),
            typeof E == "function" && h.jsx("button", {
              type: "button",
              onClick: E,
              className: "ml-2 rounded-md border border-blue-600/50 bg-white/80 px-2 py-1 text-xs font-medium text-blue-800 hover:bg-white dark:border-blue-300/40 dark:bg-blue-950/60 dark:text-blue-100 dark:hover:bg-blue-950",
              children: "Cancel"
            })
          ]
        }),
        h.jsxs("div", {
          className: "relative flex min-h-0 min-w-0 flex-1",
          children: [
            h.jsx("div", {
              className: "relative min-h-0 min-w-0 flex-1",
              children: h.jsx(zs, {
                ref: C,
                id: se,
                modelValue: e,
                onChange: _,
                mdHeadingId: he,
                className: "h-full! max-h-dvh",
                theme: s,
                language: "ko-KR",
                codeTheme: Dr,
                customIcon: Vo,
                previewOnly: o,
                noMermaid: true,
                autoDetectCode: true,
                scrollAuto: false,
                footers: [
                  "markdownTotal"
                ],
                toolbars: Xn,
                defToolbars: Gn,
                onUploadImg: Un
              }, `footnotes-${Me}`)
            }),
            h.jsx(vo, {
              open: ke,
              onOpenChange: me,
              markdown: e ?? "",
              onMarkdownChange: _
            })
          ]
        }),
        h.jsx(jo, {
          containerRef: v,
          enabled: L
        }),
        h.jsx(Fo, {
          containerRef: v,
          enabled: L
        }),
        h.jsx(Ci, {
          isOpen: !!B,
          onClose: () => Pe(null),
          path: (B == null ? void 0 : B.key) ?? "",
          kind: (B == null ? void 0 : B.kind) ?? "wiki",
          initialWidth: (B == null ? void 0 : B.width) ?? "",
          initialHeight: (B == null ? void 0 : B.height) ?? "",
          imageSrc: (B == null ? void 0 : B.imageSrc) ?? "",
          onApply: Fn,
          onStartFreeTransform: qn,
          onCrop: Bn,
          onConvertToWiki: Vn,
          onConvertToImgbb: $n
        }, B ? `${B.kind}|${B.key}|${B.width ?? ""}|${B.height ?? ""}|${B.occurrence ?? 0}` : "wiki-image-size-modal"),
        h.jsx(Eo, {
          isOpen: et,
          onClose: () => Rt(false),
          onConfirm: ({ desc: t, url: r }) => {
            Ne(`![${t || ""}](${r})
`);
          }
        }),
        h.jsx(Yi, {
          isOpen: Dn,
          onClose: () => Tt(false),
          onConfirm: ({ line1: t, line2: r }) => {
            var _a2, _b2, _c, _d, _e2;
            const c = (_c = (_b2 = ((_a2 = C.current) == null ? void 0 : _a2.value) ?? C.current) == null ? void 0 : _b2.getEditorView) == null ? void 0 : _c.call(_b2), l = (c == null ? void 0 : c.state.doc.toString()) ?? G.current ?? "", { from: p, to: f } = At.current, w = Nr(l, p, f, t, r);
            c && (c.dispatch({
              changes: {
                from: 0,
                to: c.state.doc.length,
                insert: w.next
              },
              selection: {
                anchor: w.caret
              },
              scrollIntoView: true
            }), (_d = c.focus) == null ? void 0 : _d.call(c)), (_e2 = tt.current) == null ? void 0 : _e2.call(tt, w.next);
          }
        }),
        h.jsx(ko, {
          isOpen: !!Pt,
          file: Pt,
          onClose: () => Ke(null),
          onConfirm: Yn
        }),
        h.jsx(xo, {
          isOpen: Nn,
          onClose: () => nt(false),
          disabled: typeof m != "function" || b,
          onConfirm: async (t) => {
            await Ie([
              t
            ]);
          }
        }),
        h.jsx(wi, {
          isOpen: ee.isOpen,
          initialMeta: ((_a = ee.editState) == null ? void 0 : _a.meta) ?? null,
          initialGrid: ((_b = ee.editState) == null ? void 0 : _b.grid) ?? {
            rows: [
              [
                ""
              ]
            ],
            aligns: [
              null
            ]
          },
          onClose: ee.close,
          onSave: ee.apply
        }),
        h.jsx(bi, {
          containerRef: v,
          getMarkdown: () => G.current ?? "",
          setMarkdown: (t) => {
            typeof _ == "function" ? _(t) : typeof n == "function" && n(t);
          },
          onEditTable: (t, r) => Ae.current(t, r),
          onEditFailed: () => {
            Q({
              title: "? ??",
              message: "? ?? ???? ?? ?? ?????. ??? ??? ??? ??? ???."
            });
          }
        }),
        h.jsx(yi, {
          containerRef: v,
          getMarkdown: () => G.current ?? "",
          setMarkdown: (t) => {
            typeof _ == "function" && _(t);
          },
          enabled: !ee.isOpen
        }),
        ce && De && h.jsx("div", {
          className: "fixed z-70 pointer-events-none border-2 border-blue-500",
          style: {
            left: `${De.left}px`,
            top: `${De.top}px`,
            width: `${De.width}px`,
            height: `${De.height}px`
          },
          children: [
            "nw",
            "ne",
            "sw",
            "se"
          ].map((t) => h.jsx("button", {
            type: "button",
            "data-transform-handle": t,
            className: "absolute pointer-events-auto h-3 w-3 rounded-full bg-blue-600 border border-white",
            style: {
              left: t.includes("w") ? "-7px" : "auto",
              right: t.includes("e") ? "-7px" : "auto",
              top: t.includes("n") ? "-7px" : "auto",
              bottom: t.includes("s") ? "-7px" : "auto",
              cursor: t === "nw" || t === "se" ? "nwse-resize" : "nesw-resize"
            },
            "aria-label": `transform-${t}`
          }, t))
        }),
        ce && h.jsxs("button", {
          type: "button",
          onClick: () => xe(true),
          className: "fixed z-70 bottom-4 left-1/2 -translate-x-1/2 max-w-[min(92vw,680px)] rounded-lg border border-blue-300/60 bg-blue-950/85 px-3 py-2 text-left text-[11px] leading-4 text-blue-50 shadow-lg backdrop-blur-sm",
          children: [
            h.jsx("span", {
              className: "block font-semibold mb-1",
              children: "Free transform guide"
            }),
            h.jsx("span", {
              className: "block",
              children: "- Shift + drag: keep aspect ratio / plain drag: ignore ratio"
            }),
            h.jsx("span", {
              className: "block",
              children: "- Touch drag: keeps aspect ratio"
            }),
            h.jsx("span", {
              className: "block",
              children: "- Click elsewhere (including this banner): confirm transform"
            })
          ]
        }),
        h.jsx(Bt, {
          isOpen: Hn,
          title: "Cover export",
          message: "You need to open the Export PDF page to export the cover. Continue?",
          confirmLabel: "Continue",
          cancelLabel: "Cancel",
          onConfirm: () => {
            ot(false), Te({
              openCoverEdit: true
            });
          },
          onCancel: () => ot(false)
        }),
        h.jsx(Bt, {
          isOpen: In,
          title: "Save transform",
          message: "How would you like to handle the current transform?",
          confirmLabel: "Apply",
          cancelLabel: "Keep editing",
          discardLabel: "Reset transform",
          onConfirm: zn,
          onCancel: () => xe(false),
          onDiscard: Wn
        }),
        h.jsx(Co, {
          isOpen: k,
          markdown: e,
          selectedMarkdown: (F == null ? void 0 : F.text) ?? "",
          onClose: () => {
            H(false), ae(null);
          },
          onApply: (t, r) => {
            if (r === "selection" && F) {
              const { from: i, to: c } = F, l = G.current ?? e, p = `${l.slice(0, i)}${t}${l.slice(c)}`;
              p !== l && _(p);
            } else t !== e && _(t);
            H(false), ae(null);
          }
        })
      ]
    });
  };
});
export {
  __tla,
  Na as default
};
