import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { githubReadmes } from "@/lib/github-readmes";

/** Lab projects whose page shows the README of their GitHub repo, fetched when the site is built */
const readmes = defineCollection({
  loader: githubReadmes([
    "OxMarco/Lyft",
    "OxMarco/BadUSB",
    "OxMarco/Micro-GSM-Network",
    "OxMarco/ethereum-lora",
    "OxMarco/Talker",
  ]),
});

/** One file per project. The file name is the address: quiesco.md is /projects/quiesco/ */
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Shown on the card and at the top of the project's page */
      description: z.string(),
      /** What search results show. Keep the title under ~42 characters: " | Impossible Labs" is added */
      seoTitle: z.string().max(46),
      seoDescription: z.string().min(70).max(160),
      /** "products" are shipped and get the big cards, "lab" are the experiments */
      group: z.enum(["products", "lab"]),
      /** Highest first, so a new project takes the next number up */
      order: z.number(),
      image: image(),
      imageAlt: z.string(),
      /** Brand background behind images that should be shown whole, not cropped */
      background: z.string().optional(),
      /** Short platform/status labels shown on the card */
      tags: z.array(z.string()).default([]),
      website: z.url().optional(),
      appStore: z.url().optional(),
      googlePlay: z.url().optional(),
      github: z.url().optional(),
      /** Use this repo's README as the write-up instead of the text of the file */
      readme: reference("readmes").optional(),
    }),
});

export const collections = { projects, readmes };
