# Notes: ltcg-tax-on-shares (niche #61)

## Sources for key facts
- Section 198, Income-tax Act 2025 (LTCG 12.5% above ₹1,25,000; STT conditions; IFSC exception; 198(3) basic-exemption shortfall; 198(6) Chapter VIII; 198(7) rebate under s.156 only on tax excluding these gains): https://www.incometaxindia.gov.in/w/section-198-78
- Section 196, Income-tax Act 2025 (STCG 20% where STT chargeable; 196(2) basic-exemption shortfall): https://www.incometaxindia.gov.in/w/section-196-78
- Section 90(7)/(8), Income-tax Act 2025 (grandfathered cost for equity shares / equity fund units / business trust units acquired before 1 Feb 2018; FMV defined by 31 Jan 2018): https://www.incometaxindia.gov.in/w/section-90-114
- Section 108 (same-year set-off: STCL vs any gain, LTCL only vs LTCG): https://www.incometaxindia.gov.in/w/section-108-103
- Section 111 (carry forward of capital loss, 8 tax years): https://www.incometaxindia.gov.in/w/section-111-102
- Transition FAQ (pre-1 April 2026 capital losses carried forward and set off against gains under new Act; late-filed loss return cannot carry forward loss): https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/set-offcarry-forward-losses
- Budget speech 2026-27 (para 138 buyback as capital gains; effective 22% corporate promoters / 30% non-corporate promoters; para 140 STT futures 0.02%→0.05%, options premium and exercise → 0.15%): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc202621775901.pdf
- LTCG rates unchanged in Budget 2026: https://www.business-standard.com/budget/news/budget-2026-ltcg-tax-rates-unchanged-for-fy27-fm-sitharaman-126020100424_1.html
- Buyback regimes (pre-Oct 2024 company tax; 1 Oct 2024–31 Mar 2026 deemed dividend + cost as capital loss; from 1 Apr 2026 capital gains, consideration minus cost): https://www.businesstoday.in/markets/story/buyback-tax-how-india-changed-the-rules-three-times-in-18-months-and-what-investors-need-to-know-553004-2026-09-03 and https://www.businesstoday.in/amp/union-budget/story/budget-2026-i-t-dept-explains-why-share-buybacks-will-now-be-taxed-as-capital-gains-514091-2026-02-01
- ITR-1/ITR-4 allowed with 112A LTCG up to ₹1.25 lakh; ITR-2 triggers (STCG, LTCG above ₹1.25 lakh, carried/brought forward losses): https://www.business-standard.com/amp/finance/personal-finance/govt-notifies-itr-forms-ltcg-up-to-rs-1-25l-allowed-under-itr-1-itr-4-125043000923_1.html (AY 2025-26) and AY 2026-27 continuation: https://www.businesstoday.in/personal-finance/tax/story/cbdt-releases-itr-forms-for-ay-2026-27-check-key-changes-for-return-filing-523394-2026-03-31
- Exempt LTCG must still be reported; AIS gets data from exchanges/depositories/RTAs: https://www.businesstoday.in/amp/personal-finance/tax/story/using-itr-1-after-selling-shares-and-not-reporting-capital-gains-tax-heres-when-you-may-need-itr-2-instead-544597-2026-07-23
- Losses set off before the exemption (ITR behaviour): freefincal https://freefincal.com/why-does-itr2-set-off-long-term-capital-loss-with-tax-free-equity-ltcg-1-lakh/ (blog; not linked in article; matches the statute's structure: s.198 taxes "long-term capital gains exceeding ₹1.25 lakh" after computation).

## Arithmetic (recomputed)
- Ex1: 5,40,000−3,00,000=2,40,000; −1,25,000=1,15,000; ×12.5%=14,375; cess 575; total 14,950.
- Ex2: cost=max(2,00,000, min(3,50,000, 5,00,000))=3,50,000; gain 1,50,000; taxable 25,000; tax 3,125; cess 125; 3,250. Sale 3,00,000: max(2,00,000, 3,00,000)=3,00,000 → nil. Bought 4,00,000, sale 3,00,000: max(4,00,000, 3,00,000)=4,00,000 → loss 1,00,000.
- Ex3: STCG 80,000−30,000=50,000×20%=10,000; LTCG 1,60,000−20,000=1,40,000−1,25,000=15,000×12.5%=1,875; 11,875; cess 475; 12,350.
- Ex4: no harvest gain 6,50,000−4,00,000=2,50,000; taxable 1,25,000; tax 15,625. Harvest: 6,50,000−5,20,000=1,30,000; taxable 5,000; tax 625. Difference 15,000.

## Information gain vs top results
Top results (ClearTax LTCG pages, Bajaj Finserv, Aditya Birla, Kotak, tax2win) cover rates and one grandfathering example, cite only the 1961 Act, and mostly omit Budget 2026 (buyback now capital gains, STT on F&O), tax-gain harvesting with numbers, loss set-off with a brought-forward loss, the rebate/basic-exemption interaction, and which ITR form/schedule. ClearTax page seen has inconsistencies (₹1 lakh vs ₹1.25 lakh). Our article adds: 1961→2025 section mapping table (111A→196, 112A→198, 55(2)(ac)→90(7)/(8), 70→108, 74→111), Budget 2026 changes, four recomputed examples including grandfathering edge cases, and ITR form choice.

## Not verified / caveats
- tax2win inspiredBy page could not be fetched (permission request timed out) — used ClearTax and others for the competitor comparison.
- Surcharge cap of 15% on 111A/112A gains: mentioned only as "surcharge applies at higher incomes" (no figure) because not checked.
- 12-month holding period for listed equity under the 2025 Act: not checked against the new Act's definition section directly; well established and Business Standard confirms "after 12 months".
- STCL set-off order in ex.3 (applied to STCG): allowed by s.108; ITR utility's automatic order not checked.
- Name "Schedule 112A" in ITR-2/ITR-3 for AY 2026-27: described as "often called"; not checked against the AY 2026-27 form.
- Effective date of STT increase on F&O not confirmed beyond the Budget speech proposal (article says "proposed").
- Debt funds at slab rate: stated as "most debt funds", from general knowledge (specified mutual fund rule), not re-verified today.
- IPO/bonus exemption from STT-on-acquisition condition: from general knowledge of the 2018 notification (s.198(5) confirms the government can notify such exemptions); not re-verified.
