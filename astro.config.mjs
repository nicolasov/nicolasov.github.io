// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { siteConfig } from "./src/config/site.ts";

export default defineConfig({
  site: siteConfig.siteUrl,
  trailingSlash: "always",
  /* Puerto 3016 (prj0016, ver PUERTOS.md de nicOS): estricto y sólo en 127.0.0.1. */
  server: { port: 3016, host: "127.0.0.1" },
  /* Class scoping lets a component's styles reach child components it passes `class` to. */
  scopedStyleStrategy: "class",
  integrations: [sitemap({ i18n: { defaultLocale: "es", locales: { es: "es", en: "en" } } })],
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
    preview: { strictPort: true },
  },
});
