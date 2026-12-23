// Inserts in-article ad units into post bodies at build time, so writers never paste ad code into Markdown.
// This is a Sätteri hast plugin (Astro 7's default Markdown processor), the equivalent of a rehype plugin.
//
// Placements:
//   1. After the 2nd top-level paragraph (only when more content follows it).
//   2. Before the H2 that sits closest to the middle of the article, measured by words.
//      Skipped on short articles and when it would land too close to the first unit.
//
// The markup matches src/components/AdSlot.astro. Both read their attributes from src/lib/ads.ts.

import type { Element } from 'hast';
import type { HastPluginDefinition } from 'satteri';
import { ADSENSE, IS_PRODUCTION } from '../config';
import { adAttributes, adUnitsEnabled, IN_ARTICLE_AD } from '../lib/ads';

/** Articles shorter than this get only the first in-article unit. */
const MIN_WORDS_FOR_MID_AD = 700;
/** The middle unit must sit at least this share of the article after the first one. */
const MIN_GAP_SHARE = 0.2;

function toHastProperties(attrs: Record<string, string>): Element['properties'] {
  const properties: Element['properties'] = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') properties.className = value.split(' ');
    else if (key.startsWith('data-')) properties[key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = value;
    else properties[key] = value;
  }
  return properties;
}

function adNode(): Element {
  return {
    type: 'element',
    tagName: 'aside',
    properties: { className: ['ad-slot', 'ad-slot--in-article'], ariaLabel: 'Advertisement', dataPagefindIgnore: '' },
    children: [
      { type: 'element', tagName: 'div', properties: { className: ['ad-label'] }, children: [{ type: 'text', value: 'Advertisement' }] },
      { type: 'element', tagName: 'ins', properties: toHastProperties(adAttributes(IN_ARTICLE_AD)), children: [] },
    ],
  };
}

const isTag = (node: { type: string; tagName?: string }, tag: string) => node.type === 'element' && node.tagName === tag;

export const adSlots: HastPluginDefinition = {
  // Astro caches rendered Markdown and only re-renders when the Astro config changes. The ad settings
  // and the production flag are part of this name, which Astro hashes with the config, so changing them re-renders every post.
  name: `ad-slots:${IS_PRODUCTION}:${JSON.stringify(ADSENSE)}`,
  before(root, ctx) {
    // Only post bodies get ads, and only when ad units are switched on.
    if (!adUnitsEnabled || !ctx.fileURL?.pathname.includes('/src/content/posts/')) return;

    const children = root.children;
    const words = children.map((child) => ctx.textContent(child).split(/\s+/).filter(Boolean).length);
    const total = words.reduce((a, b) => a + b, 0);

    // 1. After the 2nd top-level paragraph, if anything follows it.
    let firstAfter = -1;
    let paragraphs = 0;
    for (let i = 0; i < children.length; i++) {
      if (isTag(children[i], 'p') && ++paragraphs === 2) {
        firstAfter = i;
        break;
      }
    }
    if (firstAfter >= 0 && !words.slice(firstAfter + 1).some((w) => w > 0)) firstAfter = -1;

    // 2. Before the H2 closest to the middle.
    let midBefore = -1;
    if (total >= MIN_WORDS_FOR_MID_AD) {
      const firstShare = firstAfter >= 0 ? words.slice(0, firstAfter + 1).reduce((a, b) => a + b, 0) / total : 0;
      let best = Infinity;
      let seen = 0;
      for (let i = 0; i < children.length; i++) {
        const share = seen / total;
        if (isTag(children[i], 'h2') && i > firstAfter + 1 && share - firstShare >= MIN_GAP_SHARE) {
          const distance = Math.abs(share - 0.5);
          if (distance < best) {
            best = distance;
            midBefore = i;
          }
        }
        seen += words[i];
      }
    }

    if (firstAfter >= 0) ctx.insertAfter(children[firstAfter], adNode());
    if (midBefore >= 0) ctx.insertBefore(children[midBefore], adNode());
  },
};
