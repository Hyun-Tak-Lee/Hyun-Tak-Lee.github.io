import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const architectureGroupSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string().optional(),
});

export const architectureNodeSchema = z.object({
  id: z.string(),
  group: z.string(),
  title: z.string(),
  role: z.string().optional(),
  summary: z.string(),
  tech: z.array(z.string()).optional(),
  details: z.array(z.string()).optional(),
});

export const architectureEdgeSchema = z.object({
  from: z.string(),
  to: z.string(),
  label: z.string().optional(),
  bidirectional: z.boolean().optional(),
});

export const architectureSchema = z.object({
  summary: z.string().optional(),
  groups: z.array(architectureGroupSchema),
  nodes: z.array(architectureNodeSchema),
  edges: z.array(architectureEdgeSchema).optional(),
});

export const architectureFragmentSchema = z.object({
  order: z.number().optional(),
  summary: z.string().optional(),
  groups: z.array(architectureGroupSchema).optional(),
  nodes: z.array(architectureNodeSchema).optional(),
  edges: z.array(architectureEdgeSchema).optional(),
});

export type ArchitectureGroup = z.infer<typeof architectureGroupSchema>;
export type ArchitectureNode = z.infer<typeof architectureNodeSchema>;
export type ArchitectureEdge = z.infer<typeof architectureEdgeSchema>;
export type ArchitectureData = z.infer<typeof architectureSchema>;
export type ArchitectureFragment = z.infer<typeof architectureFragmentSchema>;

export const postSchema = z.object({
  kind: z.string().optional(),
  category: z.string(),
  sub_category: z.array(z.string()).optional(),
  title: z.string(),
  pubDate: z.date(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  tested: z.boolean().optional(),
  image: z
    .object({
      url: z.url(),
      alt: z.string(),
    })
    .optional(),
});

export const projectSchema = postSchema.extend({
  architecture: architectureSchema.optional(),
});

export const techSchema = postSchema;
export const toolsSchema = postSchema;
export const mathSchema = postSchema;

export type PostData = z.infer<typeof postSchema>;
export type ProjectData = z.infer<typeof projectSchema>;
export type TechData = z.infer<typeof techSchema>;
export type ToolsData = z.infer<typeof toolsSchema>;
export type MathData = z.infer<typeof mathSchema>;

const normalizeContentId = ({ entry }: { entry: string }) =>
  entry
    .replace(/\\/g, "/")
    .replace(/\/index\.(md|mdx)$/, "")
    .replace(/\.(md|mdx)$/, "");

const normalizeFlatContentId = ({ entry }: { entry: string }) => {
  const normalized = normalizeContentId({ entry });
  return normalized.split("/").pop() ?? normalized;
};

const projectsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/projects",
    generateId: normalizeContentId,
  }),
  schema: projectSchema,
});

const projectArchitecturesCollection = defineCollection({
  loader: glob({
    pattern: ["**/architecture.{yaml,yml,json}", "**/architecture/*.{yaml,yml,json}"],
    base: "./src/content/projects",
    generateId: ({ entry }) => entry.replace(/\\/g, "/").replace(/\.(yaml|yml|json)$/, ""),
  }),
  schema: architectureFragmentSchema,
});

const techCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/tech",
    generateId: normalizeFlatContentId,
  }),
  schema: techSchema,
});

const toolsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/tools",
    generateId: normalizeFlatContentId,
  }),
  schema: toolsSchema,
});

const mathCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/math",
    generateId: normalizeFlatContentId,
  }),
  schema: mathSchema,
});

export const collections = {
  projects: projectsCollection,
  projectArchitectures: projectArchitecturesCollection,
  tech: techCollection,
  tools: toolsCollection,
  math: mathCollection,
};
