import type { APIRoute } from "astro";
import { getProjects, projectPath } from "@/lib/projects";

export const GET: APIRoute = async ({ site }) => {
  const projects = [...(await getProjects("products")), ...(await getProjects("lab"))];
  const urls = ["/", ...projects.map(projectPath)].map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
