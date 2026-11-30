# Notes: Area of a Rhombus

Duplicate check: posts.txt has area-of-a-square, area-of-a-rectangle, area-of-a-trapezium, area-of-a-circle, area-of-equilateral-triangle, area-of-triangle-trigonometry, hexagon-shape. Nothing on the rhombus, so this is not a duplicate. The slug area-of-a-rhombus is not in posts.txt.

## What the top results say (query "area of a rhombus formula")
Checked: Cuemath, BYJU'S, GeeksforGeeks, Vedantu and Testbook (Vedantu and Testbook only in the result list). Competitor Third Space Learning (US): the fetch was blocked (permission request timed out), so it was not read.
- All give the three formulas: ½d1d2, b×h and a² sin θ (or b² sin a).
- Cuemath and BYJU'S derive ½d1d2 using two triangles. Cuemath only mentions the Pythagoras route for a missing diagonal in tips and does not work it through. BYJU'S and GfG have one side-and-diagonal example (17 cm, 16 cm).
- Examples are abstract, in cm/in/yd, with no real-life Indian context.
- None has a dedicated common-mistakes section, and none mentions the NCERT class or chapter.
- None explains that ½d1d2 works because the diagonals are perpendicular, or that it applies to a kite while b×h and a² sin θ don't.

## Gap filled
- Current NCERT location (Ganita Prakash Grade 8 Part 2, Ch 7 "Area").
- The rectangle-halving picture proof plus the two-triangle proof, and why the proof needs perpendicular diagonals.
- A worked missing-diagonal example in sq ft, with m² and gaj conversions.
- Indian contexts: rangoli, floor tiles with a tile count, a plot, a patang kite.
- The kite-vs-rhombus caveat, a common-mistakes list and two formula tables, including reverse formulas.

## Sources
- NCERT Ganita Prakash Grade 8 Part 2, Chapter 7: https://ncert.nic.in/textbook/pdf/hegp207.pdf. A search result on ncert.nic.in shows this file titled "7 7.1 Rectangle and Squares". The PDF itself could not be fetched (robots.txt unreachable). The Part I prelims file hegp1ps.pdf is titled "GANITA PRAKASH Textbook of Mathematics 8 Part-I Grade".
- Teachoo, "Area - Chapter 7 Class 8 (Ganita Prakash II)": https://www.teachoo.com/subjects/cbse-maths/class-8/chapter-7-ganita-prakash-ii/ (it has an Area of Rhombus lesson and Figure it out p.169–170 rhombus questions; it says the rhombus is treated as a parallelogram or via diagonals). Allen, Vedantu and Careers360 also list "Class 8 Maths Ganita Prakash Part 2 Chapter 7 Area".
- Cuemath: https://cuemath.com/measurement/area-of-rhombus ; BYJU'S: https://byjus.com/maths/area-of-rhombus ; GfG: https://www.geeksforgeeks.org/area-of-a-rhombus/

## Arithmetic (all rechecked in Python)
- 1,200 cm² and a side of 36.06 cm; 320 cm² and 125 tiles; 2,400 sq ft = 222.97 m² = 266.67 sq yd; 86.60 cm²; d2 = 12 cm with a side of 10 cm; kite 270 sq in.
- The tile in Example 2 (side 20, height 16) implies sin θ = 0.8, θ ≈ 53.13°, so it is valid.

## Not fully confirmed
- I could not read the NCERT chapter text directly. The chapter number and title come from the ncert.nic.in search snippet plus several solution sites. The line that the chapter "handles a rhombus both as a parallelogram and through its diagonals" comes from Teachoo's chapter overview. Page numbers (169–170) are left out of the article.
- I did not name the class where students first meet a² sin θ (the FAQ says only "later classes").
