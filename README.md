# Farras Hafizhudin Indra Wijaya — Portfolio

A personal portfolio built with Next.js (App Router), TypeScript, and Tailwind
CSS. The Project Experience section is a custom "Helix" 3D viewer: projects
sit on rotating rings you can drag to spin, click to focus, and close via the
✕ button, Esc, or clicking empty space. Below 768px it degrades to a simple
scrolling card list.

## Requirements

- Node.js 20+ (tested on Node 24)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build (run build first)
npm run lint    # ESLint
```

## Project structure

```
src/
  app/                     # App Router root layout, page, global styles
  components/
    sections/              # Nav, Hero, About, Skills, Activities, Contact
    helix/                  # The 3D Project Experience viewer
      HelixExperience.tsx   # Orchestrator: state, drag physics, RAF loop
      geometry.ts           # Ring/slot math, adapts to any project count
      cursor.ts             # Custom "rotate" cursor (inline SVG data URIs)
      HelixCard.tsx         # Single 3D card
      SideRail.tsx          # Desktop project index (toggleable)
      DetailPanel.tsx       # Shared detail panel (desktop slide-in / mobile full-screen)
      MobileList.tsx        # < 768px fallback (vertical scrolling list)
      TopBar.tsx / BottomBar.tsx
  data/projects.ts          # Project content — edit this to add/change projects
  hooks/useMediaQuery.ts     # Mobile breakpoint + prefers-reduced-motion hooks
```

### Adding or editing projects

Edit `src/data/projects.ts`. The helix ring layout is **not** hardcoded to a
fixed count — it packs `RING_SIZE` cards per ring (3, for the current 9
projects => 3x3x3) and adapts automatically as you add or remove entries;
change `RING_SIZE` in `src/components/helix/geometry.ts` if a different
grouping reads better at a different project count.

Each project has:
- `cover` — square-ish hero image for the helix card and detail panel
- `gallery` — extra images shown as thumbnails in the detail panel
- `links` — one or more `{ label, href }` external links (repo, live app,
  write-up, trailer, ...) rendered in the detail panel

Images live under `public/images/projects/<slug>/`. To swap or add project
imagery, drop files there and point the corresponding fields at
`/images/projects/<slug>/...`.

## Deploying to Vercel via GitHub

1. Create a new GitHub repository and push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repo.
3. Vercel auto-detects Next.js — no config needed. Click **Deploy**.
4. Every push to `main` redeploys automatically; pull requests get their own
   preview URLs.

## Notes on production-readiness

- Builds clean with `next build` (TypeScript strict mode, ESLint flat config
  for ESLint 9 / Next 16).
- Responsive from ~360px mobile up through desktop; the Helix viewer switches
  to a vertical card list below 768px instead of trying to shrink the 3D scene.
- Honors `prefers-reduced-motion` (auto-rotate disabled, drag still works) and
  is keyboard-operable (Tab to a card, Enter/Space to open, Esc to close).
- All images are local (`public/images/...`) via `next/image`; add a
  `remotePatterns` entry in `next.config.mjs` if you switch any to a remote
  host.
- Tech-stack icons (Skills, About "Focus") come from `react-icons` (Simple
  Icons / Font Awesome) and `lucide-react` for non-brand concepts, mapped in
  `src/data/skillIcons.tsx`.
