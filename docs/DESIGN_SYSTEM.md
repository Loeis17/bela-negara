# Design System

Dokumentasi lengkap sistem desain Bela Negara editorial website.

## Filosofi Desain

- **Contemporary Editorial Design** — Modern, clean, professional
- **Swiss-Inspired Typography** — Strong hierarchy, deliberate spacing
- **Cultural Publication** — Sophisticated, independent, authentic
- **Minimal JavaScript** — Design-first, performance-focused
- **Accessibility First** — WCAG AA compliant

## Color Tokens

```css
--color-primary: #991B1B;           /* Deep Red */
--color-primary-dark: #7F1D1D;      /* Darker Red */
--color-secondary: #B91C1C;         /* Secondary Red */
--color-ivory: #F8F5EE;             /* Background */
--color-ink: #181818;               /* Text */
--color-gold: #D4A64E;              /* Accent */
--color-muted: #6B6560;             /* Muted text */
--color-border: #DED8CE;            /* Borders */
--color-surface: #FFFFFF;           /* Cards/surfaces */
--color-surface-secondary: #EDE7DD; /* Secondary surface */
```

### Usage Guidelines

- **Primary Red**: Headlines, links, interactive elements, CTAs
- **Ivory**: Main background, legible and warm
- **Ink Black**: Body text, high contrast
- **Gold**: Decorative accents, never body text (insufficient contrast)
- **Muted Gray**: Supporting text, metadata, captions
- **Border Color**: Dividers, subtle separation

## Typography

### Font Stack

| Use | Font | Weights |
|-----|------|---------|
| Headings | Plus Jakarta Sans | 700, 800 |
| Interface | Inter | 400, 500, 600 |
| Body | Source Serif 4 | 400, 600 |

### Font Sizes (Responsive)

```css
--text-hero: clamp(3.5rem, 8vw, 5.5rem);           /* 56-88px */
--text-h1: clamp(2.5rem, 5vw, 4rem);               /* 40-64px */
--text-h2: clamp(1.75rem, 3vw, 2.5rem);            /* 28-40px */
--text-h3: clamp(1.25rem, 2vw, 1.5rem);            /* 20-24px */
--text-body: clamp(1rem, 1.5vw, 1.125rem);         /* 16-18px */
--text-interface: 0.9375rem;                       /* 15px */
--text-meta: 0.8125rem;                            /* 13px */
```

### Line Heights

```css
--leading-tight: 1.15;      /* Headings */
--leading-snug: 1.35;       /* Subheadings */
--leading-normal: 1.6;      /* Interface, descriptions */
--leading-relaxed: 1.8;     /* Article body */
```

### Typography Scale

**Desktop Hierarchy**:

- Hero: 72–88px
- Article H1: 48–64px
- Section H2: 32–40px
- H3: 22–28px
- Body: 18–20px
- Interface: 15–16px
- Metadata: 12–14px

**Article Line Length**: 65–75 characters (reading width ~680–760px)

## Spacing System

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-24: 6rem;     /* 96px */
--space-32: 8rem;     /* 128px */
```

## Layout System

```css
--max-width: 80rem;         /* 1280px - main container */
--content-width: 45rem;     /* 720px - centered content */
--reading-width: 42rem;     /* 672px - article reading width */
```

### Grid System

| Breakpoint | Columns |
|-----------|---------|
| Mobile | 4 columns |
| Tablet | 8 columns |
| Desktop | 12 columns |

## Border & Corner Radius

```css
--radius-sm: 2px;    /* Subtle, editorial */
--radius-md: 4px;    /* Cards, images */
```

Mostly sharp corners for editorial feel.

## Transitions & Motion

```css
--transition-fast: 150ms ease;    /* Hover states */
--transition-normal: 250ms ease;  /* Page transitions */
```

**Principle**: Minimal motion. Only use transitions for:
- Hover states on interactive elements
- Link underlines
- Mobile menu toggle
- Reading progress bar

**Respect**: `prefers-reduced-motion` media query applied globally.

## Shadows

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);    /* Subtle */
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);   /* Cards */
```

Minimal shadows for editorial restraint.

## Component Patterns

### Buttons

```html
<button class="btn-primary">Primary Action</button>
<button class="btn-secondary">Secondary Action</button>
```

- **Primary**: Red background, white text, solid fill
- **Secondary**: Transparent background, border, ink text

### Links

```html
<a href="/">Link text</a>
```

- Color: Primary red
- Decoration: Underline (1px, 3px offset)
- Hover: Darker red

### Cards

```html
<article class="article-card">
  <div class="article-card-visual"></div>
  <div class="article-card-content">
    <!-- content -->
  </div>
</article>
```

- Border: 1px solid border-color
- Background: Surface white
- Hover: Border upgrades to primary, slight shadow, translateY(-4px)

### Forms & Inputs

Minimal form usage. When needed:

- Border: 1px solid border-color
- Focus: 2px solid primary (outline-offset: 2px)
- Text: Interface font, body size
- Padding: space-3 vertical, space-4 horizontal

## Accessibility

- Minimum contrast ratio: 4.5:1 for normal text, 3:1 for large text
- Focus states visible (2px solid outline)
- Skip-to-content link on every page
- Semantic HTML structure
- Alt text for all images
- Heading hierarchy: H1 → H2 → H3

## Responsive Breakpoints

```css
320px   /* Mobile small */
360px   /* Mobile */
390px   /* Mobile large */
430px   /* Mobile XL */
768px   /* Tablet */
1024px  /* Tablet large */
1280px  /* Desktop */
1440px  /* Desktop large */
1920px  /* Desktop XL */
```

## Code Examples

### Typography Hierarchy

```astro
<h1 class="article-title">{title}</h1>
<p class="article-subtitle">{subtitle}</p>
<article class="article-body">
  <h2>{sectionTitle}</h2>
  <p>{bodyText}</p>
</article>
```

### Spacing & Layout

```astro
<section class="section">
  <div class="container">
    <div class="grid">
      {/* items */}
    </div>
  </div>
</section>
```

### Interactive Elements

```astro
<a href="/" class="link">Link with auto underline</a>
<button class="btn-primary">Call to Action</button>
<div class="article-card">
  <!-- hovers smoothly to primary border -->
</div>
```

## Illustration System

Five distinct article cover illustrations use:

- Semi-flat vector style
- Geometric composition
- Subtle paper-grain texture
- Limited color palette (primary, secondary, gold, ink)
- Conceptual visual storytelling
- Print-inspired layout

Each illustration can be replaced with Gemini-generated artwork or custom design while maintaining style consistency.

## Performance Considerations

- CSS is scoped to components
- No external CSS libraries
- Minimal vendor prefixes
- Efficient color and spacing tokens
- Fast font loading with `font-display: swap`
- No animations on load
