import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { projectStatuses } from "@/project-status";

const posts = defineCollection({
  loader: glob({
    // drafts are gitignored, skip them anyway
    pattern: ["**/*.{md,mdx}", "!**/drafts/**"],
    base: "./src/content/posts",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    slug: z.string(),
    externalUrl: z.string().optional(),
    status: z.string().optional().default("published"),
    series: z.string().optional(),
    chapter: z.string().optional(),
    topic: z.string().optional(),
    part: z.number().optional(),
    // shown as tags; each one gets a page at /blog/tags/<tag>
    categories: z.array(z.string()).optional().default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    status: z.enum(projectStatuses).optional().default("active"),
    dateRange: z.string().optional(),
    url: z.string().optional(),
    repo: z.string().optional(),
    tech: z.array(z.string()).optional(),
    // a small round picture, from public/
    icon: z.string().optional(),
    screenshots: z.array(z.string()).optional(),
    featured: z.boolean().optional().default(false),
    blogPost: z.string().optional(),
  }),
});

export const collections = {
  posts,
  projects,
};
