import { ADSENSE, IS_PRODUCTION } from '../config';

/**
 * True when a publisher ID is set and this is a build of the real domain. Otherwise no ad script
 * or consent code is rendered anywhere (AdSense serves only the approved domain anyway).
 */
export const adsEnabled = IS_PRODUCTION && ADSENSE.publisherId.trim().length > 0;

/** True when ad units render too. ADSENSE.showUnits stays false until AdSense approves the site. */
export const adUnitsEnabled = adsEnabled && ADSENSE.showUnits;

export interface AdUnitOptions {
  /** Ad unit ID from the AdSense dashboard. */
  slot: string;
  /** data-ad-format. "auto" for display units, "fluid" for in-article units. */
  format?: string;
  /** data-ad-layout, for example "in-article". */
  layout?: string;
  /** Adds data-full-width-responsive for "auto" units. */
  responsive?: boolean;
}

/** Attributes for the <ins class="adsbygoogle"> element. Shared by AdSlot.astro and src/plugins/ad-slots.ts. */
export function adAttributes({ slot, format = 'auto', layout, responsive = true }: AdUnitOptions) {
  const attrs: Record<string, string> = {
    class: 'adsbygoogle',
    style: layout ? 'display:block;text-align:center' : 'display:block',
    'data-ad-client': ADSENSE.publisherId,
    'data-ad-slot': slot,
    'data-ad-format': format,
  };
  if (layout) attrs['data-ad-layout'] = layout;
  if (responsive && format === 'auto') attrs['data-full-width-responsive'] = 'true';
  return attrs;
}

export const IN_ARTICLE_AD: AdUnitOptions = {
  slot: ADSENSE.slots.inArticle,
  format: 'fluid',
  layout: 'in-article',
};

/** Ads load only when an ID is set, the page allows ads and the page is indexable. */
export function pageShowsAds(ads: boolean, noindex: boolean): boolean {
  return adsEnabled && ads && !noindex;
}
