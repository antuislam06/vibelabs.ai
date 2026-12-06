<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/vibe-labs-ai-logo-light.png">
  <img alt="Vibe Labs AI" src="public/images/vibe-labs-ai-logo-dark.png" width="320">
</picture>

# Vibe Labs AI

**From intent to production.** *Softly powerful.*

Corporate website, product showcase, and engineering studio pages for **Vibe Labs AI** — designing and engineering intelligent mobile applications, offline-first enterprise operating systems, and bespoke web platforms.

**Live Site:** https://antuislam06.github.io/vibelabs.ai/

---

## Pages

| Page | File | Description |
| :--- | :--- | :--- |
| Home | [`index.html`](index.html) | Corporate overview, product portfolio, services, AI capabilities, and enquiry form |
| KalcNote: AI Pro | [`kalcnote-ai-pro.html`](kalcnote-ai-pro.html) | Released Android productivity & inline calculation app |
| Vibes ERP | [`vibes-erp.html`](vibes-erp.html) | Offline-first Android ERP system (In Development) |
| Vibes Real Estate ERP | [`vibes-real-estate-erp.html`](vibes-real-estate-erp.html) | Offline-first Android property & lease ERP (In Development) |
| Engineering Services | [`services.html`](services.html) | Custom app development, offline-first systems, dashboards, and applied AI |
| About | [`about.html`](about.html) | Studio leadership and engineering principles |
| Contact | [`contact.html`](contact.html) | Project enquiry workspace with topic pre-selection (`?topic=...`) |

---

## Tech Stack

- **Bundler:** [Vite](https://vite.dev/) (`vite.config.js` configured for multi-page output with `base: './'`)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) with `@tailwindcss/forms`, `@tailwindcss/container-queries`, PostCSS, and Autoprefixer
- **Typography:** Google Fonts (`Alata`, `Instrument Sans`, `Instrument Serif`, `Red Hat Mono`) and `Material Symbols Outlined`
- **Hosting:** GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD build & deploy workflow
├── public/
│   ├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
│   ├── favicon.png                # Site favicon
│   └── images/                    # Brand logo, mark, and wordmark variants
├── src/
│   ├── main.css                   # Tailwind entry + custom utility classes
│   └── main.js                    # Mobile menu toggle & enquiry form interactions
├── design-system/                 # DESIGN.md & token manifest from Stitch
├── components/                    # Reference HTML component sticker sheets
├── screens/                       # Raw Stitch HTML screen exports
├── *.html                         # Production multi-page entrypoints
├── stitch-project.json            # Stitch project metadata & screen mapping
├── tailwind.config.js             # Design system colors, fonts, spacing, radii
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Local Development

**Prerequisites:** Node.js (v20+ / v22 recommended) and npm.

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev

# Build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies with `npm ci`, builds `dist/` with `npm run build`, and publishes the artifact to GitHub Pages.

## Contact

- Email: `contact@vibelabs.ai`
