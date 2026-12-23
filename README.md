# PsychLantern

A fast, static psychology blog built with Astro, Tailwind CSS and Markdown. Hosted on Cloudflare Pages and monetized with Google AdSense.

## Run it locally

```sh
npm install
npm run dev       # http://localhost:4321 (drafts are visible here)
npm run build     # production build in dist/ (drafts are left out), then builds the search index
npm run preview   # serve dist/ to test the real site, including search
```

Node 24 is used (see `.nvmrc`).

## Add a post (under 2 minutes)

1. Create a folder in `src/content/posts/` named after the URL slug, for example `src/content/posts/why-we-procrastinate/`.
2. Put a hero image in it (any JPG or PNG, at least 1200px wide), for example `hero.jpg`.
3. Create `index.md` (or `index.mdx` if you want components) in the same folder:

   ```md
   ---
   title: "Why We Procrastinate"            # max 70 characters
   description: "120 to 160 characters. This is the meta description shown in Google results, so make it a clear summary."
   category: habits                         # relationships | habits | personality | emotions | brain-and-behavior | work-and-money
   tags: ["procrastination", "motivation"]
   pubDate: 2026-12-01                      # a past date publishes now; a future date schedules the post (see below)
   heroImage: ./hero.jpg
   heroAlt: "Describe what the image shows"
   draft: true                              # set to false to publish
   featured: false                          # true puts it in the home page Featured row
   glossary:                                # required: terms this post defines, listed on /glossary/
     - term: "Procrastination"
       definition: "One or two plain sentences that agree with the article."
     - term: "A related term"               # a term explained in one section of the post
       definition: "One or two plain sentences."
       section: "the-section-heading-id"    # heading id in this post, e.g. from ## The section heading
                                            # write `glossary: []` if the post defines no term
   faq:                                     # optional
     - question: "A question readers really ask?"
       answer: "A short, direct answer."
   sources:                                 # optional, shown at the end of the post
     - title: "Author, Title, Journal, Year"
       url: "https://example.org/paper"
   ---

   Your article in Markdown. Use ## for sections and ### for subsections.
   ```

4. Run `npm run dev` and open `http://localhost:4321/habits/why-we-procrastinate/`.
5. When it is ready, set `draft: false` and deploy.

The build checks the front matter. A title that is too long, a description outside 120 to 160 characters, an unknown category or a missing `heroAlt` stops the build with a clear message.

**Scheduling a post:** give it a future `pubDate` and `draft: false`, then push. Builds leave it out until that date (midnight UTC). The deploy workflow runs every day at 00:15 UTC, so the post appears that morning without another commit. For Cloudflare Pages, add a deploy hook as the `CLOUDFLARE_DEPLOY_HOOK` repository secret (see the comment in `.github/workflows/deploy.yml`). In `npm run dev` scheduled posts show with a SCHEDULED label.

**Linking to another post:** write `[link text](post:folder-name)`. The build turns it into the full URL, and fails if the post does not exist, or if it links to a draft or to a post scheduled after its own date. Anchors work too: `post:folder-name#section-id`.

**Ads:** never paste ad code into a post. In-article ads are inserted automatically (after the 2nd paragraph, and before the section heading nearest the middle of longer posts).

**Glossary:** `/glossary/` lists every term from the posts' `glossary` front matter, A to Z, each linking to its post (or to `section` in it). A post's terms appear when the post goes live. The build fails if a `section` is not a heading in the post, or if two posts define the same term. Keep definitions to what the article and its sources say.

**Charts:** a fenced `chart` block becomes a bar chart (see `src/plugins/charts.ts` for the format). Use only numbers that are in the article and come from one of its sources.

**Topic guides:** the "Where to start" text on each topic page lives in `src/lib/topic-guides.ts`.

**Table of contents:** added automatically to posts over 1,200 words.

## Site settings and AdSense

