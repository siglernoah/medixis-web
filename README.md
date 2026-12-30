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

- Quote form (homepage, `#request`): posts to the Cloudflare Pages Function in `functions/api/quote.js`,
  which checks the request and emails it to contact@medixisgroup.com. Nothing is stored. See
  "Cloudflare setup" below. On hosts without the function (e.g. the GitHub Pages preview) the form shows an
  error with a "send it by email instead" link, so no request is lost.
- The Nigeria section on the About page uses WhatsApp (+45 93 90 36 60), set in `src/lib/site.ts`.
- The privacy policy PDF in `public/medixis-privacy-policy.pdf` is supplied by Medixis (replace the file to update it).
  The /privacy/ page text lives separately in `src/content/privacy.ts`.

## Cloudflare setup (quote form)

Deploy with Cloudflare Pages: build command `npx next build`, output directory `out`. Pages picks up
the `functions/` folder automatically. Then, in the Cloudflare dashboard:

1. **Email Routing** on medixisgroup.com: enable it and verify contact@medixisgroup.com as a destination address.
2. **Pages project > Settings > Bindings**: add a *Send email* binding named `QUOTE_EMAIL`,
   allowed destination contact@medixisgroup.com.
3. **Pages project > Settings > Variables**: `QUOTE_TO` = contact@medixisgroup.com,
   `QUOTE_FROM` = quotes@medixisgroup.com (any address on the domain).
4. Optional spam check (Cloudflare Turnstile, free): create a widget for medixisgroup.com, paste the
   **site key** into `turnstileSiteKey` in `src/lib/site.ts`, and add the **secret key** as an encrypted
   variable `TURNSTILE_SECRET`. Never commit the secret. Without Turnstile, a hidden honeypot field and a
   minimum fill time still filter simple bots.

Test locally: `npx next build && npx wrangler pages dev out` (Wrangler writes emails to `.wrangler/tmp`
instead of sending them; add a `wrangler.toml` with the binding, see the comment at the top of
`functions/api/quote.js`).
