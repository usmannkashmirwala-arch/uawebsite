import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { readFileSync, writeFileSync } from "node:fs";
import AutoImport from "unplugin-auto-import/vite";
import { SITE_URL, notFoundMeta, pageMeta, type PageMeta } from "./src/mocks/pageMeta";
// import { readdyJsxRuntimeProxyPlugin } from "./vite.jsx-runtime-proxy";

const base = process.env.BASE_PATH || "/";
const isPreview = process.env.IS_PREVIEW ? true : false;
//const proxyPlugins = isPreview ? [readdyJsxRuntimeProxyPlugin()] : [];

const HEAD_MARKER = "<!-- page-head -->";

function headTags(meta: PageMeta, path?: string) {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    path ? `<link rel="canonical" href="${SITE_URL}${path}" />` : `<meta name="robots" content="noindex" />`,
  ].join("\n    ");
}

// GitHub Pages serves /about-us from about-us.html with a 200 status. Without a
// file per route, every inner page falls back to 404.html and a 404 status.
function staticRoutePages(): Plugin {
  let outDir = "";
  return {
    name: "static-route-pages",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html, ctx) {
      return ctx.server ? html.replace(HEAD_MARKER, headTags(pageMeta["/"], "/")) : html;
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, "index.html"), "utf8");
      if (!template.includes(HEAD_MARKER)) throw new Error(`${HEAD_MARKER} missing from index.html`);
      const write = (file: string, tags: string) =>
        writeFileSync(resolve(outDir, file), template.replace(HEAD_MARKER, () => tags));
      for (const [path, meta] of Object.entries(pageMeta)) {
        write(path === "/" ? "index.html" : `${path.slice(1)}.html`, headTags(meta, path));
      }
      write("404.html", headTags(notFoundMeta));
      const urls = Object.keys(pageMeta).map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`);
      writeFileSync(
        resolve(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  define: {
    __BASE_PATH__: JSON.stringify(base),
    __IS_PREVIEW__: JSON.stringify(isPreview),
    __READDY_PROJECT_ID__: JSON.stringify(process.env.PROJECT_ID || ""),
    __READDY_VERSION_ID__: JSON.stringify(process.env.VERSION_ID || ""),
    __READDY_AI_DOMAIN__: JSON.stringify(process.env.READDY_AI_DOMAIN || ""),
  },
  plugins: [
    // ...proxyPlugins,
    react(),
    staticRoutePages(),
    AutoImport({
      imports: [
        {
          react: [
            ["default", "React"],
            "useState",
            "useEffect",
            "useContext",
            "useReducer",
            "useCallback",
            "useMemo",
            "useRef",
            "useImperativeHandle",
            "useLayoutEffect",
            "useDebugValue",
            "useDeferredValue",
            "useId",
            "useInsertionEffect",
            "useSyncExternalStore",
            "useTransition",
            "startTransition",
            "lazy",
            "memo",
            "forwardRef",
            "createContext",
            "createElement",
            "cloneElement",
            "isValidElement",
          ],
        },
        {
          "react-router-dom": [
            "useNavigate",
            "useLocation",
            "useParams",
            "useSearchParams",
            "Link",
            "NavLink",
            "Navigate",
            "Outlet",
          ],
        },
        // React i18n
        {
          "react-i18next": ["useTranslation", "Trans"],
        },
      ],
      dts: true,
    }),
  ],
  base,
  build: {
    sourcemap: true,
    outDir: 'out',
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
  },
});
