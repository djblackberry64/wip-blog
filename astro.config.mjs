import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Update this with your production URL (can be overridden via ASTRO_SITE env var)
  site: "https://djblackberry.github.io/",

  // Set base path when deploying to a subdirectory (e.g. GitHub Pages project site)
  // Can be overridden via ASTRO_BASE env var; always normalized to end with '/'
  base: "/wip-blog/",

  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },

  build: {
    assets: "assets",
  },

  markdown: {
    syntaxHighlight: "shiki",
    shikiConfig: {
      // Dual themes follow the site's dark mode (see global.css)
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
