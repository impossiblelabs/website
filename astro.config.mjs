import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://impossiblelabs.xyz",
  // GitHub Pages serves /projects/quiesco/ and redirects /projects/quiesco to it,
  // so every link, canonical and sitemap entry carries the slash
  trailingSlash: "always",
  // Not the default "_astro": GitHub Pages runs Jekyll, which drops folders starting with "_"
  build: { assets: "assets" },
  image: {
    layout: "constrained",
    // Pictures inside the READMEs of the lab projects
    domains: ["raw.githubusercontent.com"],
  },
  markdown: {
    shikiConfig: { theme: "github-dark-default" },
  },
  // Downloaded at build time and served from our own domain.
  // latin-ext carries the Maltese letters (Ċ Ġ Ħ Ż)
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Unbounded",
      cssVariable: "--font-unbounded",
      weights: ["600 800"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Albert Sans",
      cssVariable: "--font-albert-sans",
      weights: ["400 600"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
