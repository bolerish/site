import { readFile } from "node:fs/promises";
import {
  discoverArticles,
  parseArticle,
  articleSitemap,
} from "./src/app/writing/_lib/content-build.ts";
import { buildFontSubsets, fullFontsDirectory } from "./src/shared/lib/font-build.ts";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import stylex from "@stylexjs/unplugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";

const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// `pnpm build` builds twice. The first pass uses this mode and the full fonts. The second pass
// reads the HTML of the first pass to find the characters that the font subsets need.
const FONT_TEXT_MODE = "font-text";

export default defineConfig(async ({ command, mode }) => {
  const articles = await discoverArticles();
  const usesFontSubsets = command === "build" && mode !== FONT_TEXT_MODE;
  const fontSubsetsDirectory = resolvePath("dist/font-subsets");
  if (usesFontSubsets) {
    await buildFontSubsets({
      htmlDirectory: resolvePath("dist/client"),
      sourceDirectory: resolvePath("src"),
      outputDirectory: fontSubsetsDirectory,
    });
  }
  return {
    resolve: {
      tsconfigPaths: true,
      alias: [
        {
          find: "~fonts",
          replacement: usesFontSubsets ? fontSubsetsDirectory : fullFontsDirectory,
        },
        {
          find: /^@bolerish\/ui$/,
          replacement: fileURLToPath(
            new URL("./node_modules/@bolerish/ui/dist/global.css", import.meta.url),
          ),
        },
      ],
    },
    server: { port: 3000, strictPort: true },
    optimizeDeps: { exclude: ["@bolerish/tokens"] },
    ssr: { noExternal: ["@bolerish/tokens"] },
    plugins: [
      {
        name: "writing-markdown",
        enforce: "pre",
        configureServer(server) {
          server.middlewares.use("/sitemap.xml", async (_req, res) => {
            res.setHeader("Content-Type", "application/xml");
            res.end(articleSitemap(await discoverArticles()));
          });
        },
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source: articleSitemap(articles),
          });
        },
        async load(id) {
          if (!id.endsWith(".md?article")) return;
          const file = id.slice(0, -"?article".length);
          this.addWatchFile(file);
          return `export default ${JSON.stringify(parseArticle(await readFile(file, "utf8"), file))}`;
        },
      } satisfies Plugin,
      {
        name: "font-license",
        applyToEnvironment: (environment) => environment.name === "client",
        async generateBundle() {
          this.emitFile({
            type: "asset",
            name: "LINESeedKR-OFL.txt",
            source: await readFile(`${fullFontsDirectory}/LINESeedKR-OFL.txt`),
          });
        },
      } satisfies Plugin,
      stylex.vite({ useCSSLayers: true }),
      tanstackStart({
        srcDirectory: "src",
        router: {
          entry: "./index.tsx",
          routesDirectory: "./app",
          indexToken: "page",
          routeFileIgnorePattern:
            "^_(ui|api|model|lib|config|shared|content)$|^(index|layout|routeTree\\.gen)\\.[cm]?[jt]sx?$|^shared$",
        },
        pages: [
          { path: "/" },
          { path: "/writing" },
          { path: "/privacy/less" },
          { path: "/privacy/anew" },
          { path: "/not-found", prerender: { outputPath: "/404.html", autoSubfolderIndex: false } },
          ...articles.map((article) => ({ path: article.href })),
        ],
        prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false },
      }),
      react(),
    ],
  };
});
