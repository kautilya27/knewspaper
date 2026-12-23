# Daily article log


## 2026-11-06 (Friday: civics day)

Published (no cover images: Chrome/ChatGPT tools were not available in this cloud run; both slugs added to `pendingImages`):
- [Belly Fat: Causes, Safe Waist Size for Indians and How to Reduce It](https://www.knewspaper.in/post/belly-fat) (plan #20, health-fitness). Gate: fail 1 (minor: sleep-study wording, US cut-off 88 cm, NFHS attribution, detox line) → fixed → pass 2.
- [Tell Me About Yourself: How to Answer, With Examples for Freshers and Experienced](https://www.knewspaper.in/post/tell-me-about-yourself) (plan #19, career). Gate: fail 1 (UPSC quote wording, HBR/Lees paraphrase) → fixed → pass 2 (excerpt said "five" samples, corrected to four).

Not published:
- Civics #1 "What would happen if 1 US dollar were equal to 1 rupee?": failed the gate twice. Run 1: RBI intervention direction was backwards, 2006–08 percentage wrong, exports figure outdated (revised to $863.1 bn). Run 2: the scenario didn't say it assumes prices/wages stay the same (a zero-removal redenomination would change nothing). All fixes are applied in `daily/drafts/civics-1/`; it is NOT in usedCivics/skippedCivics, so next Tuesday's run should re-check the figures, run a fresh gate and publish it if it passes.

Skipped plan rows: 1–17 already on the site (duplicates); 18 Atomic Habits (no information gain over existing habits articles).

Pre-render deploy: published true, pages 351 → 353, 2 redirects added.

Yesterday's articles: none recorded in `state.published` (first daily run), so nothing to recheck.

Unsure / to check: IBPS PO interview rules were confirmed via coaching-site copies of the notification (ibps.in PDFs couldn't be fetched); the create script reported `cover: true` although no cover was sent (probably a Wix default, worth a glance). Suggestion: link Q1 of interview-questions-and-answers to the new tell-me-about-yourself article.


2026-11-06 image run: no images made. Claude in Chrome was not reachable (scheduled cloud run had no link to the owner's computer). belly-fat and tell-me-about-yourself stay in pendingImages.

### 2026-11-06 (later): covers added
The owner sent images for both new articles. Converted to WebP (1536×1024, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- belly-fat → c0f544_871dcdc6081d43e9b673d4a20225ca33~mv2.webp
- tell-me-about-yourself → c0f544_3ad340e482a54e239895b6380e790d51~mv2.webp
Removed both from `pendingImages`; pre-render rebuilt (353 pages, published true).

## 2026-11-07 (Saturday: owner-topic day)

Published (no cover images: Claude in Chrome was not available in this cloud run; all three slugs added to `pendingImages`):
- [Depression: Symptoms, Causes and Where to Get Help in India](https://www.knewspaper.in/post/depression-symptoms-causes) (plan #21, health-fitness). Gate: fail 1 (85.2% treatment gap disputed: BMJ Open 2019 NMHS analysis gives 79.1%; symptom grouping is NHS's, not WHO's) → now cites both figures (summary report 85.2%, BMJ Open 79.1%) → pass 2.
- [Volume of a Sphere: Formula, Derivation, Worked Examples and Common Mistakes](https://www.knewspaper.in/post/volume-of-a-sphere) (plan #22, education). Gate: pass 1 (all maths rechecked; added note that a new Class 10 NCERT book is due for 2027-28).
- [How to Use Claude for Free: What the Free Plan Includes and Its Limits (2026)](https://www.knewspaper.in/post/how-to-use-claude-for-free) (owner #2, technology). Gate: fail 1 (pricing page lists "Up to 5" Projects on Free; Research is Pro-only; Enterprise price) → fixed → pass 2 (softened "unlimited Projects", added Max/Ultra API credits, exact Team prices).

Owner topic #1 (best sample papers) not used: notBefore 2026-11-09.

Pre-render deploy: published true, pages 353 → 356, 3 redirects added.

Yesterday's articles (belly-fat, tell-me-about-yourself) reread on the live site: no errors found, no changes.

Unsure / to check:
- Depression: Tele-MANAS "53 cells, ~20 languages" is from PIB (Dec 2025 / Feb 2026 releases); NMHS-2 results not yet published.
- Sphere: Class 9 Ganita Manjari Part 2 chapter 14 title confirmed via Teachoo/Extramarks, not the NCERT PDF itself (ncert.nic.in blocks fetches).
- Claude: no INR price on an official Anthropic page (press reports from July 2026 mention rupee pricing, e.g. Pro about ₹2,000/month incl. GST, but figures differ), so the article only says to check checkout. Plans change often; recheck in a month.
- The create script again reported `cover: true` with no cover sent (Wix default media); state records cover false.

Image prompts for 2026-11-07 (owner asked for these daily from now on):
- Depression: Symptoms, Causes and Where to Get Help in India: create image for this article topic without any text
- Volume of a Sphere: Formula, Derivation, Worked Examples and Common Mistakes: create image for this article topic without any text
- How to Use Claude for Free: What the Free Plan Includes and Its Limits (2026): create image for this article topic without any text

### 2026-11-07 (later): covers added
The owner sent images for all three new articles. Converted to WebP (1536×1024, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- depression-symptoms-causes → c0f544_87b455e9ea2d4c19921f76d1086a386d~mv2.webp
- volume-of-a-sphere → c0f544_1b5a986db7554b50852fe275948c54c0~mv2.webp
- how-to-use-claude-for-free → c0f544_9a011800bb1d463596c31dd0759f28cb~mv2.webp
Removed all three from `pendingImages`; pre-render rebuilt (356 pages, published true).

## 2026-11-08 (Sunday: owner-topic day)

Published (no cover images: Claude in Chrome was not available in this cloud run; both slugs added to `pendingImages`):
- [How to Make a Resume in India: Format, Personal Details and Worked Examples](https://www.knewspaper.in/post/how-to-make-a-resume) (plan #24, career). Gate: pass 1 (applied 3 optional wording fixes: "Many" not "Most" resumes screened by software, SSC instructions linked, Naukri sentence tightened).
- [Types of COVID-19 Vaccines: How Each Works and Which Ones India Approved (2026)](https://www.knewspaper.in/post/types-of-covid-vaccines) (plan #25, health-fitness). Gate: pass 1 (applied recommended fixes: added the Dec 2025 AIIMS autopsy study in IJMR; removed an unverified "WHO: 4–30 days" TTS window, now "first few weeks").

Not published:
- Owner #3 "How Wix Headless Works": failed the gate twice. Run 1: Astro login options overstated, missing migration condition (custom components from an app project). Run 2: my fix understated Astro login (Wix's newer Astro guide allows custom login forms and Google/Facebook links; only bring-your-own-provider is unsupported; Wix's own docs contradict each other). All fixes are applied in `daily/drafts/wix-headless/`; it is NOT in usedOwner/skippedOwner, so the next owner-topic day (Wed) should re-check and run a fresh gate.
- Owner #1 (best sample papers): notBefore 2026-11-09, not yet eligible.

Skipped plan rows: 23 Atomic Habits Chapter 1 (no information gain).

Internal links (5b): biodata-format "a resume" → how-to-make-a-resume. Tried resume-action-verbs ("your resume") and science-backed-ways-boost-immunity ("COVID-19 vaccines"): phrases not found, skipped.

Pre-render deploy: published true, pages 356 → 358, 2 redirects added.

Yesterday's articles reread on the live site:
- volume-of-a-sphere: calculation steps in Examples 2–4 ran together on one line (e.g. "= 38,808 r³ = …"); split into separate lines and republished.
- how-to-use-claude-for-free: "Artifacts … available on every plan including Free since September 2026" was wrong (Artifacts opened to Free in Aug 2024); date removed and republished. Weekly limit for Free confirmed on claude.com/pricing ("Limited usage every 5 hours and every week"), kept.
- depression-symptoms-causes: no errors found (the 85.2% NMHS treatment-gap figure couldn't be re-confirmed from the summary report; the BMJ Open 79.1% figure is confirmed).

Unsure / to check:
- COVID: the April 2026 CDSCO approved-vaccine list was read via Medical Dialogues' copy (cdsco.gov.in blocks fetches). Current availability of any COVID vaccine in India in Nov 2026 couldn't be confirmed; the article says so. The 2021 WHO myocarditis statement rests on news reports.
- Resume: SSC registration instructions cited are the 2023 CGL version (the article doesn't state a year).

Image prompts for 2026-11-08:
- How to Make a Resume in India: Format, Personal Details and Worked Examples: create image for this article topic without any text
- Types of COVID-19 Vaccines: How Each Works and Which Ones India Approved (2026): create image for this article topic without any text

### 2026-11-08 (later): covers added
The owner sent images for both new articles. Converted to WebP (1536×1024, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- how-to-make-a-resume → c0f544_4998a8482d16416d99f18e40728979f7~mv2.webp
- types-of-covid-vaccines → c0f544_2bdf4077380d4bad8bce6fa4a302d252~mv2.webp
Removed both from `pendingImages`; pre-render rebuilt (358 pages, published true).

## 2026-11-09 (Monday: niche-topic day)

Published (no cover images: Claude in Chrome was not available in this cloud run; all three slugs added to `pendingImages`):
- [PTSD: Symptoms, Causes, Complex PTSD and Where to Get Help in India](https://www.knewspaper.in/post/ptsd-symptoms-causes) (plan #26, health-fitness). Gate: pass 1 with one required fix applied (NHS physical-symptom list was misquoted: now "repeated headaches, stomach problems or pain anywhere in the body that has no physical cause"); Tele-MANAS "around 20 languages" added.
- [12-Hour and 24-Hour Clock: Conversion Table, Rules and the Midnight Trap on Train Tickets](https://www.knewspaper.in/post/12-hour-and-24-hour-clock) (plan #27, education). Gate: fail 1 (NIST FAQ misquoted as recommending "12 noon/12 midnight"; weekday logic unclear; two FAQs repeated the body) → fixed (exact NIST quote, weekday example generalised, new FAQs, phones bullet cut, boarding-station date note added) → pass 2 (applied: "Wednesday the 15th" → "a Wednesday", since 15 Dec 2026 is a Tuesday; "railway" dropped from the no-colon note; 24:00 FAQ replaced).
- [Guru Nanak Jayanti 2026: Date, Gurpurab Rituals and Why the Date Moves Each Year](https://www.knewspaper.in/post/guru-nanak-jayanti-2026) (niche #1, devotional). Gate: fail 1 (said the calendar dispute doesn't affect this Gurpurab; the Mool Nanakshahi calendar, per a 2017 Chicago conference, fixes it on 14 April) → fixed → pass 2 (applied: "many" not "most" states/banks; "a date many historians favour" for Vaisakh; "in India it doesn't change the date").

Skipped plan/niche rows: none.

Internal links (5b): anxiety-symptoms-and-causes "Trauma or significant adversity" → ptsd-symptoms-causes; depression-symptoms-causes "abuse or trauma" → ptsd-symptoms-causes. Nothing natural found for the clock or Guru Nanak articles.

Pre-render deploy: published true, pages 358 → 361, 3 redirects added.

Yesterday's articles (how-to-make-a-resume, types-of-covid-vaccines) reread on the live site by a review agent: no errors found, no changes.

Unsure / to check:
- Guru Nanak Jayanti: 2027 date (14 Nov, Sunday) is marked "expected" (publicholidays.in, dekhopanchang); confirm when DoPT's 2027 list is checked. State/bank holiday lists vary; the article says "many" and names examples from Angel One's November 2026 bank-holiday list.
- Clock: IRCTC "start date can refer to the origin station" is hedged; no official IRCTC page confirmed it.
- PTSD: official telemanas.mohfw.gov.in page could not be fetched; numbers confirmed via IIT Kanpur's page and earlier PIB releases.
- COVID (yesterday): WHO fact sheet "updated November 2025" date not re-confirmed (page fetch blocked). Resume (yesterday): Naukri's "PDF, RTF, DOC or DOCX under 2 MB" not re-confirmed.
- Note for future runs: when passing add-links-template.js, keep its NBSP character in the `NB` regex (today's call had a plain space there; harmless, both phrases were found).

Image prompts for 2026-11-09:
- PTSD: Symptoms, Causes, Complex PTSD and Where to Get Help in India: create image for this article topic without any text
- 12-Hour and 24-Hour Clock: Conversion Table, Rules and the Midnight Trap on Train Tickets: create image for this article topic without any text
- Guru Nanak Jayanti 2026: Date, Gurpurab Rituals and Why the Date Moves Each Year: create image for this article topic without any text

### 2026-11-09 (later): years removed from URLs (owner's request)
Owner rule: no year in any post URL, so the same page is reused every year. BRIEF.md and create-post-template.js now enforce it. New `daily/rename-slugs-template.js` changes a slug, adds a 301 from /post/<old> to /post/<new> and rewrites internal links to the old address (at most 10 per run, then run deploy.js).
Renamed (batch 1, deploy done, old pages removed): guru-nanak-jayanti-2026 → guru-nanak-jayanti, rangoli-designs-for-diwali-2026 → rangoli-designs-for-diwali, halloween-2026 → halloween, pongal-2027-first-day-bhogi → pongal-first-day-bhogi, maha-shivaratri-2027-1 → maha-shivaratri, akshaya-tritiya-2027 → akshaya-tritiya, chaitra-navratri-2027 → chaitra-navratri. Internal links updated in 6 articles.
Batches 2 and 3 done after the owner approved (deploy after each; old pages removed, 301s added, internal links updated in 19 more articles): ram-navami-date-rituals-and-how-india-celebrates, navratri-colours, durga-puja, happy-new-year-wishes, csk-playing-11, rcb-playing-xi, how-to-cover-rbi-grade-a-syllabus-in-less-time, renting-vs-buying-flats-for-young-professionals-in-gurgaon, average-rent-for-2-bhk-apartments-in-mumbai, average-cost-of-apartments-in-delhi, average-rent-in-pune, cost-of-living-in-hyderabad, jeans-vs-cargos-which-streetwear-staple-should-men-rock, 6-must-have-oversized-streetwear-clothes. All 21 renames are live (361 pages).
Kept on purpose (one-off events): union-budget-2024, ipl-2025-full-schedule, probable-ipl-2025-retentions, harry-brook-pulls-out-of-ipl-2024-due-to-personal-reasons, deadpool-wolverine-2024-movie-review.

### 2026-11-09 (later): covers added
The owner sent images for all three new articles. Converted to WebP (1536×1024, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- guru-nanak-jayanti → c0f544_71e9ad53b85f4149aae28d85c26ef684~mv2.webp
- 12-hour-and-24-hour-clock → c0f544_9f59d2d9442347da942f832991825b4d~mv2.webp
- ptsd-symptoms-causes → c0f544_ee89ed41b8bf4fe5bc6b2ef3a60071e7~mv2.webp
Removed all three from `pendingImages`; pre-render rebuilt (361 pages, published true).

## 2026-11-10 (Tuesday: civics day)

Published (no cover images: Claude in Chrome was not available in this cloud run; both slugs added to `pendingImages`):
- [What Would Happen If 1 US Dollar Were Equal to 1 Rupee? Explained](https://www.knewspaper.in/post/what-if-1-dollar-equals-1-rupee) (civics #1, finance; the draft held since 6 Nov). Figures re-checked before the gate: rupee ~₹94 (PTI, early Nov), reserves $717.06 bn on 30 Oct (RBI via PTI); multiples changed from 95 to 94. Gate: fail 1 (remittance figure stale: now net private transfers record $144.8 bn in 2025-26, per RBI BoP data cited in Parliament) → fixed, plus redenomination wording, imports $776 bn/$204 bn, "about 20%" for 2006–08 dropped, Japan ~155 yen, RBI link added → pass 2 (applied: crude import dependence now "record 88.7% in 2025–26 (provisional), government data in Parliament, July 2026" instead of PPAC 88%). Check 7 (no party named, fair): pass both times.
- [What Are Vertices, Faces and Edges? Full Table, Euler's Formula and Curved Solids](https://www.knewspaper.in/post/vertices-faces-edges) (plan #32, education). Gate: pass 1 (verified Ganita Prakash Class 8 Part 2 Ch 4 §4.2 "Visualising Solids" definitions and that it does not name Euler's formula; all counts and the photo-frame example 16/16/32 recounted). Applied optional fixes (existence example wording; mistake 4 replaced).

Not published:
- Plan #30 UTI symptoms and causes (health): failed the gate twice, both times only on attribution: run 1 the NHS cranberry wording and an unsourced NHS "borrow antibiotics" quote; run 2 "children under 2, fever may be the only sign" attributed to the NHS UTI page (it's not there) and "sanitary pads" not in the NHS list. All fixes are applied in `daily/drafts/uti/`; it is NOT in usedPlan/skippedPlan, so the next run should take it as its health topic, run a fresh gate and publish if it passes. (Cleveland Clinic "not contagious" FAQ line wasn't re-verified by gate 2: fetch blocked.)

Skipped plan rows: #28 Atomic Habits Summary (no information gain, same reason as #18); #29 What is a CV (near-duplicate of how-to-make-a-resume, which already has the resume/CV/biodata section and FAQ).

Internal links (5b): why-is-the-rupee-falling-against-the-dollar "not to defend a fixed number" → what-if-1-dollar-equals-1-rupee. Nothing natural found for vertices-faces-edges.

Pre-render deploy: published true, pages 361 → 363, 2 redirects added.

Yesterday's articles (ptsd-symptoms-causes, 12-hour-and-24-hour-clock, guru-nanak-jayanti) reread on the live site by a review agent: no errors found, no changes. Guru Nanak 2026 date (Tue 24 Nov) matches the central gazetted holiday list; 2027 (14 Nov) stays "expected".

Unsure / to check:
- Civics #1: the IMF April 2026 WEO figures ($2,813 nominal, $12,801 PPP) were read via statisticstimes/Scroll, not the IMF datamapper; the October 2026 WEO is out and could update them. The Business Standard 1947 history piece and the Wharton 2008 piece are cited by name, not linked.
- Vertices: the Ganita Prakash chapter text was read from third-party PDF copies (evidyarthi, cbsetamil), not ncert.nic.in.

Image prompts for 2026-11-10:
- What Would Happen If 1 US Dollar Were Equal to 1 Rupee? Explained: create image for this article topic without any text (symbolic scene only, e.g. a rupee coin and a dollar note on a balance scale; no real people)
- What Are Vertices, Faces and Edges? Full Table, Euler's Formula and Curved Solids: create image for this article topic without any text

### 2026-11-10 (later): covers added
The owner sent images for both new articles. Converted to WebP (1536×1024, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- vertices-faces-edges → c0f544_f60a95fe5a2640728696b9500d9f52f4~mv2.webp
- what-if-1-dollar-equals-1-rupee → c0f544_d6860ed39827469687819e66f99d3730~mv2.webp (the dollar coin shows a George Washington-style portrait and the rupee coin shows "1 ₹", against the civics no-real-people rule and the no-text prompt; the owner approved using it anyway)
Removed both from `pendingImages`; pre-render rebuilt (363 pages, published true).

### 2026-11-10 (later): 5 real-estate articles moved from allinsightz.com (owner's request)
The 5 latest allinsightz.com posts were republished on knewspaper.in in the Real Estate topic, under the Knewspaper Editorial Team, with the same slug, text, featured image and SEO title/description:
- [Modern Homebuying Trends: The Growing Demand for Spacious Homes and Lifestyle Amenities in Mumbai](https://www.knewspaper.in/post/modern-homebuying-trends-the-growing-demand-for-spacious-homes-and-lifestyle-amenities-in-mumbai)
- [Why Emerging Residential Locations Like Mohan Parkland Kalyan Are Attracting First-Time Homebuyers](https://www.knewspaper.in/post/why-emerging-residential-locations-like-mohan-parkland-kalyan-are-attracting-first-time-homebuyers)
- [Top Benefits of Investing in Luxury Villas Near Mumbai](https://www.knewspaper.in/post/top-benefits-of-investing-in-luxury-villas-near-mumbai)
- [How Infrastructure Development Can Influence Plot Values](https://www.knewspaper.in/post/how-infrastructure-development-can-influence-plot-values)
- [Top Factors to Consider Before Buying a Residential Plot](https://www.knewspaper.in/post/top-factors-to-consider-before-buying-a-residential-plot)

How: read from the All InsightZ Wix site (40575a7c-e3f7-4ace-81ef-21a7df2d507b) with the read-post-template.js converter and published with the create-post-template.js code, adapted for a move (owner: keep the text as it is): bold links kept bold; the daily-article checks that would change the text were not applied (FAQ section, written excerpt so Wix makes one as on the source, custom SEO title, 80-character slug limit: two slugs are 98/99 characters); the body copy of the cover image after the first paragraph was dropped (the pre-render drops it anyway). A text check after publishing found every article's text identical to the source. Link colour/underline styling was not carried over.
- Covers imported into knewspaper's Media Manager from the allinsightz files; the body image's alt text became the cover alt text.
- SEO: the 3 posts without a custom SEO title use the post title (as on allinsightz); the other 2 keep theirs minus "| All InsightZ". SEO descriptions unchanged. The AI-generated HowTo schema on the infrastructure post was not carried over.
- Builder project details, builder-site links and phone numbers kept as they are (owner's choice; not marked sponsored).
- Duplicate check: none of the 5 duplicates a knewspaper article. Closest is best-places-for-land-investment (location guide with a short "Legal checks before you buy land" section) vs the residential-plot checklist.
- Not added to state.published, so the daily "reread yesterday's articles" step won't rewrite them.

Pre-render deploy: published true, pages 363 → 368, 5 redirects added.

allinsightz.com: 301 redirects /post/<slug> → https://www.knewspaper.in/post/<slug> for all 5 (no conflicts with its 3 existing redirects), then the 5 posts deleted from the allinsightz blog (moved to the blog trash, restorable from the Wix dashboard; not permanently deleted).

## 2026-11-11 (Wednesday: owner-topic day)

Published (no cover images: Claude in Chrome was not available in this cloud run; both slugs added to `pendingImages`):
- [Urinary Tract Infection (UTI): Symptoms, Causes and When It's an Emergency](https://www.knewspaper.in/post/uti-symptoms-causes) (plan #30, health-fitness; the draft held since 10 Nov). Gate: fail 1 (attribution only: "spermicide with condoms, a diaphragm or a cap" → NHS "spermicide with contraception"; WHO "main drivers" → "driving the development and spread") → fixed, plus NHS children wording, Cleveland Clinic/WHO links, NIDDK "managing blood sugar", catheter in when-to-see-a-doctor → pass 2 (all NHS/NIDDK/ICMR/WHO/Cleveland claims checked on the pages). Applied its suggestion to use the ICMR urine-sample figures: cefotaxime 25.8%, ciprofloxacin 22.4% susceptible (AMRSN 2024, Table 2.14).
- [How Wix Headless Works: A Plain-English Guide for Website Owners](https://www.knewspaper.in/post/how-wix-headless-works) (owner #3, technology; the draft held since 8 Nov). Gate: fail 1 (Help Center wording narrower than "you don't need it"; Astro login needed a hedge because Wix's own pages contradict each other) → fixed → pass 2. Added "(outside Astro)" to the Google/Facebook buttons option.

Not published:
- Plan #34 Job Titles → "Job Titles in India: Designation Hierarchy in Companies, IT, Banks and Government" (career). Failed the gate twice: run 1 Tata Motors 2017 sequence wrong (levels cut 14→5 and designations dropped, then five level-wise titles brought back a month later, per HRKatha); run 2 Pay Level 13 entry pay wrong (₹1,23,100, not ₹1,18,500) and the Lenin Kumar Ray outcome misdescribed (held not a workman because duties were mainly administrative/supervisory and pay above the then wage limit). All fixes are applied in `daily/drafts/job-titles/`; it is NOT in usedPlan/skippedPlan, so the next run should take it as its education/career topic, run a fresh gate and publish if it passes.
- Owner #1 Best Sample Papers (Future Topper as #1): futuretopper.in could not be reached from this cloud run (proxy denied, and no indexed pages for the site in search), so nothing about its sample papers could be verified. Per the row's instructions it was not written. Left out of usedOwner/skippedOwner so a run that can reach the site retries it; the owner may want to check the site is live and indexed. Research notes for the rest of the article (CBSE SQP 2026-27 released 21 Sep 2026; CBSE 2027 date sheet: Class 10 phase 1 16 Feb–9 Mar, Class 12 16 Feb–9 Apr; CISCE 2027 specimen papers 16 Oct 2026; Oswaal/Arihant 2027 editions and prices) were gathered via third-party pages.
- Owner #3 was taken instead as today's owner topic.

Skipped plan rows: #33 Self Improvement (no information gain: hub topic already covered by books-for-self-development, small-habits-big-changes-..., goals-vs-systems, how-to-stop-procrastinating).

Internal links (5b): kidney-stones-symptoms-causes "Repeated urinary tract infections" → uti-symptoms-causes. Nothing natural found for how-wix-headless-works.

Pre-render deploy: published true, pages 368 → 370, 2 redirects added.

Yesterday's articles (what-if-1-dollar-equals-1-rupee, vertices-faces-edges) rechecked by a review agent from the repo copies (the live pages couldn't be fetched): no errors, no changes. Every count and NCERT claim in vertices-faces-edges confirmed.

Unsure / to check:
- Civics #1: the October 2026 IMF WEO may have revised India's GDP per head (a third-party site shows ~$2,750 nominal / ~$12,998 PPP, edition not named; IMF DataMapper not reachable). Remittance figure "$144.8 bn" not re-confirmed (one source gives net transfers $144.07 bn); worth checking against the RBI BoP table.
- UTI: the ICMR AMRSN 2024 PDF was read by the gate agent via WebFetch; figures not re-read by me.

Image prompts for 2026-11-11:
- Urinary Tract Infection (UTI): Symptoms, Causes and When It's an Emergency: create image for this article topic without any text
- How Wix Headless Works: A Plain-English Guide for Website Owners: create image for this article topic without any text

### 2026-11-11 (later): covers added, GEO topic queued
The owner sent images for both new articles. Converted to WebP (1536×1024, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers (with alt text):
- uti-symptoms-causes → c0f544_f6bc6117a1fb456eb388a3fc4463bfa4~mv2.webp
- how-wix-headless-works → c0f544_20e1f05957924140a45abb90862e9315~mv2.webp (shows a "W" app-tile icon resembling the Wix logo; the owner sent it, used as is)
Removed both from `pendingImages`; pre-render rebuilt (370 pages, published true).

Owner's request: queued owner topic #5 "What Is GEO (Generative Engine Optimization) and How to Improve It" with knowthecompany.com recommended (followed link) under the review-sites activity. Owner then asked for it next week: notBefore set to 2026-11-16 (first owner-topic day after that is Wed 18 Nov; rows #1 and #4 come first in order, so it may land Sat 21 or Sun 22).

## 2026-11-12 (Thursday: niche-topic day)

Published (no cover image: Claude in Chrome was not available in this cloud run; slug added to `pendingImages`. Note: the create script reported `cover: true` although no cover was sent; worth a look in the Wix dashboard):
- [Job Titles in India: Designation Hierarchy in Companies, IT, Banks and Government](https://www.knewspaper.in/post/job-titles) (plan #34, career; the draft held since 11 Nov). Gate 3 (fresh agent): PASS, every fact checked (Tata Motors 2017 via HRKatha, PSB scales, IDBI grades, IBPS CSA, S.O. 3964(E), 7th CPC entry pay, 8th CPC, Labour Codes 21 Nov 2025 and ₹18,000 IR Code ceiling, Lenin Kumar Ray 2024 INSC 802). Applied its suggestions: Lenin Kumar Ray reworded (Assistant Engineer, supervisory capacity, ₹1,600 pre-2010 limit), "the Centre can revise it" on the ₹18,000 ceiling, last FAQ trimmed to cut a repeated BGV point.

Not published (both failed the gate twice; all fixes applied in `daily/drafts/`; NOT added to used/skipped lists, so the next suitable run should re-gate and publish them):
- Niche #2 Hornbill Festival → "Hornbill Festival 2026: Dates, Entry Permit, How to Reach Kisama and Where to Stay" (travel, `drafts/hornbill/`). Gate 1: PAP relaxation history wrong (since 2011, not 2022), missing the 2025 festival-only PAP lift, no PAP route (e-FRRO), Myanmar missing from the Feb 2026 advisory, visitor numbers. Gate 2: PAP lift announced 29 Nov 2025 (not 30), fares from one operator blog vs the notified ₹3/km cap and 2024 ANTA Kisama fares (₹120 shared, ₹317–700 reserved), unsourced weather normal, Myanmar wording, FAQ "every year" (2020 online). Time-sensitive: should go out on the next niche day (Mon 16 Nov) before the 1 Dec start; check then whether the Centre has announced a 2026 PAP relaxation and the 2026 ticket price.
- Plan #31 Panic Attacks → "Panic Attacks: Symptoms, Causes, Panic vs Heart Attack and What to Do" (health-fitness, `drafts/panic/`). Gate 1: seoDescription 158 chars; panic/heart-attack duration cells inconsistent and "does not settle on its own" too absolute; two Cleveland Clinic attributions too broad. Gate 2: attributions again (three heart sources credited with risk-factor advice only Mayo partly gives; atypical-symptoms claim; NHS breathing "at least 5 minutes"; symptom list intro; unsourced "tired afterwards"; "fear of dying" occurs in both). Not a near-duplicate of anxiety-symptoms-and-causes (gate confirmed). Next run's health topic.

Skipped plan rows: none.

Internal links (5b): none added today (not checked in this run).

Pre-render deploy: published true, pages 370 → 371, 1 redirect added.

Yesterday's articles (uti-symptoms-causes, how-wix-headless-works) rechecked by a review agent from the repo copies: no errors found (10 facts checked in each against ICMR AMRSN 2024, NHS, Cleveland Clinic, WHO, Wix dev docs and Help Center). No changes.

Run notes: WebFetch was blocked in the main session for part of the run (a permission prompt timed out); review agents could still fetch pages.

Unsure / to check:
- Job titles: TCS/Infosys ladders are as reported by employees and career sites, not official (the article says so).

Image prompts for 2026-11-12:
- Job Titles in India: Designation Hierarchy in Companies, IT, Banks and Government: create image for this article topic without any text

### 2026-11-12 (later): cover added
The owner sent the image for job-titles. Converted to WebP (1536×1024, q80; saved as `daily/images/job-titles.webp`), imported into Wix Media from the repo's raw URL, and set as the cover:
- job-titles → c0f544_b67c5838e2de464498cc5477da3d8515~mv2.webp (faceless org-chart figures, laptop, bank and Parliament-style building; no text)
Removed from `pendingImages`; pre-render rebuilt (371 pages, published true).

### 2026-11-12 (later): 2 more articles at the owner's request
- [Panic Attacks: Symptoms, Causes, Panic vs Heart Attack and What to Do](https://www.knewspaper.in/post/panic-attacks-symptoms-causes) (plan #31, health-fitness). Fresh gate (3rd round): PASS, every attribution checked (NHS, NHS inform, Merck, Mayo x3, AHA 2022, Cleveland Clinic x2, NIMH, MedlinePlus, IJP 2023 NMHS analysis, PIB Tele MANAS; heart disease 5–10 years earlier per a Vascular Health and Risk Management review). Applied its minor suggestions (wording of the Indian heart-disease line, ECG attribution, table trimmed, Mayo "improve within months").
- [Hornbill Festival 2026: Dates, Entry Permit, How to Reach Kisama and Where to Stay](https://www.knewspaper.in/post/hornbill-festival) (niche #2, travel). Fresh gate round 3: FAIL (2024 Kisama fares credited to ANTA instead of the Kohima DC's office; "up from ₹50" overstated) → fixed → round 4: FAIL on one point only (the statewide ₹3/km taxi-fare notification is dated February 24, year not given, not "November 2025") → date removed, PR Hill reserved fare (₹500) separated. Published with the owner's explicit approval despite the brief's two-fails rule, since the only remaining issue was the removed date. All PAP/ILP/FRO facts confirmed in both rounds; PAP still in force with no 2026 relaxation as of 12 Nov.
Both without covers (added to `pendingImages`). Pre-render deploy: published true, pages 371 → 373, 2 redirects added.
To check on the next niche/travel run: whether the Centre announces a 2026 festival PAP relaxation (likely late November) and the 2026 ticket price; update hornbill-festival if so.

Image prompts:
- Panic Attacks: Symptoms, Causes, Panic vs Heart Attack and What to Do: create image for this article topic without any text
- Hornbill Festival 2026: Dates, Entry Permit, How to Reach Kisama and Where to Stay: create image for this article topic without any text

### 2026-11-12 (later): cover for panic-attacks-symptoms-causes
Owner's image converted to WebP (1536×1024, q80; `daily/images/panic-attacks-symptoms-causes.webp`), imported into Wix Media and set as the cover: c0f544_c1cc4da205584cc2b102a735d546aa30~mv2.webp (a distressed woman, symptom icons, a man clutching his chest, a woman meditating; no text). Removed from `pendingImages`. Pre-render not yet rebuilt: waiting for the Hornbill image so both go out in one rebuild.

### 2026-11-12 (later): cover for hornbill-festival
Owner's image converted to WebP (1672×941, q80; `daily/images/hornbill-festival.webp`), imported into Wix Media and set as the cover: c0f544_aa24e29b88aa417bbe2db31739306960~mv2.webp (Naga dancers in front of a morung, with inset circles of a hornbill, a permit card and passport, a hill road and a guesthouse; the passport carries small unreadable lettering, used as sent). Removed from `pendingImages`. Pre-render rebuilt for both new covers (373 pages, published true).

## 2026-11-13 (Friday: civics day)

Published (all three without a cover: Claude in Chrome was not available in this cloud run; slugs added to `pendingImages`; the create script again reported `cover: true` although no cover was sent):
- [Migraine: Symptoms, Causes, Triggers and When a Headache Is an Emergency](https://www.knewspaper.in/post/migraine-symptoms-causes) (plan #35, health-fitness). Gate 1: FAIL (WHO DALY rank is among neurological conditions, not all diseases; Karnataka study sex ratio; AMF "nearly 2 in 3" not "up to 60%"; cluster headache durations) → fixed → gate 2 (fresh agent): PASS; applied its points (aura vs one-sided weakness urgency split, dropped "stopping caffeine" and "vomiting" red flag, Karnataka sex difference given as odds about twice as high).
- [Area of a Triangle Using Trigonometry (½ab sin C): Proof, Worked Examples and Syllabus](https://www.knewspaper.in/post/area-of-triangle-trigonometry) (plan #37, education). Gate 1: FAIL on one line only (JEE Main "properties of triangles dropped in 2024" overstated) → reworded → gate 2: PASS; all worked examples recomputed by both agents.
- [What Is Per Capita Income? India's Latest Figures, State Gaps and the K-Shaped Economy Explained](https://www.knewspaper.in/post/per-capita-income-india) (civics #3, finance). Gate 1: FAIL (IMF per capita rank 140–150 → ~150–155 of ~195 on the Oct 2026 WEO; SIAM figures are dispatches not sales; unsourced carmaker claim; NAS 2026 revision not mentioned) → fixed → gate 2: PASS including civics check 7 (no party or officeholder named; both sides on inequality and K-shape).

Skipped: civics #2 ("Who is Rahul Gandhi? … 'Pappu' label explained") added to `skippedCivics`: a biography of a sitting Leader of Opposition built around a mocking nickname can't be written under the brief's civics rules (no party named, no officeholder praised or criticised by name, no nicknames as fact) without reading as partisan one way or the other. The owner may want to reword or drop that row.

Fix to an earlier article: hornbill-festival (published 12 Nov). The Home Ministry, in a letter dated 4 Nov 2026 (reported by The Morung Express and PTI on 12 Nov), relaxed the Protected Area Regime in Nagaland for 1–10 December every year. Updated the quick answer, at-a-glance table, PAP section, FAQ and excerpt (republished with update-post-template; cover kept). The CM's requests for 15 Nov–15 Dec and a year-round exemption were noted as not granted as of 13 Nov. The reports don't say whether the 2025 nationality exclusions still apply; the article tells those nationals to check.
Other articles from yesterday rechecked by a review agent: job-titles and panic-attacks-symptoms-causes, no errors (the Tele MANAS "20 languages, 24×7" PIB release could not be re-opened).

Internal links (5b): none added; no older article text mentions migraine, per capita income or triangle area in a way where a link fits (headache mentions in depression/ptsd are about those conditions).

Pre-render deploy: published true, pages 373 → 376, 3 redirects added.

Unsure / to check:
- Per capita income: MoSPI's NAS 2026 (31 Aug) trimmed 2025-26 nominal GDP but its press release restates no per capita figure; the article uses the 5 June PE figure (₹2,08,090) and says it may be revised. Update when MoSPI publishes revised per capita NNI (likely with the First Revised Estimates).
- Per capita income: IMF Oct 2026 nominal per capita and the "Bangladesh slightly ahead" point come from news/compilation sites (Scroll, statisticstimes), not the IMF DataMapper directly; World Bank Atlas GNI per capita for India (~$2,760) not stated in the article.
- Migraine: "the odds were about twice as high" (OR 2.1) from the Kulkarni 2015 abstract; the full text could not be opened by the second reviewer.
- Triangle: JEE Main syllabus wording checked via coaching sites, not the NTA bulletin itself.

Image prompts for 2026-11-13:
- Migraine: Symptoms, Causes, Triggers and When a Headache Is an Emergency: create image for this article topic without any text
- Area of a Triangle Using Trigonometry (½ab sin C): Proof, Worked Examples and Syllabus: create image for this article topic without any text
- What Is Per Capita Income? India's Latest Figures, State Gaps and the K-Shaped Economy Explained: create image for this article topic without any text (symbolic scene, no real people: e.g. a rupee coin stack beside a crowd silhouette and a rising/falling arrow)

### 2026-11-13 (later): covers added
The owner sent images for all three new articles. Converted to WebP (1672×941, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- migraine-symptoms-causes → c0f544_a95c24c494614833aa3d9ded5fb0fb27~mv2.webp (a woman holding her temples, brain illustration, trigger icons for sun, coffee, stress and sleep, an emergency inset; no text)
- area-of-triangle-trigonometry → c0f544_7a1dc75767f4452d808144c078bfb4ac~mv2.webp (a student at a desk, a triangle with the included angle marked and one with its height; no text)
- per-capita-income-india → c0f544_41770e00030942feb83079a1e0f6d899~mv2.webp (India map, figures on rising coin stacks, a K-shaped arrow, monument models; no real people; the monument models carry tiny unreadable lettering, used as sent)
Removed all three from `pendingImages`; pre-render rebuilt (376 pages, published true).

## 2026-11-14 (Saturday: owner-topic day)

Published (both without a cover: Claude in Chrome was not available in this cloud run; slugs added to `pendingImages`; the create script again reported `cover: true` although no cover was sent):
- [Bipolar Disorder Symptoms and Causes: Mania vs Hypomania, Types and Indian Data](https://www.knewspaper.in/post/bipolar-disorder-symptoms-causes) (plan #36, health-fitness). Gate 1: PASS (WHO 36 million / 1 in 226 confirmed on the 11 Sep 2026 fact sheet; NMHS 2015-16 analysis, IJP 2023: 0.3% current, 0.5% lifetime, 70.4% treatment gap; DSM-5 durations; IPS 2017 guideline; NIMH 2007 quote; Tele-MANAS; MHCA 2017 s.18). Applied its six precision fixes (NIMH study dated 2007; male/metro odds are for lifetime illness; DSM-5 attribution limited to the hypomania/mania durations; FAQ mood-swing duration matches the table; IPS guideline line reworded without drug-class instruction; "no clear reason" cells softened).
- [How to Build Self-Confidence: What Research Supports (and Which Popular Tips Don't Hold Up)](https://www.knewspaper.in/post/how-to-build-self-confidence) (plan #38, career). Gate 1: FAIL (APA page doesn't rank the four sources → Bandura's own quote, cyc-net link; FAQ overstated power-pose behaviour finding; four unsourced lines softened; "fake it" row moved out of the evidence table) → fixed → gate 2 (fresh agent): PASS; applied its three optional wording fixes and softened the title ("Don't Work" → "Don't Hold Up").

Not published:
- Owner #1 Best Sample Papers (Future Topper as #1): futuretopper.in was reachable today, so it was written (draft in `daily/drafts/sample-papers/`, slug `best-sample-papers`). All Future Topper claims checked out in both gates. Gate 1 FAIL on competitor accuracy (Oswaal classes covered, Educart/Oswaal Class 9 and 11 claims, Arihant ISC 12, Future Topper paper counts, practicals window) → fixed → gate 2 FAIL on smaller competitor points (an AI/Computer Applications sentence implying only Oswaal has them; Educart "includes official SQP" not stated on its page; Oswaal row read as unsolved papers; Future Topper Class 12 paper counts). Per the two-fails rule it was not published. All gate-2 fixes are already applied in the draft. It is NOT in usedOwner/skippedOwner, so the next owner-topic run (Sun 15 Nov) should run a fresh gate on the draft and publish if it passes (owner #5 GEO becomes eligible on 16 Nov).

Rechecked yesterday's articles (migraine-symptoms-causes, area-of-triangle-trigonometry, per-capita-income-india) with a review agent: no errors; all worked examples recomputed; MoSPI has published no newer per capita NNI than the 5 June PE; all internal links 200.

Internal links (5b): depression-symptoms-causes "bipolar disorder" → bipolar-disorder-symptoms-causes. Nothing natural found for how-to-build-self-confidence.

Pre-render deploy: published true, pages 376 → 378, 2 redirects added.

Unsure / to check:
- Bipolar: the WHO "36 million (1 in 226)" figure is the 2023 estimate on the current fact sheet (older versions said 40 million).
- Self-confidence: Brooks paper dated 2014 (print year; online Dec 2013). Kross 2014 checked via the PubMed abstract only.
- Per capita income: MoSPI NAS 2026 "Statement 2" page could not be opened; if it restates 2025-26 per capita NNI, update the article.

Image prompts for 2026-11-14:
- Bipolar Disorder Symptoms and Causes: Mania vs Hypomania, Types and Indian Data: create image for this article topic without any text
- How to Build Self-Confidence: What Research Supports (and Which Popular Tips Don't Hold Up): create image for this article topic without any text

### 2026-11-14 (later): covers added
The owner sent images for both new articles. Converted to WebP (1672×941, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- how-to-build-self-confidence → c0f544_b5f3e0e538ce45618fb56827a6e2d2a0~mv2.webp (a young woman going from self-doubt to confidence, a brain, a checklist, steps to a trophy, a mirror; no text)
- bipolar-disorder-symptoms-causes → c0f544_9d6512f32e714b0b9fe0f03a87ced6e3~mv2.webp (a split portrait of a low and a high mood under a blue/orange brain, symptom insets, an India map and a row of figures; no text)
Removed both from `pendingImages`; pre-render rebuilt (378 pages, published true).

## 2026-11-15 (Sunday: owner-topic day)

Published (without a cover: Claude in Chrome was not available in this cloud run; slug added to `pendingImages`; the create script again reported `cover: true` although no cover was sent):
- [Parkinson's Disease: Early Symptoms, Causes, Young-Onset Cases in India and Look-Alike Conditions](https://www.knewspaper.in/post/parkinsons-disease-symptoms-causes) (plan #40, health-fitness). Gate 1: FAIL (seoDescription 157 chars; "WHO describes levodopa/carbidopa as the most effective" not on the WHO fact sheet → reworded to "most commonly used … on WHO's Model List of Essential Medicines") → fixed → gate 2 (fresh agent): PASS; applied its optional wording (WHO rehab wording, NHS "evidence not conclusive" on environment, DBS Tier 1 cities, GAP-India = 18 hospitals). Information gain: Indian burden (7.71 lakh, ICMR-PHFI-IHME 2019), younger onset in Indian cohorts (GAP-India mean 53.5 y), flunarizine/cinnarizine as a common Indian cause of drug-induced parkinsonism, DBS cost in ₹ (ICMR HTAIn), 108/112 stroke warning.

Not published:
- Owner #1 Best Sample Papers (draft `daily/drafts/sample-papers/`): two fresh gates today. Gate 1 FAIL (Future Topper "papers get harder" true only for Class 10; Educart bundle now ₹1,526) → fixed → gate 2 FAIL on competitor coverage (Oswaal also has Class 11 and 10-paper Class 9 books; Arihant Class 9/11 2026 editions; which publisher has Maths Basic/Hindi/Sanskrit/Computer Applications; CISCE answer keys only for selected subjects; Future Topper free page wording). All gate-2 fixes are applied in the draft. This is the fourth gate failure over two days, always on fine-grained competitor details rather than Future Topper. Still not in usedOwner/skippedOwner. Suggest the owner decides: either let the next owner-day run do one more fresh gate, or trim the competitor table to fewer, easier-to-verify columns.
- Plan #39 Fun Facts About Me (draft `daily/drafts/fun-facts/`): gate 1 FAIL (vague examples, Rubik's cube repeated) → fixed → gate 2 FAIL (core advice too close in structure to resume.io's article; information gain too thin). Added to `skippedPlan`.

Rechecked yesterday's articles (bipolar-disorder-symptoms-causes, how-to-build-self-confidence) with a review agent: no errors; internal links fine.

Internal links (5b): is-it-bad-to-drink-coffee-everyday "Parkinson's disease" → parkinsons-disease-symptoms-causes.

Pre-render deploy: published true, pages 378 → 379, 1 redirect added.

Process note: two review agents fetched pages with curl when WebFetch permission prompts timed out; later agents were told to use only WebSearch/WebFetch.

Unsure / to check:
- Parkinson's: GAP-India figures are from a 2022 congress abstract (interim, crude odds ratios), not a full paper. Indian prevalence range (7 to 328 per lakh) from a 2025 review. PDMDS mentioned without a link or phone number (its site showed injected spam links).

Image prompts for 2026-11-15:
- Parkinson's Disease: Early Symptoms, Causes, Young-Onset Cases in India and Look-Alike Conditions: create image for this article topic without any text

### 2026-11-15 (later): cover added
The owner sent the image for parkinsons-disease-symptoms-causes. Converted to WebP (1671×941, q80; `daily/images/parkinsons-disease-symptoms-causes.webp`), imported into Wix Media from the repo's raw URL, and set as the cover: c0f544_d1bbf40622234e0187a3a5c8d0d1406b~mv2.webp (a blue brain profile with the deep brain highlighted, a trembling hand, insets of a resting tremor, shuffling steps, a masked face and stooped posture, a neuron under a magnifier, brain scans on a clipboard; no readable text, the scan labels are tiny and unreadable, used as sent). Removed from `pendingImages`; pre-render rebuilt (379 pages, published true).

### 2026-11-15 (midday): first run under the new volume rule (owner asked for up to 10 a day; this run was started early at the owner's request and counts as the afternoon run)

Five drafts written in parallel by separate writer agents, each checked by a separate gate agent.

Published (no cover; slug added to `pendingImages`):
- [Area of a Trapezium: Formula, Derivation and Worked Examples (NCERT Class 8 and 9)](https://www.knewspaper.in/post/area-of-a-trapezium) (plan #42, education). Gate 1: FAIL (one line: Merriam-Webster still uses "trapezium" for no parallel sides, not "older American usage") → fixed → gate 2: PASS; all examples recomputed by both agents. NCERT chapter facts (Ganita Prakash II ch. 7, Ganita Manjari I ch. 6) checked via secondary sources only (ncert.nic.in not fetchable).

Held for the next run (failed gate 1 and gate 2 on small points; all gate-2 fixes applied; listed in `state.heldDrafts` for a fresh gate):
- how-to-check-huid-number (niche #3): gate 1 — hallmarking fee now ₹75 (BIS Amendment Regulations, Sep 2026), app hides jeweller while "Available at Jeweller", app now shows gross weight; gate 2 — consumer testing fee is a 2022 figure for un-hallmarked items, Rule 49 attribution.
- best-places-to-visit-in-december-in-india (niche #4): gate 1 — Nagaland ILP online-only since Jan 2025, Jaisalmer/Port Blair normals are WMO not IMD, unverified foreigner 24-hour registration; gate 2 — Pakyong airport has had no scheduled flights since June 2024.
- autism-spectrum-disorder-symptoms-causes (plan #41): gate 1 — DEIC age range, IAP regression wording, girls sentence; gate 2 — DEICs mainly serve children up to 6 (RBSK 2.0 claim couldn't be verified).
- how-to-submit-life-certificate-for-pension (trending: DoPPW Digital Life Certificate Campaign 5.0, deadline 30 Nov): gate 1 — "free" stated as fact, unsupported ill-pensioner line; gate 2 — campaign "priority groups" not in the release, family-pensioner October window unsourced.

Brief: added a hard cap of 10 per India day and a "held drafts first" rule.

Pre-render deploy: published true, pages 379 → 380, 1 redirect added.

Image prompts:
- Area of a Trapezium: Formula, Derivation and Worked Examples (NCERT Class 8 and 9): create image for this article topic without any text

### 2026-11-15 (afternoon): trapezium cover added
Owner's image converted to WebP (1671×941, q80; `daily/images/area-of-a-trapezium.webp`), imported into Wix Media and set as the cover: c0f544_89bdcf9ac12d4a42a58b71756ed703cd~mv2.webp (a shaded trapezium with its height marked on a whiteboard, small diagrams splitting it into triangles and a rectangle, a desk with books, a calculator, a compass and a set square; no text). Removed from `pendingImages`; pre-render rebuilt (380 pages, published true).

### 2026-11-15 (15:36 scheduled afternoon run)
The midday run had been logged as counting for the afternoon, but this scheduled run still fired. The day's total stays under the cap of 10 (6 published today), so this run worked through the held drafts first, as the brief says.

Published (no covers; Claude in Chrome isn't available in this cloud run, so all four slugs went to `pendingImages`. The create script again reported `cover: true` although no cover was sent):
- [Life Certificate for Pensioners 2026: Last Date, How to Submit Online and What If You Miss It](https://www.knewspaper.in/post/how-to-submit-life-certificate-for-pension) (trending, finance). Fresh gate: PASS. Applied its fixes:
  - bank doorstep fee is "₹75 plus GST, check with your bank";
  - re-employed or remarried pensioners can't use any DLC mode (face, fingerprint or iris);
  - phone requirements now quoted from the Jeevan Pramaan FAQ (Android 7+, 4 GB RAM, 5 MP);
  - softened the shorter-gap restoration line.
- [Best Places to Visit in December in India (2026): Weather, Crowds and Permits at a Glance](https://www.knewspaper.in/post/best-places-to-visit-in-december-in-india) (niche #4, travel). Fresh gate: PASS. Applied its fixes:
  - the meta no longer says every temperature normal is IMD's;
  - the Tsomgo snow example is now the Feb 2026 rescue (2,700+ tourists);
  - removed a stray blank line.
  - Checked that MHA hadn't yet answered the CM's request for 15 Nov–15 Dec.
- [How to Check Gold Purity With HUID: BIS Hallmark Marks and the BIS Care App](https://www.knewspaper.in/post/how-to-check-huid-number) (niche #3, fashion). Gate 1 FAIL: the district count was out of date. The Fourth Amendment Order (in force 3 Nov 2026) makes it 398 districts, not 392. Fixed that, dropped the phase count, and made these changes:
  - the HUID-only sales rule now says it applies in mandatory districts;
  - softened the registration step;
  - complaint channels as PIB lists them (BIS Care app, manakonline.in, complaints@bis.gov.in);
  - "old hallmark remains valid" is now attributed to PIB (2023);
  - trimmed the rupee detour.
  - Gate 2 (fresh agent): PASS. Applied one wording fix: the app labels the recorded weight as gross weight.
- [Autism Spectrum Disorder: Symptoms, Causes and Getting Assessed in India](https://www.knewspaper.in/post/autism-spectrum-disorder-symptoms-causes) (plan #41, health-fitness). Gate 1 FAIL: the DEIC description was pre-RBSK 2.0. Under the May 2026 RBSK 2.0 guidelines, DEICs serve 0–18 years, the team includes an audiologist and a special educator, and DEICs refer on to tertiary hospitals. Fixed that and made these changes:
  - the 4 Ds are named in full, with autism under developmental delays;
  - added RBSK 2.0's mental-health screening;
  - "low birth weight" per WHO (NIMH says "very low");
  - new seoTitle.
  - Gate 2: PASS. Applied: anxiety, depression and eating disorders are more common in autistic people generally (NHS), not in girls specifically.

Not published (held):
- Rann Utsav 2026-27 (niche #6, new draft `daily/drafts/rann-utsav/`).
  - Gate 1 FAIL: the draft sent readers to rannpermit.com, which now redirects to an unrelated domain. Fixed:
    - added a warning against look-alike sites;
    - dropped the 2018 vehicle fees;
    - listed only upcoming new moons;
    - distance now 80–85 km;
    - softened the tent-facilities line.
  - Gate 2 FAIL: the official portal still isn't named. Two Oct 2026 sources give rannpermit.gujarat.gov.in, but no agent could open it to confirm.
  - Kept in `heldDrafts`. **Owner: please open rannpermit.gujarat.gov.in once. If it is the Kutch/Gujarat permit portal, the next run can add it and gate again.** Niche #6 added to `usedNiche`.

No new topics beyond these: this run hit the gate-and-fix budget with the four held drafts and one new draft.

Internal links (5b): hornbill-festival, "Inner Line Permit" → best-places-to-visit-in-december-in-india. Not found, so no link added:
- add-vs-adhd → autism (neither "autism" nor "autism spectrum disorder" appears in it);
- how-to-file-itr-online → life certificate ("pension income" doesn't appear in it).

Pre-render deploy: published true, pages 380 → 384, 4 redirects added.

Unsure / to check:
- Life certificate: the UIDAI DLC FAQ PDF couldn't be fetched. "UIDAI says a certificate is not generated if wrong details are entered" rests on it.
- December guide: the Kohima, Shillong, Varanasi and Kochi December normals weren't re-verified against IMD's tables (pages blocked).
- HUID: the AHC consumer testing fee (₹200 for up to 4 articles) is a 2022 figure. The article says to ask for the current rate.
- HUID is filed under "fashion", following the niche row; finance might fit better.

Image prompts:
- Life Certificate for Pensioners 2026: Last Date, How to Submit Online and What If You Miss It: create image for this article topic without any text
- Best Places to Visit in December in India (2026): Weather, Crowds and Permits at a Glance: create image for this article topic without any text
- How to Check Gold Purity With HUID: BIS Hallmark Marks and the BIS Care App: create image for this article topic without any text
- Autism Spectrum Disorder: Symptoms, Causes and Getting Assessed in India: create image for this article topic without any text

### 2026-11-15 (evening): covers for the four afternoon articles
The owner sent all four images. Converted them to WebP (q80, saved in `daily/images/`), imported them into Wix Media from the repo's raw URL, and set them as covers:
- how-to-submit-life-certificate-for-pension → c0f544_206b89846cec4014a62fbca16555ea2e~mv2.webp (an older couple at a laptop, a face-scan screen, a calendar with a circled date, a ticked form, coins; the calendar has small numbers, used as sent)
- best-places-to-visit-in-december-in-india → c0f544_c0a3113c0b22475f97a9738a80d1e300~mv2.webp (a collage of snowy hills, a beach, tea gardens and a lakeside fort around a backpack, woolly cap and binoculars; no text)
- how-to-check-huid-number → c0f544_82e838a4c5de42048a85e652c028c3e3~mv2.webp (a gold bangle under a magnifier showing a BIS-style mark, "22K" and a QR-like code, a phone with a BIS-style logo, scales; the hallmark is stylised: a real HUID is a 6-character code, not a QR code; used as sent)
- autism-spectrum-disorder-symptoms-causes → c0f544_d1d50c83d2bd4aa3a3ab5ee495e1f97f~mv2.webp (a smiling boy at a table with blocks and puzzles, a rainbow infinity sign, a puzzle-piece head on a clipboard; no text)

Removed all four from `pendingImages`.

**The pre-render rebuild FAILED with HTTP 413.** The static site is 19.88 MiB, and Wix static hosting refuses anything over 20 MiB (see `wix-preview/prerender/README.md`). The covers are set in Wix, but the pre-rendered article, topic and blog pages still show the versions without them. Any future publish will hit the same wall.
- Largest removable item: `seo-backups/` (3.43 MB of JSON backups from 4–5 Nov) is served as part of the site but isn't in the repo.
- Owner approved backing up the folder and then removing it from hosting. Downloaded all 115 files from the live site (sizes checked against the Wix listing, every file parses as JSON) into `seo-backups/` in the repo. Then deleted them from hosting: the site went from 19.88 to 16.45 MiB.
- Pre-render rebuilt: published true, 384 pages, covers now on the static pages.
- Headroom is about 3.5 MiB. Each article adds roughly 35–40 KB, so there's room for about 90 more articles before this limit comes back.

### 2026-11-16 (09:36 scheduled morning run)
Monday. No owner-topic day. Daily total so far: 5 of the 10 cap. Claude in Chrome isn't available in this cloud run, so none of the articles has a cover; all five slugs went to `pendingImages`. (The create script again reported `cover: true` although no cover was sent.)

Published:
- [Rann Utsav 2026-27: Dates, Tent City, White Rann Permit and How to Reach Dhordo](https://www.knewspaper.in/post/rann-utsav) (held draft, niche #6, travel).
  - Fresh gate 1: FAIL. Fixes: a vague vehicle-fee line; the unverified "rannpermit.com redirects" claim; the drive time; the Rajwadi Suite basis; the Shaam-e-Sarhad attribution; Diwali week added as a peak period.
  - Gate 2: PASS with fixes. Transfer times now follow the official rannutsav.net packages page (8:15, 10:00, 13:30, 15:30 and 17:30, returns at 4:30 and 9:30). The reviewer found **rannpermit.gujarat.gov.in** in a government-domain search, titled "Online permit for Rann of Kutch". The article now names it (only the government can register a gujarat.gov.in subdomain). Also added: the season surcharges (₹2,000 or ₹4,000), the Darbari Suite (₹70,000 for 4) and new-moon "darkest nights" wording.
- [What Is a Dictatorship and How Did Hitler Come to Power? A Dated Timeline](https://www.knewspaper.in/post/how-did-hitler-come-to-power) (civics #4, history).
  - Gate 1: PASS. Minor fixes applied: the Competitive authoritarianism label; the Arthashastra wording; unemployment figure "about six million by the winter of 1932"; dropped two Britannica credits it couldn't confirm.
  - No Indian party named; the 1975–77 Emergency appears only as the reason for the 44th Amendment.
- [Old vs New Tax Regime FY 2026-27: Which Is Better at Your Salary? (Break-Even Table)](https://www.knewspaper.in/post/old-vs-new-tax-regime) (niche #5, finance).
  - Gate 1: PASS. The reviewer recomputed every figure independently.
  - Fixed the marginal-relief comparison (₹63,750 / ₹66,300 with cess) and rewrote the seoDescription to drop an imprecise range.
- [Central Government Holiday List 2027: Gazetted, Restricted Holidays and Long Weekends](https://www.knewspaper.in/post/central-government-holiday-list) (niche #7, fesrival).
  - Source: DoPT OM 12/2/2023-JCA of 16 July 2026, via the Department of Posts' official copy.
  - Gate 1: PASS. All 49 rows and weekdays were checked against the OM.
  - Excerpt now says "49 holidays" (there are 47 distinct dates). Added the National and Festival Holidays Act note to the private-companies FAQ.
- [Hobbies and Interests for Your Resume: What to Write, What to Skip and How to Prove It](https://www.knewspaper.in/post/hobbies-and-interests-for-resume) (plan #44, career).
  - Gate 1: PASS. Information gain: NCC incentive marks (SSC GD 2022 corrigendum), NSS 120 hours plus camp, DoPT sports-quota Forms 1–5, and a by-situation table.
  - Dated the DoPT OM (4 Mar 2024). Removed the "grade" from the NCC line.

Held, not published:
- Anaemia (plan #45, `daily/drafts/anaemia/`).
  - Gate 1 FAIL. Fixed: Anaemia Mukt Bharat is now "Anemia Mukt Bharat Abhiyaan" with a 7x7x7 strategy (guidelines of 29 June 2026, confirmed via ThePrint and Drishti). Also added: NFHS-6 (May 2026) has no anaemia data, and an ICMR venous-blood survey is pending. The WHO 2024 altitude adjustment now starts at 500 m, plus smokers. The sickle cell mission wording, the NHS symptom wording and the FAQ heading were fixed too.
  - Gate 2 FAIL only because two recent PIB links couldn't be confirmed to open the right releases. Both links were removed and the claims kept as plain text.
  - Not published today (it would have been the 6th article this run). Added to `heldDrafts` for the afternoon run's fresh gate.

Skipped: plan #43 ("Nothing Will Work If You Don't Believe in It"). It is a James Clear essay title, with no information gain over how-to-build-self-confidence and goals-vs-systems.

Yesterday's articles rechecked (2 review agents):
- parkinsons-disease-symptoms-causes: the ICMR DBS brief says "available only in Tier 1 cities". Republished with that wording.
- how-to-check-huid-number: 9K is now a mandatory hallmarking grade (added July 2025; a November 2026 government update counts seven grades). Republished the grade sentence and table row. The reviewer also saw the www.pib.gov.in link for PRID=1904262 open a different release, while the version without www. was correct. The link was kept as is, because the update script requires existing external links to stay unchanged.
- area-of-a-trapezium, how-to-submit-life-certificate-for-pension, best-places-to-visit-in-december-in-india, autism-spectrum-disorder-symptoms-causes: OK.

Internal links (5b), all 5 added:
- best-places-to-visit-in-december-in-india, "The Rann Utsav tent city" → rann-utsav
- guru-nanak-jayanti, "list of gazetted holidays" → central-government-holiday-list
- how-to-file-itr-online, "new tax regime" → old-vs-new-tax-regime
- union-budget-2024, "new tax regime" → old-vs-new-tax-regime
- how-to-make-a-resume, "NCC" → hobbies-and-interests-for-resume (a short anchor; change it if it reads oddly)

Pre-render deploy: published true, pages 384 → 389, 5 redirects added. The patch payload was 17.16 MB (content bytes, not the hosted-size figure).

Unsure / to check:
- Rann Utsav: no agent could open rannpermit.gujarat.gov.in itself. It is named from a government-domain search result and 2026 guides. The child permit rate is still the 2018 figure.
- Tax regime: the section 124 (NPS) and 126 (health insurance) numbers rest on Business Today and taxheal. The HRA exemption's new section number isn't given.
- Holidays: the bank-holiday line (Negotiable Instruments Act, RBI state lists) is general knowledge and wasn't checked against an RBI page.
- Hobbies: NCC incentive marks were checked against the 2022 SSC GD corrigendum, not the 2026 notice. The article tells readers to check the current notice.

Image prompts:
- Rann Utsav 2026-27: Dates, Tent City, White Rann Permit and How to Reach Dhordo: create image for this article topic without any text
- What Is a Dictatorship and How Did Hitler Come to Power? A Dated Timeline: create image for this article topic without any text (symbolic scene only, no real person: an empty, dim parliament chamber with an empty podium and a half-closed old constitution)
- Old vs New Tax Regime FY 2026-27: Which Is Better at Your Salary? (Break-Even Table): create image for this article topic without any text
- Central Government Holiday List 2027: Gazetted, Restricted Holidays and Long Weekends: create image for this article topic without any text
- Hobbies and Interests for Your Resume: What to Write, What to Skip and How to Prove It: create image for this article topic without any text

### 2026-11-16 (late morning, owner request): Rahul Gandhi profile
Owner asked in chat to publish civics #2 "in a positive way for Rahul Gandhi". This is an owner exception to the 2b rules: the piece names his own party (Indian National Congress) and gives him an appreciative emphasis. No other party or politician is named, and a short, sourced criticism section is kept for fairness.
- Published [Who Is Rahul Gandhi? Education, Career, Yatras and Role as Leader of Opposition](https://www.knewspaper.in/post/who-is-rahul-gandhi) (civics #2, sociology-and-society). No cover; slug added to `pendingImages`.
- What it covers:
  - his education, checked against sources (Rollins 1994; Cambridge M.Phil 1995, confirmed by the Vice-Chancellor in 2009);
  - a dated career table;
  - the two yatras;
  - what supporters credit him with;
  - a table of four clips that fact-checkers found to be cut or misattributed (Alt News ×3, BOOM);
  - a brief criticism section.
- Gate 1: PASS, with 4 small fixes applied:
  - the AIR budget-speech wording;
  - The Diplomat's framing;
  - the exact quote "I met lakhs of people, talked to them";
  - the source for the "Vinci" surname.
- Also added "apart from a disqualification of about four months in 2023" to the Quick answer.
- Removed #2 from `skippedCivics` and added it to `usedCivics`. Today's total is 6 of 10.
- The pre-render rebuild was not run for this one article; the afternoon run's rebuild will add it.

Image prompt:
- Who Is Rahul Gandhi? Education, Career, Yatras and Role as Leader of Opposition: create image for this article topic without any text (symbolic scene, no real person: a dusty rural road at dawn with footprints, a small tricolour on a bamboo pole, a faint Parliament outline; no party symbols)

### 2026-11-16 (midday): covers from the owner
The owner sent six images. Five were converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- who-is-rahul-gandhi → c0f544_80655794a9c84fb19ce9b4773dd70cf6~mv2.webp
  - Shows: a university building, a road lined with tricolours, a crowd with flags, Parliament, a podium, a graduation cap with books, and a chair bearing the Lion Capital emblem.
  - No identifiable person, and the crowd is generic.
- hobbies-and-interests-for-resume → c0f544_2cd7a7611a1b4f8bbe567e83f92d76ba~mv2.webp
  - Shows: a laptop with a CV and hobby icons, tick and cross flip-charts, a camera, a trophy, a medal and a certificate.
  - No readable text.
- central-government-holiday-list → c0f544_86f6559fd8f44dc3bf9f9ef664d8561c~mv2.webp
  - Shows: a desk calendar with circled dates, a Lion Capital statue, Rashtrapati Bhavan-style buildings, holiday photos and a suitcase.
  - The calendar header has small garbled pseudo-letters. Used as sent.
- rann-utsav → c0f544_c23c6226348a421ba1d61694f894a9e3~mv2.webp
  - Shows: a tent city on the white salt at sunset, lanterns, a decorated camel and an illuminated arch.
  - No text.
- old-vs-new-tax-regime → c0f544_8cc558a783ca4cc4bca3d9a5718f1af8~mv2.webp
  - Shows: a balance scale with a calculator and checklist on one side and a % sign with a document on the other, coins, a piggy bank and a rising chart.
  - No text.

Removed all five from `pendingImages`. The pre-render rebuild is left to the 15:36 run.

Not set: how-did-hitler-come-to-power. The image shows a large realistic portrait of Hitler, a Nazi salute and several swastika banners.
- This breaks the civics image rule (2b): symbolic scene only, no real person.
- Large Nazi symbols also risk ad-network policy problems on an AdSense site.
- Converted to `daily/images/how-did-hitler-come-to-power.webp` but not committed or uploaded. Asked the owner whether to use it anyway or make a new image.

Owner's answer: make a new Hitler-article image. Their image was discarded, and the slug stays in `pendingImages`. Prompt to use: "What Is a Dictatorship and How Did Hitler Come to Power? A Dated Timeline: create image for this article topic without any text, without any real people and without Nazi symbols — a symbolic scene such as an empty 1930s parliament chamber with a torn constitution on the podium"

New image from the owner for how-did-hitler-come-to-power, converted to WebP (1670×942, q80) and set as the cover: c0f544_bb10f6aa9562450da6363f347d74f78e~mv2.webp. It shows an empty, sunlit parliament chamber, a podium with two microphones and a torn charter, a gavel, old books and a chain. It has no real people and no Nazi symbols. The charter has small unreadable pseudo-text, used as sent. Removed from `pendingImages`, which is now empty. The pre-render rebuild is left to the 15:36 run.

### 2026-11-16 (afternoon run, 15:36 IST)
Day total before this run: 6 of 10, so at most 4 this run. Chrome/ChatGPT tools were not available in this cloud run, so no images were made.
- Held draft first: [Anaemia (Anemia): Symptoms, Causes, Haemoglobin Levels and India's NFHS-5 Data](https://www.knewspaper.in/post/anemia-symptoms-causes) (plan #45, health-fitness). Fresh gate: PASS (WHO 2024 cut-offs, NFHS-5/NFHS-6 gap, AMB 7x7x7, NHS signs all re-checked). One wording fix: "most" → "many Indian government documents". Published, no cover.
- [Carpet Area vs Built-Up Area vs Super Built-Up Area: RERA Rules and a Worked Example](https://www.knewspaper.in/post/carpet-area-vs-built-up-area) (niche #8, real-estate). Gate 1: PASS (RERA 2(k), 4(2)(h), 11(2), 13(1) checked against India Code; MahaRERA Order 38/2022; Gurugram 2021 regulations; Anarock loading figures; arithmetic). Applied two optional wording fixes (Bihar "agreement format"; "Haryana Real Estate Regulatory Authority, Gurugram"). Published, no cover.
- Held for the next run (failed the gate twice, fixed both times; now in `heldDrafts`):
  - Area of a Circle (plan #47): gate 1 FAIL (Archimedes polygons around, not inside; Class 7 Ganita Prakash has no area chapter), gate 2 FAIL (unverified "pizza sizes in India are quoted in inches"). Both fixed.
  - JEE Main vs JEE Advanced (niche #9): gate 1 FAIL (JEE Advanced 2027 already announced: IIT Delhi, 23 May 2027; IIT seats 18,826 + IISc 125), gate 2 FAIL (2027 eligibility published on jeeadv.ac.in on 13 Nov 2026). Article updated to 2027 rules.
- No trending topic this run (stopped at the gate results rather than add a fifth draft).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 392 article pages (390 + 2), redirects 3 changed/3 ok (includes this morning's who-is-rahul-gandhi).
- Both new slugs added to `pendingImages`. Note: the create script returned `cover: true` for both although no cover was sent; recorded as cover false.
- Unsure: Anarock's loading % is read as a share of super area (Business Standard doesn't say so explicitly); the Haryana 5%/90-day clause is from a document on the Haryana RERA portal; NFHS-4 non-pregnant women 53.2% was matched from memory of the fact sheet by the reviewer.

Image prompts:
- Anaemia (Anemia): Symptoms, Causes, Haemoglobin Levels and India's NFHS-5 Data: create image for this article topic without any text
- Carpet Area vs Built-Up Area vs Super Built-Up Area: RERA Rules and a Worked Example: create image for this article topic without any text

### 2026-11-16 (evening): covers from the owner
The owner sent both images. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- carpet-area-vs-built-up-area → c0f544_adafa638c87b4bca9643b0f4a3528158~mv2.webp (three 3D floor-plan models with blue, yellow and purple outlines for carpet, built-up and super built-up area, scales of justice, a gavel, a model house, a calculator, apartment towers behind; no readable text).
- anemia-symptoms-causes → c0f544_b767a6a3b83c4700b03e11b8e7a64a96~mv2.webp (a blood drop with red cells magnified, spinach, pomegranate, lentils, chana, jaggery and beetroot, a clipboard gauge, blood tubes, a stethoscope, a stylised map of India and charts; no text).
Both removed from `pendingImages` (now empty). The pre-render rebuild is left to the next run (17 Nov morning), so the pre-rendered pages show the covers from then.

### 2026-11-17 (morning run, 09:36 IST)
Day total before this run: 0 of 10. Chrome/ChatGPT tools were not available in this cloud run, so no images were made (step 6 skipped; `pendingImages` was empty before this run).
- Held drafts first (fresh gate each):
  - [Area of a Circle: Formula, Why It Is πr², 22/7 vs 3.14 and Worked Examples](https://www.knewspaper.in/post/area-of-a-circle) (plan #47, education). Gate: PASS (all arithmetic, Ganita Manjari Class 9 Ch 6 mapping, Nīlakaṇṭha credit, Class 7/8 books re-checked). Two optional wording fixes applied (Archimedes' polygon argument; "Approximating π this closely is old"). Published, no cover.
  - [JEE Main vs JEE Advanced: Differences in Eligibility, Pattern, Colleges and Ranks (2027)](https://www.knewspaper.in/post/jee-main-vs-jee-advanced) (niche #9, education). Gate: PASS (2027 eligibility on jeeadv.ac.in, JEE Main 2027 dates, category split, 2026 percentiles, rank-list minimums, JoSAA 2026 seats, 75% rule). Fixes: "announced in November 2026" instead of the unconfirmed 13 Nov date; NIT home-state quota wording. Published, no cover.
- Civics #5: [Is Controlling the News Media a Sign of Dictatorship? Press Freedom and India's Constitution](https://www.knewspaper.in/post/media-control-and-dictatorship) (sociology-and-society). Gate 1 FAIL: Fact Check Unit case shown as settled (Supreme Court issued notice 10 Mar 2026, no stay, pending); RSF quote cut ("…that are mostly allied with the government"); Freedom House paraphrase overstated; "anti-national" label in the checklist; 44th Amendment attribution. All fixed. Gate 2: PASS (7th civics check passed: no party, no officeholder named, counter-views given). Optional fixes applied (Sakal Papers wording; Mérték Média). Published, no cover.
- Niche #10 (CEIR lost-phone block): gate 1 FAIL (masked Aadhaar required; per-state launch date; unverified status-page claim; markdown table bug; "wipe first" against Apple advice; who can unblock). Fixed. Gate 2 FAIL on one sentence ("can't locate it after erasing" is wrong for iPhones on iOS 15+). Fixed and moved to `heldDrafts` for a fresh gate next run (it failed twice, so not published today).
- Not taken this run (stopped at 3 published + 1 held rather than start more drafts): further niche rows, plan rows (#46 NPD is a duplicate of narcissistic-personality-disorder-what-it-actually-is-and-how-to-recognise-it and should be skipped next time it comes up), trending topics. Owner topics: not an owner day (Tuesday).
- Recheck of yesterday's 8 articles (2 review agents; live pages couldn't be fetched by the agents, so the published markdown was checked):
  - rann-utsav: fixed. The permit step now tells readers to check the address ends in gujarat.gov.in, and to ask the tent operator or buy at Bhirandiyara if the portal doesn't open (rannpermit.gujarat.gov.in is still only confirmed through a government-domain search result).
  - who-is-rahul-gandhi: fairness fix. The intro now says "what supporters credit him with and what critics say", and the criticism section adds the pending National Herald money-laundering case (trial court declined cognisance of the ED chargesheet in Dec 2025; ED appeal pending in Delhi HC; All India Radio News, July 2026).
  - how-did-hitler-come-to-power, old-vs-new-tax-regime, central-government-holiday-list, hobbies-and-interests-for-resume, anemia-symptoms-causes, carpet-area-vs-built-up-area: OK (arithmetic, holiday dates, RERA sections, WHO cut-offs, dates re-checked).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 395 article pages (392 + 3), redirects 3 changed/3 ok. This also brings in yesterday's owner covers.
- All three new slugs added to `pendingImages`. The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: rannpermit.gujarat.gov.in (see above); JEE Main "13 languages" not re-verified by the gate; the anaemia WHO altitude/smoker adjustments and sickle-cell mission figures were confirmed from the reviewer's knowledge, not a fetched page.

Image prompts:
- Area of a Circle: Formula, Why It Is πr², 22/7 vs 3.14 and Worked Examples: create image for this article topic without any text
- JEE Main vs JEE Advanced: Differences in Eligibility, Pattern, Colleges and Ranks (2027): create image for this article topic without any text
- Is Controlling the News Media a Sign of Dictatorship? Press Freedom and India's Constitution: create image for this article topic without any text (symbolic scene, no real person: e.g. a newspaper press with a padlock and an open constitution, an empty podium with microphones; no flags of parties or countries' leaders)

### 2026-11-17 (late morning): covers from the owner
The owner sent all three images. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- area-of-a-circle → c0f544_c166614ce1dc471dae0d159183d08f24~mv2.webp (a shaded circle with its radius in red on paper, a compass, protractor, books, a calculator and two π sticky notes; the calculator keys have small garbled labels, used as sent).
- jee-main-vs-jee-advanced → c0f544_5954758132d44f569529f891357aa587~mv2.webp (two campuses split down the middle, an OMR sheet and a physics/chemistry worksheet, a signpost and a balance, four icons below; the papers and one building sign carry small pseudo-text, used as sent).
- media-control-and-dictatorship → c0f544_5145a168aaa644e6b0b8b2735bf07dee~mv2.webp (a camera, microphone and newspapers wrapped in chains with a padlock; a constitution-style book with the Lion Capital emblem and Parliament outline, scales of justice and a tricolour; a faceless silhouette behind bars in the background). No real or identifiable person, no party symbols. Note: it uses the State Emblem, as the Rahul Gandhi cover did.
All three removed from `pendingImages` (now empty). The pre-render rebuild is left to the 15:36 run, so the pre-rendered pages show these covers from then.

### 2026-11-17 (afternoon run, 15:36 IST)
Day total before this run: 3 of 10, so at most 5 this run; 5 published (day total 8). Chrome/ChatGPT tools were not available in this cloud run, so no images were made. Drafts were written by separate drafting agents and each was checked by a fresh, independent gate agent (WebSearch/WebFetch only).
- Held draft first: [Lost or Stolen Phone? How to Block It on Sanchar Saathi (CEIR) and Help Police Trace It](https://www.knewspaper.in/post/block-lost-phone-ceir) (niche #10, technology). Fresh gate: PASS on facts (DoT CEIR manual, sancharsaathi.gov.in, Apple/Google support re-checked) with required format fixes: inline code removed (KYM SMS format now "KYM" + IMEI with no space), and three form-only claims (masked Aadhaar, never-used phone → District Nodal officer, State/UT launch date) now attributed as "the form currently…". Also: TRAI 24-hour SMS wait on a re-issued SIM added; handset figures attributed to a communications ministry release reported by DD News (not PIB); title changed to "…and Help Police Trace It". Published, no cover.
- [What is BODMAS? Full Form, Rule, Left-to-Right Trap, 'Of' and Worked Examples](https://www.knewspaper.in/post/what-is-bodmas) (plan #52, education). Gate: PASS (all sums recomputed; NCERT Ganita Prakash Class 7 Ch 2 verified; Excel/Python precedence). Optional fixes applied ("of" as Indian exam convention; "comments split"). Python examples reworded in words because the publisher would turn "**" into bold. Published, no cover.
- [Early Symptoms of Pregnancy: Signs, Timeline, When to Test and What to Do Next in India](https://www.knewspaper.in/post/early-symptoms-of-pregnancy) (plan #50, health-fitness). Gate: PASS (NHS, NICHD, WHO 2016 ANC, MCP card, PMSMA, JSSK all checked; no doses). Optional fixes applied (NHS PMOS name; ectopic "discomfort when peeing or pooing"). Published, no cover.
- [CTC vs In-Hand Salary: How to Calculate Take-Home Pay Under the New Labour Codes](https://www.knewspaper.in/post/ctc-to-in-hand-salary) (niche #11, career). Gate 1 FAIL: capped-PF column overstated what the Labour Codes do to take-home (rise only versus an old full-basic PF structure; like-for-like capped it falls ~₹400/₹500 a month). Fixed. Gate 2 PASS with one required clarification (also note the ₹15,000 → ₹25,000 EPF ceiling rise from 17 Sep 2026 lifts a capped employee's PF by up to ₹1,200 a month); applied, plus gratuity "earlier on death or disablement". Published, no cover.
- [Indian Spices Names in English, Hindi and Regional Languages (With Commonly Confused Pairs)](https://www.knewspaper.in/post/spices-names-in-english-and-hindi) (niche #12, food). Gate 1 FAIL: radhuni's accepted name is now *Psammogeton involucratum* (syn. *Trachyspermum roxburghianum*). Fixed, plus biryani-link sentence, Indian dill attribution, Gujarati Surva, nigella Gujarati/Marathi names. Gate 2 PASS; optional fixes applied (Malayalam Kaduku; ajwain Malayalam "Ayamodakam" only; "kabab chini" for allspice in Bengali and Hindi usage; source named as Gernot Katzer's Spice Pages, not linked; generic closing line cut). Published, no cover.
- Plan #46 (NPD symptoms/causes) skipped: duplicate of narcissistic-personality-disorder-what-it-actually-is-and-how-to-recognise-it.
- No trending topic this run (the run's limit of 5 was reached). `heldDrafts` is now empty.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 400 article pages (395 + 5), redirects 5 changed/5 ok. This also brings in this morning's owner covers (area-of-a-circle, jee-main-vs-jee-advanced, media-control-and-dictatorship).
- All five new slugs added to `pendingImages`. The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: CEIR form-only details (masked Aadhaar, District Nodal officer, launch-date limit) could not be re-checked on the live form, so they are attributed to the form; spices: radhuni has no confirmed Gujarati/Marathi/Malayalam names (left "–"), and the Elwendia persica native range was not fetched from POWO directly; CTC: a 50% basic is treated as the minimum, and professional tax uses Maharashtra/Karnataka's ₹2,500 a year; pregnancy: WHO's 12-week first contact is quoted from WHO (the Indian MCP card says "first trimester").

Image prompts:
- Lost or Stolen Phone? How to Block It on Sanchar Saathi (CEIR) and Help Police Trace It: create image for this article topic without any text
- What is BODMAS? Full Form, Rule, Left-to-Right Trap, 'Of' and Worked Examples: create image for this article topic without any text
- Early Symptoms of Pregnancy: Signs, Timeline, When to Test and What to Do Next in India: create image for this article topic without any text
- CTC vs In-Hand Salary: How to Calculate Take-Home Pay Under the New Labour Codes: create image for this article topic without any text
- Indian Spices Names in English, Hindi and Regional Languages (With Commonly Confused Pairs): create image for this article topic without any text

### 2026-11-17 (evening): covers from the owner
The owner sent all five images. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- block-lost-phone-ceir → c0f544_bf7a89045de8458aab1d5bd826e7fc3a~mv2.webp (a locked phone, a laptop showing block → trace → police icons under an orange-and-green logo-like mark, a phone map with a pin, a police beacon and a station building; no readable text, used as sent).
- what-is-bodmas → c0f544_4ff7bf41a94147898b92b270b9965ae5~mv2.webp (a notebook with ( ), a², ×÷ and +− tiles pointing at (8 + 4) × 3² ÷ 6 − 5; the only text is the maths, which is correct notation; calculator keys have small garbled labels, used as sent).
- early-symptoms-of-pregnancy → c0f544_6251c514056d4a06b00a82eaa79025fd~mv2.webp (a calendar with a circled day, a positive test, an ultrasound print, knitted booties; tiny unreadable calendar labels).
- ctc-to-in-hand-salary → c0f544_0fcc967627cb4bc2a81824974e2aac18~mv2.webp (two clipboards with ticks and minus signs either side of a calculator, a money bag and rupee notes, scales and a gavel; garbled calculator keys and note print, used as sent).
- spices-names-in-english-and-hindi → c0f544_5b432f4af9b9465788d58c7a6ecb153d~mv2.webp (a wooden masala dabba with whole and ground spices, cinnamon, cardamom, cloves, star anise, nutmeg, bay leaves, ginger and garlic; no text).
All five removed from `pendingImages` (now empty). The pre-render rebuild is left to the 18 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-18 (morning run, 09:36 IST; Wednesday: owner-topic day)
Day total before this run: 0 of 10. 3 published. Chrome/ChatGPT tools were not available in this cloud run, so no images were made (step 6 skipped). Drafts were written by separate drafting agents; each was checked by a fresh, independent gate agent (WebSearch/WebFetch only). Many WebFetch calls in this run failed with "permission request not answered in time" (unattended run), which blocked both owner topics.
- Civics #6: [Does a Leader Who Gives No Press Conferences Avoid Accountability? An Opinion](https://www.knewspaper.in/post/press-conferences-and-accountability) (sociology-and-society). Gate 1: PASS (all 7 checks; American Presidency Project counts, PMQs, BPK, Japan Times, AP/PBS, Hans India column, The Wire, Business Standard, PTI, Al Jazeera, Newslaundry, AIR Mann Ki Baat count). Labelled opinion; no party or current officeholder named; government's stated reasons quoted. Optional fixes applied: UK Parliament link moved off webtest.parliament.uk; 17 May 2019 wording ("appeared and spoke … passed questions to the party president"); Mann Ki Baat "almost every month"; White House citation NPR instead of VOA; vague Japan source dropped. Published, no cover.
- Niche #14: [How to Identify a Pure Silk Saree: Silk Mark Label, Zari Checks and Tests That Actually Work](https://www.knewspaper.in/post/how-to-identify-pure-silk-saree) (fashion). Gate 1 FAIL: eri share "64%" was 2010-11 data → "about 80% (2023-24, Ministry of Textiles)"; also softened three unverified details (SMOI premises inspection, test certificate, "Pulwama"). The silkmarkindia.com link was removed (its pages carry injected casino/pharma spam); the site is named but not linked. Gate 2: PASS. Published, no cover.
- Plan #48: [SWOT Analysis Explained: Indian Examples, the TOWS Action Step and Interview Answers](https://www.knewspaper.in/post/swot-analysis) (career). Gate 1 FAIL: FSSAI threshold outdated (₹12 lakh → ₹1.5 crore registration limit from 1 Apr 2026, FSSAI press release 13 Mar 2026); JMH paper misdescribed (it dates SOFT→SWOT to SRI's 1966 seminars); Humphrey "key early clue" unverified. Fixed. Gate 2: PASS with two required clarifications (home bakery needs FSSAI registration from day one; all three examples labelled illustrative), applied. Published, no cover.
- Niche #13 Makar Sankranti 2027 (draft `daily/drafts/makar-sankranti/`): gate 1 FAIL (Kashmir "Shishur" row conflated a separate ceremony) → row removed; gate 2 FAIL (Mercier/Times of India attributions not on Wikipedia) → reattributed to Wikipedia. Not published (two fails); added to `heldDrafts` for a fresh gate next run (time-sensitive: 14–15 Jan 2027). All dates, punya kaal times and DoPT holiday claims passed both gates.
- Owner #5 GEO (knowthecompany.com): not written. knowthecompany.com could not be fetched (WebFetch permission timed out), and the row says skip if it can't be reached. Left out of usedOwner/skippedOwner so the next owner-day run (Sat 21 Nov) retries; the owner wanted it this week.
- Owner #1 Best Sample Papers: fifth gate FAIL. Oswaal Class 9 (5-paper 2027 books, not 10), Oswaal Class 11 (only 2026 editions), "Educart widest range" false (Oswaal sells the same extra subjects plus AI and IT), 4 internal links (max 3). All fixed in the draft. futuretopper.in could not be fetched today, so the Future Topper section was not re-verified. Still not in usedOwner/skippedOwner.
- No trending topics this run (stopped after 3 published + 1 held).
- Recheck of yesterday's 8 articles (2 review agents, local final drafts):
  - block-lost-phone-ceir: fixed. The 24-hour SMS bar on a re-issued SIM is a DoT rule (formal instructions of 27 Sep 2022), not TRAI.
  - ctc-to-in-hand-salary: fixed. With a fixed CTC, the EPF ceiling rise can cut take-home by up to ₹2,400 a month (employee + employer ₹1,200 each), not only ₹1,200.
  - area-of-a-circle, jee-main-vs-jee-advanced, media-control-and-dictatorship, what-is-bodmas, early-symptoms-of-pregnancy, spices-names-in-english-and-hindi: OK (all arithmetic recomputed; dates and rules re-checked).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 403 article pages (400 + 3), redirects 3 changed/3 ok. This also brings in yesterday evening's owner covers.
- All three new slugs added to `pendingImages`. The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: press conferences: Nehru/Rajiv/Rao/Vajpayee details rest on one 2024 Hans India column (attributed in the text); RTI wording from Business Standard/IANS and Logically Facts. Silk: "free confirmatory test" for Silk Mark sarees is from Wikipedia/secondary sources (SMOI's FAQ only says testing is available); Kanchipuram zari figures from a partly garbled GI application scan (match a 2012 FashionUnited report). SWOT: Weihrich 1982 and Hill & Westbrook citation details from Wikipedia's references; live knewspaper.in pages could not be fetched by gate agents, so duplicate checks used slugs.

Image prompts:
- Does a Leader Who Gives No Press Conferences Avoid Accountability? An Opinion: create image for this article topic without any text (symbolic scene, no real person: e.g. an empty podium with many microphones facing rows of empty press chairs; no flags, party symbols or leaders)
- How to Identify a Pure Silk Saree: Silk Mark Label, Zari Checks and Tests That Actually Work: create image for this article topic without any text
- SWOT Analysis Explained: Indian Examples, the TOWS Action Step and Interview Answers: create image for this article topic without any text

### 2026-11-18 (late morning): covers from the owner
The owner sent all three images. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- swot-analysis → c0f544_0c817153a3984fadb3c042a9e3911722~mv2.webp (a clipboard with green/yellow/blue/red quadrant icons, an arrow to a target-and-checklist clipboard, a Mumbai skyline with the Gateway of India). Note: the laptop screen shows real brand logos (Flipkart, Airtel, Tata) and the BSE building; used as sent.
- how-to-identify-pure-silk-saree → c0f544_3182dda478154abf811dcd6aad65db3a~mv2.webp (a magenta silk saree with gold zari, a magnifier, and four insets: a butterfly-logo tag, zari threads, a burn test, a water-drop test; no text). The tag's logo is generic, not the real Silk Mark.
- press-conferences-and-accountability → c0f544_5042b0a13acf40a99b16ff8e9bd811d2~mv2.webp (an empty podium with microphones and cameras, an empty chair, a domed government building, and a faceless male silhouette shadow on a wall). No identifiable person or party symbol; mic flags carry small garbled pseudo-text.
All three removed from `pendingImages` (now empty). The pre-render rebuild is left to the 15:36 run, so the pre-rendered pages show these covers from then.

### 2026-11-18 (afternoon run, 15:36 IST; Wednesday)
Day total before this run: 3 of 10. 4 published (day total 7). Chrome/ChatGPT tools were not available in this cloud run, so no covers; all four slugs added to `pendingImages`. Drafts by separate drafting agents; each gated by a fresh, independent agent (WebSearch/WebFetch only; several WebFetch calls again timed out on permission, agents used other sources). Owner and civics topics are morning-only, so not taken.
- Held draft, niche #13: [Makar Sankranti 2027: Date, Punya Kaal and What It Is Called in Every State](https://www.knewspaper.in/post/makar-sankranti) (fesrival). Fresh gate: PASS (Drik Panchang 9:14 pm / 15 Jan, Delhi punya kaal, DoPT RH list via staffnews.in, Wikipedia regional names). Optional fixes applied: drift sentence reworded, "Sakraat", Wikipedia paraphrase, table source "Drik Panchang (New Delhi)". Removed from `heldDrafts`. Published, no cover.
- Niche #15: [Income-tax Act 2025 Explained: Old Section Numbers vs New (80C, 80D, 24(b), HRA and More)](https://www.knewspaper.in/post/new-income-tax-act-section-mapping) (finance). Gate 1: PASS (CBDT transition FAQs, section 19/22/Schedule III pages on incometaxindia.gov.in, TaxGuru/eztax mappings). Optional fixes: 536-vs-819 cited to CBDT FAQs; TDS consolidation softened; asterisk note reworded; "section 202(2)" → "section 202". Published, no cover.
- Niche #16: [Stamp Duty and Registration Charges in India 2026: State-Wise Table With Women's Concession](https://www.knewspaper.in/post/stamp-duty-and-registration-charges) (real-estate). Gate 1 FAIL: TN first-sale rates (G.O. 131, 1 Dec 2023: 6% below ₹50 lakh, 7% ₹50 lakh–₹3 crore incl. 2% registration) missing; Gurugram example used an average 6% not 7%; Kerala June 2026 budget only proposed a fair-value review; metro cess area incomplete (MMR incl. Thane, Pune, PCMC, Nagpur). All fixed; Haryana rates marked urban. Gate 2: PASS. Published, no cover.
- Plan #51: [Stress Management: WHO's 5 Skills, Daily Habits and When to See a Doctor](https://www.knewspaper.in/post/stress-management) (health-fitness). Gate 1 FAIL: WHO guide does exist in Hindi (44 languages; no Hindi audio); Turkey pilot overstated (124 adults, not powered for between-group difference). Fixed; also "enhanced usual care", "ischaemic heart disease", Western Pacific added, ACT attributed to Self-Help Plus, WHO publication page linked. Gate 2: PASS. Published, no cover.
- Plan #49 Student Resume (draft `daily/drafts/student-resume/`): gate 1 FAIL (stray comma in SIH sentence; "Article assistant intern" is an ICAI articleship term) → fixed; gate 2 FAIL (IMA NCC 'C' seats: Jamia page's "32 per course" is outdated; UPSC CDS (II) 2026 reserves 13 of 100) → fixed. Not published (two fails); added to `heldDrafts` for a fresh gate next run. Live how-to-make-a-resume page couldn't be fetched by gate agents; overlap checked against the local draft.
- No trending topics this run (5 slots used: 4 published + 1 held).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 407 article pages (403 + 4), redirects 4 changed/4 ok. This also brings in the late-morning owner covers.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: stamp duty: Haryana registration slabs from ClearTax/Kotak (secondary); UP 7%/1% base rates via Housing.com; Kerala 8%/2% from Kerala Kaumudi; Karnataka's planned April 2026 guidance-value rise not confirmed either way. Income tax: rows marked * (80CCD, 80DD, 80DDB, 80TTA/TTB, 80U, 89, 54, 54F) from ClearTax/Upstox mappings, not the official section text; 111A/112A/54EC confirmed by one mapping site plus drafter's checks. Stress: Manodarpan number confirmed only from a 2020 PIB release; Tele-MANAS call count is the Feb 2025 figure (newer counts exist in Lok Sabha replies). Makar Sankranti: the DoPT PDF link on cept.gov.in couldn't be opened by the gate (content confirmed via staffnews.in).

Image prompts:
- Makar Sankranti 2027: Date, Punya Kaal and What It Is Called in Every State: create image for this article topic without any text
- Income-tax Act 2025 Explained: Old Section Numbers vs New (80C, 80D, 24(b), HRA and More): create image for this article topic without any text
- Stamp Duty and Registration Charges in India 2026: State-Wise Table With Women's Concession: create image for this article topic without any text
- Stress Management: WHO's 5 Skills, Daily Habits and When to See a Doctor: create image for this article topic without any text

### 2026-11-18 (evening): covers from the owner
The owner sent all four images. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- makar-sankranti → c0f544_59dc4747f43347b08aaed565f38cd9d9~mv2.webp (kites at sunrise, a clay pongal pot, til laddoo and chikki on a brass thali, sugarcane, marigolds, a brass lamp and a temple shikhara; no text).
- new-income-tax-act-section-mapping → c0f544_35d315414d114126b9720221f3d931b0~mv2.webp (a blue and a maroon law book on a balance with an arrow from old to new, piggy bank, coins, a toy house, stethoscope, checklist, calculator; a domed government building and the Indian flag behind). Note: both books carry the Lion Capital (State Emblem of India); calculator keys have small garbled labels. Used as sent.
- stamp-duty-and-registration-charges → c0f544_4891e07ce02e41758a361380e0401395~mv2.webp (a model house, stamp paper with a rubber stamp, coins, scales, a pink house cut-out with a woman's silhouette, a wooden India map, calculator; a domed building and flag behind). Note: the stamp paper carries a State Emblem-style mark; calculator keys garbled. Used as sent.
- stress-management → c0f544_4cce1289687b41a2ae831e953930ddb5~mv2.webp (a woman meditating on a mat on a terrace, a stormy-head icon with an arrow to her, icons for mindfulness, exercise, food, sleep and people, a medical clipboard; only "zZZ" as text).
All four removed from `pendingImages` (now empty). The pre-render rebuild is left to the 19 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-19 (morning run, 09:36 IST; Thursday)
Day total before this run: 0 of 10. 4 published (day total 4). Chrome/ChatGPT tools were not available in this cloud run, so no covers; all four slugs added to `pendingImages` (step 6 skipped). Drafts by separate drafting agents; each gated by a fresh, independent agent (WebSearch/WebFetch only). Several WebFetch calls again timed out on permission, and the second-round gates hit the shared WebSearch limit (200 calls per turn), so some of their checks leaned on the first-round gate's verification (noted below).
- civics.csv had run out: added rows 7–12 (RTI Act, how inflation is measured, Election Commission, Finance Commission, GDP, Fundamental Rights vs DPSP).
- Held draft, plan #49: [Student Resume in India: What to Write When You Have No Work Experience](https://www.knewspaper.in/post/student-resume) (career). Fresh gate: PASS (NPTEL 25/75 split and certificate bands, CDS (II) 2026 13 of 100 IMA NCC seats, SIH 2025 finale 8 Dec 2025, IIT Madras/IIT (BHU) placement rules, Jamia NCC page). Optional fix applied: "among the few online certifications Indian recruiters recognise easily" → "widely recognised". Removed from `heldDrafts`. Published, no cover.
- Civics #7: [RTI Act Explained: What You Can Ask, How to File RTI Online and What to Do If There's No Reply](https://www.knewspaper.in/post/how-to-file-rti-online) (sociology-and-society). Gate 1 FAIL: second-appeal portal is dss.cic.gov.in (not dsscic.nic.in, which is for quarterly returns); "fetches your case by registration number" unverified → removed. Gate 2: PASS (incl. civics check 7: no party or officeholder named; 2019 and DPDP changes each give the government's reason and critics' view). Optional fixes: "February and March 2026" for the Rajya Sabha replies; "(copy charges apart)"; closing internal-link sentence rewritten. Published, no cover.
- Niche #19: [Notice Period Rules in India: Can Your Employer Force You to Serve It, and How Buyout Works](https://www.knewspaper.in/post/notice-period-rules) (career). Gate 1 FAIL: Sanjay Jain order is 1 Nov 2018 (not 2019); salary TDS certificate is Form 130 from tax year 2026-27 (Form 16 for earlier years; the 2017 ITAT ruling was under the old Act). Fixed; also "The Bombay High Court has backed an employer" (one interim ruling, not "courts"), excerpt mentions Form 130. Gate 2: PASS. Optional: GST line reworded to explain, not advise. Published, no cover. Small wording redundancy in the GST paragraph ("applied the circular … It applied the circular to past periods") to tidy at tomorrow's recheck.
- Plan #55: [High Fibre Foods in India: Fibre per 100 g in Dals, Millets, Fruits and Vegetables (ICMR-NIN Data)](https://www.knewspaper.in/post/high-fibre-foods) (health-fitness). Gate 1 FAIL: soluble-fibre ranking wrong (soybean 5.0, linseed 4.3, then rajma/chana; methi only 1.7); ICMR-NIN 2020 does give ~40 g per 2,000 kcal as a safe intake. Fixed; also What India Eats line now "94 g vegetables plus 89 g roots and tubers (2016 survey data)", "most urban Indian adults", My Plate estimate "roughly 40 g or more" (our estimate), "Apple, big". Gate 2: PASS (all 26 IFCT rows re-checked). Published, no cover.
- Niche #17 NEET eligibility (draft `daily/drafts/neet-eligibility/`): gate 1 FAIL (parliamentary panel quote and addressee: Committee on Education, Women, Children, Youth and Sports, 382nd report, recommended the Education Ministry explore limits with the Health Ministry; NMC 2025 confirmation covered NIOS only; 2017 three-attempt cap missing) → fixed; gate 2 FAIL (the NIOS confirmation is an NMC UGMEB public notice of 22 Feb 2025 reported by Medical Dialogues, not a Careers360 RTI report) → fixed. Not published (two fails); added to `heldDrafts` for a fresh gate next run.
- Plan #53 Goal Setting and #54 Plain Text Resume Example skipped without drafting (near-duplicates; see `skippedPlan`).
- No trending topics this run (5 slots used: 4 published + 1 held). Owner topics: not an owner day.
- Recheck of yesterday's 7 articles (2 review agents, local final drafts):
  - stress-management: fixed. Tele-MANAS call count updated (18 lakh by Feb 2025 → "more than 29.8 lakh calls since launch", government reply to Parliament, Dec 2025, via The Week); unverifiable NHS line about blood pressure replaced with the NHS's listed physical symptoms and its advice to see a GP. Republished with update-post-template.js.
  - press-conferences-and-accountability, how-to-identify-pure-silk-saree, swot-analysis, makar-sankranti, new-income-tax-act-section-mapping, stamp-duty-and-registration-charges: OK (arithmetic recomputed; dates, rates and quotes re-checked). Optional notes not applied: Vajpayee "met reporters informally" isn't in the cited column (it says he held press conferences in Lucknow); Gurugram collector rates reportedly revised again for 2026-27.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 411 article pages (407 + 4), redirects 4 changed/4 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: RTI: portal's 3,000-character/1 MB limits come from a user manual on another government site; IB and R&AW as Section 24 examples from the Second Schedule as commonly cited; CIC national application total for 2024-25 not stated (cic.gov.in couldn't be fetched). Notice period: Manappuram judgment date given only as "late 2022"; ITAT case not named; buyout tax treatment of a new employer's reimbursement is general principle ("generally"). High fibre: ICMR-NIN 2020 40 g/2,000 kcal figure confirmed via Down To Earth's report, not the NIN document itself; My Plate fibre total is our own estimate (labelled).

Image prompts:
- Student Resume in India: What to Write When You Have No Work Experience: create image for this article topic without any text
- RTI Act Explained: What You Can Ask, How to File RTI Online and What to Do If There's No Reply: create image for this article topic without any text (symbolic scene, no real person: e.g. a stack of government files with a magnifying glass and an envelope; no flags, party symbols or leaders)
- Notice Period Rules in India: Can Your Employer Force You to Serve It, and How Buyout Works: create image for this article topic without any text
- High Fibre Foods in India: Fibre per 100 g in Dals, Millets, Fruits and Vegetables (ICMR-NIN Data): create image for this article topic without any text

### 2026-11-19 (morning, after the run): covers from the owner
The owner sent all four images. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- high-fibre-foods → c0f544_29504cefb3344a09b9f87fde670493ee~mv2.webp (wooden bowls of dals, millets, chana and moong, with guava, papaya, apple, bananas, broccoli, oats, chia, flaxseed, carrots, beans, cabbage, cauliflower and spinach; no text).
- notice-period-rules → c0f544_9f2ff46a3b62405bb2bdc2b64f13d84e~mv2.webp (a briefcase, a clipboard contract with a handshake icon and signature, a desk calendar with a pinned date range, circular arrows to a money bag and coins, and scales of justice). Note: the calendar has small garbled numbers; used as sent.
- how-to-file-rti-online → c0f544_5239ac48557a42678f41d8b44191148c~mv2.webp (a laptop with an upload form, a document with an "i" magnifier, files, a magnifying glass, calendar, hourglass, gavel, checklist and scales, a question → laptop → calendar → scales flow, and a domed government building with the Indian flag). No people or party symbols.
- student-resume → c0f544_34c8b5cf202443baaa2282331f4ea245~mv2.webp (a resume with icon sections on a laptop, a graduation cap on books, notebooks, pens and a plant, a campus building behind; only placeholder lines, no text).
All four set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 15:36 run, so the pre-rendered pages show these covers from then.

### 2026-11-19 (afternoon run, 15:36 IST; Thursday)
Day total before this run: 4 of 10. 4 published (day total 8). Chrome/ChatGPT tools were not available in this cloud run, so no covers; all four slugs added to `pendingImages`. Drafts by separate drafting agents; each gated by a fresh, independent agent (WebSearch/WebFetch only). Owner and civics topics are morning-only, so not taken; yesterday's recheck is morning-only.
- Held draft, niche #17: [NEET UG 2027 Eligibility: Age Limit, Number of Attempts, Subjects and Open-School Rules](https://www.knewspaper.in/post/neet-eligibility) (education). Fresh gate 1 FAIL: the sentence saying the three-attempt cap "was dropped in 2017 after the oversight committee opposed" it wasn't supported (Medical Dialogues, 17 Mar 2017 says only the MCI was "likely to withdraw" it; a July 2017 government release still mentions three attempts) → reworded: committee opposed limits in March 2017; cap dropped later and absent from recent NTA bulletins. Gate 2: PASS (age rule, NMC 21 Oct 2021 / 9 Mar 2022, 382nd report of 9 Oct 2026, UGMEB NIOS notice 22 Feb 2025, SC order 27 Feb 2024, GMER 2023, percentiles, CBT from 2027). Unverified "Chapter 8" reference removed. Removed from `heldDrafts`. Published, no cover.
- Niche #20: [Famous Food of Every Indian State and Union Territory: A Complete Table](https://www.knewspaper.in/post/famous-food-of-indian-states) (food). Gate 1 FAIL: "Tea, coffee and spice GIs sit with their commodity boards rather than APEDA" was wrong (APEDA lists many spice GIs; all GIs are registered by the GI Registry) → fixed; "Vivika" → "Vivikam". Gate 2: PASS (every GI cell checked against APEDA state pages; PIB 4 Aug 2026 counts; Kesaria Kalakand via AIR 14 Jun 2026; Andaman GIs via PTI Dec 2024; Darjeeling Tea GI no. 1; all 28 states + 8 UTs present). Published, no cover.
- Plan #56: [Positive Thinking: What the Research Really Shows and How to Practise It](https://www.knewspaper.in/post/positive-thinking) (health-fitness). Gate 1: PASS (Rozanski JAMA Netw Open 2019, Lee PNAS 2019, Malouff & Schutte, Oettingen 2016, Wang 2021 WOOP meta-analysis, Ford JPSP, Mayo Clinic, NHS page, Tele-MANAS). Optional wording fix applied ("judging your own feelings"). Published, no cover.
- Plan #57: [Area of Equilateral Triangle: Formula (√3/4)a², Proofs, Table and Solved Examples](https://www.knewspaper.in/post/area-of-equilateral-triangle) (education). Gate 1: PASS (all arithmetic recomputed; Ganita Manjari Class 9 Part I Ch 6 and old Ch 10 Heron's Formula signal-board question confirmed). Published, no cover.
- Niche #18 SIMs on my Aadhaar (draft `daily/drafts/sim-on-aadhaar/`): gate 1 FAIL (9/6 limit origin is 2012 instructions restated in the 7 Dec 2021 letter; photo screening from 23/24 Aug 2026 is d+1 post-facto, not "refused") → fixed; gate 2 FAIL ("most recently taken numbers are cut" unverified) → replaced. Not published (two fails); added to `heldDrafts` for a fresh gate next run.
- No trending topics this run (5 slots used: 4 published + 1 held).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 415 article pages (411 + 4), redirects 4 changed/4 ok. This also brings in this morning's owner covers.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: NEET: the 50/40/45 percentiles were confirmed via Careers360, not the bulletin text; "private candidates not barred" is from the absence of a bar, not an explicit NTA statement. State foods: dish/staple/sweet choices are mainstream food knowledge, spot-checked rather than each sourced; "India has no official national dish" is general knowledge; some APEDA entries show expired validity dates (likely renewed). Positive thinking: Malouff & Schutte and Ford checked via BPS Research Digest and Greater Good summaries (originals blocked); 1-800-891-4416 confirmed via secondary pages. Equilateral triangle: Ganita Manjari Chapter 6 content confirmed via Teachoo/Extramarks (ncert.nic.in not fetchable).

Image prompts:
- NEET UG 2027 Eligibility: Age Limit, Number of Attempts, Subjects and Open-School Rules: create image for this article topic without any text
- Famous Food of Every Indian State and Union Territory: A Complete Table: create image for this article topic without any text
- Positive Thinking: What the Research Really Shows and How to Practise It: create image for this article topic without any text
- Area of Equilateral Triangle: Formula (√3/4)a², Proofs, Table and Solved Examples: create image for this article topic without any text

### 2026-11-19 (afternoon, after the run): covers from the owner
The owner sent all four images. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- area-of-equilateral-triangle → c0f544_a3ed252a057f4f338c2e283fcfc12ed6~mv2.webp (a spiral notepad with a yellow equilateral triangle showing its dashed altitude, right-angle mark and equal-side ticks; compass, set square, calculator, books, plant and pen holder). Note: calculator keys carry small garbled labels; used as sent.
- positive-thinking → c0f544_48de3458098d496881d7b6ce4af2a6c5~mv2.webp (a smiling cartoon brain on a wooden block with icons for goals, exercise, meditation, sleep and people; checklist notebook, smiley ball, hourglass, mug). Only "zZZ" as text.
- famous-food-of-indian-states → c0f544_c0753a950b6440bea005a15a405ab0f6~mv2.webp (a gold cut-out map of India with state lines, surrounded by a thali, dosa, vada pav, litti, fish curry, momos, dhokla, idli, chole bhature, biryani, jalebi and more). Note: the map is stylised; its northern boundary should be checked against India's official map before the image is used anywhere else.
- neet-eligibility → c0f544_1b4999efd24940608d2f3cfe7b6cf7f1~mv2.webp (stethoscope on books, anatomy torso and heart models, a checklist clipboard, calendar with a red pin, hourglass, alarm clock, notebook, a white coat with a caduceus). Note: the calendar has small garbled text; used as sent.
All four set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 20 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-19 (evening): owner requests in chat
- Guest post: Riddhi Pithadiya's "IPO GMP Guide" (submitted 17 Nov; owner added her ₹499 single plan today) published by triggering the guest-posts workflow → https://www.knewspaper.in/post/ipo-gmp-guide-what-every-investor-must-know-about-gmp. At the owner's request the "Sponsored guest post" note was removed and its links made do-follow; five section headings promoted to H2 so the "In this article" box shows.
- Guest-post rules changed (owner): no sponsored label; at most 3 outside links, the first 2 do-follow and a 3rd no-follow (publisher, Submit article page, terms, editorial-team page updated). No other article carried the sponsored note; ~48 older articles still have rel="sponsored" links (left as they are; owner not asked yet).
- Side ad: sticky 300×600 AdSense unit beside articles on screens ≥1400px (deploy.js + styles.css); checked live, AdSense fills it.
- Owner topic #6 queued: From final season.
- Owner request: [How to Play GTA 6 on PC: What Actually Works Right Now (and What's a Scam)](https://www.knewspaper.in/post/how-to-play-gta-6-on-pc) (gaming). Gate 1 FAIL (unverifiable Forbes quote) → removed; gate 2 FAIL (prices credited to FPJ instead of Digit; Rockstar quote credited to Windows Central) → fixed; gate 3 (fresh agent, at the owner's direct request) PASS. Published, no cover. gta-6-pc-requirements corrected (Xbox One via Xbox Cloud Gaming; cloud not on PC) and linked to the new article. Day total 9.

Image prompt:
- How to Play GTA 6 on PC: What Actually Works Right Now (and What's a Scam): create image for this article topic without any text
- Cover from the owner: how-to-play-gta-6-on-pc → c0f544_88b17813c0064f59a4993ad5351c19a8~mv2.webp (gaming desk with PC, monitor showing a Miami-style sunset with palms and a sports car, controller, keyboard, headset, and a laptop showing a green tick and red cross; no text). Pre-render picks it up at the next rebuild.

### 2026-11-20 (afternoon run, 15:36 IST; Friday)
No morning-run entry or commit exists for 20 Nov, so the morning run appears not to have run (or not pushed): today's civics article, owner topics and the recheck of 19 Nov articles were not done (morning-only tasks; left for the 21 Nov morning run). Day total before this run: 0. 4 published (day total 4). Chrome/ChatGPT tools were not available in this cloud run, so no covers; all four slugs added to `pendingImages`. Drafts by separate drafting agents; each gated by a fresh, independent agent (WebSearch/WebFetch only).
- Held draft, niche #18: [How Many SIMs Are on My Aadhaar? Check on Sanchar Saathi and Report Ones You Don't Use](https://www.knewspaper.in/post/sims-on-my-aadhaar) (technology). Fresh gate: PASS (DoT circular 17 Aug 2026 checked in the PDF; 2012/2021 instructions; Lok Sabha 7 Aug 2024 figures; Telecom Act s.42 and Third Schedule; NewsOnAir 4 crore). Removed from `heldDrafts`. Published, no cover.
- Niche #22: [Hindu Calendar Months: Names, English Equivalents and Amanta vs Purnimanta Explained](https://www.knewspaper.in/post/hindu-calendar-months) (devotional). Gate 1 FAIL (2031 Adhik month is Bhadrapada, not Shravana) → fixed; tithi wording and "Amavasya of 8 December" tightened. Gate 2: PASS (Drik state lists, Diwali 2025–28, Kartika dates, Saka facts via Know India, IMD Rashtriya Panchang, Adhik Jyeshtha 2026, Adhik Chaitra 2029). Published, no cover.
- Plan #58: [8 Great Speeches in History, Indian and World, and What Made Each One Work](https://www.knewspaper.in/post/great-speeches) (career). Gate 1 FAIL (Churchill timings credited to "UK National Archives"; source is Richard Toye on the UK government history blog) → fixed; "turns 77" line made evergreen. Gate 2: PASS (every quote checked word-for-word against Belur Math, PIB Quit India archive, Constituent Assembly Debates 14 Aug 1947 and 25 Nov 1949, LOC, Britannica, Nelson Mandela Foundation/UN). Optional fixes applied ("mantra" lower-case; "I have a dream" count removed). Published, no cover.
- Plan #59: [How to Write an Interview Thank-You Email: Templates for Indian Job Seekers](https://www.knewspaper.in/post/thank-you-email-after-interview) (career). Gate 1 FAIL (Oxford label is "Indian English, rather formal", not "especially Indian English") → fixed; IIT Madras rule described precisely; note added to the HR-round template to repeat only CTC figures already shared. Gate 2: PASS (NIT Sikkim rules clauses, IIT Madras recruiters' guide, SHRM, Robert Half, Naukri, Oxford). Blank ">" lines removed from templates (they would publish as empty quote blocks). Published, no cover.
- Niche #21 Inner Line Permit (draft `daily/drafts/inner-line-permit/`): gate 1 FAIL (Arunachal group size is at least 4; Dimapur "online-only" unsupported; Sikkim QR permits only proposed) → fixed, Ladakh fees hedged; gate 2 FAIL (missing the Nagaland PAP waiver for foreigners 26 Nov–15 Dec every year per a 16 Nov 2026 notification reported by UNI; MHA-approval nationalities are Afghanistan, China, Pakistan (+ Pakistani origin); Sikkim Jan 2026 change was the end of paper PAP/RAPs; comma splice) → all fixed. Not published (two fails); added to `heldDrafts` for a fresh gate next run (time-sensitive: Hornbill season from 26 Nov).
- No trending topics this run (5 slots used: 4 published + 1 held).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 421 article pages (417 + 4), redirects 5 changed/5 ok. This also brings in the owner's covers from 19 Nov evening.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: SIM: Sanchar Saathi menu labels ("Citizen Centric Services") confirmed only via secondary sources (portal not fetchable). Hindu months: Telangana grouped with amanta via the Telugu panchang (Drik lists only Andhra Pradesh); Bengali month names and festival pairings are standard knowledge, gate-checked rather than each sourced; Dekho Panchang says Adhik Shravana for 2031 while Drik and Patrika say Bhadrapada (article uses Bhadrapada). Great speeches: Ambedkar quotes checked against the eparlib PDF by the gate, not by the drafter. Thank-you email: phrase replacements and the consultancy advice are advice, not sourced rules.

Image prompts:
- How Many SIMs Are on My Aadhaar? Check on Sanchar Saathi and Report Ones You Don't Use: create image for this article topic without any text
- Hindu Calendar Months: Names, English Equivalents and Amanta vs Purnimanta Explained: create image for this article topic without any text
- 8 Great Speeches in History, Indian and World, and What Made Each One Work: create image for this article topic without any text
- How to Write an Interview Thank-You Email: Templates for Indian Job Seekers: create image for this article topic without any text

### 2026-11-21 (morning run, 09:36 IST; Saturday: owner-topic day)
Day total before this run: 0 of 10. 3 published (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers for today's three (added to `pendingImages`). The rebuild below also put the owner's ten covers (set earlier today) into the pre-rendered pages. Drafts by separate drafting agents; each gated by a fresh, independent agent (WebSearch/WebFetch only). Stopped at 3 published rather than start niche/plan/trending drafts (left to the 15:36 run).
- Owner #1: [Best Sample Papers for Every Class: Class 9 to 12 Board Exams (2027)](https://www.knewspaper.in/post/best-sample-papers) (education). Gate 1 (sixth overall) FAIL on one point: "Class 12 books label each paper Easy, Medium or Hard" (Physical Education and Computer Science use Easy/Moderate/Difficult) → "Class 12 books are also grouped from easy to hard". Also applied: Careers360 wording ("SQPs follow the same paper pattern"), free papers are on one Class 10 page, Class 10 picks merged (Future Topper's free papers include Hindi A and Maths Basic). Gate 2: PASS (all Future Topper claims read on futuretopper.in; CBSE date sheet, SQPs 21 Sep 2026, CISCE 16 Oct 2026, Oswaal and Arihant prices). Published, no cover.
- Owner #6: [From Season 5 (Final Season): Release Date Status, Where to Watch in India and What We Know](https://www.knewspaper.in/post/from-last-season) (entertainment). Gate 1: PASS (renewal 15 Apr 2026 as "fifth and final season", EP statement via TVLine, filming from 6 Jul in Halifax, wrap expected 27/28 Nov, no date/cast/episode count announced, Prime Video India Monday drops, Netflix India listing 24 Nov via What's on Netflix, finale recap). Netflix table row relabelled. Published, no cover.
- Civics #8: [How Is Inflation Measured in India? CPI and WPI Explained With the New Base Year](https://www.knewspaper.in/post/how-is-inflation-measured-in-india) (finance). Gate 1: PASS on all 7 checks (MoSPI technical note 12 Feb 2026: base 2024, 358 items, 12 division weights; WPI 2022-23 base via PIB 15 Jun 2026; October 2026 CPI release 12 Nov: 6.09%, rural 6.63%, urban 5.41%, CFPI 8.94%, indices 110.05/103.74/109.49; WPI 12.29%, fuel 32.84%; target renewed 25 Mar 2026 for Apr 2026–Mar 2031; every calculation recomputed). Optional fixes applied: "legally mandated to target", "aims to revise the base about every five years", "large states and UTs"; title in title case. No party or officeholder named. Published, no cover.
- Held draft niche #21 Inner Line Permit: fresh gate 1 FAIL (one duplicated sentence on applying in person; all facts PASS) → fixed; gate 2 FAIL (Nagaland PAP waiver, the Afghanistan/China/Pakistan MHA rule and the Dec 2024 PAP reimposition each repeated; all facts PASS again) → fixed in the draft. Failed twice in this run, so per the held-drafts rule it is dropped from `heldDrafts` and not published. Both fails were on repetition only; the fixed draft is in `daily/drafts/inner-line-permit/` if the owner wants it published (time-sensitive: Nagaland PAP waiver for foreigners 26 Nov–15 Dec).
- Owner #5 GEO (knowthecompany.com): not written. The drafting agent's WebFetch of knowthecompany.com timed out on permission (unattended run), and the row says skip if it can't be reached. Left out of usedOwner/skippedOwner; next owner day is Sun 22 Nov. Owner #4 (create a website with AI) not taken this run (owner #5/#6 prioritised for their timing).
- Recheck of yesterday's (20 Nov) 4 articles and of the 19 Nov articles whose recheck was missed (8 of them; how-to-play-gta-6-on-pc not rechecked as it had three gates on 19 Nov), 3 review agents: all OK, no fixes needed. One note: sims-on-my-aadhaar links India Code at .../20101/1/a2023-44.pdf; the reviewer could not open it but could open .../20101/1/A202344.pdf. Not changed: the update script refuses to drop an existing external link, and the old link was not shown to be broken. Owner may want to click it.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 424 article pages (421 + 3), redirects 3 changed/3 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: Sample papers: Educart prices (₹404, ₹1,526, ₹189–299, ₹224), Arihant's ₹255 single-book price and Oswaal Class 9/11 editions could not be re-verified today (pages blocked); they passed earlier gates. From: the Season 5 wrap rests on cast social posts (ShowSnob), the Netflix India date on What's on Netflix listings only. Inflation: the 25 Mar 2026 target notification date is from news reports, not the gazette; the 6.08% vs 6.09% rounding explanation is ours.

Image prompts:
- Best Sample Papers for Every Class: Class 9 to 12 Board Exams (2027): create image for this article topic without any text
- From Season 5 (Final Season): Release Date Status, Where to Watch in India and What We Know: create image for this article topic without any text
- How Is Inflation Measured in India? CPI and WPI Explained With the New Base Year: create image for this article topic without any text (symbolic scene, no real person: e.g. a shopping basket of vegetables, a rupee coin and a rising line chart)

### 2026-11-21 (afternoon run, 15:36 IST; Saturday)
Day total before this run: 3 of 10. 3 published (day total 6). Chrome/ChatGPT tools were not available in this cloud run, so no covers; all three slugs added to `pendingImages`. Five drafts by separate drafting agents (2 niche, 2 plan, 1 trending); each gated by a fresh, independent agent (WebSearch/WebFetch only). Owner topics are morning-only, so none this run.
- Niche #23: [Types of Sarees in India by State: Weaves, GI Tags and How to Recognise Each](https://www.knewspaper.in/post/types-of-sarees) (fashion). Gate 1: PASS (all 28 table rows checked against the IP India GI registry PDF for name, state and year; PIB National Handloom Day 2026 note: 106 handloom GIs, 29,402 Handloom Mark registrations to 30 Jun 2026, 35.22 lakh workers, >72% women). Optional fixes applied: state-count FAQ completed (Odisha, then AP, Karnataka, Jharkhand ~4 each); Kovai Kora described as a cotton–silk blend. Published, no cover.
- Plan #60: [HIV and AIDS: Symptoms by Stage, How It Spreads, and Free Testing and Treatment in India](https://www.knewspaper.in/post/hiv-aids-symptoms-causes) (health-fitness). Gate 1: PASS (PIB World AIDS Day 2025 backgrounder for prevalence/new infections/deaths and 18 lakh on ART; Lok Sabha AU2555 for 725 ART centres and free viral load; NACO 1097; WHO window period and U=U; NHS PEP 72 h; Act 2017 sections 3, 5, 8, 37). Optional fixes applied ("some people have no symptoms", "with narrow exceptions" on consent, WHO/NHS everyday-contact line reworded). Published, no cover.
- Niche #24: [How to Calculate HRA Exemption: Formula, 3 Worked Examples and Rent Receipt Rules](https://www.knewspaper.in/post/hra-exemption-calculation) (finance). Gate 1 FAIL ("Two things changed" named only one; new regime denies only certain Schedule III items, not all) → fixed; also cited Rule 205 directly and added section 134 (ex-80GG). Gate 2: PASS (Rule 279 eight 50% cities, Schedule III No. 11, Rule 205/Form 124 PAN above ₹1 lakh and relationship, s.202(2), s.134, s.393 TDS on rent; all three examples recomputed). Gurugram/Noida line softened to "generally read as". Published, no cover.
- Plan #61 Borderline personality disorder (draft `daily/drafts/bpd/`): gate 1 FAIL (NICE DBT recommendation overstated) → fixed; gate 2 FAIL (only because the gate was asked to require NICE CG78's exact wording; two paraphrases) → both replaced with verbatim NICE quotes. All other facts passed twice. Not published (two fails); added to `heldDrafts` for a fresh gate next run.
- Trending: CAT 2026 exam day guidelines (draft `daily/drafts/cat-exam-day/`; exam on Sun 29 Nov). Gate 1 FAIL (gate-closing times stated as fact and credited to outlets that don't give them; one unsourced admit-card claim) → hedged/removed; gate 2 FAIL (reporting times, ID list, 22 IIMs and the mock structure credited to Careers360 when only coaching sites support them; PwD timing unattributed) → all re-attributed and hedged ("check your admit card"). iimcat.ac.in could not be fetched by any agent. Not published (two fails); added to `heldDrafts`, time-sensitive (drop if not published by 28 Nov).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 427 article pages (424 + 3), redirects 3 changed/3 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: Sarees: "around 50" saree GIs and the per-state counts are our own counts from the registry list; years are the registry's financial-year headings. HIV: the 25.61 lakh (2024) figure is from news reports of the India HIV Estimation 2025 report (Medical Dialogues, Deccan Herald), not the report itself; the ART centre count (700+) is from June 2023. HRA: the 2% TDS-on-rent detail and "s.202 replaced 115BAC" rest on Taxmann; the drafter could not open ClearTax's calculator page (inspiredBy).

Image prompts:
- Types of Sarees in India by State: Weaves, GI Tags and How to Recognise Each: create image for this article topic without any text
- HIV and AIDS: Symptoms by Stage, How It Spreads, and Free Testing and Treatment in India: create image for this article topic without any text
- How to Calculate HRA Exemption: Formula, 3 Worked Examples and Rent Receipt Rules: create image for this article topic without any text

### 2026-11-22 (early, after the 21 Nov afternoon run): covers from the owner
The owner sent ten images in chat. Converted to WebP (1670×942, q80; saved in `daily/images/`), imported into Wix Media from the repo's raw URL, and set as covers:
- sims-on-my-aadhaar → c0f544_20f7f5df3a71441bb2a83ec066c5ae04~mv2.webp (laptop listing three SIM cards, two ticked and one crossed, an Aadhaar-style card and a magnifying glass). Note: the card carries small garbled text and an emblem-like mark; used as sent.
- hindu-calendar-months → c0f544_be0174fb3f1641cdb6aeac198c771166~mv2.webp (a scroll with a 12-segment seasonal wheel around a kalash, an open book showing new and full moon, a diya and a temple at dusk).
- great-speeches → c0f544_33db03592b5f423ca32c09d443f59db7~mv2.webp (an empty podium with two microphones before a collage of India Gate, Red Fort, a memorial, Parliament House and the UN building; globe and books). Note: the memorial frieze has garbled lettering.
- thank-you-email-after-interview → c0f544_5e6aae8420d6417ebc684d9e0ae8690a~mv2.webp (laptop with an email compose window, an interview-room inset and a sent-envelope tick).
- best-sample-papers → c0f544_e6b41fa33a924a559aec972105f3d654~mv2.webp (a clipped stack of question papers, textbooks and a laptop with a checklist). Note: small garbled text on the top sheet.
- from-last-season → c0f544_4e4b6f538cad48d5afbc103c5da3a7a6~mv2.webp (TV showing a fog-bound old house and water tower, popcorn, remote and a tablet with a play button).
- how-is-inflation-measured-in-india → c0f544_6fe7771cae4143bea80794ad8efb07a2~mv2.webp (a grocery basket, rising red arrow, coin stacks, chart and factory clipboards before a domed government building with the flag; no person).
- types-of-sarees → c0f544_77cc1c76631846538b76228b5ce18f12~mv2.webp (a stack of silk sarees, a handloom, cotton bolls and a patchwork map of India). Note: the map is stylised; its northern boundary should be checked against India's official map before the image is used anywhere else.
- hiv-aids-symptoms-causes → c0f544_bec1c80664654372b287ef7318b1f46b~mv2.webp (red ribbon, a rapid test kit, blood tubes, condoms, a shield over a virus, stethoscope and a hospital).
- hra-exemption-calculation → c0f544_5cf8cd38b0b04368aa4094dddb8fe66d~mv2.webp (a model house, calculator, coins, a clipboard form and a laptop showing calculator + rent receipt → tick). Note: calculator keys have small garbled labels.
All ten set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 22 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-22 (morning run, 09:36 IST; Sunday: owner-topic day)
Day total before this run: 0 of 10. 3 published (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers for today's three (added to `pendingImages`). The rebuild below also put the owner's ten covers (set earlier today) into the pre-rendered pages. Drafts by separate drafting agents; each gated by a fresh, independent agent (WebSearch/WebFetch only). WebFetch of knewspaper.in and knowthecompany.com was blocked for every agent this run (permission prompt timed out in the unattended session).
- Held trending: [CAT 2026 Exam Day Guidelines: Slot Timings, Reporting Time, What to Carry and Rules](https://www.knewspaper.in/post/cat-exam-day-guidelines) (education). Fresh gate 1 FAIL (face recognition is an experiment at centres, not "some centres", and no one is refused entry; result date: the CAT 2026 bulletin says results by first week of January 2027; repeated sourcing caveats) → fixed (and jammers credited to Careers360). Gate 2: PASS (bulletin via careerpower.in mirror: 29 Nov, 170 cities, 22 IIMs, results by first week of Jan; slots; admit card 4→6 Nov; mock 68 Qs 24/22/22; marking; ID list; correction window 5–6 Oct). Published, no cover.
- Held plan #61: [Borderline Personality Disorder: Symptoms, Causes, BPD vs Bipolar and Getting Help in India](https://www.knewspaper.in/post/borderline-personality-disorder) (health-fitness). Fresh gate: PASS (NIMH, NHS symptoms/overview/treatment, NICE CG78 quotes verbatim, ICD-11 6D11.5, MHCA s.18, Tele-MANAS via PIB). Optional fix applied: "genetic, environmental and social factors" (dropped "physical"). Published, no cover.
- Owner #4: [How to Create a Website With AI: Tools and Steps for Beginners in India](https://www.knewspaper.in/post/how-to-create-a-website-with-ai) (technology). Gate 1 FAIL (DPDP duties described as already applying: they apply from about 13 May 2027 after the 18-month phase-in; Hostinger has a 14-day free trial) → fixed. Gate 2: PASS (all tool pages, registry.in FAQs, Google gen-AI guidance, PIB DPDP note). Optional: Hostinger ₹139 marked as the 22 Nov sale price; "the only one we saw listing rupee prices"; Framer added to free plans. Published, no cover.
- Owner #5 GEO: not written again. knowthecompany.com could not be fetched (permission timeout), and the row says skip if it can't be reached. Left out of usedOwner/skippedOwner. The owner wanted it in the week of 16 Nov, which ends today; the owner may need to approve WebFetch for knowthecompany.com or say how to proceed.
- Civics #9 Election Commission of India (draft `daily/drafts/eci/`): gate 1 FAIL (Delhi SIR: the Form 8 point was a bench suggestion on 28 Oct, and on 19 Nov the court only listed a review for 2 Dec) → fixed; gate 2 FAIL (2023 Act in force from 2 January 2024, not 29 December 2023) → fixed. Everything else passed twice, and check 7 (no party named, fair) passed both times. Not published (two fails); added to `heldDrafts` for the afternoon run. Not yet added to usedCivics.
- Recheck of yesterday's (21 Nov) 6 articles, 2 review agents: the live pages could not be fetched, so they checked the published source files in `daily/drafts/`. Sample papers, From, sarees, HIV and HRA: OK (From: still no Season 5 date; Netflix India listing is 24 Nov, so "listed to arrive" goes stale after 24 Nov). Inflation: the reviewer says MoSPI's 1,407 urban markets already include the 12 online markets (PIB PRID 2227012), so "1,407 urban markets ... and 12 online markets" double-counts; suggested "1,395 urban markets". I could not confirm this independently in two searches, so it is NOT fixed yet: afternoon run, verify on PIB 2227012 and fix with the update script. The reviewer also got an unrelated page from the article's PIB WPI link (PRID 2272872) twice; may be a fetch glitch, owner may want to click it.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 430 article pages (427 + 3), redirects 3 changed/3 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: CAT reporting/gate-closing times, ID list and mock structure come from coaching sites (hedged "check your admit card"); iimcat.ac.in could not be fetched. Website-AI: tool prices change often (Hostinger's is a Black Friday sale price). BPD: the NHS treatment URL linked in the article could not be fetched by the gate (its mirror under /mental-health/ was used).

Image prompts:
- CAT 2026 Exam Day Guidelines: Slot Timings, Reporting Time, What to Carry and Rules: create image for this article topic without any text
- Borderline Personality Disorder: Symptoms, Causes, BPD vs Bipolar and Getting Help in India: create image for this article topic without any text
- How to Create a Website With AI: Tools and Steps for Beginners in India: create image for this article topic without any text

### 2026-11-22 (after the morning run): covers from the owner
The owner sent three images in chat. They were converted to WebP (1670×942, q80), saved in `daily/images/`, imported into Wix Media from the repo's raw URL, and set as covers:
- cat-exam-day-guidelines → c0f544_e469b295e7d946a58ece487b668ccb27~mv2.webp. The image shows a desk with an admit card, ID card, wall clock, transparent bottle and checklist, a "no phone/watch" sign, and a metal detector at an exam hall. It has no text.
- borderline-personality-disorder → c0f544_59c58b88d45e4e92a1e68ee71c4b266a~mv2.webp. The image is a collage of one woman in shifting moods (storm to sunshine), with a glowing head-and-brain held by hands.
- how-to-create-a-website-with-ai → c0f544_92784ad8ed0f4ff5b366dafbdd1a4010~mv2.webp. The image shows a laptop with an AI chip linked by an arrow to a website layout, and India Gate through the window.
All three were set to cover true in `state.published` and removed from `pendingImages`. The pre-render rebuild is left to the 22 Nov afternoon run, so the pre-rendered pages show these covers from then.

### 2026-11-22 (late morning): owner's article published (Godrej Elanor)
The owner sent a .docx and asked for it to be published. It is now live as [Why Infrastructure Development Plays an Important Role in Residential Property Demand](https://www.knewspaper.in/post/infrastructure-development-residential-property-demand) (Real Estate, Knewspaper Editorial Team).
- **Text:** kept as sent, the same as the allinsightz real-estate moves. The bold section titles became H2s, so the "In this article" box shows. The project-information block was split into three lines.
- **Not applied:** the daily-article gate, the FAQ section and the "no In conclusion" rule (this is owner-supplied content).
- **Links:** 4 to godrejelanor.com, all bold and opening in a new tab. Under the owner's 19 Nov guest-post rule, the first 2 are do-follow and the other 2 are nofollow. The phone number is kept.
- **SEO:** seoTitle "Infrastructure and Residential Property Demand in Pune"; the excerpt and SEO description were written for it.
- **Cover:** none. The image prompt is "Why Infrastructure Development Plays an Important Role in Residential Property Demand: create image for this article topic without any text".
- **Tracking:** not added to `state.published`, so the daily recheck leaves it alone. The source markdown is in `daily/drafts/godrej-elanor/`.
- **Closest existing article:** how-infrastructure-development-can-influence-plot-values, which covers plots rather than flats and has no Pune focus.
- **Pre-render rebuild:** left to the 22 Nov afternoon run.
- **Cover added later:** the owner sent the image. infrastructure-development-residential-property-demand → c0f544_cd3e8c61782f42b993e8c052bbd287b0~mv2.webp. The image shows golden-hour apartment towers with a pool garden, an elevated metro line and station, a highway and a crane on a building under construction. It has no text. It is saved as WebP in `daily/images/`.

### 2026-11-22 (afternoon run, 15:36 IST; Sunday)
Day total before this run: 3 of 10. 3 published (day total 6). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all three added to `pendingImages`). Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only).
- Held civics #9 Election Commission of India (`daily/drafts/eci/`): gate 1 FAIL (Bihar "47 lakh removed" is the net fall; Constitution Bench status out of date: a five-judge bench has been formed) -> fixed; gate 2 FAIL (65 lakh deleted + 21 lakh added doesn't give 7.42 crore: PIB says ~69 lakh removed in all, 21.5 lakh added; President/VP election disputes go to the Supreme Court, not the High Court) -> fixed in the draft. Check 7 (no party named, fair) passed both times. Dropped from `heldDrafts` under the two-fails rule and recorded in `skippedCivics`; the corrected draft is kept, so the owner can ask for one more gate.
- Plan #62: [Area of a Rectangle: Formula, sq ft to sq m, Tiles and Path Problems](https://www.knewspaper.in/post/area-of-a-rectangle) (education). Gate: PASS (all six examples recomputed; NOAA foot definition; NCERT Ganita Prakash chapters via Teachoo). Minor fixes applied: tile count for 11 × 9 ft now says 30 is a safe maximum and ~25 with offcuts; fencing/flooring pricing line reworded. Published, no cover.
- Plan #63: [Eisenhower Matrix Explained: Urgent vs Important, Its Real Origin and Indian Examples](https://www.knewspaper.in/post/eisenhower-matrix) (career). Gate: PASS (Quote Investigator: 19 Aug 1954, World Council of Churches at Northwestern, unnamed "former college president"; Zhu, Yang & Hsee, JCR 45(3) 2018). Minor wording softened ("no record that he drew a four-box matrix"; Covey's Time Management Matrix named). Published, no cover.
- Niche #26: [APAAR ID: What It Is, Is It Mandatory and How to Create One via DigiLocker](https://www.knewspaper.in/post/apaar-id) (education). Gate 1 FAIL (said CBSE requires APAAR for 2026-27; the Sept 2026 LOC circular for the 2027 boards says it is optional; SC order of 20 July 2026 described as letting the scheme continue, but it disposed of the petition with directions without ruling on validity; second-hand MoE FAQ source; dated NTA note) -> fixed. Gate 2: PASS (SC order PDF, PIB factsheet, apaar.education.gov.in, CBSE 2025 relaxation). Minor fixes: "minutes reported in February 2026"; Lok Sabha reply dated July 2025 and framed as UDISE+ Aadhaar validation. Published, no cover.
- Niche #25 Occupancy Certificate vs Completion Certificate (`daily/drafts/oc-vs-cc/`): gate 1 FAIL (an unsourced MahaRERA partial-OC claim; 3,699 projects were lapsed ones) -> fixed; gate 2 FAIL (Karnataka: missing the June 2026 one-time power-connection relaxation for homes up to 2,400 sq ft, closed 6 July 2026) -> fixed after the gate. Not published (two fails); added to `heldDrafts` for the next run.
- No trending topic this run: the run stopped at 3 published plus the held draft, to keep within time.
- Inflation (21 Nov) 1,407 vs 1,395 urban markets: still not confirmed (search results didn't show the PIB text; WebFetch not available to the main run). Not changed. The next morning run should check PIB PRID 2227012 directly.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 434 article pages (431 + 3), redirects 4 changed/4 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: APAAR: the CBSE LOC circular PDF itself could not be fetched by either gate; "optional" rests on PW, Krama and Free Press Journal reports. Rectangle: NCERT chapter names rest on Teachoo/Careers360, not the NCERT PDFs. Eisenhower: the quote wording rests on Quote Investigator (the American Presidency Project transcript was not opened).

Image prompts:
- Area of a Rectangle: Formula, sq ft to sq m, Tiles and Path Problems: create image for this article topic without any text
- Eisenhower Matrix Explained: Urgent vs Important, Its Real Origin and Indian Examples: create image for this article topic without any text
- APAAR ID: What It Is, Is It Mandatory and How to Create One via DigiLocker: create image for this article topic without any text

### 2026-11-22 (evening): covers from the owner for the afternoon articles
The owner sent three images in chat. They were converted to WebP (1670×942, q80), saved in `daily/images/`, imported into Wix Media from the repo's raw URL, and set as covers:
- apaar-id → c0f544_b099b51133a4434aadb3cdb73daa61d6~mv2.webp. A laptop shows a student ID card (graduation cap, avatar, QR code) with an arrow to a locked cloud folder; a globe, books and the Indian flag are in the background. It has no text.
- eisenhower-matrix → c0f544_56e5353ec5e84b2898f9c7ece8483dd8~mv2.webp. A whiteboard shows a four-box grid with an alarm light, a target, a checklist and a bin, on a desk with coffee. It has no text.
- area-of-a-rectangle → c0f544_f79eb7f0ea0541df92a51f0e7ab1842a~mv2.webp. A notebook shows a gridded rectangle with dimension arrows, a tiled floor and a paved path around a lawn, next to a calculator, a tape measure and a set square. Note: the calculator keys and ruler markings are slightly garbled.
All three were set to cover true in `state.published` and removed from `pendingImages` (now empty). Owner topics 7 and 8 (US visa application, US visa interview questions) were added to `owner-topics.csv`. The pre-render rebuild is left to the 23 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-23 (morning run, 09:36 IST; Monday)
Day total before this run: 0 of 10. 4 published (day total 4). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all four added to `pendingImages`; step 6 not possible). Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Monday is not an owner-topic day.
- Held niche #25: [Occupancy Certificate vs Completion Certificate: Why They Matter and How to Check Them](https://www.knewspaper.in/post/occupancy-certificate-vs-completion-certificate) (real-estate). Fresh gate 1 FAIL (Karnataka's small-home OC exemption is no longer limited to Greater Bengaluru: extended to other ULBs, Deccan Herald 26 Oct 2025, and gram panchayat areas) -> fixed in the text and FAQ. Gate 2: PASS (RERA sections, three SC rulings, Delhi UBBL, Karnataka 22 June 2026 power relief, MahaRERA 3,699 lapsed projects). Optional: Samruddhi wording "could not get regular water and power connections". Published, no cover.
- Niche #28: [Full and Final Settlement: The 2-Day Rule, What's Included and What to Do If It's Delayed](https://www.knewspaper.in/post/full-and-final-settlement) (career). Gate 1: PASS (Code on Wages s.17(2), 18, 45, 51, 54 via India Code; labour codes from 21 Nov 2025 via PIB; OSH s.32(1)(vi); SS Code s.56; EPF Scheme 2026; all arithmetic recomputed). Optional fixes applied: EPF Scheme "from July 2026" (sources differ on 29 June vs 1 July); "assuming she counts as a worker"; notice shortfall "if her contract allows it"; "6 years 5 months". Published, no cover.
- Niche #27: [How to Stop Spam Calls and SMS in India: TRAI DND, 1909 and Chakshu Explained](https://www.knewspaper.in/post/stop-spam-calls) (technology). Gate 1 FAIL (the 2026 appeal mechanism is in the 90-day phase, so it starts in December 2026, not now) -> fixed. Gate 2: PASS with one required fix applied (MyJio DND path: profile icon > Settings > Service settings > Do Not Disturb, per jio.com). Optional applied: "may be rejected"; table now "15-day outgoing bar, then one-year disconnection and blacklisting". Published, no cover.
- Plan #64: [Declaration in Resume: Meaning, Format and Samples for Indian Job Seekers](https://www.knewspaper.in/post/declaration-in-resume) (career). Not a duplicate: how-to-make-a-resume and student-resume mention it in one line each. Gate 1 FAIL (Avtar Singh summary overstated: suppression can be held only for what the form asked, but other relevant facts may still be weighed) -> fixed. Gate 2: PASS. Optional applied: sample block split, ATS wording softened, Khedkar's Delhi High Court challenge noted. Published, no cover.
- Civics #10 Finance Commission (`daily/drafts/finance-commission/`): gate 1 FAIL (India Forum equity-weight claim misread: the 60% was already the 15th FC's; GST compensation cess end-date contradiction) -> fixed; gate 2 FAIL (the "grand bargain" described one-sidedly; debate section unbalanced; "decide" should be "recommend") -> fixed after gate 2 (debate rewritten as two balanced lists). All FC figures, weights, dates and state shares passed twice; no party named. Not published (two fails); added to `heldDrafts` for the afternoon run. Not yet in usedCivics. The newly added point (Karnataka asked to cap cesses and surcharges at 5% of gross tax revenue) comes from gate 2's sources and needs checking in the next gate.
- No trending topic this run (stopped at 4 plus the held civics draft, to keep within time).
- Recheck of yesterday's (22 Nov) 6 articles, 2 review agents: live pages could not be fetched (permission timeouts), so they checked the published source files. CAT exam day, BPD, website with AI, area of a rectangle, Eisenhower matrix and APAAR ID: all OK, no required fixes. Optional notes not applied: CAT result date rests on reports of the bulletin; BPD under-18 "at least a year" line attributed to NIMH could be attributed to DSM-5; Lovable free-plan publishing may be invite-only; Hostinger ₹139 is a sale price.
- Fix to an earlier article: how-is-inflation-measured-in-india: "1,407 urban markets ... and 12 online markets" double-counted (MoSPI's first CPI 2024 release, FAQ 7: 1,395 urban markets plus 12 online markets in towns over 25 lakh; 1,407 includes the online ones). Now "1,395 urban markets ... 12 online markets in cities with more than 25 lakh people". Republished with the update script.
- Still open: the inflation article's PIB WPI link (PRID 2272872) returned an unrelated page to fetchers twice; PIB PRID pages seem to resolve wrongly for the fetcher in general (PRID 2227012 also returned an unrelated page). The owner may want to click it once.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 438 article pages (434 + 4), redirects 4 changed/4 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: spam calls: Airtel and BSNL app routes not confirmed on official pages (Airtel web page and 1909 used); -P/-S/-T/-G suffixes rest on news explainers. F&F: tax-exemption caps under the Income-tax Act 2025 and EPF paras 43/54(7) not checked against the gazette text. Declaration: UPSC wording from Advt 21/2023 (the 2026 notification not opened).

Image prompts:
- Occupancy Certificate vs Completion Certificate: Why They Matter and How to Check Them: create image for this article topic without any text
- Full and Final Settlement: The 2-Day Rule, What's Included and What to Do If It's Delayed: create image for this article topic without any text
- How to Stop Spam Calls and SMS in India: TRAI DND, 1909 and Chakshu Explained: create image for this article topic without any text
- Declaration in Resume: Meaning, Format and Samples for Indian Job Seekers: create image for this article topic without any text

### 2026-11-23 (after the morning run): covers from the owner
The owner sent four images in chat. Converted to WebP (1536×1024, q80), saved in `daily/images/`, imported into Wix Media from the repo's raw URL, and set as covers:
- occupancy-certificate-vs-completion-certificate → c0f544_3f71c24dbe6149a58d0a7aa5b0f0d515~mv2.webp (two certificate clipboards, an apartment block, a model house under a magnifying glass, blueprints and a hard hat; no text).
- full-and-final-settlement → c0f544_177a458c4d0e4432822720febaf99b47~mv2.webp (a checklist clipboard with rupee, laptop, calendar and certificate icons, cash, coins, an hourglass, a calculator and a packed office box; no text).
- stop-spam-calls → c0f544_22c4847ed44848d0a18c4780c499aca4~mv2.webp (a phone with blocked calls and messages linked to tower, shield and alert icons; no text).
- declaration-in-resume → c0f544_b7577ce2a57a4a87a2b48dab89717bad~mv2.webp (a resume with a highlighted signed tick box at the bottom, a pen, books and a laptop; no text).
All four set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 23 Nov afternoon run, so the pre-rendered pages show these covers from then.

### 2026-11-23 (afternoon run, 15:36 IST; Monday)
Day total before this run: 4 of 10. **0 published** (day total stays 4). Chrome/ChatGPT tools were not available in this cloud run. Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Every draft failed the gate twice, each time on a small but real point, so nothing was published, per the brief.
- Held civics #10 Finance Commission (`daily/drafts/finance-commission/`): fresh gate 1 FAIL ("sets the formula" should be "recommends"; the Karnataka 5% cess-cap ask was verified via PTI, Aug 2024) -> fixed; gate 2 FAIL (₹15,34,482 cr is the states' budgets total; the Union Budget 2026-27 devolution figure is ₹15,26,255 cr per PRS, still ~35% of ₹44.04 lakh cr GTR; Karnataka's 15-paise submission was Aug 2024, not 2025; local-body grants "more than double" overstated -> "about double the ₹3.9 lakh crore actually released over 2021-26") -> fixed in the draft. Check 7 (no party, balanced) passed both times. Dropped from `heldDrafts` (two fails in this run) and recorded in `skippedCivics`; the corrected draft is kept so the owner can ask for one more gate.
- Niche #30 Tatkal (`daily/drafts/tatkal/`): gate 1 FAIL (online Aadhaar OTP is on selected trains, not universal; counter OTP 211 trains per the Dec 2025 Lok Sabha reply) -> fixed; gate 2 FAIL (a "July 2026 Parliament reply" cited from gate 1 could not be verified; seoDescription 158 chars) -> fixed after gate 2. Added to `heldDrafts`.
- Niche #29 FSSAI registration for a home food business (`daily/drafts/fssai-home-food/`): all facts passed both gates (registration up to ₹1.5 crore and State licence up to ₹50 crore from 1 April 2026; ₹100/₹5,000/₹7,500 fees; no renewal for new registrations; Caterer has no registration tier; Dec 2024 delivery-app advisory). Both fails were internal-link sentences that misdescribed the linked articles -> fixed after gate 2. Added to `heldDrafts`.
- Plan #65 High Blood Pressure (`daily/drafts/high-blood-pressure/`): gate 1 FAIL ("75 by 25" credited to IHCI; it is the Health Ministry's May 2023 "75/25" initiative; length) -> fixed and trimmed; gate 2 FAIL (FAQ "how often" sentence) -> fixed after gate 2. All figures (ICMR-INDIAB 35.5%, NFHS-5, WHO India, ICMR-NCDIR salt 8 g/day, 1,80,906 AAMs) passed twice. Added to `heldDrafts`.
- Plan #66 Nonverbal Communication (`daily/drafts/nonverbal-communication/`): gate 1 FAIL (DePaulo 2003: 158 cues from 116 reports, some weakly linked; "found none" was wrong) -> fixed; gate 2 FAIL (Sorokowska: the "135 cm average" contradicted the 76–140 cm country range) -> fixed after gate 2. Added to `heldDrafts`.
- Plan #67 Sphere Shape not taken this run (likely near-duplicate of volume-of-a-sphere; judge next time). No trending topic this run (time).
- Site rebuild (for the morning articles' new covers): published true, 438 article pages (unchanged, nothing new published), redirects 0 changed.
- Next run: start with the 4 held drafts (fresh gate each). Tatkal is the most time-sensitive.
- Unsure: Tatkal: whether online Aadhaar OTP now covers all trains (latest confirmed count 322 trains, Dec 2025); confirmed-Tatkal no-refund rule rests on older sources. FSSAI: whether pre-April 2026 registrations also stop needing renewal. Nonverbal: head-wobble "more common in the south" rests on Wikipedia/Storti.

Image prompts: none (no articles published this run).

### 2026-11-24 (morning run, 09:36 IST; Tuesday)
Day total before this run: 0 of 10. **5 published** (day total 5; run cap reached). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all five added to `pendingImages`; step 6 not possible). Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Tuesday is not an owner-topic day.
- Held plan #65: [High Blood Pressure: Normal Range, Indian Data, Home Checks and When It's an Emergency](https://www.knewspaper.in/post/high-blood-pressure) (health-fitness). Fresh gate: PASS (WHO 140/90 and fact sheet, AHA/ACC 2025 and ESC 2024 tables, ICMR-INDIAB 35.5%, NFHS-5, WHO 2023 report, ICMR-NCDIR salt study, 1,80,906 AAMs / 38.79 crore screenings, 75/25). Optional applied: excerpt "Indian guidelines don't"; stray blank line. Published, no cover.
- Held niche #29: [FSSAI Registration for a Home Food Business: Basic vs State Licence, Fees and FoSCoS Steps (2026)](https://www.knewspaper.in/post/fssai-registration-for-home-food-business) (business). Fresh gate: PASS (13 Mar 2026 order, FoSCoS April 2026 sheet, 27 Mar 2026 FAQs, Dec 2024 advisory, Sections 58/63). Optional applied: two internal-link sentences softened (gate could not open the linked pages), "at least a State licence" for Caterer, inspection-within-30-days wording. Published, no cover.
- Held plan #66: [Nonverbal Communication: Types, Indian Cues and the 7-38-55 Myth Explained](https://www.knewspaper.in/post/nonverbal-communication) (health-fitness). Gate 1 FAIL (Mehrabian quote: his site says "talking about", not "discussing") -> fixed, plus Argentina "under 80 cm", unsourced "south" head-wobble line and "Mehrabian's account confirms" clause removed. Gate 2: PASS. Published, no cover.
- Civics #11: [What Is GDP and How Does India Calculate It? The New 2022-23 Series Explained](https://www.knewspaper.in/post/gdp-india) (finance). Gate 1: PASS incl. check 7 (2025-26 PE of 5 Jun 2026, Q1 2026-27 press note of 31 Aug 2026, MoSPI clarification of 2 Sep 2026, release calendar, PIB FAQ, IMF "C" grade Nov 2025 and Sep 2026 IMF comment; all arithmetic). Optional applied: double deflation "wholesale prices at first and, since August 2026, the new PPIs". No party or officeholder named. Published, no cover. **Needs an update after MoSPI's Q2 2026-27 release on 30 Nov 2026** (quarterly section and "next release" FAQ).
- Niche #31: [Nashik Kumbh Mela 2027: Dates, Amrit Snan Days, Nashik vs Trimbakeshwar and How to Plan](https://www.knewspaper.in/post/nashik-kumbh-mela) (devotional). Gate 1: PASS (PTI/Deccan Herald schedule, weekdays recomputed, AIR on 31 Oct 2026 flag hoisting, rail/road/crowd plans, 2003 crush 39 dead). Optional applied: "Igatpuri and Sainagar Shirdi are also included"; Wikipedia attribution replaced with "historical accounts". Published, no cover.
- Held niche #30 Tatkal (`daily/drafts/tatkal/`): gate 1 FAIL (April 2026 chart change described as from 4 h; the first chart had been ~8 h since July 2025) -> fixed; gate 2 FAIL (missed the Dec 2025 change: from 30 Dec 2025 first chart by 8 pm previous day for 05:00-14:00 trains, at least 10 h ahead otherwise; April 2026 only brought the 72/24/8 cancellation slabs) -> fixed after gate 2. Dropped from `heldDrafts` (two fails in this run) and recorded in `skippedNiche`; corrected draft kept so the owner can ask for one more gate.
- No plan rows beyond the held ones, no trending topic this run (run cap of 5 reached). Plan #67 Sphere Shape still to be judged (likely near-duplicate of volume-of-a-sphere).
- Recheck of yesterday's (23 Nov) 4 articles, 1 review agent: live pages could not be fetched (permission timeouts), so it checked the published source files. OC vs CC and spam calls OK. Two fixes made and republished with the update script:
  - full-and-final-settlement: "replaced the 1952 scheme from July 2026" -> "from 29 June 2026" (Gazette G.S.R. 525(E) of 29 June 2026, per Deccan Chronicle and Taxmann).
  - declaration-in-resume: "She has challenged the decision in the Delhi High Court." -> "She challenged the decision in the Delhi High Court, which in August 2024 disposed of her petition and left her free to approach the appropriate forum." (Free Press Journal, 7 Aug 2024).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 443 article pages (438 + 5), redirects 5 changed/5 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: GDP: old-series growth 9.2%/6.5% rests on Newslaundry/360info; the Feb 2028/Feb 2029 revision dates are marked "expected". Nashik: 1789 history rests on Wikipedia's sources; official Kumbh website not opened. Nonverbal: Donders explainer link not opened by either gate. FSSAI: the FSSAI press-release PDF link was not opened (content backed by other sources). Spam calls (yesterday's): "December 2026" start of the 3-complaint rule not confirmed.

Image prompts:
- High Blood Pressure: Normal Range, Indian Data, Home Checks and When It's an Emergency: create image for this article topic without any text
- FSSAI Registration for a Home Food Business: Basic vs State Licence, Fees and FoSCoS Steps (2026): create image for this article topic without any text
- Nonverbal Communication: Types, Indian Cues and the 7-38-55 Myth Explained: create image for this article topic without any text
- What Is GDP and How Does India Calculate It? The New 2022-23 Series Explained: create image for this article topic without any text
- Nashik Kumbh Mela 2027: Dates, Amrit Snan Days, Nashik vs Trimbakeshwar and How to Plan: create image for this article topic without any text

### 2026-11-24 (after the morning run): covers from the owner
The owner sent five images in chat. Converted to WebP (1536×1024, q80), saved in `daily/images/`, imported into Wix Media from the repo's raw URL, and set as covers:
- nashik-kumbh-mela → c0f544_a09141ad9ebc45c68a405943387fb867~mv2.webp (bathers at a river ghat at sunrise, temples, saffron flags and hills, with a brass pot, marigolds and rudraksha beads in front; no text).
- gdp-india → c0f544_8c82718b05314efa85e499de7b59fe02~mv2.webp (a tricolour map of India, a rising bar chart and arrow, coins, a pie chart, a calculator, and factory, farm and laptop tiles; no text).
- nonverbal-communication → c0f544_396bc1ba56844e039eff09db971e8972~mv2.webp (two colleagues talking across a desk, surrounded by circles showing a handshake, eyes, crossed arms, a thumbs-up, namaste and facial expressions; no text).
- fssai-registration-for-home-food-business → c0f544_74a37ce678c442f5aade73c8308bbb31~mv2.webp (home-cooked food in tubs, a pickle jar and a takeaway box beside a laptop with a checklist and two certificates on a clipboard). Note: the laptop screen shows an "fssai"-style logo, so this image contains text.
- high-blood-pressure → c0f544_e43a7d92ad84422eb6e99c64882d542c~mv2.webp (a BP monitor and cuff, a heart with a pulse line, a stethoscope, a checklist, a red alarm light, and a blue India map with a rising chart; no text).
All five set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 24 Nov afternoon run, so the pre-rendered pages show these covers from then.

### 2026-11-24 (afternoon run, 15:36 IST; Tuesday)
Day total before this run: 5 of 10. **4 published** (day total 9). Chrome/ChatGPT tools were not available in this cloud run, so no covers. Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Owner topics and civics are morning-only.
- Niche #33: [TDS on Rent: When Tenants Must Deduct 2% and How to File Form 141 (Earlier 26QC)](https://www.knewspaper.in/post/tds-on-rent) (finance). Gate 1: PASS (Income Tax Dept rent-TDS FAQs: s.393(1) Table S.No. 2(i), Rs 50,000/month, 2%, one deduction, no TAN; Form 141 Sch. A replaced 26QB/QC/QD/QE; Form 132 replaced 16C; s.427 fee, s.398(3) interest, s.461 penalty; all arithmetic). Optional applied: co-tenant step reworded. Published, no cover.
- Niche #32: [Marriage Registration in India: Hindu Marriage Act vs Special Marriage Act, Documents, Portals](https://www.knewspaper.in/post/marriage-registration) (relationships). Gate 1 FAIL (Annexure J dated to Apr 2025: passport proof-of-marriage rule changed Dec 2016; Section 21A disapplies ss.19 and 21 only; unsourced "most common reason for rejection") -> fixed. Gate 2: PASS. Optional applied: passport sentence reworded. Published, no cover.
- Plan #70: [Varicose Veins: Symptoms, Causes, Warning Signs and Treatment Options in India](https://www.knewspaper.in/post/varicose-veins) (health-fitness). Gate 1 FAIL (NICE CG168 referral criteria misquoted; "common in jobs" overstated given the 2.91% Ahmedabad figure) -> fixed. Gate 2: PASS (NHS, NICE CG168, Belagavi police 2021, security guards 2024, Dekiwadia 2016 consensus, PM-JAY HBP 2.0 SG095A). Optional applied: NICE exact wording on SVT, 112 for heavy bleeding, "can come back"; bleeding first aid no longer credited to NHS inform (not fetched by either gate). Published, no cover.
- Trending: [SIM binding for WhatsApp explained: the 31 December deadline and what changes for you](https://www.knewspaper.in/post/sim-binding) (technology). Gate 1 FAIL (open letter signed by ISOC's Delhi chapter, not the Internet Society) -> fixed, plus IAMAI dated Dec 2025 and safer OTP wording. Gate 2: verdict PASS with one required fix (eSIM presented as a sure workaround; DoT has said nothing) -> fixed, plus CUTS attribution and "DoT has not published a standard" wording. Check 7 passed both times (ministers cited only for official statements; no party named). Published, no cover.
- Plan #69 Canva Resume (`daily/drafts/canva-resume/`): gate 1 FAIL ("Pro removes those limits": Pro gives about 10x Free's AI use) -> fixed; gate 2 FAIL (PDF Print presented as including bleed and crop marks; they are options) -> fixed after gate 2. Not published; added to `heldDrafts` for a fresh gate next run.
- Plan #67 Sphere Shape skipped (near-duplicate of volume-of-a-sphere / vertices-faces-edges); plan #68 Core Values skipped (no information gain). Both judged without drafting.
- Site rebuild: both calls returned "MCP server connection lost", but a read-back of assets/prerendered.js showed the rebuild had completed server-side (all four new slugs present). Pages count and redirect report not seen; the morning run's rebuild will confirm.
- Step 5b (links from older articles) not done this run.
- Owner message during the run: sent `articles.docx` (six real-estate articles with project links) and asked to hold it for tomorrow and publish. Saved in `daily/owner-articles/2026-11-25/` with a README, recorded in `state.ownerArticlesHeld`, and a pointer added to the BRIEF's temporary section so the 25 Nov morning run publishes them (Godrej Elanor precedent). Two of them overlap existing articles in subject (infrastructure and residential demand; factors before buying), noted in the README.
- Unsure: SIM binding: the 24-hour SIM check rests on one anonymous MediaNama source (flagged as reported in the text); legal-basis amendment date not found. Marriage: TNREGINET and Kaveri 2.0 statewide status rest on news sources; HMA residence rule generalised from the Delhi page. TDS: Form 141 deposit "30 days" vs statement "one month" wording differs between department pages; transitional rule for March 2026 not covered. Varicose: no national prevalence figure exists; PM-JAY coverage of the current package list not confirmed (text says ask the Ayushman Mitra).

Image prompts:
- TDS on Rent: When Tenants Must Deduct 2% and How to File Form 141 (Earlier 26QC): create image for this article topic without any text
- Marriage Registration in India: Hindu Marriage Act vs Special Marriage Act, Documents, Portals: create image for this article topic without any text
- Varicose Veins: Symptoms, Causes, Warning Signs and Treatment Options in India: create image for this article topic without any text
- SIM binding for WhatsApp explained: the 31 December deadline and what changes for you: create image for this article topic without any text

### 2026-11-24 (evening, same session): owner's six real-estate articles published
The owner then asked to publish the `articles.docx` articles right away instead of holding them for 25 Nov. All six are live (Real Estate, Knewspaper Editorial Team), text as sent; bold section titles became H2s; the Godrej Elanor project block split into three lines; outside links bold, opening in a new tab, first 2 per article do-follow and the rest nofollow (owner's 19 Nov rule). No gate, no FAQ section (owner content). Not added to `state.published`; `ownerArticlesHeld` set to published. Source markdown: `daily/owner-articles/2026-11-25/a1.md`–`a6.md`, metas in `metas.json`.
- [How Infrastructure Development Is Transforming Residential Real Estate Markets](https://www.knewspaper.in/post/infrastructure-development-residential-real-estate) (3 links: shetherayamulund, puravankarathane, godrejelanor nofollow)
- [Important Factors to Consider Before Buying Your First Residential Property](https://www.knewspaper.in/post/factors-before-buying-first-home) (piramalvaikunt, northimperialgreens, hiranandanibeliciathane nofollow)
- [The Benefits of Building a Customised Villa on Your Own Plot of Land](https://www.knewspaper.in/post/benefits-of-building-villa-on-own-plot) (neolivgrandlife, villacerro, neolivegrandforest nofollow)
- [The Changing Landscape of Premium Residential Living in Modern Indian Cities](https://www.knewspaper.in/post/premium-residential-living-indian-cities) (godrejelanor x4: 2 do-follow, 2 nofollow; contact number kept)
- [The Growing Importance of Commercial Real Estate in India's Urban Development](https://www.knewspaper.in/post/commercial-real-estate-urban-development) (worldtradecentre, blanca-ekaiva, millennium155 nofollow)
- [How Growing Suburban Development Is Transforming Mumbai's Residential Real Estate Market](https://www.knewspaper.in/post/suburban-development-mumbai-real-estate) (shetherayamulund)
- Site rebuild: published true, 453 article pages (447 + 6), redirects 6 changed/6 ok.
- No covers. Image prompts:
- How Infrastructure Development Is Transforming Residential Real Estate Markets: create image for this article topic without any text
- Important Factors to Consider Before Buying Your First Residential Property: create image for this article topic without any text
- The Benefits of Building a Customised Villa on Your Own Plot of Land: create image for this article topic without any text
- The Changing Landscape of Premium Residential Living in Modern Indian Cities: create image for this article topic without any text
- The Growing Importance of Commercial Real Estate in India's Urban Development: create image for this article topic without any text
- How Growing Suburban Development Is Transforming Mumbai's Residential Real Estate Market: create image for this article topic without any text

### 2026-11-24 (evening): covers from the owner for the afternoon articles and the six owner articles
The owner sent ten images in chat. Converted to WebP (1536×1024, q80), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit da55f69), and set as covers:
- tds-on-rent → c0f544_b94bb280807e483e829abf104d51d4d6~mv2.webp (model house, keys, coins, calculator, clipboard and a laptop form with a tick; no text).
- marriage-registration → c0f544_c820fd7d1a6f4d5398020c3abd8dbf7a~mv2.webp (a couple at a wedding mandap behind a desk with a certificate, rings, laptop, passport and two law books with religious symbols; no text).
- varicose-veins → c0f544_5eac7f854a4048d29c83df5acd0bcf08~mv2.webp (a leg with varicose veins, a healthy vs faulty valve diagram, stockings and self-care icons; no text, but it shows a tablet strip and cream tube).
- sim-binding → c0f544_78c37b9d82944debb4ea58e78b786984~mv2.webp (a phone linked to a SIM card with a calendar; note: it shows the WhatsApp logo).
- infrastructure-development-residential-real-estate → c0f544_ebbe2194c9ff4dbcbd8c3cfe4e7ec5a3~mv2.webp (metro line and station, highway, towers with pool, cranes).
- factors-before-buying-first-home → c0f544_5b627ee950ba49e4a08ff802b60b9077~mv2.webp (model apartment building, keys, calculator, checklist, icons).
- benefits-of-building-villa-on-own-plot → c0f544_278eff02f5834b15a9d249c2ab2d88d4~mv2.webp (a villa beside a marked empty plot, blueprints, icons).
- premium-residential-living-indian-cities → c0f544_7ded09f8e445410d8477f1f4aabac2ee~mv2.webp (balcony view of towers and pool, smart-home/gym/park circles).
- commercial-real-estate-urban-development → c0f544_0ca88785053c454989f21b406cbbae94~mv2.webp (glass office towers, metro, crane, business icons).
- suburban-development-mumbai-real-estate → c0f544_ff5b6f77d3c94e2faf82927d8f0b885d~mv2.webp (metro and highway through greenery, towers with pool, sea-link skyline at sunset).
The four daily articles set to cover true in `state.published` and removed from `pendingImages`. The pre-render rebuild is left to the 25 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-25 (morning run, 09:36 IST; Wednesday)
Day total before this run: 0. **4 published** (day total 4). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all four added to `pendingImages`). Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only).
- **Owner's message during the run:** "from today, only 5 articles per day, remove the afternoon schedule". The BRIEF's temporary 10-a-day section is replaced by "Up to 5 a day, one run" (afternoon runs now publish nothing and only report). The scheduled task itself could not be changed from inside this scheduled run (the tool needs the owner's approval in a live turn), so it still fires at 15:36 IST until the owner removes that time or asks again in chat.
- Held plan #69: [Canva Resume: How to Make One That Job Portals Can Read (Free Plan Guide)](https://www.knewspaper.in/post/canva-resume) (career). Fresh gate: PASS (Canva India pricing ₹4,000/yr, 10x AI, PDF Standard 96 dpi / Print 300 dpi with bleed/crop options, DOCX only for Canva Docs, Naukri 2 MB, IIT Madras 2025-26 guidelines, UPSC portal May 2025). Optional applied: "lists PDF Standard at 96 dpi" (Canva doesn't say "on-screen use"). Published, no cover. Removed from `heldDrafts`.
- Niche #34: [Tenant Police Verification: State-by-State Online Process, Fees and Rules for Landlords](https://www.knewspaper.in/post/tenant-police-verification) (real-estate). Gate 1: PASS (Delhi 175 booked under s.223(a) BNS Nov 2025, Mumbai TenantForm fields/free service, Navi Mumbai, Pune 113 landlords Aug 2026, UP ₹50 Saharanpur page and UPCOP 8 days, Harsamay, Hyderabad Hawk Eye, Jammu DM order, s.163 BNSS two months, both limbs of s.223 BNS). Optional applied: "A Haryana Police DCP said in 2022", "i-SARITA". Published, no cover.
- Civics #12: [Fundamental Rights vs Directive Principles: What's the Difference?](https://www.knewspaper.in/post/fundamental-rights-vs-directive-principles) (sociology-and-society). Gate 1 FAIL (Communal G.O. wrongly dated 1948; Minerva Mills quote not the judgment's wording) -> fixed. Gate 2: PASS incl. check 7 (no party or officeholder named). Optional applied: NREGA "renamed MGNREGA in 2009", "states and critics worry that its 60:40 funding split...", Minerva Mills order 9 May / reasons 31 July 1980. Published, no cover. Civics list now used up: 6 new rows (13-18) added to `civics.csv`.
- Niche #35: [Is NIOS Valid? NIOS Certificates for NEET, JEE, CUET, College Admission and Government Jobs](https://www.knewspaper.in/post/is-nios-valid) (education). Gate 1 FAIL (currency only: 2025 JoSAA list cited when the 2026 list exists; 2026 JEE documents while the 2027 cycle is open; IIT attempt example used last year's years) -> fixed (JoSAA 2025 and 2026 lists both "NR"; JEE Advanced 2027 rule 2026/2027; note that the JEE Main 2027 bulletin of 24 Oct 2026 keeps the 75%/top-20 rule; CBSE fallback clause; unverified ₹5,000 verification fee removed). Gate 2: PASS (partial: the run's WebSearch budget ran out; it confirmed NMC notice, JEE Advanced 2027 rule and JEE Main 2027 bulletin; gate 1 had confirmed the rest). Published, no cover.
- Owner #5 GEO (knowthecompany.com): not written again. WebFetch of knowthecompany.com was blocked twice (PROVENANCE_REQUIRED / permission not answered in the unattended run), and the row says skip if it can't be reached. Left out of usedOwner/skippedOwner. The owner may need to approve WebFetch for knowthecompany.com in a live session, or say how to proceed.
- Owner #7 US visa (`daily/drafts/us-visa/`): gate 1 FAIL on five dated/sourced claims (Business Today cited for the reschedule rule against the owner's official-sources rule; unverified $750 expedite pilot; social-media rule misdated; third-country rule misdated; unverified "June 2026 Federal Register" sentence) -> all fixed. Not re-gated (WebSearch budget for the run exhausted). Added to `heldDrafts` for a fresh gate tomorrow.
- Plan rows and trending: none this run (day cap of 5 reached with 4 published + 1 held).
- Recheck of yesterday's (24 Nov) 9 articles, 3 review agents (live pages couldn't be fetched; source files checked). OK: gdp-india, tds-on-rent, fssai-registration-for-home-food-business, nonverbal-communication, varicose-veins, sim-binding (no change to the 31 Dec deadline found). Fixes made and republished with the update script:
  - nashik-kumbh-mela: the day gap between the last Nashik and Trimbakeshwar snans was wrongly put down to the 1789 split; now explained by the different tithis (Bhadrapada Shuddha Ekadashi vs Vaman Dwadashi). Website "went live in November 2026" -> "was unveiled at the flag-hoisting ceremony on 31 October 2026" (Free Press Journal, UNI). Also "the four dates" -> "the Amrit Snan dates".
  - marriage-registration: Special Marriage Act "Any two Indian citizens" -> "Any two people, whatever their religion or nationality (one partner can be a foreign national...)" (Section 4, India Code). Passport Annexure J sentence no longer dated (yesterday's gate said Dec 2016, today's reviewer said Apr 2025): "under current Passport Seva rules".
  - high-blood-pressure: reading above 180/120 with no symptoms -> "contact your doctor immediately" (AHA wording), was "the same day".
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 457 article pages (453 + 4), redirects 4 changed/4 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: Tenant: Pune case rests on Punekar News; Haryana "mandatory" rests on a 2022 DCP statement; Delhi/Haryana fees not stated. NIOS: Stream 2 dates, minimum ages and the Tamil Nadu equivalence order were not re-checked by gate 2. Civics: MGNREGA's link to Article 41 is the textbook link, not an official statement (table says "led to"); VB-G RAM G start date 1 July 2026 per PIB (another outlet said on assent). Canva: LinkedIn 2 MB rests on a 2021 Business Insider India piece.

Image prompts:
- Canva Resume: How to Make One That Job Portals Can Read (Free Plan Guide): create image for this article topic without any text
- Tenant Police Verification: State-by-State Online Process, Fees and Rules for Landlords: create image for this article topic without any text
- Fundamental Rights vs Directive Principles: What's the Difference?: create image for this article topic without any text (symbolic scene, no real people: e.g. an open Constitution book with scales of justice)
- Is NIOS Valid? NIOS Certificates for NEET, JEE, CUET, College Admission and Government Jobs: create image for this article topic without any text

### 2026-11-25 (after the morning run): afternoon schedule removed
Owner confirmed in chat: "no 3:36 schedule from today". The scheduled task now runs once a day at 09:36 IST (cron `36 9 * * *`, Asia/Kolkata), and its prompt was updated to the 5-a-day, one-run rule. First run on the new schedule: 26 Nov 2026, 09:36 IST.

### 2026-11-25 (afternoon): covers from the owner for the morning articles
The owner sent four images in chat. Converted to WebP (1536×1024, q80), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit e4573c0), and set as covers:
- canva-resume → c0f544_86b3c30e333744a39db4a991611236fa~mv2.webp (laptop with a resume editor and a "C" app logo, an arrow to a finished resume with a green tick, a small laptop with a job-search icon; the "C" logo is the only lettering).
- tenant-police-verification → c0f544_e3ed0344e4f849808023211959360b76~mv2.webp (laptop with a police-crest form and green ticks, model house and keys, police cap, India map, clipboard; no text).
- fundamental-rights-vs-directive-principles → c0f544_24c4b12b646a403081abe8dce337a952~mv2.webp (golden scales on a Constitution-style book with the national emblem; rights icons on one pan, hospital/tree/school/wind turbines on the other; Parliament building and tricolour behind; no people, no text).
- is-nios-valid → c0f544_772826cf1de74006be978de230f8798d~mv2.webp (laptop showing an open-book logo with a tick, graduation cap, books and scroll, with doctor/engineer/graduate/national-emblem icons; no text).
All four set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 26 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-26 (morning run, 09:36 IST; Thursday)
Day total before this run: 0. **3 published** (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all three added to `pendingImages`). Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Topic sources today: held draft (owner #7), civics #13, niche #36 and #37, plan #72. No trending topic (search budget kept for the gates).
- Held owner #7: [How to Apply for a US Visa From India: DS-160 Form and Interview Steps](https://www.knewspaper.in/post/how-to-apply-for-us-visa) (travel). Fresh gate 1 FAIL: social-media rule dated 15 Dec 2025 for all of F/M/J/H-1B/H-4 -> fixed (F/M/J since June 2025; H-1B/H-4 since 15 Dec 2025); integrity-fee line reworded (some posts reportedly collect it at issuance; follow the consulate's instructions). Gate 2: PASS (interview waiver page of 18 Sep 2025 fetched; residence rule 6 Sep 2025; one free reschedule; USVisaScheduling.com; fees). Optional applied: check date made 26 Nov. Published, no cover. Removed from `heldDrafts`, owner #7 added to `usedOwner`.
- Civics #13: [How Does a Bill Become a Law in India? Every Stage, From Parliament to the Governor](https://www.knewspaper.in/post/how-a-bill-becomes-law-in-india) (sociology-and-society). Gate 1 FAIL: the Income-tax (No. 2) Bill example didn't say it was passed as a Money Bill -> fixed. Gate 2: PASS incl. check 7 (no party or officeholder named; PRS 16%/35%/58% figures; Tamil Nadu 8 Apr 2025; Presidential Reference opinion 20 Nov 2025; three joint sittings). Published, no cover.
- Plan #72: [Hexagon Shape: Types, Angles, Area Formula, Diagonals and Solved Examples](https://www.knewspaper.in/post/hexagon-shape) (education). Gate 1: PASS (all arithmetic recomputed; Hales arXiv paper; NCERT Class 6 Ganita Prakash "Symmetry"). Optional applied: "proved in 1999 (the proof was published in 2001)". Published, no cover.
- Plan #71 Stress Relievers: skipped, duplicate of stress-management.
- Niche #36 cyber fraud (`daily/drafts/cyber-fraud/`): failed twice (gate 1: Lok Sabha vs Rajya Sabha reply; Rs 10 lakh e-Zero FIR threshold shown as national; gate 2: "18 states" outdated, 19 per the government's 4 Aug 2026 Supreme Court statement). All fixes applied; dropped per the rule (recorded in `skippedNiche`). Strong draft (RBI 24 Jun 2026 directions effective 1 Jan 2027 verified on rbi.org.in); owner may ask for a re-gate.
- Niche #37 relieving letter (`daily/drafts/relieving-letter/`): failed twice (gate 1: Rs 18,000 limit attribution; overstated FAQ on courts; gate 2: the 1946 Central Rules quote was the unamended Standing Order 16, replaced by Schedule I-B covering every workman incl. resignation; gate 2's verdict line said PASS but it listed this as a required fix, so treated as a fail). All fixes applied; dropped per the rule; owner may ask for a re-gate.
- Recheck of yesterday's (25 Nov) 4 articles (one review agent; live pages not fetched, source files checked). OK: canva-resume (Canva pricing/feature figures could not be re-checked: canva.com blocked), tenant-police-verification, fundamental-rights-vs-directive-principles. Fixed and republished with the update script:
  - is-nios-valid: "JoSAA's official lists ... for the 2025 and 2026 Class 12 exams" -> "JoSAA's 2025 list ..." (no source shows a 2026 NR entry); FAQ "for 2025 or 2026" -> "in 2025".
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 460 article pages (457 + 3), redirects 3 changed/3 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: US visa: the June 2025 start for the F/M/J social-media rule rests on university/law-firm alerts, not a fetched State Department page; the integrity-fee "some posts collect it" rests on a Boston University report (May 2026). Bill-to-law: the 1961/1978 joint sittings confirmed by Sansad TV/Wikipedia; whether the larger bench on Money Bill certificates has ruled was not checked. Hexagon: the NCERT question was confirmed via a solutions site (Teachoo), not ncert.nic.in.

Image prompts:
- How to Apply for a US Visa From India: DS-160 Form and Interview Steps: create image for this article topic without any text
- How Does a Bill Become a Law in India? Every Stage, From Parliament to the Governor: create image for this article topic without any text (symbolic scene, no real people: e.g. a parliament building silhouette with a scroll and a pen)
- Hexagon Shape: Types, Angles, Area Formula, Diagonals and Solved Examples: create image for this article topic without any text

### 2026-11-26 (after the morning run): covers from the owner for today's articles
The owner sent three images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit d1d7586), and set as covers:
- hexagon-shape → c0f544_75bf2c7e7cc94baf8a2a6a789e0c8a97~mv2.webp (1536×1024; a large hexagon divided into triangles, hexagon-type and angle panels, books, compass, set square, calculator; no text).
- how-a-bill-becomes-law-in-india → c0f544_c2d53bdf7fc4450fb988473d2aa11839~mv2.webp (1448×1086; Parliament House with a ring of scenes from drafting to voting to a signing at a desk, tricolour; generic illustrated people, none of them identifiable; no text).
- how-to-apply-for-us-visa → c0f544_44e96bd5aaf240c99fd11258f0c71249~mv2.webp (1448×1086; an applicant filling a form on a laptop, biometrics kiosk, queue, interview window, passport and documents; no text).
All three set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 27 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-26: guest-post credits for account@ampli5.digital
Owner asked in chat to give account@ampli5.digital 10 credits. Added "Membership: 10 articles" (plan b86d4fef-…) as a paid offline order for member a4073691-43e4-40b0-9c1b-346674ef60ee: order 41231a97-c224-30d2-a190-fd906986684c, ACTIVE, PAID, valid until 26 Nov 2027.

### 2026-11-27 (morning run, 09:36 IST; Friday)
Day total before this run: 0. **3 published** (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all three added to `pendingImages`). No held drafts; Friday is not an owner-topic day. Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Topic sources: civics #14, niche #38 and #39, plan #75 and #77. No trending topic (search budget kept for the gates).
- Plan #77: [Divisibility Rules from 2 to 13: Table, Worked Examples and Why They Work](https://www.knewspaper.in/post/divisibility-rules) (education). Gate 1: PASS (every number recomputed; NCERT Class 6 "Prime Time", Class 8 Part I "Number Play" (hegp105.pdf) and old Class 6 "Playing with Numbers" confirmed). Optional applied: self-referential "every example checked" sentence removed. Published, no cover.
- Niche #39: [IRCTC Cancellation Charges 2026: Refund Rules by Class, Waitlist, Tatkal and TDR](https://www.knewspaper.in/post/irctc-cancellation-charges) (travel). Gate 1 FAIL: example 6 cancelled a waitlisted e-ticket 2 h before departure (it would have been auto-dropped at the chart) -> now an RAC ticket; "morning train confirmed at 8 pm, cancelled at 11 pm" was wrong for trains leaving 05:01–07:00 -> now a 9 am train (10 h ahead). Optional applied: "more than three days out", "a little over 48 hours", chart rollout "from late December 2025". Gate 2: PASS (PIB New India Samachar 72/24/8 slabs; IRCTC PDF flat fees, clerkage, TDR limits; G.S.R. 41(E) Vande Bharat Sleeper rule; examples recomputed). Optional applied: "(since July 2015)" dropped; counter tickets "at any railway station" (PIB wording). Published, no cover.
- Plan #75: [Gallstones: Symptoms, Causes, Emergency Signs and What Indian Readers Should Know](https://www.knewspaper.in/post/gallstones-symptoms-causes) (health-fitness). Gate 1 FAIL: the Unisa study was cited as pointing to cancer risk factors; it measured gallbladder disease -> reworded (water source and nickel/cadmium/chromium associated with gallbladder disease; cancer link still being studied). Gate 2: PASS (Tandon 2000, Unisa 2011, Dutta 2019, NHS decision aid 20 in 100, NHS/NIDDK emergency signs, Mayo on cleanses). Optional applied: "(both sexes)" removed again (beyond the source); note that Dutta gives no primary source for the 20-times figure; life expectancy >20 years added to the silent-stone list. Published, no cover.
- Civics #14 repo rate (`daily/drafts/repo-rate/`): failed twice (gate 1: RBI's amendment effective 1 Oct 2025 made the fixed-rate switch optional and lets banks cut spread components within 3 years; gate 2: minutes are published under Section 45ZL, not 45ZI). All fixes applied; dropped per the rule (in `skippedCivics`). Otherwise verified (7 Oct 2026 hike to 5.50%, SDF 5.25%, MSF 5.75%, "calibrated tightening", 2–4 Dec 2026 meeting, Oct CPI 6.09%, EMI maths); owner may ask for a re-gate. Note the next MPC decision is due 4 Dec 2026, so figures would need updating then.
- Niche #38 analogue paneer (`daily/drafts/analogue-paneer/`): failed twice (gate 1: state-ban list incomplete (Karnataka 17 Aug, Himachal 20 Aug, Telangana 10 Sep 2026) and MP's 12 Aug order described as a mere announcement; gate 2: "banned outright" overstated the Karnataka/Himachal orders, Chhattisgarh factories were ordered sealed, Himachal was not the "fifth state"). All fixes applied; dropped per the rule (in `skippedNiche`); owner may ask for a re-gate.
- Plan rows skipped without drafting: #73 Self Discipline (no information gain; overlaps procrastination/goals-vs-systems/small-habits/self-confidence), #74 Work Experience Resume (near-duplicate of how-to-make-a-resume/student-resume), #76 Effective Communication (no information gain; overlaps nonverbal-communication).
- Recheck of yesterday's (26 Nov) 3 articles (one review agent; live pages not fetched, source files checked): hexagon-shape OK, how-a-bill-becomes-law-in-india OK, how-to-apply-for-us-visa OK (B1/B2 $185 unchanged per 9 Jun 2026 Federal Register rule; interview-waiver rules, one free reschedule, scheduling portal confirmed; 30 Mar 2026 social-media expansion doesn't touch B1/B2). No fixes needed. Possible additions noted, not made: the $750 B1/B2 expedite pilot (1 Jul–31 Dec 2026, no India posts) and the up-to-$20,000 visa bond (India exempt).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 463 article pages (460 + 3), redirects 3 changed/3 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: Divisibility: NCERT Class 6 chapter details confirmed via Teachoo and an NCERT mirror, Class 8 via the NCERT PDF. IRCTC: no Gazette text of the April 2026 slab change found (PIB and news only; IRCTC's PDF still shows 48/12/4); chart-timing start date 20 vs 30 Dec 2025 differs between outlets (article says "late December 2025"); "16 December 2025" circular date not independently verified. Gallstones: the "20 times" north–south figure is Dutta's, without a primary source (said so in the table); the Cleveland Clinic shoulder-pain point was not opened.

Image prompts:
- Divisibility Rules from 2 to 13: Table, Worked Examples and Why They Work: create image for this article topic without any text
- IRCTC Cancellation Charges 2026: Refund Rules by Class, Waitlist, Tatkal and TDR: create image for this article topic without any text
- Gallstones: Symptoms, Causes, Emergency Signs and What Indian Readers Should Know: create image for this article topic without any text

### 2026-11-27 (after the morning run): covers from the owner for today's articles
The owner sent three images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit e2093d3), and set as covers:
- divisibility-rules → c0f544_73893f35d37e405cab89ff4efead606f~mv2.webp (1672×941; easel board with rows of coloured beads grouped into equal sets, blocks split into groups, books, magnifier, gears, puzzle pieces; no text).
- irctc-cancellation-charges → c0f544_41fa7d8ef8254ab59841dbf73b1e272a~mv2.webp (1536×1024; laptop with a ticket and a red cancel button, station platform and blue coaches, seat/berth/queue/clock icons, coins with a refund arrow, clipboard with a green shield; a stylised "R" logo resembling IRCTC's appears on the laptop and ticket; no words).
- gallstones-symptoms-causes → c0f544_c155fe0d10c14c15ba531009a4e78e34~mv2.webp (1536×1024; liver and gallbladder with a close-up of stones, symptom circles (tummy pain, nausea, shoulder pain, yellow eye), risk icons and a hospital with a siren; no text).
All three set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 28 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-27 (afternoon): Ampli5 guest post stuck "In the queue"
Vishal (Ampli5 PR, account@ampli5.digital) emailed: "Why Do Some People Experience Heavy or Tired Legs at the End of the Day?", submitted 14:52 IST, still "In the queue" after the promised ~15 minutes. Cause: the guest-posts workflow is scheduled every 10 minutes (`*/10 * * * *`), but GitHub only actually ran it every 6–9 hours (runs at 02:02 and 08:46 IST today; 4 runs in the previous 2 days). GitHub treats schedules as best-effort and delays or skips frequent ones. Fixed for this article by running the workflow by hand (run 83, success): the submission is live at https://www.knewspaper.in/post/causes-of-heavy-and-tired-legs, using a credit from order 41231a97-… (the 10-credit plan added on 26 Nov). The underlying delay is not fixed; options put to the owner.

### 2026-11-27 (afternoon): guest-post timing wording, side-ad column, site size limit
- Owner chose to change the wording instead of automating instant publishing (Wix has no server code for this static site, and Wix's "Send HTTP request" automation can't send GitHub's Authorization header, so it can't start the workflow). "Goes live within about 15 minutes" → "usually within 12 hours" on the My account status, the Submit confirmation, the Write for us page (body, FAQ and its FAQ schema) and the terms. Repo sources updated to match (account-core.js, write.js, legal/terms.html, write-for-us/main.html, site/write-for-us.html, guest-posts/README.md). Rebuild: published true, 464 pages (Vishal's guest post added).
- Owner: the empty column on the right of articles "feels strange". It's the 300×600 side-ad slot (19 Nov), empty when AdSense has no ad or is blocked. Now post.js adds `no-side-ad` to the article layout when the ad reports "unfilled", or has no "filled" status after 4 s, and styles.css then drops the column so the article centres; a filled ad keeps the 3-column layout. Tested in Chromium (blocked/unfilled → centred; filled → unchanged). Rebuild: published true, 464 pages. styles.css has no cache-busting version, so the CSS part may take a while to reach visitors whose browser/CDN cached the old file.
- **Site size limit:** a first attempt with the logic inlined in every article page (~1 KB × 464) was refused: "Site exceeds 20 MiB or 2000 files". The site is at about 20.87 MB of the 20.97 MB (20 MiB) limit: 464 article pages ≈ 17.6 MB (≈38 KB each), blog.html 0.73 MB, 21 topic pages 1.14 MB, scripts ≈1.1 MB. Only ~2–3 more articles fit before every rebuild (including the daily run's step 7) fails. Needs an owner decision (see the reply in the session).
- Owner chose option 1 (slim the pages). deploy.js: related-article cards and list rows now use one image size instead of a 3-size srcset; the Latest page and each topic page show the newest 40 articles in full (picture, summary, date) and older ones as title links only (every article still linked from the HTML; "Show more" stays hidden as before on static lists). Rebuild: published true, 464 pages, written size 18.64 MB (was 20.59 MB): ~1.95 MB freed, room for roughly 50 more articles. BRIEF step 7 now asks runs to log `mb` and notify the owner at 19.5 MB or on a size error. Long-term choice (pre-render only some articles vs. moving to Wix's Astro setup) still open.

### 2026-11-28 (morning run, 09:36 IST; Saturday)
Day total before this run: 0. **3 published** (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all three added to `pendingImages`). No held drafts or held owner articles. Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Topic sources: owner #5 (not drafted) then owner #8, civics #15, niche #40 and #41, plan #80. No trending topic (search budget kept for the gates).
- Owner #8: [US Visa Interview Questions: Common Questions and How to Answer Them (B1/B2 and F-1)](https://www.knewspaper.in/post/us-visa-interview-questions) (travel). Gate 1: PASS (travel.state.gov visa-denials and visitor pages; 9 FAM 403.10 and 402.5; interview-waiver updates of 25 Jul and 18 Sep 2025; 6 Sep 2025 residence rule; social-media vetting F/M/J 18 Jun 2025, later H-1B/H-4 and others, B1/B2 not listed; Embassy statements of 11 Dec 2025 and Aug 2026). Optional applied: "US Embassy in India said on 11 December 2025", "updated again from 1 October 2025", H-1B/L note attributed. Links to how-to-apply-for-us-visa. Published, no cover.
- Niche #40: [Classical Dances of India: The Recognised Forms, Their States and How to Tell Them Apart](https://www.knewspaper.in/post/classical-dances-of-india) (history). Gate 1: PASS (indiaculture.gov.in/dance nine forms and Chhau wording; Narthaki/Deccan Herald on Sattriya 15 Nov 2000; CCRT scholarship 2026 guidelines; 2024 empanelment list; UNESCO Chhau 2010; NCERT Class 11 dance chapter). Optional applied: Odisha has two on the ministry list; Chhau "mainly instrumental"; unsourced "taught by some universities" for Gaudiya Nritya changed to "presented as a classical form by its practitioners". Published, no cover.
- Plan #80: [Chia Seeds Benefits: What the Evidence Really Shows, and How It Differs From Sabja](https://www.knewspaper.in/post/chia-seeds-benefits) (health-fitness). Gate 1: PASS (Teoh 2018, Pam 2024, Karimi 2024 meta-analyses; USDA FDC 170554 values; FSSAI Aug 2020 bulletin and 2019 chia oil standard; MSK cautions; ACG/HealthDay oesophageal case; Cleveland Clinic serving). Optional applied: case patient had a history of swallowing problems; sabja "grown widely in India and South-East Asia"; FAQ serving attributed to Cleveland Clinic. Published, no cover.
- Owner #5 GEO: not drafted. The row requires reading knowthecompany.com first; WebFetch of it was not approved in this unattended run (permission prompt timed out) and searches returned nothing from the domain. Row left open for a run where the site can be read (or the owner can describe the site's offering). Recorded in `ownerTopicNotes`.
- Civics #15 fiscal deficit (`daily/drafts/fiscal-deficit/`): failed twice (gate 1: Aditi Nayar quote overstated; D K Srivastava view misstated; gate 2: Pronab Sen statement not found in the cited Business Standard pieces; Srivastava paraphrase beyond his text). Every Budget at a Glance 2026-27 figure and the CGA Apr–Sep 2026 figure verified by both gates. All fixes applied; dropped per the rule (in `skippedCivics`); owner may ask for a re-gate (add the Apr–Oct CGA data due 30 Nov).
- Niche #41 shoe size chart (`daily/drafts/shoe-size/`): failed twice (gate 1: mm gap and UK 4 EU attribution; gate 2: measuring-method attribution to Nike vs Walkaroo, Walkaroo re-measuring by age, UK 6 comparison, Adidas kids' band names). All fixes applied; dropped per the rule (in `skippedNiche`); owner may ask for a re-gate.
- Plan rows skipped without drafting: #78 Writing Skills (no information gain; generic), #79 How to Write a Resume (duplicate of how-to-make-a-resume).
- Recheck of yesterday's (27 Nov) 3 articles (one review agent; live pages not fetched, source files checked): divisibility-rules OK (all numbers recomputed), irctc-cancellation-charges OK (G.S.R. 41(E) number and the connecting-train TDR limit not independently confirmed). Fixed and republished with the update script (cover kept):
  - gallstones-symptoms-causes: the table note "(the review gives no primary source for this)" on the Dutta "20 times" figure was wrong (Dutta cites Jayanthi et al., Indian J Gastroenterol 2016) -> note removed.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 471 article pages (468 incl. guest posts since the last rebuild + 3), mb 18.87 (below the 19.5 alert level), redirects 7 changed/7 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: Chia: ICMR-NIN IFCT nuts-and-oilseeds list not opened directly (gate confirmed the 21-food count only); alsi/halim being in IFCT not directly confirmed; USDA values via a FoodData Central mirror. Dances: the SNA "eight" rests on Narthaki/Deccan Herald/exam guides (no SNA page lists it); song languages per form not on an official page. US visa: the 18 Jun 2025 social-media start via Yale OISS's summary; Aug 2026 Embassy statement via Business Today; in.usembassy.gov could not be fetched.

Image prompts:
- US Visa Interview Questions: Common Questions and How to Answer Them (B1/B2 and F-1): create image for this article topic without any text
- Classical Dances of India: The Recognised Forms, Their States and How to Tell Them Apart: create image for this article topic without any text
- Chia Seeds Benefits: What the Evidence Really Shows, and How It Differs From Sabja: create image for this article topic without any text

### 2026-11-28 (after the morning run): covers from the owner for today's articles
The owner sent three images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit e5bc137), and set as covers:
- chia-seeds-benefits → c0f544_c7a442f3031541cc859b9f9c48bcc818~mv2.webp (1536×1024; bowls of chia and sabja, soaked glasses, a close-up split of both gels, benefit icons (muscle, gut, scale, heart, glucose meter, shield); no text). Note: the icons suggest weight/sugar benefits the article says are weakly supported.
- classical-dances-of-india → c0f544_2fb7cf70d84d4e9db1fe40af7d665314~mv2.webp (1672×941; eight dancers in classical costumes around a map of India with pins; illustrated, no identifiable people; no text).
- us-visa-interview-questions → c0f544_7e288db609274308bc19b102dec3e6a0~mv2.webp (1536×1024; applicant facing an officer at a desk, US flag, Statue of Liberty, passport and visa, icons for work/study/home/travel/family; no text).
All three set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 29 Nov morning run, so the pre-rendered pages show these covers from then.

### 2026-11-28: guest-post credit for team.orsella@gmail.com
Owner asked in chat to give team.orsella@gmail.com the ₹499 plan (1 credit). Added "Single guest post" (plan 57bd1c30-…) as a paid offline order for member ee3a562b-5f73-42d6-91c3-958234ded865 (orsella): order d9e1559b-01c1-375a-b1c2-891caf576274, ACTIVE, PAID, valid until 28 Nov 2027. (The order showed DRAFT for under a minute before turning ACTIVE/PAID on its own; no mark-as-paid needed.)

### 2026-11-29 (morning run, 09:36 IST; Sunday)
Day total before this run: 0. **4 published** (day total 4). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all four added to `pendingImages`). No held drafts or held owner articles. Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Topic sources: owner #5 (not drafted), civics #16, niche #42 and #43, plan #82 and #85. No trending topic (search budget kept for the gates).
- Civics #16: [How GST money is shared between the Centre and the states: CGST, SGST, IGST and the 41% rule](https://www.knewspaper.in/post/gst-sharing-centre-states) (finance). Gate 1: PASS (GSTN/All India Radio October 2026 figures; Budget Annex 10(k) back-to-back loans; PRS and 16fc.pdf on the 41% share and acceptance; PIB on the 56th Council and the new cess; Notification 03/2025-Compensation Cess (Rate); Deccan Herald, Business Insider, Deccan Chronicle and Business Today attributions confirmed; no party or officeholder named). Optional applied: October 2025 base marked "excluding cess". Published, no cover.
- Niche #42: [What Is a Good CIBIL Score? Free Ways to Check It and the RBI Rules That Changed](https://www.knewspaper.in/post/good-cibil-score) (finance). Gate 1: PASS (all circulars checked on rbi.org.in: CIC Directions 2025 of 28 Nov 2025 paras 4(2), 15, 21, 25, 41; Amendment Directions of 4 Dec 2025 in force 1 Jul 2026; RBI/2024-25/60; RBI/2023-24/72 and /73; RBI/2016-17/58; Ombudsman FAQ for the 2026 scheme). Optional applied: "If you are still not satisfied" made an H2 (so it isn't read as a FAQ), bank/UPI wording, excerpt wording, last FAQ wording. Published, no cover.
- Niche #43: [Home Loan Tax Benefits in 2026: Interest, Principal and Pre-EMI Under Old and New Regimes](https://www.knewspaper.in/post/home-loan-tax-benefits) (real-estate). Gate 1: PASS (sections 22, 110, 130, 131, 202 and Schedule XV of the 2025 Act on incometaxindia.gov.in; all three worked examples recomputed). Optional applied: "pre-EMI" named in the body; ₹30,000 cap also for repair loans; 202(2)(b)(ii); the unfound e-filing FAQ quote replaced by a reference to section 202(2)(a). Published, no cover.
- Plan #82: [Area of a Square: Formulas, Why It Is Side², Sq Ft to Gaj and Worked Examples](https://www.knewspaper.in/post/area-of-a-square) (education). Gate 1: PASS (every number recomputed; NOAA foot; Godrej Capital gaj; Orientbell tile sizes; Teachoo index of Ganita Prakash Ch. 6). Optional applied: "fencing fields", "can be" a 30 × 30 ft plot, excerpt "common mistakes". Published, no cover.
- Plan #85 cancer symptoms (`daily/drafts/cancer-symptoms/`): failed twice (gate 1: NCI "couple of weeks" misquote; gate 2: "especially early on" added to the NCI pain line). All figures verified by both gates; fixes applied; dropped per the rule (in `skippedPlan`); owner may ask for a re-gate.
- Owner #5 GEO: not drafted again; knowthecompany.com could not be read (WebFetch permission prompt timed out). Row left open; noted in `ownerTopicNotes`. The owner could describe the site's offering in chat, or approve the fetch in an attended session.
- Plan rows skipped without drafting: #81 ADHD Symptoms Causes (near-duplicate of add-vs-adhd), #83 What is Time Management (no information gain), #84 Resume Action Words (duplicate of resume-action-verbs).
- Recheck of yesterday's (28 Nov) 3 articles (one review agent; live pages not fetched, source files checked): us-visa-interview-questions OK, classical-dances-of-india OK, chia-seeds-benefits OK. No fixes needed. Not independently confirmed: Karimi 2024's 424 participants, the Ministry of Culture Chhau quote.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 476 article pages (471 + 4 today + 1 guest post), mb 19.05 (below the 19.5 alert level, but only ~12 more articles fit before it), redirects 5 changed/5 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: GST: the net CGST/SGST/IGST split and the GST Council newsletter quote were not checked against the GSTN PDF/newsletter themselves (secondary copies only); the 101st Amendment and 2022 end of compensation from general knowledge (gate confirmed). CIBIL: score bands are lenders' framing (Kotak/ClearTax), not RBI. Home loan: section 109(1)(b) confirmed via eztax.in only (official page didn't load). Square: NCERT PDF itself not opened (index and Urdu edition confirm the chapter).

Image prompts:
- How GST money is shared between the Centre and the states: CGST, SGST, IGST and the 41% rule: create image for this article topic without any text
- What Is a Good CIBIL Score? Free Ways to Check It and the RBI Rules That Changed: create image for this article topic without any text
- Home Loan Tax Benefits in 2026: Interest, Principal and Pre-EMI Under Old and New Regimes: create image for this article topic without any text
- Area of a Square: Formulas, Why It Is Side², Sq Ft to Gaj and Worked Examples: create image for this article topic without any text

### 2026-11-29 (after the morning run): covers from the owner, and a delimitation article on request
**Covers.** The owner sent four images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 748869b), and set as covers:
- area-of-a-square → c0f544_283753c2386049598ed93289ed387207~mv2.webp (1448×1086; grid of unit squares, tiles, a tiled room, a fenced field, tape measure; no text).
- home-loan-tax-benefits → c0f544_13eb176b84cb47e0bb5215eb92c14321~mv2.webp (1536×1024; house, calculator, coins, keys, hourglass, a two-column checklist with scales; no text).
- good-cibil-score → c0f544_85bc1e8b906d437ea142c5c35f49ff59~mv2.webp (1536×1024; score gauge on a laptop and phone, a card, gavel, calendar). Note: a gold emblem with a palm tree and tiger resembling the RBI's emblem sits on the building behind; the owner may want to swap it.
- gst-sharing-centre-states → c0f544_a3d281eaa56645dbaf4e184d11e6c211~mv2.webp (1448×1086; Parliament with a vault, rupee coins flowing from a shop across a map of India into a bowl and on to state buildings; no text).

**Delimitation.** The owner asked (in chat) for an article on the delimitation bill and "how it will decrease the voting power of south people". Research showed the Delimitation (Second) Bill, cleared by the Cabinet on 27 Nov and listed for 30 Nov, keeps each state's share (uniform 50% rise, shares frozen until 2051), so the south's share does not fall under it; the April 2026 approach (2011-census basis, defeated 298–230) would have cut it to about 20.5% per PRS. The owner chose a neutral explainer setting out the southern concerns (wider seat gap, the 2051 cliff, equal votes vs balance among states) with the government's position.
- Published: [Delimitation (Second) Bill 2026: What It Means for the South's Share of Lok Sabha Seats](https://www.knewspaper.in/post/delimitation-bill-southern-states) (sociology-and-society). No party named. No cover.
- Gate 1: FAIL (four vs five southern states; a Quint "quote" not in the source; Carnegie 2019 figures labelled as 2026 projections). Fixed. Gate 2: FAIL on one point I introduced while fixing (commission head "former" instead of "serving or former"). Fixed; the owner chose a third independent gate, which PASSED (its two clarity edits applied: the withdrawn April bills named; the third bill listed for 30 Nov).
- Site rebuild: published true, 477 pages, mb 19.1, redirects 1 changed/1 ok.
- Needs an update after 30 Nov: the bills' introduced text (rounding of odd seat counts, e.g. MP 43.5), any changes in Parliament, and the vote.

Image prompt (symbolic, no real people):
- Delimitation (Second) Bill 2026: What It Means for the South's Share of Lok Sabha Seats: create image for this article topic without any text
- Cover from the owner set later the same day: delimitation-bill-southern-states → c0f544_f22539eedc864ea5a485a3395c94ac27~mv2.webp (1536×1024; stylised India map with the south in blue, Parliament House, scales weighing seat blocks, gavel, a document with the national emblem; no text, no people). Flagged to the owner: the image uses the State Emblem (Lion Capital) twice, and the map outline is stylised. Pre-rendered page picks up the cover at the next rebuild (30 Nov morning run).

### 2026-11-30 (morning run, 09:36 IST; Monday)
Day total before this run: 0. **3 published** (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all three added to `pendingImages`). No held drafts or held owner articles; Monday, so no owner topic. Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Topic sources: civics #17, niche #44 and #45, plan #87. No trending topic (search budget kept for the gates).
- Civics #17: [What Is a PIL and How Do You File One? Who Can File, Court Fee, Steps and Landmark Cases](https://www.knewspaper.in/post/what-is-pil) (sociology-and-society). Gate 1: PASS (SC Rules 2013 Third Schedule ₹500; SC PIL guidelines of 1 Dec 1988 (pilguidelines.pdf); Form No. 33 in the 2017 SC practice handbook incl. the affidavit wording; Chaufal 18 Jan 2010 on Indian Kanoon incl. ₹1 lakh costs; Delhi HC PIL Rules 2010; CPGRAMS FAQ 21/30 days; Hussainara via SC Observer). No party or officeholder named. Optional applied: "admission to medical and other educational institutions", Form 33 "with what result", "national identity card number, if any". Published, no cover.
- Niche #44: [NIRF vs NAAC vs NBA: What College Rankings and Grades Mean and How to Use Them](https://www.knewspaper.in/post/nirf-vs-naac-vs-nba) (education). Gate 1: FAIL (Overall GO sub-parameters wrong: only exam results and PhDs; "report card" not in NIRF's FAQ; "early November" report not found). Fixed. Gate 2: PASS (NIRF 2025 Overall/Colleges framework PDFs; PIB 4 Sep 2025 release and toppers; NIRF FAQ quote; Careers360 28 Nov 2026: NIRF 2026 not released; NBA FAQ). Optional applied: "data from previous years, many metrics averaged over three years"; one repeated "October" cut. I also removed the unverified "NAAC asks institutions to post the peer team report" line and attributed the criterion weights to "NAAC's revised framework". Published, no cover.
- Plan #87: [Area of a Rhombus: 3 Formulas, Why ½d₁d₂ Works, Missing Diagonal and Worked Examples](https://www.knewspaper.in/post/area-of-a-rhombus) (education). Gate 1: PASS (every number recomputed; Ganita Prakash Grade 8 Part II Ch. 7 "Area" confirmed from a copy of the chapter PDF and Teachoo). Optional applied: kite wording, "the formula itself only needs perpendicular diagonals", two missing blank lines. Published, no cover.
- Niche #45 new Aadhaar app (`daily/drafts/aadhaar-app/`): failed twice (gate 1: two quotes not verbatim from the UIDAI fee circular and app FAQ; gate 2: FAQ "last updated" date stale and download figure superseded, ~7.5 crore by Nov 2026). Fees and features all verified; fixes applied; dropped per the rule (in `skippedNiche`); owner may ask for a re-gate.
- Plan #86 Relationship Help not reached this run (left open).
- Recheck of yesterday's (29 Nov) 5 articles (two review agents; live pages could not be fetched, source files checked): gst-sharing-centre-states OK, good-cibil-score OK, home-loan-tax-benefits OK, area-of-a-square OK, delimitation-bill-southern-states out of date. Fixed and republished with the update script (cover kept):
  - delimitation-bill-southern-states: the bills were introduced in the Lok Sabha on 30 Nov (All India Radio; voting slated before 3 Dec) → "listed for introduction… had not been formally introduced" replaced; "As reported so far" dropped from the quick answer; rounding line now says the bill text sets no rounding rule and the government's graphic rounds up (per the circulated bill texts / Pragativadi). Still needs an update after the vote. Not added: the new bill also raises the assembly cap from 500 to 650 (LiveLaw).
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 480 article pages (477 + 3), mb 19.2 (below the 19.5 alert level; roughly 8 more articles fit), redirects 3 changed/3 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: PIL: S.P. Gupta "any member of the public" wording seen only on a secondary site; High Court fees not given (vary by state). NIRF: NAAC criterion weights and the "two batches or six years" eligibility rule not read on naac.gov.in (site didn't load); NAAC binary-portal status as of Nov 2026 rests on secondary sources. Rhombus: ncert.nic.in file hegp207.pdf itself not opened. Home loan (recheck): whether the Finance Act 2026 changed section 22(1)(c) not checked.

Image prompts:
- What Is a PIL and How Do You File One? Who Can File, Court Fee, Steps and Landmark Cases: create image for this article topic without any text
- NIRF vs NAAC vs NBA: What College Rankings and Grades Mean and How to Use Them: create image for this article topic without any text
- Area of a Rhombus: 3 Formulas, Why ½d₁d₂ Works, Missing Diagonal and Worked Examples: create image for this article topic without any text

### 2026-11-30 (after the morning run): covers from the owner for today's articles
The owner sent three images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 2896eaf), and set as covers:
- area-of-a-rhombus → c0f544_134cb3b03db14f2f85ce2232568cc114~mv2.webp (1536×1024; a rhombus with perpendicular dashed diagonals on a notepad, three cards showing base × height, diagonals and an angle, calculator, compass, ruler; no text).
- nirf-vs-naac-vs-nba → c0f544_18778bdf414d4dcca2ce8e95acf02848~mv2.webp (1536×1024; three clipboards with a ranking chart, a rosette and a gear with a graduation cap in front of a campus building, books, cap, checklist with a magnifier; no text).
- what-is-pil → c0f544_30bfd66b55a041e9926b62e92cf42b00~mv2.webp (1672×941; a citizen handing a petition to a judge outside the Supreme Court building, a diverse group watching, scales, gavel, law book; no text). Note: the article's civics rule asks for no real people; the figures here are illustrated and not identifiable, and no officeholder is shown.
All three set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 1 Dec morning run, so the pre-rendered pages show these covers from then.

### 2026-11-30 (afternoon): owner's guest article on IPL records
The owner pasted a guest article (Kartik, Desi Cricket Adda) and asked to publish it now. Fact check found errors; the owner chose "publish with corrections". Published: [IPL Records Explained: Biggest Sixes, Fastest Centuries and More](https://www.knewspaper.in/post/ipl-records-explained) (sports, Knewspaper Editorial Team, author line kept in the text, no FAQ, no cover). Text in `daily/owner-articles/2026-11-30-ipl-records/`. Not in `state.published`, not counted in the daily cap (owner content).
- Corrected: season-sixes record now Vaibhav Sooryavanshi 65 (IPL 2026, Rajasthan Royals site, 27 May 2026); Gayle's 59 was 2012 and 51 was 2013 (article had them reversed); Russell 52 in 2019 (article said nobody else had crossed 50); Gayle's 30-ball hundred and 17 sixes are IPL records, not T20 records (Sahil Chauhan, Estonia, 27 balls and 18 sixes, June 2024); Kohli has 9 IPL hundreds (9th v KKR, May 2026, AIR), Buttler 7 second, Gayle 6; Kohli/Rohit sixes given as "both past 310" (Cricket Addictor table: Kohli 315, Rohit 314); unverified match/run counts for Kohli, Rohit and Dhoni removed; Russell "most dangerous active six-hitter" line removed; "highest score in all of T20" narrowed to IPL; Kohli's 973 kept without "the most runs in a season" claim (not rechecked after IPL 2026).
- Links: 3 to desicricketadda.com in the author bio; under the 19 Nov rule the first 2 do-follow, the 3rd nofollow.
- Site rebuild: published true, 481 pages, mb 19.25, redirects 1 changed/1 ok (also shows today's covers).

Image prompt:
- IPL Records Explained: Biggest Sixes, Fastest Centuries and More: create image for this article topic without any text
- Cover from the owner set later the same day: ipl-records-explained → c0f544_fe12af60e00f4d308a13f128b3d91b72~mv2.webp (1536×1024; gold trophy with blue ribbons, bat, helmet, gloves and ball on the outfield, a batter silhouette on the stadium screen; no text). Note: the trophy closely resembles the real IPL trophy. Pre-rendered page picks it up at the next rebuild (1 Dec morning run).

### 2026-11-30 (afternoon): 20 MB limit fixed by pre-rendering only the newest 300 articles
Owner asked to fix the upload-size problem (site at 19.25 MB of Wix static hosting's 20 MiB limit). Measured a page first: ~36 KB each (article text ~11–12 KB, layout ~11 KB, Google data ~3 KB), so slimming pages alone would only free ~3 MB. Changed `wix-preview/prerender/deploy.js`: `KEEP = 300` newest articles (by first-published date) plus `PIN` (empty) get a pre-rendered page; older articles' `/post/<slug>` redirects now point to `/post.html?slug=<slug>` (the live scripts already open those and show the old address and canonical); the delete guard now only refuses deleting pages of unknown articles.
- Rebuild: published true, 300 pre-rendered pages, 181 older pages removed, 181 redirects repointed (181 ok, 0 failed), mb 12.93 (was 19.25). The size now stays about level as new articles push the oldest out.
- Trade-off: the 181 older articles load their text after the page opens (as all articles did before November) and Google sees less on first crawl. Some older articles that were refreshed recently (e.g. csk-playing-11, rcb-playing-xi, highest-score-in-ipl-history) dropped out; add slugs to `PIN` to keep them pre-rendered.

### 2026-12-01 (morning run, 09:36 IST; Tuesday)
Day total before this run: 0. **3 published** (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all three added to `pendingImages`). No held drafts or held owner articles; Tuesday, so no owner topic. Drafts by separate drafting agents; each gated by fresh, independent agents (WebSearch/WebFetch only). Topic sources: civics #18, niche #46 and #47, plan #88 and #89. No trending topic (the five candidates filled the day's maximum).
- Plan #88: [Workout Journal: What to Log, a Sample Table and How to Check Your Week Against WHO and ICMR Targets](https://www.knewspaper.in/post/workout-journal) (health-fitness). Gate 1: PASS (WHO 2020 BJSM paper; ICMR-NIN DGI 2024 Guideline 10; CDC 0–10 scale and talk test; Michie 2009 and ACSM 2009 abstracts; all sums recomputed). Optional applied: Michie "self-regulation technique" wording, WHO "some physical activity is better than none", yoga FAQ softened (ICMR doesn't call yoga strength work). Not applied: ACSM "two sessions running" condition (only in the full text, not confirmed). Published, no cover.
- Niche #46: [Background Verification in India: What Companies Check (UAN, DigiLocker, DPDP) and How to Prepare](https://www.knewspaper.in/post/background-verification-process) (career). Gate 1: FAIL (EPF wage ceiling quoted as ₹15,000; raised to ₹25,000 by Gazette notification of 17 Sep 2026, PIB 23 Sep 2026). Fixed; PIB 14 Nov 2026 link added for the 13 May 2027 DPDP date. Gate 2: PASS (DPDP phases 13 Nov 2025 / 13 Nov 2026 / 13 May 2027; India Briefing's "13 March 2027" judged an error; EPFO Service History and date-correction rules; NAD FAQ verbatim). Optional applied: unsourced "offers are rarely lost" line reworded; Code on Social Security named. Published, no cover.
- Niche #47: [How to Check Food Adulteration at Home: FSSAI's DART Tests for Milk, Ghee, Honey, Spices and More](https://www.knewspaper.in/post/check-food-adulteration-at-home) (food). Gate 1: FAIL ("three" iodine tests, DART has two; no "see a doctor" line). Fixed, plus DART wording for green peas and ragi, and an iodine flame note. Gate 2: PASS (every test against eatrightindia.gov.in/dart; PIB 31 Jul 2026 "44 tests"; helpline 1800112100 24x7; grievance channels; Section 40 FSS Act). Optional applied: slaked-lime tests named among the exclusions; silver leaf shreds "likely aluminium, FSSAI says". Published, no cover.
- Civics #18 Lok Sabha vs Rajya Sabha (`daily/drafts/lok-sabha-vs-rajya-sabha/`): failed twice (gate 1: delimitation status paragraph incomplete, PRS figure 815 not 816; gate 2: women's reservation presented as created by the 132nd Amendment Bill though it dates from the 106th Amendment (2023), and the Rajya Sabha emergency-approval line left out the new Lok Sabha's 30-day approval). All fixes applied; dropped per the rule (in `skippedCivics`); the delimitation paragraph needs the 1 Dec vote result before any re-gate. So no civics article today.
- Plan #89 Words to Describe Yourself (`daily/drafts/words-to-describe-yourself/`): failed twice (gate 1: SSB Self Description Test format credited to The Tribune, which doesn't say it; gate 2: only the excerpt, which promised five-word sample answers). Content passed otherwise; fixes applied; dropped per the rule (in `skippedPlan`).
- Plan #86 Relationship Help: skipped without drafting (vague query, no information gain).
- Civics list ran out: added 6 rows (#19 CAG, #20 presidential election, #21 anti-defection law, #22 consumer complaints/e-Daakhil, #23 collegium, #24 Model Code of Conduct), none duplicating site articles.
- Recheck of yesterday's (30 Nov) articles (one review agent; source files checked): what-is-pil OK (Chaufal ₹1 lakh costs and paras 192/198 confirmed; CPGRAMS 21 days); area-of-a-rhombus OK (all numbers recomputed); nirf-vs-naac-vs-nba 1 error, fixed and republished: the Overall Graduation Outcomes row now lists placements and higher studies, median salary, exam results and PhDs (NIRF 2025 report). ipl-records-explained (owner content) not rechecked.
- delimitation-bill-southern-states (29 Nov) updated and republished: status now says the bills were debated past midnight and the Lok Sabha vote was scheduled for 4 pm on 1 Dec (AIR, ETV Bharat), plus the half-of-states ratification; rounding line corrected (the graphic rounds some halves up and some down: 816, not the 824 that rounding every half up would give); "32.1%" → "about 32%". **Needs another update after today's 4 pm vote.**
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 300 pre-rendered pages (3 oldest dropped out), mb 12.93, redirects 6 changed/6 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: Food: the foscos.fssai.gov.in/consumergrievance link is confirmed on FSSAI's own pages but couldn't be opened from here; the News Minute competitor page was not read. Background verification: Instahyre competitor page not read; masked-Aadhaar mention not sourced. Workout journal: "vigorous minutes count roughly double" is stated as an inference from WHO's ranges; the doctor-check list beyond ICMR's wording is general advice.

Image prompts:
- Workout Journal: What to Log, a Sample Table and How to Check Your Week Against WHO and ICMR Targets: create image for this article topic without any text
- Background Verification in India: What Companies Check (UAN, DigiLocker, DPDP) and How to Prepare: create image for this article topic without any text
- How to Check Food Adulteration at Home: FSSAI's DART Tests for Milk, Ghee, Honey, Spices and More: create image for this article topic without any text

### 2026-12-01 (after the morning run): covers from the owner for today's articles
The owner sent three images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 3156627), and set as covers:
- workout-journal → c0f544_7d0586c8c8bb48949dc68a7d3f400a44~mv2.webp (1536×1024; spiral log with a strength/run/cycle/yoga grid, dumbbells, shaker, a week calendar with ticks, target clipboard, fruit; no text). Note: the smartwatch shows activity rings that closely resemble Apple's.
- background-verification-process → c0f544_036604382d3f40e296205646069e270c~mv2.webp (1536×1024; laptop profile check with a magnifier, ID card, cloud-folder phone app, shield and lock, cap and books, checklist, certificate; no text). Note: the clipboard logo resembles EPFO's emblem, and the ID card carries the State Emblem (Lion Capital) and a tricolour like an Aadhaar card.
- check-food-adulteration-at-home → c0f544_5a9fbc3d10c2454e9669c32477461cf5~mv2.webp (1536×1024; milk jug, a dropper turning milk blue-purple, ghee, honey drop in water, turmeric, chilli, pepper, a magnifier on turmeric powder; no text). Note: it also shows a dropper-bottle test kit and colour strip, which DART doesn't use.
All three set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 2 Dec morning run, so the pre-rendered pages show these covers from then.

### 2026-12-02 (morning run, 09:36 IST; Wednesday)
Day total before this run: 0. **2 published** (day total 2). Chrome/ChatGPT tools were not available in this cloud run, so no covers (both added to `pendingImages`). No held drafts or held owner articles. Wednesday owner topic: only owner #5 (GEO) is open, and knowthecompany.com still couldn't be read (WebFetch permission request timed out), so not drafted; row left open. Five drafts by separate drafting agents, each gated by fresh independent agents (WebSearch/WebFetch only). No trending topic (five candidates already filled the day's maximum).
- Plan #92: [Speed Distance Time Triangle: Formula, km/h to m/s (5/18), Train Problems and Average Speed](https://www.knewspaper.in/post/speed-distance-time-triangle) (education). Gate 1: PASS (every calculation recomputed; NCERT Class 7 Curiosity Ch 8 PDF; SSC CGL 2026 notice Tier-I/II "Time and distance"). Published, no cover.
- Niche #49: [EPF Withdrawal Rules: How Much You Can Withdraw, When and How to Claim Online](https://www.knewspaper.in/post/epf-withdrawal-rules) (finance). Gate 1: PASS (EPFO 238th CBT brief; EPF Scheme 2026, G.S.R. 525(E), 29 Jun 2026; 240th CBT 19 Nov 2026 decisions not yet notified; Section 392(7) and Form 121). Optional applied: interest 8.25% now cited for 2025-26; TDS threshold "₹50,000 or more"; "notified on 29 June 2026". Published, no cover.
- Civics #19 CAG (`daily/drafts/cag/`): failed twice (gate 1: 2G section left out the CBI appeal pending in the Delhi HC since 22 Mar 2024; "governments contest findings" described a JPC draft; gate 2: coal judgment dates, illegal 25 Aug 2014, 214 cancelled 24 Sep 2014). Fixes applied; dropped per the rule (in `skippedCivics`). So no civics article today.
- Niche #48 Passport online (`daily/drafts/passport-online/`): failed twice (gate 1: every fee was the old schedule; fees rose from 1 Jul 2026 under the Passports (Amendment) Rules 2026, ₹2,500 normal / ₹5,000 Tatkal total, PCC ₹750; gate 2: "14 years" attributed to MEA/AIR, missing 10% discount for children up to 8 and over-60s, normal dispatch cell). Fixes applied; dropped per the rule (in `skippedNiche`).
- Plan #90 Asthma symptoms and causes (`daily/drafts/asthma/`): failed twice (gate 1: reversibility line credited to NHS, COPD row "not usually linked"; gate 2: FAQ misstated MoHFW AQI bands). Fixes applied; dropped per the rule (in `skippedPlan`).
- Recheck of yesterday's (1 Dec) articles (one review agent; published text in drafts): workout-journal, background-verification-process, check-food-adulteration-at-home all OK. Could not open: PIB PRID 2292341 (source of the food article's "44 tests"), PIB PRID 2336151, eatrightindia.gov.in/dart.
- delimitation-bill-southern-states updated and republished: status now says the Lok Sabha passed the bills on 1 Dec (ETV Bharat, Business Standard), the 132nd Amendment Bill got 363 for and 166 against (Business Standard; 353 needed), and the Rajya Sabha takes them up in a two-day sitting from 2 Dec; ratification by half the states then follows. **Needs another update after the Rajya Sabha vote.** Unsure: outlets differ on whether 363-166 was the amendment's or the Delimitation Bill's count, and on one abstention; no PIB/Sansad TV/PRS record found.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 300 pre-rendered pages, mb 12.94, 2 pages dropped out (6-must-have-oversized-streetwear-clothes and ipl-records-explained, the latter apparently because its first-published date is older), redirects 3 changed/3 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: Speed article's Class 9 chapter name confirmed only from textbook-solution sites (ncert.nic.in PDF didn't load). EPF: the 240th CBT meeting rests on Deccan Herald, Pioneer and Upstox (PIB release not read); the scheme's in-force date varies between 29 Jun and 1 Jul in sources.

Image prompts:
- Speed Distance Time Triangle: Formula, km/h to m/s (5/18), Train Problems and Average Speed: create image for this article topic without any text
- EPF Withdrawal Rules: How Much You Can Withdraw, When and How to Claim Online: create image for this article topic without any text

### 2026-12-02 (after the morning run): covers from the owner for today's articles
The owner sent two images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 9482b15), and set as covers:
- epf-withdrawal-rules → c0f544_5c5de1288d6f4e27888c662042a9ee1c~mv2.webp (1536×1024; laptop showing a gear with an umbrella over a family and a rupee stack, coin jar with ₹, checklist, calendar, hourglass, phone with a bank icon; no text). Note: the gear-and-umbrella icon looks like a generic social-security symbol, not EPFO's logo.
- speed-distance-time-triangle → c0f544_e6d23962271e4e11abc0497b69941ad0~mv2.webp (1536×1024; a triangle with a stopwatch on top, a map route bottom-left and a speedometer bottom-right, a train and a car behind, books, notebook, calculator; no text). Note: the picture puts time at the top, while the article's triangle has distance at the top.
Both set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 3 Dec morning run, so the pre-rendered pages show these covers from then.

### 2026-12-02 (afternoon): owner's guest article on gold prices
The owner sent a .docx ("Gold Price Today in India: Why the Rate You Track May Differ From the Price You Pay", promoting Aspect Bullion) with "publish this article now". Published as sent: [Gold Price Today in India](https://www.knewspaper.in/post/gold-price-today-in-india) (finance, Knewspaper Editorial Team, no gate, no FAQ). Not in `state.published`, not counted in the daily cap (owner content). Text and the .docx in `daily/owner-articles/2026-12-02-gold-price/`.
- Changes: bold section titles → H2; the docx's "Meta Description:" line used as the SEO description; two stray spaces before full stops and one unmatched opening quote removed. Wording otherwise untouched, including a few awkward sentences (e.g. "999 for investments would be too easy and 995 for jewellery-making").
- Links: ibjarates.com and aspectbullion.com, both do-follow (first 2 under the 19 Nov rule), opening in a new tab.
- Cover: the docx's own image (1200×814; gold bar marked 999.9 FINE GOLD 1 kg, a tablet chart, a balance scale, TAXES (GST) and MAKING CHARGES labels). Note: it contains text, unlike the site's other covers. Saved as `daily/images/gold-price-today-in-india.webp`, imported → c0f544_1552bc9111544d56b6059260e479c29a~mv2.webp.
- Site rebuild: published true, 300 pages, mb 12.94, 1 old page dropped out (affordable-localities-in-gurgaon), redirects 2 changed/2 ok. This also brings in today's two covers.

### 2026-12-03 (morning run, 09:36 IST; Thursday)
Day total before this run: 0. **3 published** (day total 3). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all three added to `pendingImages`). No held drafts or held owner articles; Thursday, so no owner topic. Five drafts by separate drafting agents, each gated by fresh independent agents (WebSearch/WebFetch only). No trending topic and no further drafts after the five: two failed twice, and the search budget was largely spent.
- Civics #20: [How Is the President of India Elected? The Electoral College and the Value of Each Vote](https://www.knewspaper.in/post/how-is-the-president-of-india-elected) (sociology-and-society). Gate 1: FAIL (the 1971 freeze was attributed to the 84th Amendment alone; it was first written in by the 42nd Amendment in 1976, until 2000, and extended to 2026 by the 84th). Fixed, plus "proviso to the Explanation to Article 55". Gate 2: PASS (all 15 table rows, 4,809 electors, 10,86,431 total and quota 5,43,216 against ECI Leap of Faith Vol. 2 p. 218; ECI Press Note 56/2022; Lok Sabha Secretariat booklet; 132nd Amendment Bill text, clause 2 and 3; 131st Bill failed 17 Apr 2026; Lok Sabha passage 1 Dec, 363-166; check 7 passed). Applied: "for a selection of states" before the table. Published, no cover. **Needs an update after today's Rajya Sabha vote on the 132nd Amendment Bill** (status line says the vote was due later on 3 Dec).
- Niche #51: [How to Calculate CBSE Class 10 Percentage: Best of Five, Skill Subject and Two-Exam Rules](https://www.knewspaper.in/post/cbse-class-10-percentage-calculation) (education). Gate 1: PASS (all three worked examples recomputed; Tribune 1 Dec 2023 quotes; CBSE press release 18 Jul 2026; notification of 14 Feb 2026; Secondary Curriculum 2025-26; CCE FAQs 2013-14 9.5 x CGPA; circular of 21 Mar 2017). Not applied (optional): a note on CBSE's 29 Oct 2026 revised scheme for the 2028 batch. Published, no cover.
- Plan #93: [How to Declutter Your Home: Where Things Go in India](https://www.knewspaper.in/post/how-to-declutter-your-home) (career, the Self-Improvement mapping; the gate suggested sociology-and-society might fit better). Gate 1: PASS (E-Waste Rules 2022 in force 1 Apr 2023; PIB 2 Jun 2023 RRR centres; CDSCO take-back guidance and 17-entry flush list; SWM Rules 2026 four streams from 1 Apr 2026; Sanchar Saathi and the 9/6 SIM limit; Income-tax Act 2025 from 1 Apr 2026). Applied: "authorised by" your State Pollution Control Board; a missing blank line. Published, no cover.
- Niche #50 Model Tenancy Act (`daily/drafts/model-tenancy-act/`): failed twice (gate 1: left out the UTs, Chandigarh's extension of Assam's 2021 Act and J&K's Tenancy Act 2025; gate 2: the Chandigarh lines missed the Punjab and Haryana High Court's 29 May 2026 order keeping the extension in abeyance). Fixes applied; dropped per the rule (in `skippedNiche`).
- Plan #91 Dopamine (`daily/drafts/dopamine/`): failed twice (gate 1: Schultz drinks-machine example and Tele-MANAS source description; gate 2: SHUT clinic "first service for excessive technology use", Deccan Herald says excessive gaming). Fixes applied; dropped per the rule (in `skippedPlan`).
- Recheck of yesterday's (2 Dec) articles (one review agent; published text in drafts): speed-distance-time-triangle OK (all calculations recomputed; NCERT chapter names confirmed); epf-withdrawal-rules OK (240th CBT decisions still not notified as of 29 Nov per Legal500/CalcGuru; 8.25% for 2025-26 ratified; Section 392(7); Form 121). gold-price-today-in-india (owner content) not rechecked. Suggestions not applied, for the owner or a later run: the speed article's SSC link is the CGL 2025 notice PDF while the text says 2026; the EPF EPS line "gives up the monthly pension that 10 years of EPS membership earns" could be clearer (EPS withdrawal is possible only with under 10 years' service); the illness row's "No limit" could read "No limit stated"; PIB's 19 Nov release (rejection ratio down to 7.82%) could be cited.
- delimitation-bill-southern-states: not updated this run (the Rajya Sabha vote was due on the evening of 3 Dec); **needs the result in the next run**, together with the President-election article's status line.
- Step 5b (links from older articles) not done this run.
- Site rebuild: the deploy.js upload returned a gateway 504 twice, but the files had landed (397 files, 300 pre-rendered pages, today's three pages and sitemap entries present). The redirect step after the upload had not run, so it was run on its own with deploy.js's redirect logic: 6 changed, 6 ok (3 new articles, 3 older articles that dropped out of the newest 300: fees-of-icse-schools-in-hinjewadi-pune, decoding-security-deposits-a-guide-to-renting-flats-in-mumbai, 5-ways-to-style-oversized-t-shirts-for-men). `mb` not reported because of the 504 (it was 12.94 yesterday).
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: President article: census reference date 1 March 2027 (snow-bound areas 1 October 2026) given only as 1 March 2027; ETV Bharat/AIR not fetched by the second gate (The Federal and NationPress agree). CBSE: "better of the two" is applied subject by subject in the example, while the July 2026 press release does not say per subject. Declutter: RRR centres' current operation not confirmed (article tells readers to check with their city); special care waste examples come from summaries, not the rules' text.

Image prompts:
- How Is the President of India Elected? The Electoral College and the Value of Each Vote: create image for this article topic without any text
- How to Calculate CBSE Class 10 Percentage: Best of Five, Skill Subject and Two-Exam Rules: create image for this article topic without any text
- How to Declutter Your Home: Where Things Go in India: create image for this article topic without any text

### 2026-12-03 (after the morning run): covers from the owner for today's articles
The owner sent three images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 758d119), and set as covers with `set-cover-template.js`:
- how-is-the-president-of-india-elected → c0f544_e635da22fa3c4a969b9b131a65f23680~mv2.webp (1536×1024; Rashtrapati Bhavan behind, two Parliament buildings in circles feeding an "electors" icon, a hand dropping a ticked ballot into a box, a balance scale with groups of people, calculator, books, Indian flag; no text). No identifiable person (only an anonymous hand), in line with the civics image rule.
- cbse-class-10-percentage-calculation → c0f544_f6f013d945c1415ebcd336f95d97eb1e~mv2.webp (1536×1024; clipboard table with ticks and one gear row, an arrow to a gold % sign, calculator, books, notebook with pass/fail papers, a four-of-five star bar, trophy; no text). Note: the star rating and gear row don't match anything in the article; harmless.
- how-to-declutter-your-home → c0f544_82699065744347e2aae07a2bf963242e~mv2.webp (1536×1024; a messy living room on the left, an arrow to a tidy room with labelled-free baskets of clothes, books, toiletries and toys on the right; no text).
All three set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 4 Dec morning run, so the pre-rendered pages show these covers from then.

### 2026-12-03 (afternoon): owner's guest article on choosing a home for long-term living
The owner sent a .docx with "publish this article now". Published as sent: [How to Choose the Right Residential Property for Long-Term Living](https://www.knewspaper.in/post/choose-residential-property-for-long-term-living) (real-estate, Knewspaper Editorial Team, no gate, no FAQ). Not in `state.published`, not counted in the daily cap (owner content). Text, meta and the .docx in `daily/owner-articles/2026-12-03-residential-property/`.
- Changes: bold section titles → H2; title from the docx's first line; slug, seoTitle, SEO description and excerpt written (the docx had none). Wording untouched, including the lower-case anchors.
- Links: narangmulund.com and kalpataruthane.com do-follow, sheth-vasantlawns.com nofollow (19 Nov rule: first 2 do-follow), all bold, opening in a new tab.
- Overlaps in subject with factors-before-buying-first-home (owner content of 24 Nov).
- No cover. Image prompt: How to Choose the Right Residential Property for Long-Term Living: create image for this article topic without any text
- Site rebuild: published true, 300 pages, mb 12.94, 1 old page dropped out (jeans-vs-cargos-which-streetwear-staple-should-men-rock), redirects 2 changed/2 ok. This also brings in today's three covers.
- Cover (owner sent it in chat afterwards): converted to WebP q80 (1536×1024), saved as `daily/images/choose-residential-property-for-long-term-living.webp`, imported from the repo's raw URL (commit deb69db) → c0f544_a7674f36e9f44782b923ac8d74314d88~mv2.webp and set with `set-cover-template.js`. Picture: apartment towers with a pool and play area, a ring of icons (location pin, metro, shield, park, gym, shopping cart) around a house, a checklist, keys and a building model; no text. The pre-rendered page shows it after the next rebuild (4 Dec morning run).

### 2026-12-04 (morning run, 09:36 IST; Friday)
Day total before this run: 0. **4 published** (day total 4). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all four added to `pendingImages`). No held drafts or held owner articles; Friday, so no owner topic. Five drafts by separate drafting agents, each gated by fresh independent agents (WebSearch/WebFetch only). All five failed gate 1 on fixable points; four passed gate 2. No trending topic (the search budget went on the five drafts, their ten gates and the recheck).
- Civics #21: [What Is the Anti-Defection Law? The Tenth Schedule Explained, With Key Supreme Court Rulings](https://www.knewspaper.in/post/anti-defection-law) (sociology-and-society). Gate 1: FAIL (the 2026 section covered only the Rajya Sabha merger and left out the two Lok Sabha merger disputes, so the choice of examples looked one-sided; also Subhash Desai "settled" overstated, 170th Law Commission paraphrase, "most of the litigation", an empirical claim credited to the 1985 Statement of Objects). Fixed. Gate 2: PASS (every 2025–26 item checked against LiveLaw, SC Observer, Scroll, Outlook; check 7 passed, no party named). Applied gate 2's optional fixes: Lok Sabha Rules 1985 instead of an unverified "2008 announcement", the July 2026 SC listing of the Goa appeal, PIL notice wording, PRS's counter-view on stability. Published, no cover.
- Niche #52: [How to Activate eSIM on Jio, Airtel, Vi and BSNL: Steps for iPhone and Android](https://www.knewspaper.in/post/how-to-activate-esim) (technology). Gate 1: FAIL (Airtel's 4-hour window wrongly given for Vi; QR-code warning credited to Airtel; a Jio statement not on Jio's pages). Fixed. Gate 2: PASS (Jio SMS PDF of 31 May 2025, Airtel eSIM page and blog, Vi guide of 2 Mar 2026, DoT letter of 27 Sep 2022, PIB 2171718 for BSNL Kerala). Applied: Jio "proof of identity" wording, Pixel transfer path ("Add SIM"), Vi app not limited to postpaid. Published, no cover.
- Niche #53: [Probation Period Rules in India: Length, Notice, Leave, Confirmation and Termination](https://www.knewspaper.in/post/probation-period-rules) (career). Gate 1: FAIL (LiveLaw's summary quoted as the Bombay HC's words; Delhi Shops Act's 2026 amendment limiting it to 20+ employees missing; notice FAQ wrong). Fixed. Gate 2: PASS (Model Standing Orders 2026 S.O. 2312(E) via JSA/taxheal; Delhi Act sections 22, 30 and the 2026 amendment; Jhavar, Dipti Prakash Banerjee, Kirloskar). Applied: JSA credited to its own newsletter (no Mondaq copy found), Kirloskar decided under the pre-code standing orders, Dipti's lesson limited to government bodies and industrial disputes. Published, no cover.
- Plan #95: [Heat Exhaustion: Symptoms, Causes, First Aid and When It Becomes Heat Stroke](https://www.knewspaper.in/post/heat-exhaustion-symptoms-causes) (health-fitness). Gate 1: FAIL ("six heat-related illnesses" credited to NCDC's manual, which lists five; same in the excerpt). Fixed. Gate 2: PASS (IMD heat-wave FAQ, NCDC 2026 advisory and both NPCCHH manuals, NHS, Mayo). Applied: danger-sign attributions split between NHS, IMD and NCDC; "normal core temperature" as in the manual; "pale or flushed skin". Published, no cover.
- Plan #94 New Teacher Resume (`daily/drafts/teacher-resume/`): failed twice (gate 1: KVS TGT B.Ed 50% cut-off, integrated-degree acceptance overstated, one-year B.Ed presented as approved, older CTET certificates; gate 2: the one-year B.Ed still read as a live proposal, though the Education Ministry told the Lok Sabha on 23 Mar 2026 there is none). Fixes applied; dropped per the rule (in `skippedPlan`).
- Recheck of yesterday's (3 Dec) articles (one review agent; published text in drafts): cbse-class-10-percentage-calculation and how-to-declutter-your-home OK (all worked examples recomputed). how-is-the-president-of-india-elected needed the Rajya Sabha result: **updated and republished** — the Rajya Sabha passed the 132nd Amendment Bill on 3 Dec by 177–65 (Outlook, The Hans India); also linked "anti-defection law" to the new article (step 5b). **delimitation-bill-southern-states updated and republished** with the same result (companion bills also passed; state ratification and assent still to come). Optional suggestions not applied: declutter FAQ "strong painkillers and sedatives" (methylphenidate is a stimulant) → "strong painkillers, sedatives and similar drugs"; note that the RRR campaign ran 15 May–5 Jun 2023; the 131st Bill's 298–230 vote could be added to the President article; a "best five must include a language" line in the CBSE article. Could not open: CBSE press release 18 Jul 2026, CBSE notification 14 Feb 2026, PIB PRID 1929389.
- **Delimitation/132nd Amendment: needs a further update once half the state legislatures ratify and the President assents.**
- Step 5b: one link added (president article → anti-defection-law); no other older article mentioned today's topics in a linkable phrase that was checked.
- Site rebuild: published true, 300 pre-rendered pages, mb 12.94, 4 older pages dropped out of the newest 300 (best-pg-in-dayalbagh-agra, cheapest-rent-in-delhi, is-noida-expensive, minimum-rent-in-hyderabad), redirects 8 changed/8 ok. This also brings in yesterday's four covers.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: anti-defection: Kihoto's 3:2 split and exact review grounds left out; result of the last three Telangana petitions not reported. eSIM: Airtel's SMS route rests on its help blog (main page shows only the app); BSNL "nationwide" rests on India TV/Tata Communications reports; BSNL and Airtel publish no fee. Probation: the 6+3 months rule is checked only for the services schedule; the Indian Kanoon link (doc 1028600) was confirmed via future.indiankanoon.org, not fetched directly. Heat: emergency numbers differ by source (IMD 108/102, NCDC 112), and the article says which says what.

Image prompts:
- What Is the Anti-Defection Law? The Tenth Schedule Explained, With Key Supreme Court Rulings: create image for this article topic without any text
- How to Activate eSIM on Jio, Airtel, Vi and BSNL: Steps for iPhone and Android: create image for this article topic without any text
- Probation Period Rules in India: Length, Notice, Leave, Confirmation and Termination: create image for this article topic without any text
- Heat Exhaustion: Symptoms, Causes, First Aid and When It Becomes Heat Stroke: create image for this article topic without any text
(Civics image: a symbolic scene, no real people — e.g. an empty legislature chamber with a gavel and a rulebook.)

### 2026-12-04 (after the morning run): covers from the owner for today's articles
The owner sent four images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 4c1a3c8), and set as covers with `set-cover-template.js`:
- probation-period-rules → c0f544_05f0eb78d19f451380e996e1a14706fc~mv2.webp (1536×1024; a clipboard checklist ringed by icons for a handshake, a stopwatch, a calendar, a beach chair and a person leaving with a box; laptop, ID badge; no text).
- heat-exhaustion-symptoms-causes → c0f544_7874b4d0a6314d92b8da213b8dbdcb07~mv2.webp (1536×1024; a sweating young man in the shade holding his head, towel round his neck, with water, lemons, an ice pack and a first-aid box; no text).
- how-to-activate-esim → c0f544_daad2e62386c4539bccad1336605fc02~mv2.webp (1536×1024; an iPhone and an Android phone with glowing SIM chips and toggles). Note: it shows the Airtel, Jio, Vi and BSNL logos (the Vi logo reads "VI"), plus the Apple and Android logos, unlike the site's other covers, which avoid logos and text.
- anti-defection-law → c0f544_0353b9cb391f4311b71198dfe6fb621d~mv2.webp (1536×1024; a balance with orange figures on one pan and blue figures on the other, one figure moving off to a red figure, a gavel, law books, the Indian flag, a Parliament model and the Supreme Court building; no text, no real people). Note: the orange/blue/red figures could be read as party colours by some readers; the article itself names no party.
All four set to cover true in `state.published` and removed from `pendingImages` (now empty). The pre-render rebuild is left to the 5 Dec morning run, so the pre-rendered pages show these covers from then.

### 2026-12-05 (morning run, 09:36 IST; Saturday)
Day total before this run: 0. **2 published** (day total 2). Chrome/ChatGPT tools were not available in this cloud run, so no covers (both added to `pendingImages`). No held drafts or held owner articles. Saturday owner topic: the only open row, GEO (owner #5), again could not be done because knowthecompany.com could not be read (WebFetch permission request timed out; no search results from the domain); row left open (note in `ownerTopicNotes`). Five drafts by separate drafting agents, each gated by fresh independent agents (WebSearch/WebFetch only). No trending topic (search budget spent on the five drafts, eight gates and the recheck).
- Plan #97: [Math Equations: Types, How to Solve Each (Worked Examples) and Where They Come in NCERT](https://www.knewspaper.in/post/math-equations) (education). Gate 1: PASS (all eight worked examples recomputed; Ganita Prakash Class 7 Ch 7 "Finding the Unknown", Class 8 has no equations chapter, Ganita Manjari Class 9 Ch 13 "Two Variables, One Line", Class 10 still on the rationalised book in 2026–27, Class 11 Ch 4). Applied: "equations properly start in Class 7" in the new books. Published, no cover.
- Plan #96: [What Is LSD? Effects, Risks and Why It Is Illegal in India Under the NDPS Act](https://www.knewspaper.in/post/what-is-lsd) (health-fitness). Written as a health-and-law explainer with no dosing, use or sourcing information. Gate 1: PASS (NDPS S.O. 1055(E) quantities 0.002 g / 0.1 g; Section 22 as amended 2014; Hira Singh 2020; H.S. Arun Kumar, Bombay HC at Goa 2022; NCB June 2023 seizure; NIDA DrugFacts; FRANK; DEA on NBOMe; helplines 14446 and 14416). Applied the gate's optional points: the Supreme Court's September 2025 notice on a challenge to Hira Singh; two phase 3 trials (Sept and Nov 2026 reports) after a single supervised dose; HPPD and tolerance wording matched to NIDA. Published, no cover.
- Civics #22 Consumer complaint (`daily/drafts/consumer-complaint/`): failed twice, both times only on the NCH partner-company figure (gate 1: 1,169 credited to a December 2025 PIB note, actually 30 Jan 2026, NCH site says 2,000+; gate 2: the government told the Lok Sabha 1,853 in Aug 2026). Fix applied; dropped per the rule (in `skippedCivics`). Worth re-gating: everything else verified twice.
- Niche #54 Types of dal (`daily/drafts/types-of-dal/`): failed twice (gate 1: "open pan" for a Mattson cooker test; Telugu missing from the masoor note; gate 2: Hawkins does list black-eyed beans, 6/15 min; lectin note lacked when to see a doctor). Fixes applied; dropped per the rule (in `skippedNiche`).
- Niche #55 DigiYatra (`daily/drafts/digiyatra/`): failed twice (gate 1: Mangaluru and Dehradun launches missing, "complement, rather than replace" quote misworded and misattributed, 14-day DYCE log missing; gate 2: unsourced "Ministry promoted the family set-up in Sept 2025", incomplete sharing list). Fixes applied; dropped per the rule (in `skippedNiche`).
- Recheck of yesterday's (4 Dec) articles (one review agent): how-to-activate-esim, probation-period-rules and heat-exhaustion-symptoms-causes OK. **anti-defection-law fixed and republished**: "rejected seven petitions in December 2025" → "rejected petitions against five MLAs in December 2025, two more on 15 January 2026 and one on 4 February 2026" (The News Minute 12 Mar 2026, AIR 15 Jan 2026; LiveLaw's "seven" was the likely source of the error). Optional, not applied: on 1 Dec the 20 rebel MPs voted against their party's whip on the delimitation bill; SC order of 4 Dec on keeping a related plea on its 14 Dec list; Goa merger appeal listed for December; eSIM: Jio's +91 70188 99999 is for the SIMCHG and consent SMS abroad, "(ICCID)"; probation: Delhi Act s.22 also gives 12 days sick/casual leave; heat: NCDC says full acclimatisation takes 10–15 days.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 300 pre-rendered pages, mb 12.96, 2 older pages dropped out of the newest 300 (best-residential-places-to-live-in-hyderabad, cost-of-living-in-hyderabad), redirects 4 changed/4 ok. This also brings in yesterday's four covers.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: LSD: Section 27 tier for LSD consumption left general ("jail, a fine or both"); "a modest number of blotters can cross 0.1 g" is reasoning from the court ruling, no blotter weight sourced; Tele-MANAS 1-800-891-4416 and all-states coverage not re-confirmed by the gate; "DT120, earlier MM120" inferred from the trial ID and company rename. Math: Class 7 and Class 8 Part II chapter lists confirmed from education sites, not NCERT's own PDF; new Class 10 books may arrive for 2027–28.

Image prompts:
- Math Equations: Types, How to Solve Each (Worked Examples) and Where They Come in NCERT: create image for this article topic without any text
- What Is LSD? Effects, Risks and Why It Is Illegal in India Under the NDPS Act: create image for this article topic without any text
(LSD image: keep it non-glamorising, e.g. a brain silhouette with distorted colour patterns beside a judge's gavel and a helpline phone; no blotters or drug use shown.)

### 2026-12-06 (morning run, 09:36 IST; Sunday)
Day total before this run: 0. **4 published** (day total 4). Chrome/ChatGPT tools were not available in this cloud run, so no covers (all four added to `pendingImages`). No held drafts or held owner articles. Sunday owner topic: the only open row, GEO (owner #5), again could not be done because knowthecompany.com could not be read (WebFetch permission request timed out); row left open (note in `ownerTopicNotes`). Five drafts by separate drafting agents (instructions now include an attribution self-check, since most past gate failures were misattributed quotes), each gated by fresh independent agents (WebSearch/WebFetch only). Four passed gate 1; one failed twice. No trending topic (search budget spent on drafts, gates, the recheck and the niche-list refill).
- Niche #56: [Gratuity Under the New Labour Codes: Eligibility, Formula and Worked Examples](https://www.knewspaper.in/post/gratuity-calculation) (finance). Gate 1: PASS (all examples recomputed; PIB PRID 2192463 for 21 Nov 2025; Labour Ministry FAQs incl. the 25.10.2026 compilation for the ₹20 lakh cap and 50% add-back; Social Security (Central) Rules 2026, G.S.R. 344(E), rule 33; Income-tax Act 2025 s.19 serials 3–6 and s.202; TaxGuru quote exact). Applied: the tax FAQ now says the wider-wage exemption question is unclarified. Published, no cover.
- Niche #57: [How to Get an Encumbrance Certificate Online: State-Wise Portals, Fees and How to Read One](https://www.knewspaper.in/post/encumbrance-certificate) (real-estate). Gate 1: PASS (TN policy note 2024-25, Kerala SOP_EC_2024, Telangana G.O.Ms. 463/2013, Kaveri 2.0 presentation, IGR Maharashtra pages; Bhu Bharati launch 14 Apr 2025). Applied: Bhu Bharati credited to press reports (not NIC), Kerala "original document" wording. Published, no cover.
- Plan #100: [Epilepsy: Symptoms, Causes, Seizure First Aid and What Indian Readers Should Know](https://www.knewspaper.in/post/epilepsy-symptoms-causes) (health-fitness). Gate 1: PASS (WHO epilepsy and taeniasis/cysticercosis fact sheets, Ann Indian Acad Neurol 2014 and 2015 reviews, ICMR 14 Jul 2021 release, NHS seizure first aid, Fortis myths, Bombay HC Sept 2023, CMV Rules Form 1). Applied: rural-vs-urban wording, neurocysticercosis "may overestimate" caveat, Fortis credited only for the shoe-smelling myth. No medicines or doses. Published, no cover.
- Plan #101: [Emotional Intelligence (EQ): The 3 Models, What Research Says and Where It Shows Up in India](https://www.knewspaper.in/post/emotional-intelligence) (health-fitness). Gate 1: PASS (APA Dec 2019 release on MacCann meta-analysis, Oxford summary, MHS MSCEIT sheet, Mayer/Salovey/Caruso 2008, Hughes & Evans 2018, Joseph & Newman 2010, Joseph et al. 2015, Mattingly & Kraiger 2019, NEP 2020 intro and para 5.14, CBSE advocacy manual). Applied: "scientific concept was set out by" Salovey and Mayer; ability-model criticism reworded. Published, no cover.
- Civics #23 Collegium system (`daily/drafts/collegium-system/`): failed twice (gate 1: an unverifiable quote credited to ThePrint; High Court appointments shown as decided by the five-member collegium instead of the three-member one; gate 2: the 2017 resolution quote was SCC Online's paraphrase; "no binding deadline" ignored the Supreme Court's 2021 3–4 week timeline for reiterated names; familiarisation finding understated). Fixes applied; dropped per the rule (in `skippedCivics`). Worth re-gating: everything else (2026 strength of 38, 1 Jul 2026 vacancies, 2021–26 diversity data, Lok Prahari notice of 18 Nov 2026) was verified twice.
- Plan #98 (60 things to be grateful for) and #99 (Novoresume review) skipped without drafting: no information gain (in `skippedPlan`).
- Recheck of yesterday's (5 Dec) articles (one review agent): math-equations OK (every worked example recomputed, NCERT chapters confirmed); what-is-lsd OK (NDPS quantities and Section 22 as amended in 2014, Hira Singh and the Sept 2025 notice, NIDA and FRANK claims word for word; no dosing or sourcing info). Optional, not applied: the DT120 trial reports could read "August and September 2026" (Voyage topline was August; the November item is a video); the NIDA link could point to nida.nih.gov/research-topics/hallucinogens (drugfacts page couldn't be fetched); "of AIIMS, New Delhi" for NDDTC.
- Niche list refilled: 20 new rows (orders 65–84) appended to `niche-topics.csv` (real estate, finance, education, career, technology, travel, legal/government services, food). The refill agent noted some gap figures were written from memory (Maharashtra gift-deed stamp duty, PM Vidyalaxmi limits, PM Internship stipend); drafting must verify them. It also noted rows 7 and 13 use a categorySlug not on the site's list.
- Step 5b (links from older articles) not done this run.
- Site rebuild: published true, 300 pre-rendered pages, mb 12.95, 4 older pages dropped out of the newest 300 (how-to-live-cheaply-in-delhi, top-food-guest-posting-sites-in-india, top-guest-posting-sites-for-health-fitness-niche, top-guest-posting-websites-in-india), redirects 8 changed/8 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure: gratuity: whether the Section 19 exemption follows the Code's wider wage figure (no CBDT clarification; the article says so); fixed-term "no separate rule" under the 1972 Act is a simplification. Encumbrance: no EC fee amount was readable on any official page, so fees say "shown on the portal"; TNREGINET, AP, Telangana and IGR Karnataka pages couldn't be fetched (names/URLs from official links in results); TN 1950–74 digitisation status after the 2024-25 note unknown. Epilepsy: Indian prevalence figures come from 2014–15 reviews (no newer national count); onion-smelling practice is stated without a source. EQ: NEP para 5.14 read from the AICTE-hosted copy.

Image prompts:
- Gratuity Under the New Labour Codes: Eligibility, Formula and Worked Examples: create image for this article topic without any text
- How to Get an Encumbrance Certificate Online: State-Wise Portals, Fees and How to Read One: create image for this article topic without any text
- Epilepsy: Symptoms, Causes, Seizure First Aid and What Indian Readers Should Know: create image for this article topic without any text
- Emotional Intelligence (EQ): The 3 Models, What Research Says and Where It Shows Up in India: create image for this article topic without any text

### 2026-12-06: covers from the owner for the 5 Dec articles
The owner sent two images in chat. Converted to WebP (q80, original sizes), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 3f0a546), and set as covers with `set-cover-template.js`:
- what-is-lsd → c0f544_8c13d6d745564060a776abfefeca2910~mv2.webp (1536×1024; a head silhouette with a swirling psychedelic landscape for a brain, a tie-dye blotter held in tweezers, a plastic bag of blotters, handcuffs, a gavel and scales of justice; no text). Note: it shows blotters, unlike the run's suggestion to leave them out; the handcuffs and gavel keep the legal framing.
- math-equations → c0f544_d258a174636441b18307bb1454d21d45~mv2.webp (1536×1024; a study desk with an open grid notebook of graphs, a triangle and a circle, a chalkboard flowchart, books, a calculator, compass, protractor and Rubik's cube). Note: the notebook has a garbled formula ("x = √ x / x"); harmless.
Both set to cover true in `state.published` and removed from `pendingImages`. The pre-rendered pages show these covers after the next rebuild (7 Dec morning run).

### 2026-12-06 (after the morning run): covers from the owner for today's articles
The owner sent four images in chat. Converted to WebP (q80, 1536×1024), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 1eae6cc), and set as covers (same steps as `set-cover-template.js`):
- emotional-intelligence → c0f544_881d98e7f983450a9c4c309f8b61af32~mv2.webp (a glowing head silhouette with a half-blue, half-orange brain and a heart, a ring of icons for thinking, conversation, people, a handshake and a lotus; books, pen, chess king, India Gate through the window; no text).
- epilepsy-symptoms-causes → c0f544_63bb5ecc63c848c997fc3863030dc7bb~mv2.webp (a glowing purple brain with a spark, a head silhouette, an EEG-style line, a purple awareness ribbon, a glass of water, a folded towel, a watch and a first-aid box; no text).
- encumbrance-certificate → c0f544_260aa623053249ceae538e1aa6093c1f~mv2.webp (a laptop showing an India map menu and a certificate with a house, a table and a green tick seal under a magnifying glass; a model house, scales of justice, books, pen; no readable text).
- gratuity-calculation → c0f544_0966cefed2bb451a8fbd0523bcf0b2bd~mv2.webp (a checklist clipboard with a rising arrow over stacks of gold coins, a jar of coins, a bundle of ₹500-style notes, a calendar, calculator, law book with scales, a hard hat, and Parliament House with the Indian flag; no readable text). Note: the banknotes carry a portrait, as on real Indian currency.
All four set to cover true in `state.published` and removed from `pendingImages`. The pre-rendered pages show the covers after the next rebuild (7 Dec morning run).

### 2026-12-07 (morning run, 09:36 IST; Monday)
Day total before this run: 0. **3 published** (day total 3). The Chrome/ChatGPT tools weren't available in this cloud run, so no covers were set; all three slugs were added to `pendingImages`. There were no held drafts and no held owner articles, and Monday isn't an owner-topic day. Separate drafting agents wrote five drafts, and fresh independent agents gated each one, using WebSearch/WebFetch only. Three drafts passed gate 1. Two failed gate 1, were fixed, failed a second gate on one small point each, and were dropped. No trending topic was written: the day's slots went to civics, niche and plan topics.
- Plan #102: [Odd Numbers: Meaning, 1 to 100 List, Rules, Sum Formula and NCERT Examples](https://www.knewspaper.in/post/odd-numbers) (education). Gate 1: PASS. Every example was recomputed. The NCERT Class 7 Ganita Prakash ch. 6 §6.2 "Picking Parity" quote and the Hindi edition's terms were confirmed in the NCERT PDFs. The Delhi odd-even notice of 11 Apr 2016 was confirmed, including that 0 counts as even. Applied: "integer" in the quick answer and the FAQ formula, so negative odd numbers are consistent. Published, no cover.
- Niche #58: [CGPA to Percentage: Official Formulas of CBSE, VTU, Anna University, KTU, IISc and NIT Trichy](https://www.knewspaper.in/post/cgpa-to-percentage) (education). Gate 1: PASS. Sources checked: CBSE Circular 24/2010; the VTU formula page; VTU 2022 regs cl. 22OB 6.7 (college-hosted copy); Anna Univ UG Regs 2023 cl. 13.5; KTU U.O. 1584/2023; the IISc notification of 14 Oct 2021; the NIT Trichy letter of 22 Jun 2021; the IIM Indore PGP 2026–28 procedure; the WES 2018 presentation. All arithmetic was recomputed. Applied: "for their current schemes" in FAQ 1. Published, no cover.
- Plan #105: [Vitamin B12 Deficiency: Symptoms, Causes, Vegetarian Sources and India's Latest Data](https://www.knewspaper.in/post/vitamin-b12-deficiency) (health-fitness). Gate 1: PASS. Sources checked: SAMPADA figures (Deccan Herald, South First), CNNS (Nutrients 2023), the ICMR-NIN DGI 2024 quotes, MHRA June 2022 on metformin, the NHS pages, Cleveland Clinic, and PIB PRID 1826884 on fortified rice. No doses or ranges beyond the WHO 203 pg/mL survey cut-off. Applied: H2 blockers credited to Cleveland Clinic only, and the NHS "without anaemia" wording paraphrased more closely. Published, no cover.
- Civics #24, Model Code of Conduct (`daily/drafts/model-code-of-conduct/`): failed twice. Gate 1 found the s.135C dry-day period overstated and MGNREGA named in the present tense (it was replaced by the VB-G RAM G Act from 1 Jul 2026). Gate 2 found the CEO Delhi deck misquoted ("as such" isn't in the deck). Fixes applied; dropped per the rule and recorded in `skippedCivics`. Worth re-gating: everything else was verified twice, including civics fairness (no party named).
- Niche #59, IP68 vs IP69 (`daily/drafts/ip68-vs-ip69/`): failed twice. Gate 1 found the Samsung Care+ claim limit given for both plans and the iPhone SE missing from the IP68 claim. Gate 2 found the iPhone Duo missing from Apple's 6 m list. Fixes applied; dropped and recorded in `skippedNiche`. Worth re-gating.
- Plan #103 (Sewing on a Button) skipped without drafting: no information gain (in `skippedPlan`). Plan #104 (Strengths in Resumes) was left open for the next run; check it against student-resume, swot-analysis and interview-questions-and-answers.
- Civics list ran out after #24, so 6 new rows (orders 25–30) were appended to `civics.csv`: Lokpal, Census, Panchayati Raj, the Governor's role, how the Union Budget is made and passed, and RBI's CRR/SLR/OMO.
- Recheck of yesterday's (6 Dec) articles by one review agent. The live pages couldn't be fetched (WebFetch permission timed out), so the review was done against the drafts; the epilepsy live text was then read through Wix and matched the draft. gratuity-calculation: OK (arithmetic, G.S.R. 344(E), Section 19/202 confirmed). encumbrance-certificate: OK (Kerala SOP and IGR Maharashtra links unverified, not known broken). emotional-intelligence: OK (NEP para 5.14 not rechecked; PDF error). **epilepsy-symptoms-causes: FIXED.** The WHO neurocysticercosis share was changed from "25%" to "about 30%" of epilepsy in endemic countries (WHO fs376 and the WHO T. solium data page both say 30%). Republished with `update-post-template.js`; the cover was kept. Optional, not applied: "one seizure on its own *usually* does not mean epilepsy" (ILAE allows a diagnosis after one seizure with high recurrence risk).
- Step 5b (links from older articles) was not done this run.
- Site rebuild: published true, 300 pre-rendered pages, mb 12.97. Three older pages dropped out of the newest 300: average-rent-in-pune, how-much-minimum-salary-is-needed-in-gurgaon, which-sector-is-best-for-rent-in-noida. Redirects: 6 changed, 6 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- The existing-posts query returned exactly 500 posts, so it may be capped at 500. The create script's own slug check still guards against duplicate slugs.
- Unsure points:
  - CGPA: the UGC CBCS no-formula point was not checked against a live UGC page. The VTU 2022 regs and the KTU order were read on college-hosted copies.
  - B12: the SAMPADA B12 figures come from press reports, not the ICMR-NIN report itself.
  - Odd numbers: the "DL 3C AB 4560" plate is illustrative.

Image prompts:
- Odd Numbers: Meaning, 1 to 100 List, Rules, Sum Formula and NCERT Examples: create image for this article topic without any text
- CGPA to Percentage: Official Formulas of CBSE, VTU, Anna University, KTU, IISc and NIT Trichy: create image for this article topic without any text
- Vitamin B12 Deficiency: Symptoms, Causes, Vegetarian Sources and India's Latest Data: create image for this article topic without any text

### 2026-12-07 (after the morning run): covers from the owner for today's articles
The owner sent three images in chat. They were converted to WebP (q80, 1536×1024) and saved in `daily/images/`, then imported into Wix Media from the repo's raw URL (commit 98d2fe9) and set as covers (same steps as `set-cover-template.js`):
- vitamin-b12-deficiency → c0f544_00daa72e286542d1b00e627790b150e3~mv2.webp. The image shows milk, curd, paneer, cheese, a battery-low icon, a head silhouette, red blood cells and a neuron, plus an open capsule spilling red pills, almonds, chickpeas, lentils, seeds and spinach. There is no text.
  - Note 1: the nuts, pulses and spinach are not B12 sources (the article says B12 isn't in dal, sabzi or fruit).
  - Note 2: the spilled pills suggest supplements, while the article leaves supplements to the doctor.
  - Flagged to the owner.
- cgpa-to-percentage → c0f544_9e843e79b8704275a43a787162681af0~mv2.webp. A laptop shows a grade sheet, an arrow and a % sign, under a graduation cap. Around it are books, a calculator, a notebook and pen, and a university building. No readable text.
- odd-numbers → c0f544_5642adb53047461083bb30d820fb2cfb~mv2.webp. A desk calendar shows tiles 1–19 (odd numbers only), with dice showing 1, 3 and 5, dot patterns in a notebook, a calculator, pencils and a bar chart on a chalkboard. The numerals fit the topic.
All three were set to cover true in `state.published` and removed from `pendingImages`. The pre-rendered pages will show the covers after the next rebuild (8 Dec morning run).

### 2026-12-08 (morning run, 09:36 IST; Tuesday)
Day total before this run: 0. **4 published** (day total 4). The Chrome/ChatGPT tools weren't available in this cloud run, so no covers were set; all four slugs were added to `pendingImages`. There were no held drafts and no held owner articles, and Tuesday isn't an owner-topic day. Separate drafting agents wrote five drafts (civics, 2 niche, 2 plan); fresh independent agents gated each one, using WebSearch/WebFetch only. Three passed gate 1; one passed gate 2 after a fix; one (civics) failed twice and was dropped. No trending topic was written: the fifth slot went to the dropped civics draft.
- Niche #60: [Is Moonlighting Legal in India? Side Jobs, Contracts and How Employers Find Out](https://www.knewspaper.in/post/is-moonlighting-legal-in-india) (career). Gate 1: PASS (OSH Code s.30/s.143 and Labour Codes in force 21 Nov 2025, Model Standing Orders of 8 May 2026 via JSA, Delhi S&E Act s.9, CCS Conduct Rule 15, VFS Global/Golikari, Krishan Murgai Sen J., Wipro/Infosys/Swiggy quotes, EY 45% figure all checked). Applied: FAQ 2 softened to "usually treated as moonlighting". Published, no cover.
- Niche #61: [Capital Gains Tax on Shares and Equity Mutual Funds: Rates, ₹1.25 Lakh Exemption and Worked Examples](https://www.knewspaper.in/post/ltcg-tax-on-shares) (finance). Gate 1: PASS (all four worked examples recomputed; Income-tax Act 2025 sections 196, 198, 90(7)/(8), 108, 111 read on incometaxindia.gov.in; Budget 2026 paras 138 and 140). Applied: STT on F&O "raised … with effect from 1 April 2026"; dropped "under section 111" from the on-time filing condition. Published, no cover.
- Plan #106: [What Is Ecstasy (MDMA)? Effects, Real Risks and the Law in India Under the NDPS Act](https://www.knewspaper.in/post/what-is-ecstasy) (health-fitness). Gate 1: PASS (NDPS s.22 as amended 2014, s.27, s.64A, Hira Singh, NCB 8 Mar 2026 seizure, helplines 14446/14416/1933, NIDA/MSD/FRANK/ADF wording, FDA status: rejected Aug 2024, resubmitted Aug 2026, no decision). No dosing, sourcing or how-to content. Applied: Hira Singh reconsideration (SC agreed Sept 2025 to hear a challenge), pill-count sentence reworded as a warning, precise advisory-committee vote wording, recovery position in the emergency section. Published, no cover.
- Plan #107: [Circumference of a Circle: Formula, Reverse Sums, Arc Length and the Running Track Puzzle](https://www.knewspaper.in/post/circumference-of-a-circle) (education). Gate 1: FAIL on two wording points (Ganita Manjari Section 6.4 does explain staggers and asks for the lane 2 stagger; arc length is in the new Class 9 book, not only Class 10). Fixed; gate 2: PASS (all sums recomputed; lane table matches the IAAF marking plan's official staggers to the cm). Applied: running-line wording "0.20 m from the outer edge of the inner lane line". Published, no cover.
- Civics #25, Lokpal (`daily/drafts/lokpal/`): failed twice. Gate 1: ThePrint's 34 investigations / 7 sanctions came from the Lokpal website's own statistics, not ThePrint's 620-order analysis, and weren't "CBI investigations". Gate 2: the complaint table was credited to "PTI and The Pioneer", but PTI's copy gives 16 (likely a typo) not 161 disposed of in 2023-24. Both fixes applied; dropped per the rule and recorded in `skippedCivics`. Worth re-gating: everything else, including civics fairness (no party named), was verified twice.
- Plan #104 (Strengths in Resumes) skipped without drafting: no information gain, overlaps existing resume/interview/SWOT articles (in `skippedPlan`).
- Recheck of yesterday's (7 Dec) articles by one review agent (live pages couldn't be fetched; reviewed against the drafts): odd-numbers OK, cgpa-to-percentage OK, vitamin-b12-deficiency OK. No fixes needed. Unverified: Anna University "UG Regulations 2023, clause 13.5" clause number (the R2023 formula CGPA × 10 is confirmed, but on a B.Plan copy at clause 21.10); IIM Indore example uses the PGP 2026–28 document (current cycle is 2027–29). Optional: add "(Cleveland Clinic)" to the "Adults over 75" row in the B12 table.
- Step 5b (links from older articles) was not done this run.
- Site rebuild: published true, 300 pre-rendered pages, mb 12.98. Four older pages dropped out of the newest 300: how-much-money-is-required-to-live-in-mumbai, is-hyderabad-a-good-place-to-settle, is-hyderabad-more-expensive-than-bangalore, why-are-flats-expensive-in-pune. Redirects: 8 changed, 8 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure points:
  - Moonlighting: the Model Standing Orders services clause and 300-worker threshold come from JSA's summary, not the gazette text (credited to JSA in the article). Delhi passed a 2026 amendment to its Shops and Establishments Act (20+ employees, 10-hour day); whether s.9 changed is unverified. Percept D'Mark (2006) not re-read.
  - LTCG: the AY 2026-27 schedule name "Schedule 112A" is described as "often called"; the transition FAQ on carried-forward losses was confirmed from a search listing only.
  - Ecstasy: MDMA's 0.5 g small quantity comes from High Court orders and secondary tables (the notification PDF couldn't be fetched); 10 g commercial confirmed in two HC judgments.
  - Circumference: the Ganita Manjari text was read on a third-party PDF copy (evidyarthi.in), not ncert.nic.in; the Class 10 syllabus is Delhi DoE's copy.

Image prompts:
- Is Moonlighting Legal in India? Side Jobs, Contracts and How Employers Find Out: create image for this article topic without any text
- Capital Gains Tax on Shares and Equity Mutual Funds: Rates, ₹1.25 Lakh Exemption and Worked Examples: create image for this article topic without any text
- What Is Ecstasy (MDMA)? Effects, Real Risks and the Law in India Under the NDPS Act: create image for this article topic without any text
- Circumference of a Circle: Formula, Reverse Sums, Arc Length and the Running Track Puzzle: create image for this article topic without any text

### 2026-12-08 (after the morning run): covers from the owner for today's articles
The owner sent four images in chat. They were converted to WebP (q80, 1536×1024), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit c4d24ba) and set as covers (same steps as `set-cover-template.js`):
- is-moonlighting-legal-in-india → c0f544_d44537abde2c419b839eee7a3bfb5ff2~mv2.webp. A young man sits thinking between two laptops (one with an office-building icon, one with a shop icon), under glowing icons of a signed contract, scales of justice and a magnifying glass over a screen of people. No text.
- ltcg-tax-on-shares → c0f544_cae7dde4899a4c2d99fddc4685045d22~mv2.webp. A gold bull figure, rising stacks of gold coins with a green arrow, a candlestick chart on a laptop, a clipboard with bar and pie charts, a coin jar with a sprout, a money sack, a calculator and wooden blocks with scissors, % and coins icons. No readable text.
- what-is-ecstasy → c0f544_f353e41e625842bb8b7ec6df2b6a3279~mv2.webp. A glowing brain in a head silhouette between a party crowd and the Supreme Court with the Indian flag, scales of justice, a gavel, a law book and handcuffs; in front, coloured stamped pills (smiley, star, heart, lightning) and a plastic bag of pills. No text. Note: the pills are shown prominently, like the LSD cover's blotters; the brain, court and handcuffs keep the health and legal framing.
- circumference-of-a-circle → c0f544_1769aca0fef844dc9beb6bac139fa484~mv2.webp. A grid notebook with a circle, a shaded yellow sector and a dashed arc, a compass, set square, calculator, pen and books, a measuring tape, and a model of a running track with a school building behind. Fits the article closely. The tape's numbers are garbled but harmless.
All four were set to cover true in `state.published` and removed from `pendingImages`. The pre-rendered pages will show the covers after the next rebuild (9 Dec morning run).

### 2026-12-09 (morning run, 09:36 IST; Wednesday)
Day total before this run: 0. **2 published** (day total 2). The Chrome/ChatGPT tools weren't available in this cloud run, so no covers were set; both slugs were added to `pendingImages`. No held drafts or held owner articles. Wednesday is an owner-topic day, but the only open owner row (#5, GEO) was not drafted again: knowthecompany.com could not be read (WebFetch permission request timed out). Separate drafting agents wrote five drafts (civics, 2 niche, 2 plan); fresh independent agents gated each one, using WebSearch/WebFetch only. Two passed gate 1; three failed twice and were dropped. No trending topic was written.
- Plan #110: [Low Blood Pressure Symptoms: Causes, Shock Signs and What to Do When You Feel Faint](https://www.knewspaper.in/post/low-blood-pressure) (health-fitness). Gate 1: PASS (NHS, NHS fainting, Mayo, Cleveland, NI Direct, BHF and the ICMR-NCDIR 8 g salt figure checked; 108/112). Applied optional fixes: orthostatic definition "20 mmHg or more", "Dizzy or faint" after meals, falls wording. Published, no cover.
- Plan #112: [Trigonometry Formulas: Class 10 and 11 List by NCERT Chapter, Worked Examples and Common Mistakes](https://www.knewspaper.in/post/trigonometry-formulas) (education). Gate 1: PASS (every identity checked numerically at 200 angles; all four examples recomputed; CBSE 2026-27 Class 10 syllabus PDF, Delhi DoE 2026-27 Class 11 syllabus, NCERT notice that Classes 10–11 keep their books in 2026-27). Not a duplicate of trigonometry-table (values) or area-of-triangle-trigonometry (linked). Applied: blank line before a heading, removed a process sentence. Published, no cover.
- Civics #26, Census (`daily/drafts/census/`): failed twice. Gate 1: delimitation and women's-reservation bullets out of date (132nd Amendment and Delimitation (Second) Bill passed 1 and 3 Dec 2026); critics' demand misstated. Gate 2: "originally February 2027 everywhere" wrong (snow-bound areas always Sept 2026), snow-bound revisional round missing, Manipur deferral is "till further declaration", critics' paragraph merged two separate demands, ratification status stale (five states ratified 7 Dec). All fixes applied; dropped per the rule (in `skippedCivics`). Worth re-gating.
- Niche #62, Bengaluru e-Khata (`daily/drafts/e-khata/`): failed twice. Gate 1: unverified uptake figure, unclear 2% window status, missing 27 Nov 2026 WhatsApp e-Khata PDF drive and portal address. Gate 2: a Deccan Herald paraphrase overstated ("not eligible for bank loans" vs "most banks refuse loans"). All fixes applied; dropped (in `skippedNiche`). Worth re-gating.
- Niche #63, NSP scholarship (`daily/drafts/nsp-scholarship/`): failed twice. Gate 1: NMMSS extended three times, AICTE Swanath eligibility incomplete, CSC services overstated. Gate 2: CSSS renewal wording and renewal deadline (closed 31 Oct 2026). All fixes applied; dropped (in `skippedNiche`). Worth re-gating soon: most scheme deadlines are 31 Dec 2026.
- Plan #108 (Best Selling), #109 (Resume Headline) skipped for no information gain / overlap; #111 (Depression SSRIs) skipped as a prescription-medicine topic needing professional judgement (all in `skippedPlan`).
- Recheck of yesterday's (8 Dec) articles by one review agent (live pages couldn't be fetched; reviewed against the drafts): is-moonlighting-legal-in-india OK, ltcg-tax-on-shares OK, what-is-ecstasy OK, circumference-of-a-circle OK; all arithmetic recomputed. No fixes needed. Unverified: Model Standing Orders gazette text (JSA summary only), Budget speech paragraph numbers 138/140, NIDA "three hours" duration and the MSD 40°C quote (pages blocked), Ganita Manjari section numbers against the NCERT PDF.
- Step 5b (links from older articles) was not done this run.
- Site rebuild: published true, 300 pre-rendered pages, mb 13.0. Two older pages dropped out of the newest 300: average-cost-of-apartments-in-delhi, how-much-is-the-rent-agreement-in-noida. Redirects: 4 changed, 4 ok.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure points:
  - Low BP: WHO-formula ORS as standard treatment for diarrhoeal dehydration is well established but no WHO page was fetched today; Mayo's page was read at its /hypotension/ URL.
  - Trigonometry: whether NCERT Class 11 section 3.5 (trigonometric equations) was removed in the rationalised book (sources conflict; the article only says CBSE assesses it formatively); the official CBSE 2026-27 Senior Secondary syllabus PDF wasn't found, so Class 11 claims rest on Delhi DoE's 2026-27 copy and CBSE's 2025-26 PDF.

Image prompts:
- Low Blood Pressure Symptoms: Causes, Shock Signs and What to Do When You Feel Faint: create image for this article topic without any text
- Trigonometry Formulas: Class 10 and 11 List by NCERT Chapter, Worked Examples and Common Mistakes: create image for this article topic without any text

### 2026-12-09 (after the morning run): covers from the owner for today's articles
The owner sent two images in chat. They were converted to WebP (q80, 1536×1024), saved in `daily/images/`, imported into Wix Media from the repo's raw URL (commit 3495c58) and set as covers (same steps as `set-cover-template.js`):
- trigonometry-formulas → c0f544_c76b5f62251544bf9112b3d58b9f645c~mv2.webp. A study desk with a grid notebook showing a right triangle with its angle marked and a unit circle with a shaded angle, plus a calculator, protractor, set square, compass, books and a pen stand. No readable text (calculator keys and ruler marks only). Fits the article.
- low-blood-pressure → c0f544_f61bbcc983744aba99591d4eac4a897a~mv2.webp. A dizzy young man (a glowing "dizzy" swirl over his head) with a BP cuff on his arm and a home BP monitor in front of him, a woman steadying his shoulder, and coconut water, nimbu-pani, a glass of water, a small bowl of salt and a fruit bowl on the table. No text. Note: the salt bowl and drinks read as home remedies; the article says extra salt only on a doctor's advice and recommends WHO-formula ORS for dehydration. Flagged to the owner.
Both were set to cover true in `state.published` and removed from `pendingImages`. The pre-rendered pages will show the covers after the next rebuild (10 Dec morning run).

### 2026-12-10: Submit your article page merged into Write for us (owner's request)
- /write-for-us now has the guidelines, then the plans, the account box (log in / sign up / Google) and the article form, then the FAQ. It runs `write.bundle.js` (was `wfu.bundle.js`). Source: `wix-preview/write-for-us/main.html`; `submit.html` removed from the repo.
- `submit-article.html` deleted from the site; `/submit-article` and `/submit-article.html` now 301 to `/write-for-us.html`.
- Header button is now "Write for us" (`prerender/header-nav.html`); the footer has one "Write for us" link after Editorial team (it had two "Submit article" links, caused by an old deploy.js rule that has been removed).
- Scripts: write.js page address, account-core.js and account.js links, site.js address map now point to Write for us. Terms and refund pages say prices are on the Write for us page.
- Rebuild: published true, 300 pages, mb 13.01. This rebuild also put the 9 Dec covers on the pre-rendered pages.

### 2026-12-11 (live run with the owner in chat; Friday)
No run on 10 Dec. Today's run was started by the owner in chat ("publish 3 new articles"), so the afternoon cut-off didn't apply. Day total before this run: 0. **1 published** (day total 1). No Chrome/ChatGPT in this session, so no cover; the slug was added to `pendingImages`. Topics in priority order: civics #27 (Friday civics), the two held niche drafts (#63 NSP, #62 e-Khata) and plan #115 (#113 Quotes About Death and #114 IT Resume Example were skipped for no information gain). Separate drafting agents wrote the new drafts and fresh independent agents ran every gate, using WebSearch/WebFetch (Firecrawl ran out of credits partway through).
- Niche #62: [Bengaluru e-Khata Explained: A-Khata vs B-Khata, How to Apply and Convert (2026)](https://www.knewspaper.in/post/e-khata-bangalore) (real-estate). Re-gated after the 9 Dec double fail. Gate 1: FAIL (missing GBA software charge of ₹2,000 residential / ₹10,000 non-residential for B-to-A, no e-Khata issuance fee; reports differ between ₹125 and ₹400). Fixed, plus: WhatsApp PDF may be a draft, B-to-A now on e-Aasthi 2.0, unverified timings and the Oneindia 7,000/7 lakh figures removed, 75,000 vs 24,965 split by date. Gate 2: PASS (one missing full stop fixed; software charge credited to Trade Brains only; compulsory e-Khata step added as a cause of low uptake). Published, no cover.
- Niche #63, NSP scholarship: failed both gates today (see `skippedNiche`). Gate 1 found portal deadlines had moved since 9 Dec. Gate 2 found the NMMSS row still shows 31-12-2026 while institute verification closed 30-11-2026, and Swanath eligibility overstated. All fixes applied in `daily/drafts/nsp-scholarship/`. The owner was asked about a one-off third gate and chose to keep the two-fail rule.
- Plan #115, Heart Rate (`daily/drafts/heart-rate/`, slug normal-heart-rate): failed twice on attribution points (BHF vs Healthdirect, AHA "before you get out of bed", NHS family-history wording, red-flag list sourcing). Every figure, the Healthdirect age table, the AHA zones and the BEAT-HTN India survey (Cardiology Research, Oct 2025, mean RHR 83.9 bpm) were verified. All fixes applied; worth re-gating.
- Civics #27, Panchayati Raj (`daily/drafts/panchayati-raj/`): failed twice. Gate 1: Andhra Pradesh missing from the 21-state 50% list, RBI Jan 2024 data superseded by the 19 Nov 2026 RBI report (transfers about 90%, own revenue about 10%), gram sabha is Art. 243(b), not 243A. Gate 2: women representatives 49.75% (Lok Sabha, 16 Dec 2025), and a caveat landed in the wrong paragraph through an editing slip. All fixes applied. The 2,62,738 panchayat count has no source found; check it before re-gating. Civics check 7 passed both times.
- Recheck of yesterday's articles: none published on 10 Dec. The 9 Dec articles were rechecked on 9 Dec.
- Step 5b (links from older articles) not done this run.
- Site rebuild: the deploy.js call timed out on the client side, but a read-back confirmed `post/e-khata-bangalore.html`, its sitemap entry, `prerendered.js` and the `/post/e-khata-bangalore` redirect were all written, so it completed. The `mb` figure wasn't returned; it should be about 13.05, up from 13.01 on 10 Dec.
- The create script again returned `cover: true` with no cover sent; recorded as cover false.
- Unsure points: e-Khata issuance fee (₹125 vs ₹400, the article says to check the portal); whether the WhatsApp e-Khata PDF is a draft or a final e-Khata (no official source).

Image prompts:
- Bengaluru e-Khata Explained: A-Khata vs B-Khata, How to Apply and Convert (2026): create image for this article topic without any text

### 2026-12-11 (after the run): cover from the owner for today's article
The owner sent the image in chat. It was already a WebP at 1536×1024, so it was saved as is to `daily/images/e-khata-bangalore.webp` (commit ae82d1c), imported into Wix Media from the repo's raw URL, and set as the cover with the same steps as `set-cover-template.js`:
- e-khata-bangalore → c0f544_1a13ebfd253a41c4adc90ac69def3be2~mv2.webp. A desk by a window looking out on Vidhana Soudha and the Bengaluru skyline: a brown certificate with a house icon and an arrow pointing to a blue certified one (B-Khata to A-Khata), a laptop showing a property record with a green tick, an outline map of Bengaluru, house keys, a model house and a pen. No readable text. Fits the article.
Set to cover true in `state.published` and removed from `pendingImages`. At the owner's request the site was rebuilt straight away. The deploy.js call timed out on the client side again, but a read-back confirmed the new cover is on `post/e-khata-bangalore.html`. The `mb` figure was not returned.

### 2026-12-13 (live run with the owner in chat; Saturday): "post next 3 articles"
Topics: owner #5 (GEO, Saturday owner topic; knowthecompany.com was finally read in the built-in browser pane, notes in drafts/geo/knowthecompany-site.md), civics #28 (Governor), niche #65 (property mutation). Published 2 of 3.
- **property-mutation** (niche #65, real-estate): gate 1 PASS (1,305 prose words; every statute section and SC quote checked). Optional fixes applied (blank line before heading, s.210 Board or Commissioner, softened Jitendra Singh framing, removed `---`). Published. No official mutation fee found for any state, so the table says "check the portal".
- **governor-powers** (civics #28, sociology-and-society): gate 1 FAIL (FAQ said Governor must assent to a re-passed Bill, but the 20 Nov 2025 opinion lets it still be reserved for the President; an unnamed "some scholars" line). Fixed (now names the 5 Dec 2025 Verfassungsblog essay plus the Bench's position), neutral pronouns, MP ruling dated 13 Apr 2020. Gate 2 PASS incl. civics check 7. Art 361 wording tightened. Published.
- **GEO** (owner #5): gate 1 FAIL (said digital-marketing-tips covers PR); gate 2 FAIL (said no engine sells a place in its answers; Google shows "Sponsored" ads in AI Overviews and AI Mode in India). Both fixed; held in drafts/geo/ per the two-gate rule. Needs one fresh gate to publish.
- Rebuild: deploy.js run verbatim twice. Both times the files commit returned 504 on the client but the files did go live (new pages, prerendered.js, sitemap confirmed by read-back); the second run then hit 409 LIVE_SITE_CHANGED after its own 504. The redirect step never ran, so I ran it separately with the same bulk-create call: added /post/property-mutation and /post/governor-powers, and repointed 38 old alias redirects whose target .html page no longer exists (articles outside the newest 300) to /post.html?slug=<slug>. Spot-checked live: /post/governor-powers and /post/is-pune-a-good-city-to-settle both load. mb not returned (about 13 MB at the last report).
- Note for deploy.js: alias redirects (old slug → current slug's .html) are not updated when an article drops out of the newest 300; worth fixing in the script.
- Not done: step 5b links to today's articles; covers for both new articles (pendingImages).

Image prompts:
- Property Mutation (Dakhil Kharij): State-Wise Portals, Time Limits, Appeals and Why It Isn't Title: create image for this article topic without any text
- What Does a Governor Do? Powers, Discretion and What the Supreme Court Has Said: create image for this article topic without any text

### 2026-12-13 (after the run): covers from the owner for today's articles
Both were already WebP at 1536×1024, so they were saved as is (commit 7e8fd25), imported into Wix Media from the repo's raw URLs, and set as covers with UPDATE_PUBLISH:
- governor-powers → c0f544_a9d5ee00992e41c28006eaeeb43629d3~mv2.webp. A desk with a chair bearing the national emblem, a sealed document, gavel, scales and law books, with an India map on the wall and Rashtrapati Bhavan-style and Supreme Court-style domes outside. No readable text. Fits the article.
- property-mutation → c0f544_83ae3fcab85b46f98d4e45c960de5236~mv2.webp. A property document with a seal, a laptop showing a record with a green tick, an India map with location pins, a model house, gavel and scales. No readable text. Fits the article.
Both set to cover true; pendingImages now empty. Rebuilt with deploy.js verbatim: the call timed out on the client again, but a read-back confirmed both covers are in the pre-rendered pages. mb not returned.

## 14 Dec 2026: traffic drop, Write for us fixes, stopgap pre-render pins

- Owner: "traffic is droping on website". Search Console export (16 months): clicks peaked the week of 23 Nov (95/week, ~12–15/day) and fell to ~6–7/day after 30 Nov; impressions steady (~2,100–2,700/day), average position ~15 → 17–22. 77% of all clicks (1,777 of 2,295) and 85% of impressions go to articles outside the newest 300, which lost their pre-rendered pages on 30 Nov (KEEP=300) and since then served crawlers the empty `/post.html?slug=` shell. Also: canonical `/post/<slug>` only redirects (to `.html`); Google has indexed 138 `.html`/`?slug=` addresses.
- Stopgap (owner approved): `PIN` in deploy.js now lists the 36 older slugs with the most Search Console clicks (96% of the clicks to articles outside the newest 300). Rebuild with deploy.js as committed (5468e89), edits.json `[]`: timed out client-side, but read-back shows 335 post pages live (300 + 35; `health-and-fitness-guest-posting-websites` is an alias redirect to the pinned `top-guest-posting-sites-for-health-fitness-niche`), and every pinned `/post/<slug>` redirect points at `/post/<slug>.html`. Redirect changes take a few minutes to reach Wix's CDN.
- Full fix proposed in `seo-notes/PLAN-SERVER-RENDERED-ARTICLES.md` (server-rendered `/post/<slug>` via Wix's Astro integration); waiting for the owner's go-ahead on phase 0.
- Write for us (owner's requests, live edits recorded in `wix-preview/write-for-us/README-live-edits.md`): fixed the invisible "Submit your article" button text (styles.css), added the "How to find guest post websites" section with Google search strings and 2 FAQs.

## 21 Dec 2026: schedule and volume
- Owner: "publish daily 1-3 articles daily from tomorrow 10am". BRIEF.md now has a "1 to 3 a day, one run at 10:00 IST" section (maximum 3; aim for at least 1; gate unchanged; late runs publish). A daily task on the owner's computer (`knewspaper-daily-articles`) runs it from 22 Dec 2026.
- The drafting and gate instructions no longer carry a fixed date (they said 13 Dec, with the wrong weekday).

### 2026-12-22 (scheduled run, 10:00 IST task; started 14:07 IST; Tuesday)
Day total before this run: 0. **2 published** (day total 2). Four drafts were written by separate agents and gated by fresh independent agents (WebSearch/WebFetch). Two passed; two failed twice and are held.
- Plan #117: [Volume of a Cylinder: Formula, Litres Conversion, Hollow Pipes and Reverse Sums](https://www.knewspaper.in/post/volume-of-a-cylinder) (education). Gate 1: PASS (every sum recomputed; Ganita Manjari Part II Ch 14 and Class 10 Ch 12 confirmed via several study sites, not the NCERT PDF itself). One internal link dropped to keep 3. Cover: yes (ChatGPT).
- Civics #29: [How Is the Union Budget Made and Passed? Documents, Stages and What the Numbers Mean](https://www.knewspaper.in/post/how-union-budget-is-made) (finance). Gate 1: FAIL ("Actuals" called "audited"); fixed. Gate 2: PASS incl. civics check 7 (2026-27 BE figures match the CGA/RBI table; 2026 recess, guillotine of 18 Mar, Finance Bill 25 Mar with 32 amendments, Rajya Sabha return 27 Mar; 2027-28 circular timeline). Optional precision fixes applied (last working day of February; 75th-day wording; Actuals year). No party or officeholder named. Cover: yes (ChatGPT, symbolic scene, no people).
- Niche #66, land records (`daily/drafts/land-records/`): failed twice (Bhu-Aadhaar figure superseded twice: 36 crore → 40.58 crore → 41.21 crore in DoLR Year-End Review 2026; auto-mutation 27 states/UTs; Telangana and Punjab row wording). All fixes applied; held, in `skippedNiche`. Worth re-gating.
- Niche #64, Snapdragon vs MediaTek (`daily/drafts/snapdragon-vs-mediatek/`): failed twice (gate 1: opening price claim, Poco M8x price/coupon, unsourced table prices; gate 2: MediaTek's own label for the 7000 series is "upper mid-range"). All fixes applied; held, in `skippedNiche`. Worth re-gating.
- Recheck of the previous run's articles (13 Dec) by one review agent: governor-powers OK (no new Supreme Court ruling since). property-mutation: Bihar time limits were the 2017 version; the Bihar Land Mutation (Amendment) Rules, 2020 set 35 working days (no objection) / 75 working days (with objections). Corrected in the table and FAQ with update-post-template.js (live text read first; cover kept). Unconfirmed, not changed: a reported 2026 Bihar amendment adding a ₹200 mutation fee.
- Step 5b: volume-of-a-sphere ("cylinder volume") → volume-of-a-cylinder; union-budget-2024 ("lowering the deficit") and how-a-bill-becomes-law-in-india ("the Consolidated Fund of India") → how-union-budget-is-made.
- Covers: the cylinder cover was made in the wrong connected Chrome (not the owner's computer); the owner pointed this out. The Budget cover was made in the Chrome on the owner's computer (Business workspace). BRIEF.md now says to select the Chrome with onThisComputer: true, and, per the owner ("dont use chatgpt if youre slow, give me the prompt in end and i will give you images"), that covers are optional when ChatGPT would slow the run.
- Rebuild: deploy.js verbatim, edits.json []: published true first time, 335 pages, 380 files, mb 14.23, 2 old pages dropped out of the newest 300 (best-places-for-land-investment, which-area-has-the-highest-rent-in-mumbai), redirects 4 changed / 4 ok. Read-back: post/volume-of-a-cylinder.html and post/how-union-budget-is-made.html exist, both are in assets/prerendered.js and sitemap-articles.xml, and /post/<slug> redirects to /post/<slug>.html for both.

Image prompts:
- Volume of a Cylinder: Formula, Litres Conversion, Hollow Pipes and Reverse Sums: create image for this article topic without any text
- How Is the Union Budget Made and Passed? Documents, Stages and What the Numbers Mean: create image for this article topic without any text
- After the run, the owner asked for both held drafts (land records, Snapdragon vs MediaTek) to be re-gated tomorrow. They are now in `state.heldDrafts`, so the 23 Dec run starts with a fresh gate for each. Facts that may have moved again, such as the Bhu-Aadhaar count and phone prices, should be checked once more.

### 2026-12-23 (scheduled run, 10:00 IST task; started 10:02 IST; Wednesday)
Day total before this run: 0. **2 published** (day total 2). Two new drafts and two held drafts were gated by fresh independent agents. The only open owner topic (GEO, #5) is held from 13 Dec and was not re-gated.
- Civics #30: [How Does RBI Control Money in the Economy? CRR, SLR and Open Market Operations Explained](https://www.knewspaper.in/post/how-rbi-controls-money-crr-slr-omo) (finance). Gate 1: PASS incl. civics check 7 (CRR 3%, SLR 18%, repo 6.00%, SDF 5.75%, MSF 6.25% checked on rbi.org.in; 22 Dec net injection ₹3,52,410 crore; worked example recomputed). One clumsy phrase reworded. No cover.
- Niche #67: [Gift Deed for Property in India: Stamp Duty for Family Members by State, Tax and How to Register](https://www.knewspaper.in/post/stamp-duty-on-gift-deed) (real-estate). Gate 1: PASS. Added two of the reviewer's optional points (Mumbai 1% metro cess in the table; Madras 2022 ruling was a Full Bench). No cover.
- Held drafts re-gated because the owner asked on 22 Dec ("Re-gate them tomorrow"; checked in that session's transcript). Both failed twice again and were removed from `heldDrafts`, with all fixes applied in their folders:
  - Land records: gate 1, Bihar and Punjab signed-copy cells out of date or incomplete; gate 2, Telangana cell (portal says ROR-1B is viewed using Aadhaar authentication).
  - Snapdragon vs MediaTek: gate 1, checklist said to ignore the Snapdragon "s", and 7s Gen 4 was in the wrong table row; gate 2, the same advice was wrong for Dimensity 9500s and 9600M.
- Recheck of the 22 Dec articles: volume-of-a-cylinder OK. how-union-budget-is-made cited the repealed Provisional Collection of Taxes Act, 1931; corrected live to the 2023 Act, and "tax changes" narrowed to "customs and excise duty changes".
- Step 5b: how-to-cover-rbi-grade-a-syllabus-in-less-time ("monetary policy tools") and why-cant-we-print-more-money ("The RBI ran a smaller bond-buying programme") → how-rbi-controls-money-crr-slr-omo; property-mutation ("gift deed") → stamp-duty-on-gift-deed.
- Covers: none. The Chrome on the owner's computer was connected at the start but had disconnected by the time the first article passed; the other connected Chrome was not used. Both slugs are in `pendingImages`. The create script again returned `cover: true` with no cover sent.
- Rebuild: deploy.js verbatim, edits.json []: published true first time, 335 pages, 380 files, mb 14.22, 2 old pages dropped out of the newest 300 (is-it-better-to-live-in-a-pg-or-a-flat-in-bangalore, is-it-good-to-buy-a-flat-in-bangalore), redirects 4 changed / 4 ok. Read-back: both new pages, prerendered.js, sitemap and redirects confirmed; both addresses return 200.
- Unsure points (gift deed): Maharashtra's ₹500 Bill (passed by the Assembly on 9 Dec) not confirmed as in force; Karnataka, West Bengal and Delhi rates checked through search extracts or secondary sources, not by opening the official pages; the Chennai and Hyderabad examples assume a daughter counts as "family". RBI: rates and the liquidity figure are dated 22-23 Dec and will age.
- `civics.csv` has no unused rows left: add 6 before the next civics article.
- Schedule: at 10:03 today the owner asked in the task's other session to "remove knewspaper schedule from tomorrow"; that session disabled the task. Today's run was finished as it was already under way.

Image prompts:
- How Does RBI Control Money in the Economy? CRR, SLR and Open Market Operations Explained: create image for this article topic without any text
- Gift Deed for Property in India: Stamp Duty for Family Members by State, Tax and How to Register: create image for this article topic without any text
