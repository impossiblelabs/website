import type { APIRoute } from "astro";
import sharp from "sharp";
import { getProjects, hasShareImage, type Project } from "@/lib/projects";

export async function getStaticPaths() {
  const projects = [...(await getProjects("products")), ...(await getProjects("lab"))];
  return projects.filter(hasShareImage).map((project) => ({ params: { slug: project.id }, props: { project } }));
}

/** The image a link preview shows: the project's picture, whole, on its brand colour */
export const GET: APIRoute<{ project: Project }> = async ({ props: { project } }) => {
  // Astro doesn't say where an image lives on disk, so its file must be named after the project
  const file = `src/assets/projects/${project.id}.${project.data.image.format}`;
  const { background = "#0b2a4a" } = project.data;
  const margin = project.data.background ? 90 : 0;
  const picture = await sharp(file)
    .resize(1200 - 2 * margin, 630 - 2 * margin, { fit: "inside" })
    .toBuffer();
  const card = await sharp({ create: { width: 1200, height: 630, channels: 3, background } })
    .composite([{ input: picture }])
    .png({ palette: true })
    .toBuffer();
  return new Response(new Uint8Array(card), { headers: { "Content-Type": "image/png" } });
};
