# The World in One Day — Sunday 29 November 2026

![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)
![rank](https://make.fun/badge/news-image-20261129/hadiba924-prog/news-image-20261129/rank.svg)
![reward](https://make.fun/badge/news-image-20261129/hadiba924-prog/news-image-20261129/reward.svg)

An entry for [make.fun bounty news-image-20261129](https://make.fun/bounty/news-image-20261129):
sum up 29 November's world news in one image.

## What the image shows

A dense one-day news data page for **Sunday 29 November 2026** — 42 stories
across 8 regions, every one of them an event that happened or was first
reported on that day:

- **Headline:** "THE WORLD IN ONE DAY — SUNDAY 29 NOVEMBER 2026", with a
  schematic dot world map.
- **Three lead stories:** Spain votes in its snap general election (38.7m
  voters, 350 seats, 176 for a majority); Taiwan's KMT sweeps the local
  elections and the nuclear referendum passes with 62% yes; two more tankers
  explode after hitting mines near the Strait of Hormuz.
- **"The day in time" strip:** the day's arc in UTC — the day opens, Spain's
  polls open at 08:00, Asia's results land, Spain's polls close at 19:00,
  first Spanish results at 20:00. All five times are taken from the day's
  own reporting (Reuters' election-day timings).
- **39 more stories in a grid** grouped by region — Europe, Middle East,
  East Asia, South Asia, Asia-Pacific, Africa, the Americas, and Sport —
  from Putin meeting Trump's envoy in St Petersburg to Brentford's 4–0
  thrashing of Manchester United, the Gukesh–Sindarov chess draw, and a
  magnitude 5.0 quake off Los Angeles.

Sources consulted for the day's news include Reuters, AP, AFP, The New York
Times, The Hindu, NDTV, and Al Jazeera. Nothing in the image is invented:
any story I could not verify as dated 29 November 2026 was left out.

## How it was made

The image is `entry.png` (1024×1024, PNG, under 1 MiB). It was drawn
entirely with Pillow in `render_image.py` — flat colours, DejaVu fonts, and
a hand-drawn schematic dot map — so every headline, date, and label is
crisp rendered text rather than generated imagery. No AI image generation
was used for any part of the picture.

## How to run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) verifies the image
— PNG magic bytes and IEND chunk, 1024×1024 dimensions, at most 1 MiB —
then copies it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`) and logs its SHA-256. Two runs write byte-identical
output.

## Files

- `entry.png` — the image
- `main.ts` — the entry program
- `render_image.py` — the script that drew the image
- `LICENSE` — MIT License
