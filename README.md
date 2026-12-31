# ImpossibleLabs

**Building absurd products for fun.**

ImpossibleLabs builds experimental hardware and software projects. Open source tech studio by [OxMarco](https://github.com/OxMarco) — turning absurd ideas into reality.

> _"Only those who attempt the absurd will achieve the impossible."_ — M.C. Escher

A hardware and software studio turning wild ideas into real products. Open source by default.

---

## Live site

**[impossiblelabs.xyz](https://impossiblelabs.xyz)**

## Working on the site

Built with [Astro](https://astro.build) and Tailwind, hosted on GitHub Pages. Needs Node 22.23 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type check, then build to dist/
npm run deploy    # build and publish dist/ to the gh-pages branch, which is the live site
```

### Add a project

1. Put its picture in `src/assets/projects/<name>.png` (or `.jpg`). The name must match the next file.
2. Add `src/content/projects/<name>.md`. Its page is `/projects/<name>/`, and the fields are explained in `src/content.config.ts`.
   Products have the write-up in the file. Lab projects can point `readme` at a GitHub repo, which also goes in the list in `content.config.ts`.
3. Add it to `public/llms.txt`.

The home page, the sitemap and the share image update by themselves. READMEs are fetched when the site is built, so a change to one shows up after the next deploy.
