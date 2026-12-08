# Redesign Report — Print-Inspired Civic Magazine

Supersedes the earlier `IMPLEMENTATION_REPORT.md` (kept for history; its claims describe the
previous design).

## What changed

The site was rebuilt from a generic campaign landing page into an independent editorial
publication. Content, URLs, architecture, interactions and deployment target are unchanged.

| Area | Before | After |
|------|--------|-------|
| Typeface | System sans everywhere, no font files | Newsreader (display), Source Serif 4 (prose), Inter (interface), self-hosted woff2 |
| Masthead | Small logo + hamburger | Newspaper masthead: utility rule with edition line, large wordmark with red full stop, ruled nav |
| Homepage | Centred slogan hero, icon CTAs, 3-up card grid | Opening spread: lead headline + standfirst, image plate, contents rail with all five stories and reading times |
| Featured story | Card with rounded corners and shadow | Full-width editorial row alternating image/text, numbered, ruled |
| Article index | Boxed number chips, one-column list | Magazine contents page with issue statistics, large titles, thumbnails on wide screens |
| Article page | Header, cover, body, sidebar TOC | Kicker rule, large headline, byline rule, 16:9 cover with caption, numbered sections with hairline rules, drop cap, sticky TOC rail, end mark, share, prev/next |
| Discovery | Only from the homepage grid | Contents rail on the homepage, mid-page index link, TOC rail, prev/next, about page value list |
| Colour | Navy/cream/red template with gold accents | Ink on paper: cream stock, near-black text, crimson accent, navy and warm brown per-article accents |
| Dividers | Card borders and shadows | Hairline ink rules, double rules on section heads, end marks |
| Imagery | Primitive SVG geometry | Designed typographic plates, documented placeholders, auto-upgrade to real artwork |
| Mobile | Same layout scaled down | TOC before body, stacked lead, full-bleed plates, 44 px touch targets, no overflow |

## Design decisions and why

- **Headline above the image.** A reader arriving from a QR code decides in seconds. The
  first thing on the page is now the story's own words, not a placeholder rectangle.
- **Contents rail instead of a card grid.** A magazine tells you what is inside before it
  shows you covers. Reading times and value names make the rail scannable.
- **Numbered sections.** Every article is one of five, so numbering is real structure, not
  decoration. It gives the long-form pages rhythm and makes the series legible.
- **One accent per article.** `--accent` is set once on `<main>`; the progress bar, drop
  cap, section numerals, bullet rules, links and TOC markers all inherit it. The series
  feels authored rather than template-filled.
- **No large crimson backgrounds behind text.** Red is reserved for marks, numerals and
  active states so it keeps its editorial force.
- **Cream as paper, not as a theme.** Warm off-white with ink rules reads as print stock;
  the page never becomes a beige "tasteful" surface.

## Typography

Four pairings were rendered in a real browser at 1440 px and 390 px with identical copy
(`docs/screenshots/type-pairing-*.png`). Newsreader + Source Serif 4 + Inter was selected:
calm authority at display size, comfortable 62-character measure at 19 px, quiet interface.
Instrument Serif read as fashion, Fraunces and Bricolage competed with the body serif.
Fonts are self-hosted with `font-display: swap` and preloaded; there are no external font
requests and no layout-blocking third party.

## Artwork status — not finished

Image generation was attempted and failed in this environment (authentication error), so no
generated artwork ships. Rather than substitute primitive SVG shapes, the site renders
designed typographic plates in every image slot: the issue numeral, the value name, a rule
and the article accent field, inside fixed aspect-ratio frames with `object-fit: cover`.

These are placeholders and are labelled as such in the briefs. Six detailed prompts with
filenames, aspect ratios, crop guidance, compression targets and a shared art direction are
in `docs/IMAGE_GENERATION_BRIEFS.md`. `EditorialImage.astro` checks `public/images/` at build
time: add `artikel-01.jpg` … `artikel-05.jpg` and the real artwork replaces the plate with no
code change.

## Verification

Full results in `docs/VISUAL_QA.md`. Summary: build clean, all internal links resolve, fonts
verified as real webfonts, mobile menu / TOC / copy link / progress bar / prev-next all
functional, zero horizontal overflow, one `h1` per page, no console errors. Two
critique-and-refine cycles applied 20 fixes. Remaining detector findings are one dev-toolbar
artifact and three deliberate, documented choices.

## Not done

- No GitHub push, no deployment.
- No changes to article text, URLs, content schema or build configuration.
- No new frameworks or backend services.
