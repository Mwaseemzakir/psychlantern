import { getCollection, type CollectionEntry } from 'astro:content';
import { url } from './url';

export type Post = CollectionEntry<'posts'>;

/**
 * True for a post dated in the future. Scheduled posts are left out of builds until their
 * `pubDate` (midnight UTC) has passed; the daily rebuild in .github/workflows/deploy.yml then
 * publishes them on their day.
 */
export function isScheduled(data: Post['data'], now = Date.now()): boolean {
  return data.pubDate.valueOf() > now;
}

/**
 * All posts that should be live, newest first.
 * Drafts and scheduled posts show while running `npm run dev` so you can preview them, and are
 * never part of a build before they are due.
 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    ({ data }) => import.meta.env.DEV || (!data.draft && !isScheduled(data)),
  );
  // Launch articles share a date, so the folder name settles ties and keeps the order stable.
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

export function postUrl(post: Post): string {
  return url(`/${post.data.category}/${post.id}/`);
}

/** Word count of the Markdown source, ignoring code, imports, tags and link targets. */
export function wordCount(body = ''): number {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^(import|export) .*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ');
  return text.split(/\s+/).filter(Boolean).length;
}

/** Minutes to read at about 230 words per minute. */
export function readingTime(body = ''): number {
  return Math.max(1, Math.round(wordCount(body) / 230));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** Same category first, then by number of shared tags, then newest. */
export function relatedPosts(post: Post, all: Post[], max = 4): Post[] {
  const tags = new Set(post.data.tags);
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score: (p.data.category === post.data.category ? 100 : 0) + p.data.tags.filter((t) => tags.has(t)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, max)
    .map(({ p }) => p);
}

/** Splits a list into pages of `size`. Always returns at least one (possibly empty) page. */
export function chunk<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) pages.push(items.slice(i, i + size));
  return pages.length ? pages : [[]];
}

export interface ListPage {
  posts: Post[];
  page: number;
  lastPage: number;
}

/**
 * Splits posts into pages for a `[...page].astro` route: the first page has no `page` param
 * (served at the list's own URL), later ones use 'page/2', 'page/3' and so on.
 */
export function listPages(posts: Post[], size: number): { page: string | undefined; props: ListPage }[] {
  const pages = chunk(posts, size);
  return pages.map((pagePosts, i) => ({
    page: i === 0 ? undefined : `page/${i + 1}`,
    props: { posts: pagePosts, page: i + 1, lastPage: pages.length },
  }));
}

/** Root-relative URL of page n of a list whose first page lives at `base` (with trailing slash). */
export function listPageHref(base: string, n: number): string {
  return n === 1 ? base : `${base}page/${n}/`;
}
