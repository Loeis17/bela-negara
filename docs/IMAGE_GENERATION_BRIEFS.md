# Image Generation Briefs

**Status: pending owner production.** The site currently renders deliberate typographic
plates in every image slot. These plates are placeholders, not finished artwork. They are
designed to be replaced one-for-one without code changes.

Six images are required. Generate each in Gemini (or an equivalent image model) at the
aspect ratio below, save with the exact filename, and drop it into `public/images/`.
`src/components/EditorialImage.astro` checks for the file at build time: if it exists,
the photograph/illustration renders; if not, the plate remains.

| # | Filename | Aspect ratio | Rendered size (approx.) | Used on |
|---|----------|--------------|--------------------------|---------|
| 1 | `public/images/artikel-01.jpg` | 16:9 | 1280×720+ | Homepage lead, article 01, index thumbnail |
| 2 | `public/images/artikel-02.jpg` | 16:9 | 1280×720+ | Homepage row, article 02, index thumbnail |
| 3 | `public/images/artikel-03.jpg` | 16:9 | 1280×720+ | Homepage row, article 03, index thumbnail |
| 4 | `public/images/artikel-04.jpg` | 16:9 | 1280×720+ | Homepage row, article 04, index thumbnail |
| 5 | `public/images/artikel-05.jpg` | 16:9 | 1280×720+ | Homepage row, article 05, index thumbnail |
| 6 | `public/images/hero.jpg` | 4:3 | 1200×900+ | Optional opening plate (reserved) |

**Crop behaviour:** all article images are `object-fit: cover; object-position: center`
inside fixed frames (16:9 full width on the article page, ~4:3 crop in the index
thumbnail). Keep the subject in the central 70% and leave generous margins; do not place
faces or key details within 8% of any edge. Images are capped at 1280 px wide on the
article page, so 1600 px wide is sufficient; do not upscale beyond 2000 px.

**Compression:** export JPEG, quality 82–88, progressive. Target under 350 KB each.
No embedded text, captions, borders, or watermarks in the pixels.

---

## Shared art direction (prepend to every prompt)

> Sophisticated editorial illustration for an independent Indonesian civic magazine.
> Risograph screenprint aesthetic: visible paper grain, slight ink misregistration,
> flat layered cut-paper shapes, restrained mid-century civic poster influence.
> Serious, human, contemporary — never patriotic kitsch, never government propaganda,
> never corporate stock illustration. Strict limited palette: deep crimson red `#bb0a1e`,
> ink navy `#001a2e`, warm cream `#fef9f3`, and at most a touch of muted brass `#a68a4a`.
> Generous negative space, strong silhouette, subtle texture. Landscape composition.

**Negative prompt for every image:** text, lettering, words, numbers, captions, logos,
watermarks, national flags, military uniforms, weapons, soldiers, gradients, glow,
lens flare, 3D render, plastic skin, photorealism, clip-art, emoji, neon, purple.

---

## 1 — Hero / opening plate (`hero.jpg`, 4:3)

> A layered panoramic composition of contemporary Indonesian civic life: a university
> student with books, a market vendor, a farmer, a fisherman, a teacher, a nurse, and a
> young person planting a sapling, arranged along a shared horizon of islands and sea.
> Figures are interlocking and equal in scale, ordinary rather than heroic. The sea and
> sky are rendered as flat cream fields; the land as navy shapes; red reserved for the
> few human gestures that carry the eye. No central monument, no flag, no uniform.

## 2 — Cinta Tanah Air (`artikel-01.jpg`, 16:9)

> Love of country expressed through everyday action: young Indonesians cleaning a
> riverbank and planting trees, a student reading in a museum, a family buying from a
> small neighbourhood shop. Weave river, soil, museum arch and city rooftops into one
> confident horizontal composition. The mood is quiet responsibility, not ceremony.
> One red element (a seedling, a book, a shop awning) anchors the left third.

## 3 — Sadar Berbangsa dan Bernegara / hoaks (`artikel-02.jpg`, 16:9)

> Misinformation and national awareness: a young person leaning toward a large phone
> screen while tangled ribbons of duplicated faces and distorted speech bubbles coil
> around them. A second figure calmly holds a magnifying glass and untangles the threads.
> Abstract headline shapes only — absolutely no readable words. Tense but composed;
> navy dominates, red marks the point of manipulation.

## 4 — Setia pada Pancasila / persatuan (`artikel-03.jpg`, 16:9)

> Unity in diversity: five Indonesians of different faiths, regions and ages around a long
> communal table, passing food and objects to one another. Their silhouettes connect
> through interlocking arches and woven textile patterns; a small five-pointed star motif
> appears once, abstract and integrated into the pattern, never displayed as an emblem.
> Warm, human, egalitarian; cream table surface, red and navy figures.

## 5 — Rela Berkorban (`artikel-04.jpg`, 16:9)

> Sacrifice in ordinary form: a volunteer teacher writing on a blackboard for village
> children, a young woman donating blood, a student helping rebuild a damaged house, a
> worker sharing tools — one layered scene of quiet service rather than heroism. Tender
> and serious. Warm brass-brown accent limited to one garment or wall.

## 6 — Bela Negara Era Digital (`artikel-05.jpg`, 16:9)

> Digital literacy as national defense: a young Indonesian student at a laptop in a modest
> room, while an abstract network of cables, data lines and small connected islands rises
> behind them like an archipelago. A shield shape is suggested only by negative space in
> the cables, never a literal emblem. Intelligent and modern; navy field, red cables,
> cream room.

---

## Verification after adding images

1. Run `cmd /c npm run build` — the component resolves each file at build time.
2. Load the homepage, `/artikel/`, and one article page; confirm no broken images and no
   layout shift (the frame aspect ratios are fixed).
3. Confirm the `alt` text from each article's frontmatter (`coverAlt`) is meaningful.
4. Delete this status note only when all six files are in place and reviewed.
