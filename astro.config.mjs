// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { BASE, SITE } from './src/config.ts';
import { postLinks } from './src/plugins/post-links.ts';
import { adSlots } from './src/plugins/ad-slots.ts';

// Pages kept out of the sitemap: paginated lists after page 1, tag lists, search and 404.
const EXCLUDE_FROM_SITEMAP = [/\/blog\/\d+\/$/, /\/page\/\d+\/$/, /\/tags\//, /\/search\/$/, /\/404\/?$/];

export default defineConfig({
  site: SITE.url,
  // Empty at a domain root. Set through BASE_PATH for a subfolder host such as GitHub Pages.
  base: BASE || undefined,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !EXCLUDE_FROM_SITEMAP.some((pattern) => pattern.test(page)),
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
      mdastPlugins: [postLinks],
      hastPlugins: [adSlots],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
