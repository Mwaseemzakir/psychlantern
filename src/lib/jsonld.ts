import { SITE } from '../config';
import { absoluteUrl } from './url';

export interface Crumb {
  label: string;
  /** Root-relative path. The last crumb (the current page) may omit it. */
  href?: string;
}

/** BreadcrumbList matching the visible breadcrumbs. The current page uses `currentPath`. */
export function breadcrumbJsonLd(items: Crumb[], currentPath: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? currentPath),
    })),
  };
}

/** CollectionPage for a list of articles, such as a category hub or the archive. */
export function collectionJsonLd(opts: { name: string; description: string; path: string; urls: string[] }): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: SITE.lang,
    isPartOf: { '@type': 'WebSite', name: SITE.name, url: absoluteUrl('/') },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: opts.urls.map((u, i) => ({ '@type': 'ListItem', position: i + 1, url: new URL(u, SITE.url).href })),
    },
  };
}
