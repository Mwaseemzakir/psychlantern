# Build Plan: Psychology Content Site (Astro)

You are building a fast, content-first psychology blog with Astro. The site will be monetized with Google AdSense and targets an English-speaking Tier-1 audience (US, UK, Canada, Australia). Speed, SEO and readability matter more than visual effects. Work through the phases in order and confirm each acceptance checklist before moving on.

## 0. Project facts

- Site name: PsychLantern (placeholder, replace everywhere via `src/config.ts`)
- Domain: https://psychlantern.com (placeholder)
- Tagline: "Shining light on how the mind works"
- Language: English (`lang="en"`)
- Hosting: Cloudflare Pages, fully static output
- Content: Markdown and MDX files in the repo, no CMS
- Categories: Relationships, Habits, Personality, Emotions, Brain and Behavior, Work and Money Psychology
- Tone: everyday psychology, explained simply. No medical diagnosis or treatment content.

## 1. Tech stack

- Astro (latest stable), TypeScript strict mode
- Tailwind CSS via `npx astro add tailwind`, plus the Tailwind typography plugin for article bodies
- Integrations: `npx astro add mdx sitemap`, plus `@astrojs/rss`
- Images: Astro's built-in `<Image />` and `<Picture />` (WebP or AVIF, explicit width and height)
- Fonts: Inter (body and UI) and Fraunces (headings) through Astro's Fonts API, self-hosted at build time. No runtime requests to Google Fonts or any other font host.
- Client-side JavaScript: none, except the AdSense script and a small search island (Phase 7)
- Package manager: npm

## 2. Project structure

```
src/
  config.ts                 site name, URL, tagline, author, AdSense publisher ID, nav, categories
  content.config.ts         content collections (posts, authors)
  content/
    posts/                  one folder per post: index.md(x) + images
    authors/                author JSON or Markdown files
  components/
    BaseHead.astro          title, meta, canonical, Open Graph, Twitter, JSON-LD slot
    Header.astro            logo, category nav, mobile menu (CSS-only or tiny script)
    Footer.astro            links to legal pages, categories, copyright
    PostCard.astro
    AuthorBox.astro
    Breadcrumbs.astro
    TableOfContents.astro   auto-generated from headings, only on posts over 1,200 words
    RelatedPosts.astro      same category first, then shared tags, max 4
    AdSlot.astro            reusable ad unit (see Phase 6)
    Disclaimer.astro        short "educational, not medical advice" note on posts
  layouts/
    BaseLayout.astro
    PostLayout.astro
  pages/
    index.astro
    blog/[...page].astro    paginated list of all posts
    [category]/index.astro  category hub pages
    [category]/[slug].astro post pages, URL pattern /{category}/{slug}/
    tags/[tag].astro
    authors/[author].astro
    about.astro
    contact.astro
    privacy-policy.astro
    terms.astro
    disclaimer.astro
    404.astro
    rss.xml.ts
  styles/global.css
public/
  ads.txt
  robots.txt
  favicon.svg
  og-default.png
```

## 3. Content model (`src/content.config.ts`)

Use the glob loader and Zod schemas.

posts:
- `title` string, max 70 chars
- `description` string, 120 to 160 chars (meta description)
- `category` enum of the categories above
- `tags` string array
- `author` reference to authors
- `pubDate` date, `updatedDate` optional date
- `heroImage` image, `heroAlt` string (required when an image is set)
- `draft` boolean, default false (drafts excluded from build, sitemap and RSS)
- `featured` boolean, default false
- `faq` optional array of `{ question, answer }` (rendered on page and as FAQPage JSON-LD)
- `sources` optional array of `{ title, url }` (rendered as a "Sources" list at the end of the post)

authors:
- `name`, `slug`, `bio`, `avatar`, `role`, optional `links`

Reading time is calculated at build time from the word count (about 230 words per minute).

## 4. Pages and layout requirements

Home page
- Hero with tagline, featured posts (3), latest posts (9), one row per category with 3 posts each

Category hub
- Intro paragraph per category (stored in `config.ts`), paginated post grid, 12 per page

Post page, in this order
1. Breadcrumbs (Home > Category > Post)
2. Title, author, date, updated date, reading time
3. Hero image
4. Table of contents (long posts only)
5. Article body in a readable column (max width about 70ch, 18px base font, line height 1.7)
6. FAQ section if present
7. Sources list if present
8. Disclaimer component
9. Author box
10. Related posts
11. Previous and next post links

Legal and trust pages
- About (who runs the site and why), Contact (email address or a static form service), Privacy Policy (must mention Google AdSense, cookies, third-party vendors and how to opt out of personalized ads), Terms, Disclaimer (educational content, not professional advice, with a link to crisis resources)

Design
- Clean, calm, mobile-first. Neutral background, one accent color, generous whitespace.
- Light mode by default. Dark mode via `prefers-color-scheme` is optional.
- No popups, no autoplaying media, no sticky elements that cover content.

