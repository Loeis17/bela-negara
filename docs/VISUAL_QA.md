# Visual & Functional QA

## Method

- **Real browser**: Playwright MCP (Chromium), viewports **1440×900** and **390×844**.
- **Production build**: `cmd /c npm run build` — static output, 9 routes (home, index,
  5 articles, about, 404) plus two OG image endpoints. No warnings.
- **Detector**: `impeccable detect` on `src/pages`, `src/components`, `src/layouts`, and on
  every URL at both viewports, with cache-busting query strings (the tool caches URL
  snapshots; a stale cache produced phantom findings about a deleted element).
- **Telemetry**: disabled with `impeccable telemetry off` before any scan.
- **Two critique cycles**: each ended with a detector run and a visual pass, and each
  produced concrete fixes (see below).

## Screenshots

| State | File |
|-------|------|
| Before — homepage 1440 / 390 | `docs/screenshots/before-homepage-1440.png`, `-390.png` |
| Before — index 1440 | `docs/screenshots/before-article-index-1440.png` |
| Before — article 1440 / 390 | `docs/screenshots/before-article-1440.png`, `-390.png` |
| Typography A / B / C / D | `docs/screenshots/type-pairing-{a,b,c,d}-1440.png`, `{a,b,c}-390.png` |
| Cycle 1 — homepage | `docs/screenshots/cycle1-homepage-1440.png`, `-390.png`, `cycle1-homepage-fold-1440.png` |
| Cycle 2 — homepage | `docs/screenshots/cycle2-homepage-1440.png`, `cycle2-homepage-fold-1440.png`, `cycle2-homepage-full-1440.png` |
| Cycle 2 — quote band / body opener / references | `cycle2-quote-band-1440.png`, `cycle2-body-kicker-1440.png`, `cycle2-references.png` |
| **After — homepage** | `docs/screenshots/after-homepage-1440.png`, `-390.png` |
| **After — index** | `docs/screenshots/after-article-index-1440.png`, `-390.png` |
| **After — article** | `docs/screenshots/after-article-1440.png`, `-390.png` |
| **After — about / 404** | `docs/screenshots/after-tentang-1440.png`, `-390.png`, `after-404-390.png` |

## Cycle 1 findings and fixes

| Finding | Severity | Fix |
|---------|----------|-----|
| Lead story pushed the headline below the fold; the opening screen was a red placeholder rectangle | P1 | Moved the headline above the image; reduced lead type to `clamp(2.25rem, 5.2vw, 3.5rem)`; hero plate to 16:9 |
| Headline, deck and image were one nested anchor (invalid content model, one giant link) | P1 | Split into: linked headline+deck, linked image (`aria-hidden`, `tabindex=-1`), linked "Baca cerita" |
| Reading progress bar had no accessible role or value | P2 | Added `role="progressbar"` and live `aria-valuenow`; recomputes on resize |
| Mobile menu toggle gave no state feedback beyond `aria-expanded` | P2 | Label switches to "Tutup menu navigasi" |
| Prev/next left an empty grid cell on first/last article | P2 | Explicit `.nav-spacer` keeps the rule continuous |
| Mobile TOC rendered after the article body | P1 | Moved before the body in DOM; explicit grid placement keeps the desktop rail right |
| Plate numerals too faint, plate meta under 4.5:1 on the brown field | P2 | Numeral opacity raised to 0.62; meta at full opacity, min 11 px |
| Micro-labels at 10 px (footer, colophon, index note) | P2 | Raised to 11 px everywhere |
| Article measure produced ~94-character lines | P2 | Reading width 42rem → 40rem; measured 62 characters/line at 19 px |
| Tight leading (1.02) on the 3-line lead headline | P2 | Leading set to 1.07–1.14 depending on size |
| Contents-list titles at 1.25 leading wrapped awkwardly | P3 | 1.32 |

## Cycle 2 findings and fixes

