# PhilocAds website

## Run locally
Requires Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000

## Checks
    npm run typecheck
    npm run build

## Before launch
- Set the email and booking link in `src/lib/site.ts`.
- Remove the `robots` setting in `src/app/layout.tsx`.
- Delete `src/app/[...slug]` once all pages exist.
- Commit `package-lock.json`, created by `npm install`.


## Launch configuration

Before launch, set `NEXT_PUBLIC_SITE_URL` to the final canonical website origin (for example `https://your-domain.com`) in your deployment environment. The metadata, sitemap and robots file use this value. The current fallback is `https://philocads.com`; change it if that domain is not the one connected to the site.

The contact form opens WhatsApp with a prefilled message. Visitors review and send the message themselves; the form does not store submissions on a server.
