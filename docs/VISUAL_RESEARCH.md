# Visual Research & Typography Record

## What this publication is competing for

The reader arrives from an Instagram carousel or a printed QR code, on a phone, with no
prior relationship to the site. In the first three seconds the page must answer: *is this
worth reading?* That rules out two common failure modes:

1. **Institutional site** — seal, navy header, all-caps slogan, card grid. Credible only
   to people already required to read it.
2. **Generic AI landing page** — centred hero, gradient accent, rounded cards, emoji
   labels. Reads as disposable.

The reference frame is therefore independent print: newspaper mastheads, magazine
contents pages, and long-form features whose authority comes from typography, rules,
numbering, and white space rather than from crests or decoration.

## Structural references (principles, not templates)

- **Newspaper front page** — one lead story given disproportionate space; a contents
  column listing the rest; section rules rather than boxes.
- **Magazine table of contents** — issue number, big numerals, one-line decks, thumbnails
  as secondary confirmation, not as the primary content.
- **Long-form feature layout** — a narrow measure (~62–68 characters), a standfirst,
  a byline rule, numbered sections, a drop cap, and a sticky contents rail on wide
  screens.
- **Colophon** — the footer reads as publication information (author, institution, year,
  disclaimer), not as a marketing sitemap.

## Typography exploration

Three pairings plus one hybrid were rendered in a real browser at 1440 px and 390 px
using the same composition and copy. Screenshots:

| Pairing | Display | Body | Interface | Files |
|---------|---------|------|-----------|-------|
| A | Newsreader | Source Serif 4 | Inter | `docs/screenshots/type-pairing-a-1440.png`, `-390.png` |
| B | Instrument Serif | IBM Plex Sans | IBM Plex Sans | `type-pairing-b-1440.png`, `-390.png` |
| C | Fraunces | Newsreader | Bricolage Grotesque | `type-pairing-c-1440.png`, `-390.png` |
| D | Newsreader | Source Serif 4 | Bricolage Grotesque | `type-pairing-d-1440.png` |

**Observations from the renders**

- **A** — Newsreader at 500 weight has the calm authority of a journal masthead; it holds
  long Indonesian headlines without cramping. Source Serif 4 at 18–19 px/1.78 is the most
  comfortable of the four for 600-word articles on a phone. Inter keeps metadata quiet.
- **B** — Instrument Serif is the most dramatic single line, but its high contrast and
  narrow forms push toward fashion magazine. The all-sans body lost the "printed page"
  quality that makes the long-form sections feel worth slowing down for.
- **C** — Fraunces gives warmth and personality, but two serifs (Fraunces + Newsreader)
  competed at body size, and Bricolage's quirky letterforms distracted in the standfirst.
- **D** — Same body as A with Bricolage in the interface layer: distinctive in the kicker,
  but Bricolage at 17–20 px made the deck harder to read than Inter and read as a trend
  rather than as editorial voice.

**Selected: A.** Newsreader / Source Serif 4 / Inter, self-hosted as latin + latin-ext
variable woff2 files in `public/fonts/` (no external font requests, no layout-blocking
third party). Newsreader italic is kept for pull quotes; Source Serif 4 italic for
in-text emphasis; Inter is reserved for labels, metadata, navigation and buttons.

## Colour

The palette was treated as ink on paper, not as brand decoration:

- **Cream `#fef9f3`** — the paper. Default background everywhere; never pure white for
  large reading surfaces.
- **Ink `#0f0f0f`** — body text and rules. All structural dividers are 1 px ink or a
  lighter warm border `#e8e3d8`.
- **Crimson `#bb0a1e`** — one editorial accent: section numbers, active states, the
  full stop in the wordmark, article 01/03 plates. It is never a large background behind
  body copy.
- **Navy `#001a2e`** — article 02/05 plate fields and dark surfaces; deliberately kept out
  of the masthead so the site does not read as institutional.
- **Brass `#a68a4a`** — reduced to article 04's warm brown plate and nothing ceremonial.
- Per-article accent is inherited through a single `--accent` custom property, so the
  reading progress bar, drop cap, section numbers, links and TOC markers change together.

## Imagery

Real artwork could not be generated in this environment (image model returned an
authentication error). Rather than ship primitive SVG geometry or stock-like decoration,
the site uses a **typographic plate system**: each slot is a fixed-ratio field in the
article's accent colour with an outlined issue numeral, the value name, and a small
production note. The plates are explicitly placeholders; six production-ready prompts and
exact filenames are in `docs/IMAGE_GENERATION_BRIEFS.md`, and the component swaps in the
real file automatically once it exists.

## What was deliberately removed

- Rounded cards with drop shadows and hover lift.
- Centred slogan hero and gradient buttons.
- Decorative gold rules, crests, flag motifs.
- All-caps headings and letter-spaced body copy.
- Emoji and icon labels.
