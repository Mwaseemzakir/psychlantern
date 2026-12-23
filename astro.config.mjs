// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, SITE } from './src/config.ts';
import { charts } from './src/plugins/charts.ts';
import { postLinks } from './src/plugins/post-links.ts';
import { adSlots } from './src/plugins/ad-slots.ts';
import { tableScroll } from './src/plugins/table-scroll.ts';

// Pages kept out of the sitemap: paginated lists after page 1, tag lists, search and 404.
const EXCLUDE_FROM_SITEMAP = [/\/blog\/\d+\/$/, /\/page\/\d+\/$/, /\/tags\//, /\/search\/$/, /\/404\/?$/];

// Last-modified date of each post (updatedDate, else pubDate), keyed by its folder name, for the
// sitemap's <lastmod>. Read straight from the frontmatter because content collections are not
// available in the Astro config.
const POSTS_DIR = join(process.cwd(), 'src', 'content', 'posts');
const postLastmod = new Map();
for (const slug of existsSync(POSTS_DIR) ? readdirSync(POSTS_DIR) : []) {
  const file = ['index.md', 'index.mdx'].map((name) => join(POSTS_DIR, slug, name)).find(existsSync);
  if (!file) continue;
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1] ?? '';
  const field = (name) => new RegExp(`^${name}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm').exec(frontmatter)?.[1];
  const date = field('updatedDate') ?? field('pubDate');
  if (date) postLastmod.set(slug, date);
}

export default defineConfig({
  site: SITE.url,
  // Empty at a domain root. Set through BASE_PATH for a preview build in a subfolder.
  base: BASE || undefined,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !EXCLUDE_FROM_SITEMAP.some((pattern) => pattern.test(page)),
      // Post URLs end in /{category}/{slug}/. Only pages with a real date get <lastmod>.
      serialize(item) {
        const slug = new URL(item.url).pathname.split('/').filter(Boolean).pop();
        const date = slug ? postLastmod.get(slug) : undefined;
        if (date) item.lastmod = new Date(`${date}T00:00:00Z`).toISOString();
        return item;
      },
    }),
  ],
  // Fonts are downloaded at build time and served from this site, so visitors make no
  // requests to Google or any other font host. Astro also generates metric-matched
  // fallback faces, which keeps layout shift low while the files load.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['serif'],
    },
  ],
  markdown: {
    // Sätteri is Astro 7's default Markdown processor. .mdx files inherit these plugins.
    processor: satteri({
      mdastPlugins: [charts, postLinks],
      hastPlugins: [adSlots, tableScroll],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
