# Notes: circumference-of-a-circle (plan row #107)

## Gap analysis (WebSearch, 8 Dec 2026)
Query "circumference of a circle formula examples": geeksforgeeks, lumenlearning, open.edu, pw.live, chilimath, tutorialspoint, bhanzu. Competitor (thirdspacelearning, UK GCSE) used for intent only, not fetched.
What they all say: C = 2πr = πd; reverse r = C/2π; semicircle perimeter; arc length; π as C/d; 22/7 vs 3.14; a wheel-revolutions example (bhanzu has a 70 cm wheel ~455 turns/km); common mistakes (bhanzu).
What they miss:
- Running-track stagger worked out with real World Athletics/IAAF dimensions. The new Class 9 NCERT book (Ganita Manjari Part I, 6.4 "A Closer Look at a 400 m Athletics Track") poses the question but leaves the stagger value unanswered; our lane-by-lane table answers it.
- Mapping to new NCERT (Class 9 Ganita Manjari Ch 6, sections 6.2 C/D ratio, 6.4 arc length) and the 2026-27 Class 10 syllabus scope (perimeter of sectors/segments, 60/90/120°). Old Class 7 book (Ch 9, 9.3.1) had circumference.
- Indian worked examples in ₹ (park fencing with a gate gap), square-wire-to-circle, sector perimeter, clock hand, rope-round-the-Earth link to the track result.
Distinct from area-of-a-circle article (that covers area, sectors' area, annulus, pizza, 22/7 error table); this one links to it rather than repeating the error table.

## Sources
- Ganita Manjari Ch 6 text (section headings 6.1-6.10, C/D ratio, cotton reel experiment, "Unless stated otherwise, use the approximation 22/7 for π", Āryabhaṭa 62832/20000 = 3.1416 in 499 CE called "āsanna", 400 m track: straights 84.39 m, radius 36.5 m, lane 1.22 m, 0.3 m line, stagger left as question): PDF copy of the chapter at https://www.evidyarthi.in/wp-content/uploads/2026/04/class-9-chapter-6-maths-ganita-manjari-book-pdf-download.pdf ; corroborated by https://www.teachoo.com/subjects/cbse-maths/class-9th/chapter-6-ganita-manjari-i/ and https://www.tiwariacademy.com/ncert-solutions/class-9/maths/ganita-manjari-chapter-6/ (22/7 default; some Qs use 3.14).
- Old NCERT Class 7 Ch 9 Perimeter and Area, 9.3.1 Circumference of a Circle: https://sathee.iitk.ac.in/ncert-books/class-07/mathematics/chapter-9-perimeter-and-area
- Class 10 syllabus 2026-27 (DoE Delhi, Board Exam 2027): https://edustud.nic.in/edu/Syllabus_2026_27/10/10_math_SYLLABUS_2026_27_EM.pdf — "Problems based on areas and perimeter/circumference of the above said plane figures"; segment angles 60°, 90°, 120°.
- Track dimensions: https://dlgsc.wa.gov.au/sport-and-recreation/sports-dimensions-guide/athletics-track-events (citing IAAF Track and Field Facilities Manual 2008: radius 36.50 m, straights 84.39 m, lanes 1.22 m); running line 0.30 m / 0.20 m quoted from the IAAF manual at https://blog.timodenk.com/length-of-outer-running-track-lanes/ (lap lengths 400.001, 407.038 ... 453.031 m match my own calculation).
- All arithmetic recomputed with python: 220 cm/1,500 turns; 220 m fence, ₹39,060; r = 21 m; r = 14 cm; 36 cm semicircle; 50 cm quadrant; 29.33 cm arc; 64 cm sector; lane laps 400.00/407.04/422.37/437.70/453.03; 2π×1.22 = 7.665; 1/2π = 0.159; π→3 error 4.5%.
- Wikipedia "Running track" page blocked (permission not answered); not used.

## Unverified / caveats
- Ganita Manjari text read from a third-party hosted PDF of the chapter, not ncert.nic.in directly.
- Class 10 syllabus is the DoE Delhi copy (same wording as CBSE's); CBSE's own PDF not fetched.
- "Lane 8 starts roughly 53 m ahead" is our computation from the lap lengths; actual World Athletics stagger tables were not checked (real stagger marks may differ by centimetres).
- The 0.30 m / 0.20 m running-line rule is from a blog quoting the IAAF 2008 manual, not the manual itself.
- ₹180/m fencing rate is labelled as assumed.
- The claim that older NCERT taught circumference in Class 7 is verified for the rationalised old book; whether the new Class 7/8 Ganita Prakash mention circumference in passing was not checked (the article only says the topic is taught in Class 9 in the new books via Ganita Manjari, and doesn't claim Classes 7/8 exclude it).