| Finding | Severity | Fix |
|---------|----------|-----|
| Detector: `hero-eyebrow-chip` — tracked caps label above the oversized H1 on the index | P2 | Removed the eyebrow; issue metadata now lives in a `<dl>` stats row under the deck |
| Detector: `low-contrast` on plate numerals (2.0:1 red, 2.2:1 brown) | P2 | Decorative gradient stripes removed (they broke contrast calculation and added visual noise); numeral opacity raised until it clears 3:1 |
| Index first screen was nearly empty (single word H1) | P2 | Added issue/statistics row; the header now carries real information |
| Quote band was a generic centred pull quote | P2 | Rebuilt as an asymmetric band: quote left, attribution right, ink rules top and bottom |
| References list numbering was misaligned (custom `::before` over a padded list) | P2 | Native `list-style: decimal` with a styled `::marker`, correct hanging indent |
| Article body started abruptly after the cover image | P3 | Added a "Bagian NN · value" opener rule at the start of the body column |
| Homepage had no route back to the full index in the middle of the page | P3 | "Daftar isi lengkap →" link beside the section intro |
| Story rows had a weak "Baca →" affordance | P3 | "Baca artikel →" with a rule; reading time separated by a divider |

## Functional regression

| Check | Result |
|-------|--------|
| Build succeeds, static output only, no warnings | Pass |
| Article URLs unchanged (`/artikel/<slug>/` ×5) | Pass |
| Internal links resolve to built files (scripted crawl of `dist/`) | Pass — 0 missing |
| Fonts load from `/fonts/`, no external font requests | Pass — 9 faces declared, latin + latin-ext |
| Computed fonts are the real webfonts, not fallbacks | Pass — Newsreader / Source Serif 4 / Inter confirmed by width probe |
| Header mobile menu opens, closes, updates `aria-expanded` and label | Pass |
| TOC toggle expands (4 links), closes after link click, scrolls to heading with sticky offset | Pass — heading lands 104 px from top |
| Reading progress updates and reports `aria-valuenow` | Pass — 17 % at 1200 px scroll |
| Copy link writes to clipboard and shows "Tersalin" | Pass |
| Share button present, falls back to copy when `navigator.share` is absent | Pass |
| Prev/next navigation correct at first, middle and last article | Pass |
| Per-article accent propagates to progress bar, drop cap, section numerals, TOC markers, bullet rules | Pass — #bb0a1e, #001a2e, #8b5e3c verified |
| No horizontal overflow at 390 px on any page | Pass — 0 px on all |
| One `h1` per page, no image without `alt` | Pass |
| 404 returns 404 status and keeps site chrome | Pass |
| Console errors | None (only the expected 404 resource log on the 404 route) |
| `prefers-reduced-motion` | Transitions and smooth scroll disabled via tokens |

## Detector result after both cycles

| Page | 1440 | 390 | Remaining findings |
|------|------|-----|--------------------|
| `/` | 3 | 3 | `bounce-easing` (Astro dev toolbar), `overused-font`, `cream-palette` |
| `/artikel/` | 3 | 3 | same three |
| `/artikel/<slug>/` | 4 | 4 | same three + 1 advisory `straggler` |

False positives and accepted warnings:

- **`bounce-easing`** is the Astro dev toolbar's own shadow-DOM animation. It does not
  exist in the build. Not fixable in project code.
- **`overused-font`** ("primary font: inter, 63 % of text") counts characters, and the
  interface layer (labels, metadata, footer) is Inter by design. The editorial voice —
  headlines and prose — is Newsreader and Source Serif 4. Accepted deliberately.
- **`cream-palette`** flags `rgb(254,249,243)`. Cream is the paper stock of a print-inspired
  publication, defined as a token and paired with red, navy and brown ink fields; it is not
  a reflex background. Accepted deliberately.
- **`straggler`** (advisory) flags a short last line in one reference entry. Content is
  fixed by the source markdown; not worth rewording a citation.

## Known limitations

1. **Artwork is not generated.** Every image slot renders a typographic cover plate (issue
   numeral, value name, accent field, rule). These are documented placeholders, not
   finished illustrations. Six production prompts and exact filenames are in
   `docs/IMAGE_GENERATION_BRIEFS.md`; the component detects the files at build time and
   switches automatically.
2. **Independent second reviewer unavailable.** The isolated design-review sub-agent could
   not run (model usage limit), so the design review in cycle 2 was performed in this
   context. The detector evidence was still collected separately, before those findings
   were reviewed, which is the isolation that matters most.
3. **Telemetry off** means no cloud critique history, no catalog worlds and no update
   checks. Local snapshots and detection are unaffected.
4. **No analytics**, so typography was judged on rendered readability and editorial fit
   rather than measured reading behaviour.
