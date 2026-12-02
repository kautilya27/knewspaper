# Notes: speed-distance-time-triangle (plan #92, Education)

## Sources for key facts
- NCERT Class 7 Science *Curiosity*, Chapter 8 "Measurement of Time and Motion" (fetched 2 Dec 2026): https://ncert.nic.in/textbook/pdf/gecu108.pdf
  - Speed = total distance ÷ total time; SI unit m/s; km/h also used; speed computed this way is average speed; Example 8.3 train at 90 km/h covers 360 km in 4 h; Activity 8.4 uses a railway timetable to compute train speeds.
- NCERT Class 9 Science *Exploration*, Chapter 4 "Describing Motion Around Us": https://ncert.nic.in/textbook/pdf/iesc104.pdf
  - Verified only through the ncert.nic.in search listing (title "Describing Motion Around Us Chapter 4"; iesc101 is "Exploration: Entering the World of Secondary Science"). The PDF itself could not be fetched (robots.txt unreachable, 3 tries). Content details of the chapter are therefore NOT claimed in the article.
- SSC CGL 2026 notice (published 21-05-2026), fetched 2 Dec 2026: https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2025.pdf
  - Tier-I Quantitative Aptitude and Tier-II Mathematical Abilities list "Time and distance", "Time & Work", Averages, Ratio & Proportion.
- Competitor (intent only, not copied): https://thirdspacelearning.com/gcse-maths/ratio-and-proportion/speed-distance-time-triangle/

## Calculations (all recomputed in python)
- 42 ÷ 1.4 = 30; 42 ÷ 1.24 ≈ 33.87
- 165 ÷ 60 = 2.75 h = 2 h 45 min; 21:30 + 2:45 = 00:15
- 54 × 5/18 = 15 m/s; 300 ÷ 15 = 20 s; 750 ÷ 15 = 50 s
- 108 km/h = 30 m/s; 450 ÷ 30 = 15 s; 12 km/h = 10/3 m/s; 450 ÷ (10/3) = 135 s
- Round trip: 1 h + 1.5 h = 2.5 h; 120 ÷ 2.5 = 48; 2·60·40/100 = 48
- Late/early: d/4 − d/5 = 1/4 → d = 5; 75 min vs 60 min
- Table: 18/36/54/72/90/108 km/h = 5/10/15/20/25/30 m/s; 72 × 18/5 = 259.2 (wrong-way example)

## Information gain vs top results
Top results (Third Space Learning GCSE/US, Open University, Save My Exams, Seneca, MME, Vedantu, calculators) all give the triangle, the three rearrangements and simple examples with minutes-to-hours conversion. The GCSE page skips km/h ↔ m/s conversion, round-trip average speed and train-length problems. Our article adds: the 5/18 derivation and a whole-number table, Indian-context worked examples (cab, bus with 24-hour clock crossover, train vs pole/platform, two trains same/opposite direction, round trip with 2ab/(a+b), late/early), the NCERT chapter mapping (Class 7 Curiosity Ch 8; Class 9 Exploration Ch 4), and the official SSC CGL 2026 syllabus line.

## Not verified / left out
- Class 9 chapter contents (PDF not fetchable); only its title and number are stated.
- Class 10 Maths Quadratic Equations train word problems (jemh104 fetch blocked by a permission timeout); left out.
- Whether speed appears earlier than Class 7 (e.g. Class 6); article says "defined formally in Class 7", not "first".
- Syllabi of other exams (RRB, IBPS, CAT) not checked; only SSC CGL named. "Practice sets typically drill..." is a general statement, not sourced.
