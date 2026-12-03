# Moganaprasath V — Finance Portfolio

A personal portfolio for **Moganaprasath V**, MBA (Finance) candidate at Lovely Professional University and BBA (Finance) graduate of Christ University (CGPA 8.89). It covers financial analysis, valuation, portfolio research, his research presentation on the impact of influencers on retail investors (IJABF), and his scholarships.

**Live site:** https://moganaprasath.github.io/PORTFOLIO/

[![Deploy to GitHub Pages](https://github.com/moganaprasath/PORTFOLIO/actions/workflows/deploy.yml/badge.svg)](https://github.com/moganaprasath/PORTFOLIO/actions/workflows/deploy.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)

![Portfolio preview: dark theme (left) and light theme (right)](docs/preview.jpg)

---

## Highlights

- **Portrait.** The hero shows a colour-graded studio portrait on a charcoal and burgundy backdrop in dark mode, and a clean cut-out of the same photo in light mode, both cropped at the hands.
- **Two designed themes.** Black and crimson dark mode is the default, and there is a separate editorial light mode. The toggle remembers the visitor's choice, follows the system preference on a first visit, and never flashes the wrong theme.
- **Cinematic motion.** There is a branded loader, the name reveals letter by letter, the portrait wipes in, and credential tags float beside it. Section headings reveal word by word, content enters from different directions as you scroll, and the experience timeline draws itself.
- **Interactions.** These include:
  - a scroll progress bar and a back-to-top ring;
  - a sliding nav indicator;
  - a custom cursor, magnetic buttons and a cursor-following glow on cards;
  - animated project filters and an expandable project list;
  - count-up statistics.
- **Responsive.** Tested at 1440, 1024, 768, 375 and 320 px with no sideways scrolling. Mobile uses a full-screen animated menu.
- **Accessible.** It uses semantic landmarks, a skip link, visible focus states and keyboard support (Escape closes the menu). Filter changes are announced to screen readers and colour contrast meets AA in both themes. Hover effects are extras; nothing depends on them.
- **Lightweight.** There is no framework and no backend: about 16 kB of JavaScript and 14 kB of CSS (gzipped). Fonts are self-hosted and the photos are transparent WebP cut-outs.
- **Content in one file.** Everything on the page comes from [`src/data/portfolio.ts`](src/data/portfolio.ts), which was built from the CV.

## Tech stack

| Area | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Hand-written CSS (custom properties, no framework) |
| Logic | TypeScript (strict) |
| Build | Vite 6 |
| Icons | [Lucide](https://lucide.dev) (tree-shaken) |
| Fonts | Instrument Serif, Inter, JetBrains Mono (self-hosted via Fontsource) |
| Motion | CSS animations and transitions, Intersection Observer, View Transitions API |
| Hosting | GitHub Pages via GitHub Actions |

## Getting started

You need Node.js 18 or newer (20 or 22 recommended).

```bash
git clone https://github.com/moganaprasath/PORTFOLIO.git
cd PORTFOLIO
npm install
npm run dev        # http://localhost:5173/
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Type-checks and builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally (http://localhost:4173/) |
| `npm run typecheck` | Runs the TypeScript checks only |

## Project structure

```
├── .github/workflows/deploy.yml   Build and deploy to GitHub Pages
├── docs/preview.jpg               README preview image
├── index.html                     Page shell, SEO / Open Graph tags, no-flash theme script
├── public/
│   ├── favicon.svg
│   ├── images/                    Hero portrait (studio + cut-out, WebP), touch icon, social preview image
│   └── resume/                    Moganaprasath_V_Resume.pdf
├── src/
│   ├── data/portfolio.ts          All site content (edit this to update the site)
│   ├── scripts/
│   │   ├── main.ts                Entry point: fonts, styles, rendering, icons, init
│   │   ├── sections.ts            HTML templates for each section
│   │   ├── navigation.ts          Header, mobile menu, nav indicator, filters, accordion
│   │   ├── animations.ts          Reveals, word splitting, stagger, parallax, timeline, count-up
│   │   ├── interactions.ts        Scroll progress, back-to-top, cursor, magnetic buttons, card glow
│   │   ├── theme.ts               Dark/light toggle, saved preference, animated switch
│   │   └── motion.ts              Reduced-motion switch
│   └── styles/
│       ├── global.css             Theme colours, base styles, buttons, reveal system, keyframes
│       ├── components.css         Section and component styles
│       └── responsive.css         Breakpoints and reduced-motion rules
├── package.json
├── tsconfig.json
└── vite.config.ts                 Reads the base path from BASE_PATH (set by the deploy workflow)
```

## Updating content

| What | Where |
| --- | --- |
| Name, intro, email, LinkedIn, GitHub link | `profile` in `src/data/portfolio.ts` |
| Skills, projects, experience, education, certifications | The matching exports in the same file |
| Research presentation and conferences | `research` and `conferences` |
| Scholarships | `scholarships` |
| Resume | Replace `public/resume/Moganaprasath_V_Resume.pdf`, keeping the same file name |
| Photos | Replace `hero-portrait-studio*.webp` (dark theme) and `hero-portrait*.webp` (light theme) in `public/images/`. If the size changes, update `profile.portrait` |
| Theme colours | The colour variables at the top of `src/styles/global.css` |

### Motion

- **Reveal on scroll:** add `data-reveal` to any element (optionally `="left"`, `"right"`, `"scale"`, `"clip"` or `"head"`).
- **Stagger children:** add `data-stagger` to the parent.
- **Reveal a heading word by word:** add `data-split`.
- **Gentle parallax:** add `data-parallax="0.1"`. It only runs on desktop.

By design, full motion plays for every visitor. To honour the operating system's "reduce motion" setting instead, set `RESPECT_REDUCED_MOTION = true` in `src/scripts/motion.ts`.

## Deployment (GitHub Pages)

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow installs dependencies, type-checks, builds with the correct base path (`/PORTFOLIO/`) and publishes to GitHub Pages.

One-time setup: in the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. Then re-run the workflow from the **Actions** tab, or push again.

To test a subpath build locally:

```bash
# macOS / Linux
BASE_PATH=/PORTFOLIO/ npm run build && BASE_PATH=/PORTFOLIO/ npm run preview
# Windows PowerShell
$env:BASE_PATH="/PORTFOLIO/"; npm run build; npm run preview
```

## Credits

- **Content and photography:** Moganaprasath V.
- **Icons:** [Lucide](https://lucide.dev) (ISC licence).
- **Fonts:** Instrument Serif, Inter and JetBrains Mono (SIL Open Font License).

© 2026 Moganaprasath V. All rights reserved.
