import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export async function getProjects(group: Project["data"]["group"]): Promise<Project[]> {
  const projects = await getCollection("projects", ({ data }) => data.group === group);
  return projects.sort((a, b) => b.data.order - a.data.order);
}

export const projectPath = (project: Project) => `/projects/${project.id}/`;

/** Vector drawings are small icons: their pages use the site's own share image */
export const hasShareImage = (project: Project) => project.data.image.format !== "svg";
