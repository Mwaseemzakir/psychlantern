import { defineCollection } from 'astro:content';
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
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: image().optional(),
        heroAlt: z.string().min(1).optional(),
        draft: z.boolean().default(false),
        featured: z.boolean().default(false),
        faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
        sources: z.array(z.object({ title: z.string(), url: z.url() })).optional(),
        // Terms this post defines, listed on /glossary/ with a link back to the post. Required so
        // every new post makes a choice: give at least the main term, or write `glossary: []` for a
        // post that defines none (for example a "how to" or a question like "does money buy happiness").
        glossary: z.array(
          z.object({
            term: z.string().min(2).max(60),
            // One or two plain sentences that agree with the post and its sources.
            definition: z.string().min(40).max(320),
            // Heading id inside this post that explains the term, when it is not the post's main
            // subject. The glossary page fails the build if the post has no such heading.
            section: z.string().regex(/^[a-z0-9-]+$/).optional(),
          }),
        ),
      })
      .refine((post) => !post.heroImage || post.heroAlt, {
        message: 'heroAlt is required when heroImage is set',
        path: ['heroAlt'],
      }),
});

export const collections = { posts };
