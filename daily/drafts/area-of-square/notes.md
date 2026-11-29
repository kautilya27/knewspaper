# Notes: area-of-a-square (plan #82, Education)

## Sources for key facts
- 1 international foot = 0.3048 m exactly (basis of every sq ft / sq m / gaj factor): NOAA, https://oceanservice.noaa.gov/geodesy/international-foot.html
- 1 gaj = 1 sq yard = 9 sq ft = 0.836 sq m is the standard across India; older records (e.g. Rajasthan) may show 8.9 sq ft: Godrej Capital, https://www.godrejcapital.com/media-blog/knowledge-centre/gaj-to-square-feet
  - Housing.com (https://housing.com/news/yard-land-area-measurement-unit/) says 1 sq gaj is about 0.99 sq yd ("almost equal"). That is why the article mentions local variation. It still uses the standard 9 sq ft.
- NCERT: Grade 6 Ganita Prakash, Chapter 6 "Perimeter and Area", file fegp106.pdf. The ncert.nic.in search result shows the file starting "6.1 Perimeter…". I fetched the Urdu edition of the same chapter (https://www.ncert.nic.in/textbook/pdf/fugp106.pdf): Grade 6, chapter "Perimeter and Area", area of a square = s × s. A direct fetch of the English PDF failed (robots unreachable / permission prompt timed out).
- Square tile sizes 300×300, 600×600, 800×800, 1200×1200 mm: Orientbell tile-size page, https://www.orientbell.com/tiles/tile-size. Kajaria 600×600 mm floor tiles are also listed on retailer pages (not linked).
- 1 acre = 43,560 sq ft (standard definition) × 0.09290304 = 4,046.86 sq m (computed).

## Numbers recomputed (Python)
- 1 sq ft = 0.09290304 sq m; 1 sq m = 10.7639 sq ft; 1 sq yd = 0.83612736 sq m; 1 sq m = 1.19599 sq yd
- 30×30 ft = 900 sq ft = 100 gaj = 83.61 sq m
- 200 gaj = 1,800 sq ft, side = 42.43 ft
- 12×12 ft room = 144 sq ft = 13.378 sq m; ÷ 0.36 = 37.16 tiles → 38; ×1.1 = 40.9 → 41; ÷ 0.64 = 20.9 → 21
- 600 mm = 1.9685 ft; 12 ft = 3,657.6 mm, 6 tiles = 3,600 mm, leftover 57.6 mm
- Perimeter 160 m → 40 m → 1,600 sq m = 0.395 acre
- Diagonal 50 ft → 1,250 sq ft, side 35.36 ft; diagonal 10 cm → 50 sq cm; 2,025 = 45²

## Information gain vs top results
Top results checked: Cuemath, BYJU'S (fetched); Vedantu, Testbook, PW, SplashLearn, Unacademy (seen in SERP). The Third Space Learning competitor page could not be fetched (permission prompt timed out).
- All of them give side², d²/2 and the perimeter route, with generic cm/m examples. BYJU'S has only metric conversions. Cuemath has no conversions.
- None gives sq ft ↔ sq m ↔ gaj with exact factors or the "square the factor" rule, an Indian plot example (100 gaj = 30×30 ft), the side from gaj, a tiling problem with real Indian tile sizes and the "2×2 ft tile is really 1.97 ft" trap, the NCERT chapter mapping, or a carpet/super-area caution.
- The article also derives d²/2 from two triangles, without Pythagoras.

## Not verified / judgement calls
- The 10% tile wastage margin is an illustration, framed as "with 10% extra". It is not a sourced standard.
- "Shops often call this size a 2 × 2 ft tile" is common trade usage, seen in SERP listings (e.g. "2x2 vitrified tiles"). It is not an official source.
- Later-class mentions (composite shapes, surface area, Pythagoras) are general and no specific chapter is claimed. The Class 8 Ganita Prakash Part II "Area" chapter (teachoo) was not verified on ncert.nic.in, so it is left out.
