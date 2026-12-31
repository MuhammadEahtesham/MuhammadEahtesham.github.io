import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { graphics } from './data/graphics';

const graphic = z.enum(graphics);

/** One Markdown file per project and language, with the same file name in en/ and de/. */
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    card: z.object({ title: z.string(), summary: z.string(), graphic }),
    order: z.number(),
  }),
});

const cardText = z.object({ label: z.string(), title: z.string(), summary: z.string() });

/** One Markdown file per blog card. */
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    published: z.boolean(),
    order: z.number(),
    graphic,
    card: z.object({ en: cardText, de: cardText }),
  }),
});

export const collections = { caseStudies, blog };
