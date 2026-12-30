# Medixis website

Marketing site for medixisgroup.com. Built with Next.js 16 (static export), React 19, Tailwind CSS 4,
Framer Motion and GSAP. No backend, database, cookies or analytics.

## Run locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev        # http://localhost:3000
```

## Build for hosting

```bash
npx next build
```

The finished site is written to `out/`. Upload the contents of `out/` to any static host
(the web root of medixisgroup.com, Netlify, Cloudflare Pages, Vercel, GitHub Pages, etc.).

To serve the site from a sub-folder instead of the domain root, build with `BASE_PATH`, e.g.
`BASE_PATH=/medixis-web npx next build` (this is what the GitHub Pages workflow in
`.github/workflows/pages.yml` does).

## Where things live

- `src/lib/site.ts`: company details, email, nav, team, regions and most page copy
- `src/content/privacy.ts`: privacy policy text
- `src/app/`: one folder per page (`about`, `contact`, `suppliers`, `privacy`, ...)
- `src/app/globals.css`: colours, fonts and spacing (design tokens)
- `public/`: images, the privacy policy PDF and the social share image

## Before replacing the live site

- Forms: by default they open the visitor's email app addressed to contact@medixisgroup.com. To have
  forms send directly instead, create a free form at a service such as Formspree, paste its form URL into
  `formEndpoint` in `src/lib/site.ts`, rebuild, and add the service to the privacy policy (section 7.2(d)).
  If the service is ever unreachable, forms fall back to the email app automatically.
- The Nigeria section on the About page uses WhatsApp (+45 93 90 36 60), set in `src/lib/site.ts`.
- The privacy policy PDF in `public/medixis-privacy-policy.pdf` is supplied by Medixis (replace the file to update it).
  The /privacy/ page text lives separately in `src/content/privacy.ts`.
