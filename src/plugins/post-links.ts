// Sätteri mdast plugin (the Astro 7 equivalent of a remark plugin).
// Lets writers link to another post by its folder name instead of its full URL:
//
//   [how habits form](post:how-habits-form)            -> /habits/how-habits-form/
//   [the second step](post:how-habits-form#step-two)   -> /habits/how-habits-form/#step-two
//
// It also adds the site's base path (see BASE in src/config.ts) to these links and to any other
// root-relative link such as [crisis resources](/disclaimer/#crisis).
//
// The build fails if the target post does not exist, or if it is not live yet and will go live after
// the linking post: a draft, or a scheduled post with a later pubDate (that link would be a 404 on the
// live site for a while). A draft may link to anything.

import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { MdastPluginDefinition } from 'satteri';
import { BASE } from '../config';

const POSTS_DIR = join(process.cwd(), 'src', 'content', 'posts');

interface PostInfo {
  category: string;
  draft: boolean;
  /** The pubDate as written (YYYY-MM-DD), or '' if missing. */
  pubDate: string;
}

/** When a post goes live: never for a draft, otherwise at its pubDate (midnight UTC). */
function liveAt(post: PostInfo): number {
  return post.draft ? Infinity : Date.parse(post.pubDate) || 0;
}


function readFrontmatterField(source: string, field: string): string | undefined {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] ?? '';
  const match = new RegExp(`^${field}:\\s*['"]?([^'"\\r\\n#]+?)['"]?\\s*(?:#.*)?$`, 'm').exec(frontmatter);
  return match?.[1].trim();
}

function buildIndex(): Map<string, PostInfo> {
  const map = new Map<string, PostInfo>();
  if (!existsSync(POSTS_DIR)) return map;
  for (const slug of readdirSync(POSTS_DIR)) {
    for (const name of ['index.md', 'index.mdx']) {
      const file = join(POSTS_DIR, slug, name);
      if (!existsSync(file)) continue;
      const source = readFileSync(file, 'utf8');
      map.set(slug, {
        category: readFrontmatterField(source, 'category') ?? '',
        draft: readFrontmatterField(source, 'draft') === 'true',
        pubDate: readFrontmatterField(source, 'pubDate') ?? '',
      });
    }
  }
  return map;
}

let index = buildIndex();

function lookup(slug: string): PostInfo | undefined {
  if (!index.has(slug)) index = buildIndex(); // a post may have been added while the dev server runs
  return index.get(slug);
}

// Astro caches rendered Markdown per file. A link's output depends on *other* posts (their category,
// draft flag and pubDate), so a fingerprint of all posts goes into the plugin name, which Astro hashes
// with its config: when any of those change, every post is rendered again on the next build.
// The base path is part of every link too, so it goes into the name as well.
const fingerprint = createHash('sha1').update(JSON.stringify([...index])).digest('hex').slice(0, 12);

export const postLinks: MdastPluginDefinition = {
  name: `post-links:${fingerprint}:${BASE}`,
  link(node, ctx) {
    if (node.url.startsWith('/') && !node.url.startsWith('//')) {
      if (BASE) ctx.setField(node, 'url', `${BASE}${node.url}`);
      return;
    }
    if (!node.url.startsWith('post:')) return;
    const sourcePath = ctx.fileURL ? decodeURIComponent(ctx.fileURL.pathname) : '';
    const sourceSlug = /\/src\/content\/posts\/([^/]+)\//.exec(sourcePath)?.[1];
    const source = sourceSlug ? lookup(sourceSlug) : undefined;
    const [slug, hash] = node.url.slice('post:'.length).split('#');
    const target = lookup(slug);
    if (!target) {
      throw new Error(`Internal link "${node.url}" in ${sourcePath}: no post folder named "${slug}".`);
    }
    // Fine if the target is already live. Otherwise it must not go live after the linking post.
    if (source && liveAt(target) > Date.now() && liveAt(target) > liveAt(source)) {
      const reason = target.draft
        ? 'is still a draft'
        : `is scheduled for ${target.pubDate}, after this post (${source.pubDate})`;
      throw new Error(`Internal link "${node.url}" in ${sourcePath}: "${slug}" ${reason}.`);
    }
    ctx.setField(node, 'url', `${BASE}/${target.category}/${slug}/${hash ? `#${hash}` : ''}`);
  },
};
