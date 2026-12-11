# Talha Chowdhury — Portfolio

Personal portfolio of **Mohtasim Evne Helal Talha**, full-stack developer and final-year
CSE student at AIUB, Dhaka. Live at
[talha-portfolio-ivory.vercel.app](https://talha-portfolio-ivory.vercel.app).

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (PostCSS) + hand-written warm-paper design system
- **Framer Motion** — scroll reveals, staggered hero entrance, word-by-word
  text reveals
- **Lenis** — inertial smooth scrolling with smooth anchor navigation
- **JSON API routes** — `GET /api/projects`, `POST /api/contact`, `GET /api/health`
- Deployed on **Vercel** (git-linked, auto-deploy on push to `main`)

## Project structure

```
src/
  app/
    layout.tsx        Root layout — fonts, SEO metadata, Open Graph, JSON-LD
    page.tsx          Home page — composes the section components
    globals.css       Design tokens and the full design system
    not-found.tsx     Custom 404
    loading.tsx       Route loading skeleton
    sitemap.ts        Generated sitemap
    robots.ts         Generated robots.txt
    api/
      projects/       GET  /api/projects — project index as JSON
      contact/        POST /api/contact — validated contact endpoint
      health/         GET  /api/health — uptime check
  components/         Header, Footer, Hero, Favourites, SmoothScroll (Lenis),
                      WordReveal, section components, Reveal (scroll-in
                      animation), SectionHeading
  data/               Typed content: profile, projects, skills, recognition,
                      favourites
  lib/types.ts        Shared TypeScript interfaces
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run format`.

## Design notes

Warm-paper theme in the spirit of Skuza's site — paper background (#f7f2e7),
ink text (#17150f), tang orange (#f2622e) and mustard (#edb857) accents with
blush, lilac and teal touches, a film-grain overlay and washi-tape details.
Fraunces for display headlines, Space Grotesk for body, Space Mono for labels
and Caveat for handwritten margin notes. Quiet and typographic: a huge serif
"TALHA" hero with a "cs student, mostly," subline, lowercase section labels
with trailing commas ("stuff i made,", "favourites,"), project cards with
live / in progress / shipped statuses, typographic favourites grids (games,
anime & shows, music) with one-line personal takes, and "a few facts".
No photos, no stock imagery, no hotlinked cover art: type does the talking.
Fully responsive, keyboard-focus visible, `prefers-reduced-motion` respected
(all motion is skipped).

## Deployment

The Vercel project is git-linked to this repository: every push to `main` triggers a
production deployment. Security headers (X-Frame-Options, X-Content-Type-Options,
Referrer-Policy, Permissions-Policy) are set in `vercel.json`.