Everything site-wide lives in `src/config.ts`: name, URL, tagline, contact email, owner details, categories (with their intro text) and AdSense.

- **AdSense ID:** `ADSENSE.publisherId`. It currently holds the same publisher ID as the owner's other approved sites. Set it to `''` to remove every ad tag, ad slot and consent snippet from the whole site.
- **Showing ads:** `ADSENSE.showUnits`. It is `false` until AdSense approves the site, so readers never see empty ad boxes. Set it to `true` after approval. The AdSense script and `ads.txt` are there either way.
- **Ad units:** `ADSENSE.slots`. Ad units belong to the AdSense account, not to a site, so the in-article and display units from the other sites are reused here.
- **ads.txt** is generated from the publisher ID at `/ads.txt`. Nothing to edit by hand.
- Ads never load on Privacy Policy, Terms, Disclaimer, Contact, Search, article lists (topic pages, tag pages and the archive) or the 404 page.

Owner details (name, website, country, email) are in `SITE.owner` and `SITE.email` in `src/config.ts`; the About page and legal pages read them from there.

### Getting this site approved in AdSense

1. Publish enough real, original articles first. Google does not publish a minimum, but a site with a handful of thin posts is the most common reason for a "low value content" rejection.
2. Deploy, then in AdSense go to **Sites > Add site** and enter the domain. The AdSense script and `ads.txt` are already in place.
3. In AdSense go to **Privacy & messaging** and publish a **European regulations** message for this site (Google's own consent banner, required for visitors from the EEA, the UK and Switzerland). Optionally add a **US state regulations** message. The Consent Mode defaults in `src/components/BaseHead.astro` match the setup on the other approved sites.
4. Check that the live site shows the newest article. Cloudflare only rebuilds on a push unless `CLOUDFLARE_DEPLOY_HOOK` is set, and without it scheduled posts do not appear.
5. Request review. Keep publishing while you wait.
6. After approval, set `ADSENSE.showUnits` to `true` in `src/config.ts`.

## Deploy to Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare, go to **Workers & Pages > Create > Pages > Connect to Git** and pick the repository.
3. Build settings: framework preset **Astro**, build command `npm run build`, output directory `dist`. Add the environment variable `NODE_VERSION` = `24`.
4. Add the custom domain `psychlantern.com`, and `www.psychlantern.com` as a second domain.
5. Redirect www to the apex with a Cloudflare Redirect Rule (see `public/_redirects` for the exact rule; the `_redirects` file itself cannot redirect between hostnames).
6. Submit `https://psychlantern.com/sitemap-index.xml` in Google Search Console.

`public/_headers` sets long cache headers for the hashed files in `/_astro/`.

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`, to `https://mwaseemzakir.github.io/psychlantern/`. Because that is a subfolder, the workflow sets `SITE_URL` and `BASE_PATH` (read in `src/config.ts`). To build the same thing locally (PowerShell):

```
$env:SITE_URL='https://mwaseemzakir.github.io'; $env:BASE_PATH='/psychlantern'; npm run build
```

In code, wrap every root-relative link in `url()` from `src/lib/url.ts` (or `absoluteUrl()` for full URLs) so it gets the base path. Links in Markdown get it automatically. AdSense needs `ads.txt` at the root of a domain, so ads cannot be approved on the GitHub Pages address: use it as a preview until the site moves to `psychlantern.com`.

## Project layout

```
src/config.ts               site settings, categories, AdSense
src/content.config.ts       post schema
src/content/posts/          one folder per post
src/components/             BaseHead, Header, Footer, PostCard, AdSlot, ...
src/layouts/                BaseLayout, PostLayout, PageLayout
src/pages/                  routes (posts live at /{category}/{slug}/)
src/plugins/ad-slots.ts     inserts in-article ads into post bodies
src/plugins/post-links.ts   resolves [text](post:slug) links
scripts/make-brand-images.mjs   regenerates the logo and default social image
```
