# Bela Negara Editorial

Kampanye edukasi Bela Negara 2026 — lima artikel tentang nilai-nilai Bela Negara untuk mahasiswa dan masyarakat umum.

## Tech Stack

- **Astro 7.4.14** — Static site generator
- **TypeScript** — Type safety
- **Native CSS** — Design tokens and custom properties
- **Content Collections** — Structured markdown content

## Project Structure

```
src/
├── config/
│   └── site.ts              # Centralized site configuration
├── content/
│   └── articles/            # 5 markdown articles
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── ArticleHeader.astro
│   ├── TableOfContents.astro
│   ├── ReadingProgress.astro
│   ├── ShareButton.astro
│   └── EditorialImage.astro  # Artwork slot (auto-swaps in /images file)
├── layouts/
│   ├── BaseLayout.astro
│   └── ArticleLayout.astro
├── pages/
│   ├── index.astro          # Homepage
│   ├── artikel/
│   │   ├── index.astro      # Article index
│   │   └── [slug].astro     # Dynamic article routes
│   ├── tentang.astro        # About page
│   ├── 404.astro
│   └── og-image.svg.ts      # Social preview image
├── styles/
│   ├── fonts.css            # Self-hosted @font-face declarations
│   ├── tokens.css           # Design tokens
│   ├── global.css           # Global styles
│   └── article.css          # Article-specific styles
└── content.config.ts        # Content collections schema

public/
├── fonts/                   # Self-hosted woff2 (Newsreader, Source Serif 4, Inter)
└── images/                  # Article artwork (see docs/IMAGE_GENERATION_BRIEFS.md)
```

## Getting Started

### Prerequisites

- Node.js >= 22.23.4
- npm 11+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321)

### Build for Production

```bash
npm run build
```

Output: `dist/`

### Preview Production Build

```bash
npm run preview
```

## Configuration

### Site Metadata

Edit `src/config/site.ts` to update:

- Author name, NPM, program, institution
- Instagram handle
- Publication dates
- Production URL (after deployment)

### Articles

Articles are stored in `src/content/articles/` as markdown files with frontmatter:

```md
---
title: "Article Title"
subtitle: "Subtitle"
fundamentalValue: "Nilai Dasar Bela Negara"
fundamentalValueNumber: 1
order: 1
readingTime: "5 menit"
coverAlt: "Cover image description"
---

Article content...
```

## Deployment

### Deploy to Vercel

1. **Push to GitHub**

```bash
git init
git add .
git commit -m "Initial commit: Bela Negara editorial website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bela-negara-editorial.git
git push -u origin main
```

2. **Import to Vercel**

- Go to [vercel.com](https://vercel.com)
- Click "Add New Project"
- Import your GitHub repository
- Framework Preset: **Astro** (auto-detected)
- Build Command: `npm run build`
- Output Directory: `dist`
- Click "Deploy"

3. **Configure Production URL**

After first deployment:

- Copy your Vercel production URL (e.g., `https://bela-negara.vercel.app`)
- Update `src/config/site.ts`:
  ```ts
  url: 'https://bela-negara.vercel.app',
  ```
- Commit and push changes
- Vercel will auto-redeploy

4. **Update robots.txt**

Edit `public/robots.txt` and replace `https://yourdomain.com` with your actual production URL.

5. **Configure sitemap**

Edit `astro.config.mjs` and update:
```js
site: 'https://bela-negara.vercel.app',
```

### Generate QR Codes

After deployment, generate QR codes for each article:

1. Article 1: `https://your-domain.vercel.app/artikel/bela-negara-tanpa-senjata/`
2. Article 2: `https://your-domain.vercel.app/artikel/melawan-hoaks/`
3. Article 3: `https://your-domain.vercel.app/artikel/pancasila-dan-persatuan/`
4. Article 4: `https://your-domain.vercel.app/artikel/kontribusi-kecil/`
5. Article 5: `https://your-domain.vercel.app/artikel/bela-negara-era-digital/`

Use an online QR code generator or tool of your choice.

## Features

- ✅ 5 complete educational articles
- ✅ Responsive design (mobile-first)
- ✅ Reading progress indicator
- ✅ Article table of contents
- ✅ Share functionality (native + fallback)
- ✅ SEO metadata and Open Graph
- ✅ Sitemap generation
- ✅ Static site (fast, secure)
- ✅ Accessible navigation
- ✅ Editorial design system

## Documentation

See `docs/` folder for:

- Design system documentation
- Instagram integration guide
- Deployment guide
- QA report

## Notes

- **Fonts**: Font files are referenced but not included. Website will fall back to system fonts. Add `woff2` font files to `public/fonts/` if needed.
- **Personal Information**: Update author details in `src/config/site.ts` before deployment.
- **Article Publication Dates**: Configure dates in `site.ts` after determining actual publication schedule.

## License

Educational project for UPN Veteran Jawa Timur — 2026
