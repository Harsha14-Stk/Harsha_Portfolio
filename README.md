# Portfolio — Next.js + React + Tailwind CSS

A terminal-themed developer portfolio built with the App Router, TypeScript, and Tailwind.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — zero config needed.
`npm run build && npm run start` also works on any Node host.

## Customize

- **All content** (name, about, jobs, projects, certs, skills, links) lives in one place:
  `data/portfolio.ts`. Edit that file and every section updates automatically.
- **Colors / fonts**: `tailwind.config.ts` (color tokens) and `app/layout.tsx` (Google Fonts:
  IBM Plex Mono + IBM Plex Sans).
- **Terminal commands**: `components/Terminal.tsx` — the `runCommand` switch statement.
- **Contact form**: `components/ContactForm.tsx` currently just shows a confirmation message.
  Wire the `onSubmit` handler to Formspree, EmailJS, or a Next.js API route (`app/api/contact/route.ts`)
  to actually send messages.

## Structure

```
app/
  layout.tsx      root layout, fonts, metadata
  page.tsx         assembles all sections
  globals.css      base styles
components/
  Nav.tsx          sticky header + mobile menu
  Terminal.tsx      interactive terminal hero
  ContactForm.tsx   contact form
data/
  portfolio.ts      all content
```
