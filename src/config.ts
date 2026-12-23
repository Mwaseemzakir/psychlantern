// Site-wide settings. Change the name, URL or AdSense ID here and the whole site follows.

// Where the built site is served. The defaults are the real domain at its root. A preview build
// for another host can set both at build time:
//   SITE_URL=https://preview.example.com BASE_PATH=/psychlantern npm run build
// Any build whose SITE_URL is not PRODUCTION_URL is marked noindex and carries no ads, so a
// preview copy can never compete with the real site in search.
const env: Record<string, string | undefined> = globalThis.process?.env ?? {};

/** The path the site lives under, without a trailing slash: '' at a domain root, or e.g. '/psychlantern'. */
export const BASE = (env.BASE_PATH ?? '').replace(/\/+$/, '').replace(/^(?=[^/])/, '/');

/** The one real address of the site. Canonical URLs always point here. */
export const PRODUCTION_URL = 'https://psychlantern.com';

export const SITE = {
  name: 'PsychLantern',
  // Byline shown on every article.
  byline: 'Sania Samreen',
  // The writer named in the byline. Shown on the About page and as the Article author in
  // structured data. Keep the bio to plain facts; never add credentials she does not hold.
  author: {
    name: 'Sania Samreen',
    bio: 'Sania Samreen writes the articles on PsychLantern, explaining everyday psychology in plain language with every article built on published sources.',
    profiles: ['https://medium.com/@iamsaniasamreenzakir', 'https://www.linkedin.com/in/iamsaniasamreen'],
  },
  // Origin only, no path. Use absoluteUrl() from src/lib/url.ts to build full URLs.
  url: env.SITE_URL || 'https://psychlantern.com',
  tagline: 'Shining light on how the mind works',
  description:
    'Everyday psychology, explained simply. Clear, practical articles on relationships, habits, personality, emotions and how the brain shapes behavior.',
  lang: 'en',
  locale: 'en_US',
  // Shown on the Contact and legal pages.
  email: 'mwaseemzakir@gmail.com',
  // Who runs the site. Shown on About, the legal pages and in the home page structured data.
  owner: {
    name: 'Muhammad Waseem',
    url: 'https://mwaseemzakir.com',
    country: 'Pakistan',
  },
  // Path inside /public used when a page has no image of its own.
  ogImage: '/og-default.png',
  // Twitter/X handle without the @, or an empty string.
  twitter: '',
  postsPerPage: 12,
  // Date shown at the top of the legal pages. Update it whenever you change them.
  legalUpdated: '2026-12-09',
} as const;

/** True for the real site, false for any preview build. */
export const IS_PRODUCTION = SITE.url.replace(/\/+$/, '') === PRODUCTION_URL;

// Optional site tools. Each renders nothing while its value is empty.
export const TOOLS = {
  // Cloudflare Web Analytics token (Cloudflare dashboard > Analytics & Logs > Web Analytics).
  // Cookieless, so it needs no consent banner.
  cloudflareAnalyticsToken: '',
  // Content of the google-site-verification meta tag, if Search Console is not verified by DNS.
  googleSiteVerification: '',
} as const;

// Google AdSense. This is the same account that serves the owner's other approved sites.
// Set publisherId to '' to remove every ad tag, ad slot and the consent defaults from the site.
// Ad units are account-wide, so the units below can be reused across sites.
export const ADSENSE = {
  publisherId: 'ca-pub-8285710597902135',
  // Show the ad units. Keep false until AdSense approves the site: before that the units cannot
  // fill, so readers and reviewers would see empty boxes labelled Advertisement. The AdSense script
  // and ads.txt, which the site review needs, stay in place either way.
  showUnits: false,
  slots: {
    // Native "in-article" unit, placed between paragraphs.
    inArticle: '5561567331',
    // Responsive display unit, placed after the article.
    display: '9138297370',
  },
} as const;

/** Color family for a topic, matching a .tone-* class in global.css. */
export type Tone = 'rose' | 'green' | 'violet' | 'amber' | 'blue' | 'gold';

export interface Category {
  slug: string;
  name: string;
  intro: string;
  /** The topic's color on cards, labels and its hub page. */
  tone: Tone;
  /** Shorter label for tight spaces such as the header menu. Falls back to name. */
  shortName?: string;
}

export const CATEGORIES = [
  {
    slug: 'relationships',
    tone: 'rose',
    name: 'Relationships',
    intro:
      'How we connect with partners, friends and family: attraction, trust, conflict and the habits that keep relationships healthy.',
  },
  {
    slug: 'habits',
    tone: 'green',
    name: 'Habits',
    intro:
      'Why routines stick or fall apart, and practical ways to build the habits you want and drop the ones you do not.',
  },
  {
    slug: 'personality',
    tone: 'violet',
    name: 'Personality',
    intro:
      'What shapes the way people think, feel and act, and how to read personality frameworks without taking them too literally.',
  },
  {
    slug: 'emotions',
    tone: 'amber',
    name: 'Emotions',
    intro:
      'Understanding everyday feelings like stress, joy, envy and boredom, and what they can tell you about yourself.',
  },
  {
    slug: 'brain-and-behavior',
    tone: 'blue',
    name: 'Brain and Behavior',
    intro:
      'Plain-language explanations of how memory, attention and decision making work, and where our thinking shortcuts lead us astray.',
  },
  {
    slug: 'work-and-money',
    tone: 'gold',
    name: 'Work and Money Psychology',
    shortName: 'Work and Money',
    intro:
      'The psychology behind motivation, productivity, spending and saving, and how to use it at work and at home.',
  },
] as const satisfies readonly Category[];

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const NAV = [
  ...(CATEGORIES as readonly Category[]).map((c) => ({ href: `${BASE}/${c.slug}/`, label: c.shortName ?? c.name, tone: c.tone as Tone })),
  { href: `${BASE}/tools/`, label: 'Free Tests', tone: 'violet' as Tone },
  { href: `${BASE}/about/`, label: 'About', tone: 'blue' as Tone },
];

export const FOOTER_LINKS = [
  { href: `${BASE}/about/`, label: 'About' },
  { href: `${BASE}/editorial-policy/`, label: 'Editorial Policy' },
  { href: `${BASE}/contact/`, label: 'Contact' },
  { href: `${BASE}/privacy-policy/`, label: 'Privacy Policy' },
  { href: `${BASE}/terms/`, label: 'Terms' },
  { href: `${BASE}/disclaimer/`, label: 'Disclaimer' },
  { href: `${BASE}/rss.xml`, label: 'RSS' },
];
