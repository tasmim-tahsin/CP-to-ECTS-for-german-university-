# ECTS Converter

Tahsin

Next.js (App Router) + React + Tailwind CSS v4 + TypeScript.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build for production
```bash
npm run build
npm start
```

## Routes
| Route      | File                    | Purpose                          |
|------------|-------------------------|----------------------------------|
| `/`        | `app/page.tsx`          | Landing page                     |
| `/degree`  | `app/degree/page.tsx`   | Full degree to ECTS calculator   |
| `/course`  | `app/course/page.tsx`   | Single course to ECTS calculator |

## Where to edit things
- Colors / dark mode: `app/globals.css` (CSS variables at the top)
- Formulas: `lib/ects.ts`
- Footer (Facebook link, email): `components/Footer.tsx`
- Hero illustration: `components/HeroArt.tsx`
- Landing page text (steps, FAQ): top of `app/page.tsx`

## Deploy
Push to GitHub and import the repo on Vercel (no settings needed), or run `npm run build` on any Node 20+ host.
