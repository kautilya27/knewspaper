# Notes: gratuity-calculation (niche #56)

## Top results reviewed (query "gratuity calculation formula")
- inspiredBy, Business Today 10 Apr 2026 (read via AMP URL; the canonical URL was blocked by a permission timeout): 1-year FTE, 15/26 formula, 50% wage rule from 21 Nov 2025, 30-day payment. No ceiling figure, no tax, no worked arithmetic, no rules notified in 2026.
- zoho.com/in/payroll/academy/.../what-is-gratuity.html: only the 1972 Act; tax limit stated as ₹10 lakh (outdated); examples without final amounts.
- bankbazaar.com/tax/gratuity.html: mentions FTE 1 year and ₹20 lakh; no Code/50% rule; several arithmetic errors (e.g. "Rs.78 lakh").
- razorpay.com/payroll/learn/what-is-gratuity/: 1972 Act only; ₹20 lakh; one example; contradictory "4 years 8 months" vs 5 years.
Common: formula + 5-year rule + old Act. Missed (our gain): side-by-side Act vs Code table; 50% add-back applied in rupees; FTE rounding rule from the Social Security (Central) Rules 2026 (G.S.R. 344(E), 8 May 2026); three-level examples with checked arithmetic incl. ceiling; Income-tax Act 2025 s.19 Table Sl. 3-6 mapping; s.202 confirms new regime keeps gratuity relief; the unresolved Sl. 5 reference to the repealed 1972 Act and its rupee effect.

## Sources per fact
- Codes effective 21 Nov 2025; "gratuity eligibility after just one year": PIB PRID 2192463 https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463&reg=48&lang=2
- Ceiling "as notified ... currently ₹ 20 lakhs"; "shall be added back to wages"; gratuity applicable w.e.f. 21 Nov 2025 prospectively; wage inclusions: Labour Ministry FAQs PDF https://labour.gov.in/sites/default/files/faqs_on_labour_codes.pdf
- s.53 text (5 yrs; 3 yrs working journalists; FTE pro rata; 15 days per year/part >6 months; divide by 26; piece-rated 3-month avg; seasonal 7 days; ceiling as notified): https://www.advocatekhoj.com/library/bareacts/codeonsocialsecurity/53.php
- Social Security (Central) Rules 2026, G.S.R. 344(E), 8 May 2026; supersede PoG (Central) Rules 1972; Rule 33: Form IV within 30 days, pay by 30th day after application; FTE at least one year, part >6 months rounded up: https://prsindia.org/files/bills_acts/bills_parliament/2026/Social_Security_(Central)_Rules_2026.pdf ; scope (Centre as appropriate govt): https://prsindia.org/billtrack/the-social-security-central-rules-2026
- 10-employee threshold (First Schedule): https://www.taxmann.com/post/blog/analysis-gratuity-under-code-on-social-security/
- Wage exclusions list (HRA, conveyance, PF, bonus, overtime, commission): Upstox FAQ https://upstox.com/news/personal-finance/latest-updates/gratuity-calculation-for-salaried-employees-in-2026-10-essential-fa-qs-you-need-to-know/article-191054 (+ taxmann 2(y) summary in ctc-in-hand notes)
- s.19 Table Sl. 3-6 text, salary definition for Sl. 6, s.19(2)(a) A−B lifetime cap: https://www.incometaxindia.gov.in/w/section-19-206
- s.202(2)(a)(iv) disallows only s.19(1) Table Sl. No. 1: https://www.incometaxindia.gov.in/w/section-202-78
- TaxGuru view and quote "a reasonable interpretation, not an express CBDT clarification"; CBDT S.O. 1213(E) 8 Mar 2019 ₹20 lakh; no replacement notification found: https://taxguru.in/income-tax/gratuity-tax-exemption-2026-27-income-tax-labour-laws.html
- Mismatch (exemption may stay on basic+DA; experts want amendment/CBDT clarification): Business Today 16 Apr 2026 https://www.businesstoday.in/personal-finance/tax/story/new-labour-code-could-boost-your-gratuity-but-raise-your-tax-bill-heres-how-525962-2026-04-16

## Arithmetic (python)
15/26 = 0.576923. 15,000×15/26×3 = 25,961.54; 32,000×…×10 = 1,84,615.38; 40,000×…×10 = 2,30,769.23; 40,000×…×9 = 2,07,692.31; difference 46,153.85; 1,60,000×…×25 = 23,07,692.31; 2,00,000×…×25 = 28,84,615.38; 50,000×…×5 = 1,44,230.77. Provision 15/26/12 = 4.8077%.
Example 2: 50% of 80,000 = 40,000; allowances 48,000 − 40,000 = 8,000 added → 40,000. Example 3: 4,00,000 × 50% = 2,00,000 (allowances 2,40,000 − 2,00,000 = 40,000 added to 1,60,000).

## Not verified / judgement calls
- Old-Act treatment of fixed-term staff ("no separate rule; same 5-year condition"): based on PoG Act s.4(1); the 2018 standing-orders amendment gave FTEs pro-rata statutory benefits, so some argued otherwise. Stated plainly in the table.
- Working Journalists Act 3-year rule under the old regime: from general knowledge of the statute, not re-fetched today.
- The 50% test base: examples treat "gross excluding employer PF" as total remuneration; whether employer PF counts in total remuneration is debated, so it's left out by assumption (stated in text).
- Whether FTE "pro rata" allows fractions of a year beyond the Rule 33 rounding: avoided by using a whole 3-year contract.
- No CBDT clarification on Sl. 5's reference to the repealed Act found as of 6 Dec 2026; no new Income-tax Act notification for the Sl. 6 limit found.
- Ministry FAQ HTML page (labour.gov.in/en/faqs-labour-codes) and SCC Online FAQ summary could not be fetched; used the PDF instead.
