# Henry Off Road — Redesign Preview

A fresh, rich Next.js redesign for [henryoffroad.com](https://henryoffroad.com),
intended as a Vercel preview before swapping the live site.

## Stack

- **Next.js 14** (App Router) + **React 18**
- **Tailwind CSS 3** (custom theme: rugged dark / industrial, amber/orange accents)
- **Framer Motion** for tasteful scroll reveals
- **Lucide** icons
- Google Fonts: **Bebas Neue** (display) + **Inter** (body) via `next/font`

## Local dev

```bash
npm install
npm run dev
# http://localhost:3000
```

## Deploying to Vercel (preview project)

1. Push this branch (`claude/redesign-henry-offroad-JgHGk`) to GitHub.
2. In Vercel, **Add New → Project**, import the repo, and select the branch as
   the production branch for this preview project (or just deploy the branch).
3. Framework preset: **Next.js**. No env vars needed.
4. Pick a temporary subdomain (e.g. `henryoffroad-preview.vercel.app`) so the
   live `henryoffroad.com` is unaffected.

## Editing content

All copy, contact info, services, platforms, brands, and reviews live in
[`lib/site.ts`](./lib/site.ts). One file to update before going live.

### Things to verify with Jon before the cutover

- Phone, email, exact street address (currently sourced from public listings)
- Hours (currently M–F 8–5, Sat by appt, Sun closed)
- Service list — adjust to match what the shop actually offers
- Brand list — replace with the lines actually carried
- Testimonials — currently illustrative; swap with real review quotes
- Add real build photos to `/public` and we'll wire up a gallery section

## Project layout

```
app/
  layout.tsx          # fonts, metadata, header + footer
  page.tsx            # composes the home page
  globals.css         # tailwind + design tokens
  components/         # Header, Footer, Reveal (motion wrapper)
  sections/           # Hero, Marquee, About, Services, Builds, Process,
                      # Testimonials, CTA, Contact
lib/site.ts           # all editable site content
public/topo.svg       # topographic background motif
```
