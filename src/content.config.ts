import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './config';

const posts = defineCollection({
  // One folder per post: src/content/posts/<slug>/index.md(x). The folder name is the URL slug.
  loader: glob({
    pattern: '*/index.{md,mdx}',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().max(70),
        description: z.string().min(120).max(160),
        category: z.enum(CATEGORY_SLUGS),
        tags: z.array(z.string()).default([]),
        author: reference('authors'),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: image().optional(),
        heroAlt: z.string().min(1).optional(),
        draft: z.boolean().default(false),
        featured: z.boolean().default(false),
        faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
        sources: z.array(z.object({ title: z.string(), url: z.url() })).optional(),
      })
      .refine((post) => !post.heroImage || post.heroAlt, {
        message: 'heroAlt is required when heroImage is set',
        path: ['heroAlt'],
      }),
});

const authors = defineCollection({
  // One JSON file per author: src/content/authors/<id>.json. The file name is the URL slug.
  loader: glob({ pattern: '*.json', base: './src/content/authors' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      avatar: image(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
    }),
});

export const collections = { posts, authors };
