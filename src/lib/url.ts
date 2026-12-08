import { BASE, SITE } from '../config';

/**
 * Prefixes a root-relative path ('/about/') with the base path the site is served under, so links
 * keep working when the site is hosted in a subfolder (GitHub Pages). Other values pass through.
 * Astro already does this for its own assets, images and paginate() URLs: do not wrap those.
 */
export function url(path: string): string {
  return path.startsWith('/') && !path.startsWith('//') ? `${BASE}${path}` : path;
}

/** Full URL for a root-relative path, for canonical tags, structured data, RSS and robots.txt. */
export function absoluteUrl(path: string): string {
  return new URL(url(path), SITE.url).href;
}
