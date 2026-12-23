# PsychLantern: notes for AI assistants

Static Astro 7 site (Tailwind 4, Markdown/MDX content collections, Pagefind search), hosted on Cloudflare Pages and monetized with Google AdSense. `PLAN.md` is the original build plan; `README.md` covers day-to-day tasks.

## Content rules (AdSense and search)

The site earns from AdSense and depends on search traffic, so every article must be genuinely useful. These rules come from the owner's already-approved AdSense sites.

- Psychology is a sensitive topic for Google (it touches health). Never invent facts, statistics, studies, quotes or experiences. Every factual claim needs a real, checkable source listed in `sources`. If a claim cannot be verified this session, flag it for the owner instead of writing it.
- No diagnosis or treatment advice. Explain everyday psychology in plain language and point to professionals and to `/disclaimer/#crisis` where relevant.
- Choose topics by search demand. Before adding any new article, work out what people actually search (the query wording, related questions, how big the term is) and the search intent, and state it. Pick the topic and angle from that, not from what seems interesting.
- Before writing, name what the article gives a reader that the top results do not. If there is no honest answer, propose a different angle or skip the topic.
- Fewer strong articles beat many average ones. No thin pages, near-duplicate topics, or articles built from one template with the nouns swapped. AdSense rejects sites for "low value content".
- Answer the search intent early, then add depth. No padding or word-count targets. Include FAQs only for questions readers really ask. Vary the structure to fit the topic.
- Never copy text from other sites.
- Every post feeds the glossary at `/glossary/` through its required `glossary` front matter. For each new post, add its main term and any related terms it really explains (with `section` set to the heading id), written as one or two plain sentences that match the article and its sources. Use `glossary: []` only for posts that define no term, such as how-to or question articles. Never add a glossary term without an article that explains it, and never create standalone definition pages: the glossary is one page that links to full articles.
- `pubDate` is either in the past (published on the next build) or a future date (scheduled). Scheduled posts stay out of builds, the sitemap, RSS and search until their date; the daily run of `.github/workflows/deploy.yml` publishes them, so a visitor never sees a future date. Never give several posts the same date. When backfilling posts into the past, spread their dates across earlier weeks (irregular gaps, mixing categories) and keep them after the latest existing `pubDate`. When scheduling, use one post per day unless the owner asks otherwise, and mix categories.
- An internal `post:` link may only point to a post that is already live or that goes live on or before the linking post's date (the build enforces this), so a scheduled post can only link to posts scheduled before it.
- Never bold words or phrases inside running sentences or paragraphs in articles (it reads as AI-written). Bold is allowed only in table header or first-column cells; do not bold list-item labels, numbers, key terms or definitions. Italics are for titles of journals, books and films and for quoted example thoughts, never for emphasis on a word. Also avoid other AI tells: "In other words", "Put simply", "In short", "The good news", "The lesson/takeaway is", "Crucially", "a twist", "Here is what X, Y and Z" roadmap sentences at the end of an intro, "So the fair summary is", and "not X, but Y" or "It is not X. It is Y." contrasts used for effect. State the point directly.
- Never use the em dash character anywhere (content, UI copy, comments, docs). Use a comma, colon, parentheses or two sentences instead.

## Ad rules

- Writers never put ad code in Markdown. `src/plugins/ad-slots.ts` inserts in-article units; `AdSlot.astro` places the closing unit after the disclaimer.
- No ads on legal pages, Contact, Search, article lists (topic pages, tag pages, archive), 404, or any `noindex` page (AdSense policy). Pass `ads={false}` or `noindex` to the layout for new pages of that kind.
- Do not place ads where they could be mistaken for navigation or content, or right next to buttons and links.
- Every ad slot reserves its height (CSS in `global.css`) to keep CLS near zero.
- Ad units render only when `ADSENSE.showUnits` is true. Keep it false until AdSense approves the site. The AdSense script stays on so the review can find it.
- With `ADSENSE.publisherId` empty, no ad or consent code may render anywhere.

## Technical notes

- Astro 7 uses the Sätteri Markdown processor. Plugins in `src/plugins/` are Sätteri plugins, not remark/rehype plugins. Astro caches rendered Markdown and re-renders only when the Astro config digest changes, which is why each plugin's `name` embeds the data its output depends on. Keep that pattern for any new plugin whose output depends on something outside the file being rendered.
- Drafts and scheduled posts render in `npm run dev` (marked DRAFT or SCHEDULED) and are excluded from builds, the sitemap, RSS and search. `isScheduled()` in `src/lib/posts.ts` and `liveAt()` in `src/plugins/post-links.ts` decide this; keep them in step.
- Ask before adding dependencies.
