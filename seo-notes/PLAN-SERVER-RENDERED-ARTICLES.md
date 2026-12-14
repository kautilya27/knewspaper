# Plan: serve full article pages at /post/&lt;slug&gt; (14 December 2026)

Status: **proposed, waiting for the owner's go-ahead**. Nothing in this plan has been done yet.

## The problem

Checked 14 Dec 2026 on the live site, the way a search engine sees it:

1. **Older articles look empty to crawlers.** Since 30 Nov only the newest 300 articles get a
   pre-rendered page (the 20 MB static-hosting limit). The other ~212 redirect to
   `/post.html?slug=…`, which sends the same 11 KB shell for every article: title
   "Article | Knewspaper", no canonical, no article text. The text appears only after scripts run.
2. **Every article's canonical address only redirects.** Pages declare `/post/<slug>` as canonical,
   but `/post/<slug>` 301-redirects to `/post/<slug>.html` (or `post.html?slug=`), which points
   back. The article sitemap lists only these redirecting addresses. Google cannot index a URL that
   only redirects, so it has to choose its own canonical for each article.
3. `/sitemap.xml` (Wix's index) lists only `pages-sitemap.xml` and `pricing-plans-sitemap.xml`. The
   articles are only in our own `/sitemap-articles.xml`, which `robots.txt` lists.

Static file hosting cannot serve a page at an address without `.html`, and cannot hold 500+ pages
under 20 MB. So the fix is to have the server build each page per request.

## The fix

Move the frontend from uploaded static files to **Wix-managed headless with Wix's Astro
integration**, on the same Wix site (`fc7a03c1-…`), same domain, same blog content.

- `/post/<slug>` is an Astro route rendered on the server for every request: full article HTML,
  status 200, canonical pointing to itself. No redirect, no size limit, all articles.
- Wix's Astro integration puts the SEO settings from the dashboard (title, description, canonical,
  social tags, structured data) into the HTML, and Wix generates `/sitemap.xml` including a
  Wix Blog posts sitemap.
- Every other old address keeps working: the `.html` addresses 301-redirect to the clean ones.
- New articles are live with their own full page the moment they're published: no more
  `deploy.js` rebuilds, 504s or 409s.

## Phases

### 0. Feasibility check (half a day, no change to the live site)
The one thing the docs don't settle: `npm create @wix/new headless link` and `init` both create a
**new** Wix site. We need the Astro project to run on the **existing** site that holds the blog,
members, forms and payments.

- Find the supported way to point an Astro project at the existing site: a `wix.config.json`
  with this site's `siteId` and its headless app, or the dashboard's "Edit Frontend" /
  "Moving your site to a custom frontend" flow, or asking Wix.
- Release a one-page test (`/post/[slug]` only) to a **preview URL**, never live.
- Confirm on the preview: the page is 200 with full text in the raw HTML; Wix's SEO tags appear;
  the Wix Blog sitemap uses `/post/<slug>` addresses; how to switch back to the current static
  files if needed (the rollback path).
- **Go / no-go.** If it can't target the existing site, stop and report. The fallback is the
  smaller fix (canonical and sitemap point at `/post/<slug>.html`, slimmer pages to fit all
  articles under 20 MB).

### 1. Build the Astro site (2–3 days)
Port what exists; the look stays the same.

- Layout from the current shell (header, topics nav, footer, `styles.css`, the fixes made on
  14 Dec).
- Routes: `/`, `/blog`, `/blog/page/[n]`, `/blog/categories/[slug]`, `/post/[slug]`, `/search`,
  `/about-us`, `/contact`, `/write-for-us` (form, plans, payment and login scripts as now),
  `/privacy-policy`, `/my-account`, and a 404 page that returns status 404.
- Article body rendered on the server from Wix Blog data, reusing `src/render/ricos.mjs`;
  likes, comments and ads stay as browser scripts.
- Register `/post/[slug]` and `/blog/categories/[slug]` as item routes so Wix fills their SEO tags.
- Structured data kept: Article, FAQPage (from the FAQ section), BreadcrumbList.
- Short CDN caching (for example 5 minutes, refreshed in the background) so pages stay fast and an
  edit shows within minutes.

### 2. Redirects (prepared in phase 1, applied at cutover)
- **Must** delete the ~418 Wix SEO redirects that send `/post/<slug>` → `.html` (and the topic,
  page and blog ones). If they stay, the new pages are never reached. Back them up to
  `seo-backups/` first so they can be restored.
- Add 301s the other way: `/post/<slug>.html` → `/post/<slug>`, `/post.html?slug=X` →
  `/post/X`, `/category/<x>.html` → `/blog/categories/<x>`, `/blog.html` → `/blog`, and the
  other `.html` pages → their clean addresses.

### 3. Test on the preview URL (1 day)
- Fetch every published article's `/post/<slug>`: status 200, canonical = itself, article text in
  the raw HTML, correct title and description. Report any failures.
- Fetch every old address: one 301 hop to the right page, no chains, no loops.
- Real 404 for unknown articles; `robots.txt` and `/sitemap.xml` correct.
- Owner checks: Write for us form and payment, login and My account, comments, likes, ads, mobile
  layout, page speed against today's.

### 4. Cutover (about 1 hour, at a quiet time, only with the owner's OK)
1. Back up the current static files and every redirect.
2. Release the Astro site live; delete the old redirects; add the new ones.
3. Check straight away: 20 sample articles old and new, home, topics, Write for us.
4. In Google Search Console: submit `/sitemap.xml`; URL Inspection → "Request indexing" on the
   20 most important articles.
5. If something important breaks and can't be fixed quickly: restore the static files and the
   redirect backup (the rollback path confirmed in phase 0).

### 5. After cutover
- Update `daily/BRIEF.md`: drop the `deploy.js` rebuild step; new articles need no rebuild.
- Keep `wix-preview/` in the repo as the record of the old build.
- Watch Search Console weekly for 4 weeks: indexed pages, "Page with redirect", "Duplicate,
  Google chose different canonical", clicks. Recovery in Google usually takes weeks after the
  fix, not days.

## Needed from the owner
- **Search Console:** a screenshot of Performance (last 3 months) and Pages (indexing), or access.
  This confirms the cause and gives a baseline.
- **Wix sign-in for the CLI:** `wix login` opens a browser sign-in that only the owner can
  complete.
- **Approval** at the go / no-go after phase 0, and again before cutover.

## Separate from this plan (worth deciding now)
- **Paid links:** the Write for us page sells guest posts with do-follow links. Google treats paid
  links without `rel="sponsored"` (or `nofollow`) as link spam, which can lower rankings for the
  whole site. Changing guest-post links to `rel="sponsored"` is quick, but it changes what
  customers are sold, so it is the owner's call.
