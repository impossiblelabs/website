import type { Loader } from "astro/loaders";

/**
 * Loads the README of each GitHub repo as a content entry. A README that can't be
 * fetched fails the build: better no deploy than a project page without its text.
 */
export function githubReadmes(repos: string[]): Loader {
  return {
    name: "github-readmes",
    async load({ store, renderMarkdown, generateDigest }) {
      const entries = await Promise.all(
        repos.map(async (repo) => {
          const response = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/README.md`);
          if (!response.ok) throw new Error(`README of ${repo}: HTTP ${response.status}`);
          const body = prepare(await response.text(), repo);
          return { id: repo, body, rendered: await renderMarkdown(body) };
        }),
      );

      store.clear();
      for (const { id, body, rendered } of entries) {
        // Astro only optimises the images of entries that have a file path. The file doesn't exist and is never read
        const filePath = `github/${id}/README.md`;
        store.set({ id, data: {}, body, rendered, filePath, digest: generateDigest(body) });
      }
    },
  };
}

// Shield badges repeat the GitHub button at the top of the page
const BADGE_LINE = /^[ \t]*(?:\[?!\[[^\]]*\]\(https:\/\/img\.shields\.io[^)]*\)(?:\]\([^)]*\))?[ \t]*)+$\n?/gm;
const LONE_BREAK = /^[ \t]*(?:<br\s*\/?>[ \t]*)+$\n?/gm;
// The page already has the project's name as its heading
const LEADING_TITLE = /^\s*# [^\n]*\n/;

const isRelative = (url: string) => !/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(url);

/** Makes a README read well outside GitHub */
export function prepare(markdown: string, repo: string): string {
  const image = (url: string) =>
    isRelative(url) ? new URL(url, `https://raw.githubusercontent.com/${repo}/HEAD/`).href : url;
  const link = (url: string) =>
    isRelative(url) ? new URL(url, `https://github.com/${repo}/blob/HEAD/`).href : url;

  return markdown
    .replace(BADGE_LINE, "")
    .replace(LONE_BREAK, "")
    .replace(LEADING_TITLE, "")
    .replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (_, bang, text, url) =>
      bang ? `![${text}](${image(url)})` : `[${text}](${link(url)})`,
    )
    .replace(/(<img\b[^>]*?\bsrc=")([^"]+)"/g, (_, start, url) => `${start}${image(url)}"`)
    .replace(/<img\b(?![^>]*\balt=)/g, `<img alt="${repo.split("/")[1]}"`);
}
