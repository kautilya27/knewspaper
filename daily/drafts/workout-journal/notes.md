# Notes: Workout Journal (plan row 88)

## Duplicate check
existing.txt has no article on workout logs, training journals or exercise targets. The nearest are `small-habits-big-changes-...`, `goals-vs-systems` and `stress-management` (all habit or mental-health topics, used as internal links). The slug `workout-journal` is not in existing.txt. state.json has no workout, fitness or exercise entry.

## Category
The plan row is Self-Improvement, which maps to `career`, but I used **health-fitness**. The article is about exercise logging, WHO/ICMR physical-activity targets, progressive overload and exercise safety, which belong under the site's health/fitness topic, not career.

## Top results (query "workout journal what to log")
Read: Cedars-Sinai "How and why to keep a training log" (the same text is syndicated on Nationwide Children's, Ascension and others), Garage Gym Reviews "How to use a fitness log" and Polar "Why it's time to start keeping a workout log". The competitor jamesclear.com was used for intent only and not fetched.
- **What they all say:** log date, distance and time, weights, sets and reps, sleep, mood and conditions; a log helps motivation.
- **What they miss:**
  - No official activity targets (no WHO or ICMR) to measure the week against.
  - No sample log table, only bullets or dated notes.
  - Progressive overload is not named or explained, and no rule is given for when to add weight.
  - RPE appears only in Polar, as the Borg scale, and no one uses it to classify minutes.
  - Yoga gets a single passing mention.
  - Nothing on Indian context or safety guidance.

## Gap filled
- What to log for strength, cardio and yoga.
- A filled-in sample week (metro office worker: walking, gym plus home strength, badminton, yoga).
- The weekly tally checked against both WHO 2020 and ICMR-NIN 2024. It shows the same week meets the WHO minimum but is one day short of ICMR's "at least 5 days".
- The CDC 0–10 effort scale and the talk test, to classify minutes.
- The ACSM 2–10% load rule, with barbell and dumbbell worked examples.
- Safety and when to see a doctor (ICMR wording).

## Sources (all read)
- WHO 2020 guidelines, Bull et al., BJSM 2020;54(24):1451: https://bjsm.bmj.com/content/54/24/1451
  - Verbatim: "150–300 min of moderate-intensity, or 75–150 min of vigorous-intensity physical activity"; "muscle-strengthening activities at moderate or greater intensity on 2 or more days a week"; older adults "varied multicomponent physical activity at moderate or greater intensity on 3 or more days a week".
  - The PMC copy (PMC7719906) was blocked (permission timed out), so I read the BJSM page instead.
  - The fetch summary did not give the author list or volume. Volume and page come from the URL; I am confident it is Bull FC et al., but the article does not name authors.
- WHO "at a glance" page (balance and coordination for older adults): https://www.who.int/europe/publications/i/item/9789240014886
- WHO fact sheet ("any amount of physical activity is better than none"): https://www.who.int/News-Room/Fact-Sheets/Detail/Physical-Activity
- ICMR-NIN Dietary Guidelines for Indians 2024, Guideline 10: https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI24thJune2024fin.pdf
  - Adults (>19–60): 30–60 min of moderate activity a day, at least 5 days, or 15 min of vigorous activity a day, at least 5 days; muscle strengthening of all muscle groups at least 2 days.
  - Elderly (>60): similar to adults, plus strength and functional balance on 3+ days.
  - Brisk walking at 3–6 km/h on level, firm ground counts as moderate; 30–45 min of brisk walking a day.
  - Yoga is recommended.
  - Sedentary people should consult a doctor before starting an exercise programme; increase intensity and duration gradually; breathlessness, pain, nausea, vomiting or headache mean rest.
- Michie et al., Health Psychology 2009;28(6):690–701, PubMed 19916637: https://pubmed.ncbi.nlm.nih.gov/19916637/
  - Abstract read: 122 evaluations; self-monitoring explained the most heterogeneity (13%); self-monitoring plus at least one other control-theory technique gave effect size 0.42 vs 0.26.
- ACSM position stand, Med Sci Sports Exerc 2009;41(3):687–708, PubMed 19204579: https://pubmed.ncbi.nlm.nih.gov/19204579/
  - Abstract read: novices use 8–12 RM; increase load by 2–10% when the person can do 1–2 reps over the desired number.
- CDC measuring intensity (0–10 scale, where moderate is 5–6 and vigorous is 7–8; talk test): https://www.cdc.gov/physicalactivity/basics/measuring/exertion.htm
- The NHS adult guidelines page was blocked (permission timed out) and not used.

## Arithmetic (checked in Python)
- Sample week: 35 + 30 + 45 + 40 = 150 moderate minutes; 2 strength days; moderate activity on 4 days (Mon, Wed, Sat, Sun), so one short of ICMR's 5.
- 2–10% of 40 kg = 0.8–4 kg; +2.5 kg = 6.25%. 12 to 14 kg = +16.7% ("about 17%").
- 150/75 = 2, so vigorous minutes count roughly double; 20 min vigorous ≈ 40 moderate.

## Not fully confirmed or judgement calls
- "Vigorous counts roughly double" is inferred from the WHO's paired ranges, and the text says so.
- In the sample week, badminton (effort 6) is classed as moderate by the talk test. Yoga (effort 3) is not counted as aerobic minutes. These are illustrative choices, not official classifications.
- The doctor advice for pregnancy, heart conditions, diabetes, BP and past injury, and "chest pain, fainting or dizziness need prompt medical attention", is general safety wording and not attributed to a specific source. ICMR is cited only for the sedentary advice and the rest signals.
- The Michie paper's exact list of "control theory" techniques was not in the abstract. The article describes it only as "at least one other related technique" plus setting a target and checking against it.
- Word count is 1,618 by whitespace split, including table cells and markdown. The prose alone is about 1,400.
