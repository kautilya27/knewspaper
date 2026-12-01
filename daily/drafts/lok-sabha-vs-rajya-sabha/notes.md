# Notes: lok-sabha-vs-rajya-sabha (civics.csv row 18)

## Duplicate check
existing.txt has `how-a-bill-becomes-law-in-india` (bill stages, Money Bill / joint sitting route) and `delimitation-bill-southern-states` (Delimitation (Second) Bill 2026, state-wise numbers). Neither compares the two Houses. This article keeps bill procedure to one paragraph and delimitation to one short section, and links to both. Slug `lok-sabha-vs-rajya-sabha` is not in existing.txt and has no year.

## What the top results say / miss (query "Lok Sabha vs Rajya Sabha difference")
Results: BankBazaar, GeeksforGeeks, PW, Testbook, Vajiram & Ravi, BYJU'S, Career Power (UPSC/explainer tables).
- All give a basic table: direct vs indirect election, 550/250 caps, terms, ages, Speaker vs Chairman, Money Bill limits.
- BankBazaar (read): no sources, no Article numbers, no state-wise seats, no no-confidence, no joint-sitting arithmetic, no delimitation; its FAQ confuses MPs/MLAs and calls the PM the "head of parliament".
- Vajiram (read): covers the 104th Amendment and no-confidence, but has no state-wise seats, no joint-sitting arithmetic and nothing on delimitation or the 2026 bills.
## Gap filled
Official-sourced numbers (India.gov.in, Rajya Sabha website, *Rajya Sabha at Work*, MEA 2008 seat table); a state-wise LS vs RS seat table showing the flatter Rajya Sabha spread; joint-sitting arithmetic (69% / 31%); Article numbers for each power; where the Rajya Sabha is equal or stronger (Art 368, 249, 312, emergency approval when LS dissolved); 2008 delimitation (2001 census, order of 19 Feb 2008); current status of the 2026 delimitation bills with both sides, neutrally, and the PRS point on the LS:RS ratio.

## Sources
- Lok Sabha: max 550 (530 + 20), 543 filled, "chosen by direct election on the basis of Universal Adult Suffrage" (verbatim), 5-year term: https://www.india.gov.in/my-government/indian-parliament/lok-sabha
- Rajya Sabha: max 250, 12 nominated (literature, science, art, social service), present 245 = 233 + 12, STV by elected MLAs, VP ex officio Chairman, Deputy Chairman, Art 249-type resolution (2/3 present and voting, one year, extendable), Money Bill (only LS introduces, 14 days, cannot amend, only recommend): https://sansad.in/rs/about/introduction
- Rajya Sabha Secretariat booklet "Information at a Glance" (June 2022): 245 = 233 + 12; Delhi, J&K, Puducherry members elected; not subject to dissolution, one-third retire every 2nd year, 6-year term; Art 249, Art 312; RS approves proclamations under 352/356/360 if LS dissolved; joint sitting conditions; amendment bills no joint sitting: https://sansad.in/uploads/mfm_G10_5cd61c47d2.pdf
- State-wise Rajya Sabha seats (Table II, totals 233; my Python sum of the 31 entries = 233): https://sansad.in/uploads/CHAPTER_2_00fa091868.pdf ("Rajya Sabha at Work", ch. 2)
- State-wise Lok Sabha seats after 2008 delimitation (states 530, UTs 13, total 543): https://www.mea.gov.in/Uploads/PublicationDocs/19167_State_wise_seats_in_Lok_Sabha_18-03-2009.pdf . Note: this 2009 table predates the AP/Telangana split and J&K/Ladakh reorganisation; the states used in the article's table (UP, Maharashtra, WB, Bihar, TN, Karnataka, Kerala, Delhi, Goa, Sikkim) are unaffected.
- Article 83 (RS not subject to dissolution; LS 5 years; emergency extension): https://yathish1618.github.io/constitution-of-india/articles/art83.html ; Article 84 ages 30/25: https://yathish1618.github.io/constitution-of-india/articles/art84.html
- Art 75(3) collective responsibility; 50 MPs to move no-confidence: PRS, "The story of no confidence" (Chakshu Roy, 2018): https://prsindia.org/articles-by-prs-team/the-story-of-no-confidence
- 104th Amendment in force 25 Jan 2020; Anglo-Indian nominations not extended: https://en.wikipedia.org/wiki/One_Hundred_and_Fourth_Amendment_of_the_Constitution_of_India (Wikipedia; widely corroborated, e.g. Vajiram page)
- Delimitation history (42nd Amendment 1976 freeze at 1971; 84th Amendment 2001; 2002 commission could not change state totals): Business Standard: https://www.business-standard.com/india-news/delimitation-india-history-population-north-south-2026-census-126041500914_1.html
- 2001 census used; President's order 19 Feb 2008 (Meghalaya/Tripura 20 Mar 2008; four NE states deferred, Jharkhand nullified); quote "the total number of existing seats ... shall remain unaltered till the first census to be taken after the year 2026": Tamil Nadu CEO publication https://www.elections.tn.gov.in/Web/forms/int1.pdf
- Status of 2026 bills: introduced 30 Nov; LS adjourned 1 am 1 Dec after debate (Business Standard, https://www.business-standard.com/amp/india-news/lok-sabha-adjourned-at-1-am-after-fierce-debate-over-delimitation-bill-126120100036_1.html); vote on the 132nd Amendment Bill expected 4 pm on 1 Dec (National Herald live blog, 9:30 am 1 Dec: https://www.nationalheraldindia.com/national/delimitation-bill-debate-live-rahul-gandhi-to-join-debate-amendment-vote-expected-at-4-pm-2 , not cited in the article). No result found in a search on 1 Dec. 50% uniform rise and 2051 freeze: from our existing delimitation article's sources (The Wire, Open).
- PRS: LS:RS ratio 2.2:1 to 3.3:1: from the existing delimitation draft notes (PRS Issues for Consideration, April 2026).
- Joint sittings 1961/1978/2002: as in bill-to-law notes (Wikipedia + LS debate record for 2002).

## Arithmetic (Python)
- 543 + 245 = 788; 543/788 = 68.9%; 245/788 = 31.1%; 543/245 = 2.22; 816/245 = 3.33.
- RS state-wise table sum = 233 (31 entries).
- UP vs Sikkim: 80/1 LS, 31/1 RS.

## Not fully confirmed / cautions
- **Delimitation vote outcome:** pending as of writing (1 Dec 2026). The article says the vote was "expected later that day". UPDATE THE PARAGRAPH BEFORE OR AFTER PUBLISHING once the result is known (passed/failed in LS; then RS and state ratification).
- Articles 67(b), 75(5) (six months for non-member ministers), 80, 81, 108, 109, 110(3), 113, 118(4) (Speaker presides at joint sitting), 368(2) proviso (ratification when "representation of States in Parliament" changes): stated from the Constitution text as standard knowledge; constitutionofindia.net and the article-wise github pages for 75/80/81/108 were blocked (permission timed out), so these were not fetched this session. Facts for 80, 81, 108, 109, 110 match the official sansad/india.gov.in pages above.
- RS current sitting strength: IPU Parline shows 240 members currently (vacancies); article says 245 "seats" and notes vacancies.
- "first-past-the-post" for LS and "Budget demands voted only in LS" (Art 113): standard, not separately sourced.
- No party named; no current officeholder named.

## Blocked URLs
constitutionofindia.net (Art 368 page), yathish1618.github.io art80/art81/art108/art75 (permission request timed out).
