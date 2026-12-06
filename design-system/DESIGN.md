---
name: "Vibe Labs AI Precision System"
description: "A structured, high-contrast technology design system pairing deep navy, crisp white, cool grey, and technology blue with geometric-grotesque sans-serif typography."
---

## Overview

Vibe Labs AI is an AI-native software engineering studio and independent software product company. The design system embodies **Corporate / Modern** engineering precision: structured, calm, technically capable, and product-focused. Every surface, grid track, and typographic level is calibrated for clarity and trust—never editorial ornament, luxury minimalism, or decorative abstraction.

The primary experience uses a crisp light-mode canvas anchored by deep navy (`#0A1628`) structural bands, cool grey surface tiers, technology blue (`#0037B0` / `#1D4ED8`) interactive actions, and restrained cyan and violet technical accents.

## Colors

The palette pairs a deep navy structural anchor with high-contrast technology blue for primary actions, cool grey surface containers for card hierarchy, and restrained cyan and violet accents for technical indicators and subtle data-driven gradients.

- **Primary:** Technology blue (`#0037B0` / `#1D4ED8`) drives primary actions, active navigation states, and key interactive controls.
- **Navy Anchor:** Deep navy (`#0A1628` and `#132238`) grounds the hero, technical architecture bands, and footer with high-contrast authority.
- **Technical Accents:** Restrained cyan (`#06B6D4`) and violet (`#7C3AED`) are reserved for subtle gradients, status indicators, and data visualization highlights.
- **Status:** Semantic green (`#15803D`) indicates released production software (`KalcNote: AI Pro`), while neutral slate and amber-tinted technical badges distinguish products in active development (`Vibes ERP`, `Vibes Real Estate ERP`).

```yaml
colors:
  navy: "#0A1628"
  navy-elevated: "#132238"
  navy-border: "#1E293B"
  on-navy: "#F8FAFC"
  on-navy-muted: "#94A3B8"
  cyan-accent: "#06B6D4"
  violet-accent: "#7C3AED"
  cool-grey: "#F1F5F9"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#565E74"
    on-secondary: "#FFFFFF"
    secondary-container: "#DAE2FD"
    on-secondary-container: "#5C647A"
    tertiary: "#004B59"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#006577"
    on-tertiary-container: "#75E3FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    surface-container-highest: "#CBD5E1"
    on-surface: "#0F172A"
    surface-variant: "#E2E8F0"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
    inverse-surface: "#0A1628"
    inverse-on-surface: "#F8FAFC"
    inverse-primary: "#B7C4FF"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#B7C4FF"
    on-primary: "#002682"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#BEC6E0"
    on-secondary: "#283044"
    secondary-container: "#3F465C"
    on-secondary-container: "#ADB4CE"
    tertiary: "#4CD7F6"
    on-tertiary: "#003640"
    tertiary-container: "#006577"
    on-tertiary-container: "#75E3FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0A1628"
    on-background: "#F8FAFC"
    surface: "#0A1628"
    surface-dim: "#0A1628"
    surface-bright: "#1E293B"
    surface-container-lowest: "#060D1A"
    surface-container-low: "#0F172A"
    surface-container: "#132238"
    surface-container-high: "#1E293B"
    surface-container-highest: "#334155"
    on-surface: "#F8FAFC"
    surface-variant: "#1E293B"
    on-surface-variant: "#CBD5E1"
    outline: "#94A3B8"
    outline-variant: "#334155"
    inverse-surface: "#F8FAFC"
    inverse-on-surface: "#0F172A"
    inverse-primary: "#2151DA"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

This system uses a disciplined three-font technical pairing: **Alata** (Geometric Sans) for display and section headlines, **Instrument Sans** (Neo Grotesque) for UI copy, body text, and navigation, and **Red Hat Mono** (Monospace) for release tags, system identifiers, and technical metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The layout uses a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl`, 1280px) on desktop with `24px` outer page margins and `24px` column gutters, collapsing cleanly to single-column and two-column stacks on tablet (`768px`) and mobile (`390px`). A strict `4px` / `8px` spacing scale governs all internal component padding and vertical section rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal surface contrast** and **crisp 1px structural borders** (`outline-variant` on light surfaces, `navy-border` on dark navy bands) rather than heavy drop shadows. Software mockups and interactive cards use subtle, diffused ambient elevation only to separate floating device frames from the underlying grid.

## Shapes

Sharp, engineered corners balance approachability with technical precision. Buttons and inputs use `8px` (`DEFAULT`), cards and software mockup containers use `12px` (`md`) to `16px` (`lg`), and status pills use `9999px` (`full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and restrained. Interactive controls respond within `120ms` using `ease-out` transitions on `transform`, `opacity`, and color only. Nothing loops or pulses decoratively.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, grounded, technically confident, and plain-spoken. Avoids hype, buzzwords ("reimagine", "seamlessly", "elevate"), and invented metrics or testimonials.
- **Capitalisation:** Sentence case for all headlines, navigation items, buttons, and descriptions.
- **Terminology:** Consistently distinguish released software (`Released · Android`) from active builds (`In Development · Offline Android`).
- **Action labels:** Clear verb-first phrases (`Explore Products`, `Start a Project`, `View Architecture`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