## 5. SEO

- Unique `<title>` and meta description on every page, using the pattern "{Post title} | {Site name}"
- Canonical URL on every page, with trailing slashes used consistently
- Open Graph and Twitter card tags with a default OG image fallback
- JSON-LD: `Organization` and `WebSite` on the home page, `Article` (with author, dates and image) and `BreadcrumbList` on posts, `FAQPage` when FAQs exist
- `@astrojs/sitemap` configured with the site URL. Drafts, 404 and paginated pages after page 1 are excluded.
- `robots.txt` that allows everything and points to the sitemap
- RSS feed at `/rss.xml`
- Semantic HTML: one `<h1>` per page, ordered headings, `<article>`, `<nav>`, `<main>`
- Internal linking helper: a `RelatedPosts` component, plus a remark plugin or component that makes adding in-text links to other posts easy
- Every image has meaningful alt text (enforced by the schema)

## 6. AdSense integration

- Store the publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`) in `config.ts`. While it is empty, render no ad code anywhere.
- Load the AdSense script once in `BaseHead.astro` with `async` and the `client` query parameter.
- `public/ads.txt` containing `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` (filled from config at build time, or edited by hand).
- `AdSlot.astro` props: `slot` (ad unit ID), `format` (default `auto`), `responsive` (default true). Each slot reserves a min-height container so the layout does not shift (CLS) when the ad loads, and has a small "Advertisement" label.
- Manual placements on post pages:
  - after the 2nd paragraph
  - in the middle of the article (insert after the heading closest to 50 percent)
  - before the author box
  - one in the sidebar on desktop only (if a sidebar exists)
- Insert in-article ads with a rehype plugin or by splitting rendered content, so writers never paste ad code into Markdown.
- No ads on legal pages, the contact page or the 404 page.
- Never place ads where they could be mistaken for navigation or content, and never next to buttons or links.
- Consent: AdSense requires a Google-certified consent management platform for visitors from the EEA, UK and Switzerland. Plan to use Google's own "Privacy and messaging" consent message from the AdSense dashboard. Leave a clear comment in `BaseHead.astro` about this.

## 7. Search (small and optional)

- Use Pagefind run after the build, as a post-build step in the build script.
- One search page at `/search/` that loads the Pagefind UI only on that page.

## 8. Performance budget

- Lighthouse mobile: Performance 95+, SEO 100, Accessibility 95+, Best Practices 95+ (before ads load)
- Largest Contentful Paint under 2.0s on mobile, CLS under 0.05
- Zero render-blocking third-party requests other than AdSense
- Hero image is the only eagerly loaded image on a post. All others lazy-load.
- CSS is inlined or one small file. No unused CSS frameworks or component libraries.

## 9. Accessibility

- Color contrast meets WCAG AA
- Visible focus styles, a "Skip to content" link, keyboard-usable mobile menu
- Proper labels on all form fields

## 10. Deployment (Cloudflare Pages)

- `astro.config.mjs`: `site` set from config, `output: 'static'`, `trailingSlash: 'always'`
- Build command `npm run build`, output directory `dist`
- Add a `_headers` file in `public/` with long cache headers for `/_astro/*` assets
- Add a `_redirects` file in `public/` for `www` to apex (or handle it in Cloudflare)
- Write a short `README.md` covering: running locally, adding a post, adding an author, changing the AdSense ID, deploying

## 11. Starter content

Create these so the site looks complete and can be tested:
- 1 author file (placeholder name and bio, to be replaced)
- 6 sample posts, one per category, with realistic structure (intro, 4 to 6 H2 sections, FAQ with 3 items, sources). Mark them `draft: true` so they never go live by accident. Use lorem-style placeholder body text. Do not write real psychology claims.
- Real copy for the legal pages using the site name from config, with a visible TODO where the owner's details are needed

## 12. Acceptance checklist

- [ ] `npm run build` finishes with no errors or warnings
- [ ] Drafts do not appear in pages, sitemap, RSS or search
- [ ] Every page has a unique title, description and canonical URL
- [ ] Post pages output valid Article, BreadcrumbList and (when present) FAQPage JSON-LD (check with Google's Rich Results Test)
- [ ] Sitemap, robots.txt, RSS and ads.txt are reachable
- [ ] With an empty AdSense ID, no ad script or ad containers render
- [ ] With an ID set, ad slots appear only in the allowed positions and cause no layout shift
- [ ] Lighthouse targets in Phase 8 are met on a sample post (mobile)
- [ ] Site works without JavaScript, except search and ads
- [ ] README explains how to add a new post in under 2 minutes

## Working rules for the AI assistant

- Build phase by phase. After each phase, list what changed and how to verify it.
- Ask before adding any dependency that is not listed above.
- Keep components small and readable. No over-engineering, no extra abstractions.
- Do not invent psychology facts, statistics or studies anywhere in the codebase.
