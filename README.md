# AB Logistics

Professional, responsive transport and logistics website for AB Logistics, Harare, Zimbabwe.

**Production:** https://andrewmadume.github.io/ab-logistics/

## Development

Requires Node.js 22.12+ (Node 24 also supported) and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The Vite base is `/ab-logistics/`. React Router uses hash routes so GitHub Pages refreshes work without server rewrites. Example: `/ab-logistics/#/services/regional-freight`. The homepage is the canonical indexed URL; the sitemap intentionally excludes hash fragments. A future server-rendered version can provide separately indexed route pages.

## Features

- Responsive corporate navy/orange design with locally bundled photography and fonts.
- Sticky navigation, accessible mobile menu, eight service profiles and service filtering.
- About, nine industry profiles, quotation, contact, fleet, coverage, tracking and legal pages.
- Keyboard-accessible SVG regional map with Harare base, twelve country enquiry options and per-country confirmation labels.
- Fleet category filtering and accessible image lightbox. Actual vehicle listings are deliberately empty until verified information is supplied.
- Full freight quotation and contact forms with required fields, email/phone/date validation, honeypot, minimum review interval and unique enquiry reference.
- Download and copy enquiry drafts. No personal enquiry information is persisted in browser storage.
- Honest tracking fallback; no invented shipment data or GPS claims.
- FAQ accordions, metadata, Open Graph, organization structured data, sitemap, robots and custom 404 page.
- Reduced-motion support and local font hosting; no analytics or marketing cookies.

## Content management

Edit `src/data.ts` for contact details, services, destination records, fleet categories and verified vehicles. `src/map-data.json` contains locally generated country outlines. Country availability belongs in `destinations`; use `visible` to show/hide countries, `active` to label current availability, and `confirmed` only after operating routes are verified. No admin credentials or private operational information are exposed.

The initial version is a static frontend, not an authenticated CMS. Future administration needs secure authentication, role-based access, server validation and private database storage. Suggested modules: enquiry management, fleet, routes, content and dashboard summaries.

### Facts required from the operator

Before enabling customer communications, supply verified telephone, WhatsApp, email, street address, business hours and social profiles in `settings`. Before publishing fleet profiles, supply authorised photographs, category, cargo suitability, verified capacity/trailer details and availability. Never publish sensitive registrations or internal operations data. Regional cities/corridors and availability must be verified. No invented testimonials, history, statistics, certifications or guarantees are included. Add approved, genuine customer feedback to `testimonials` to enable the customer testimonial carousel. It stays hidden until real feedback is supplied.

### Enquiry backend integration

`settings.quoteEndpoint` and `settings.contactEndpoint` accept public HTTPS URLs. The frontend POSTs JSON with the named form fields plus a unique `reference`. A successful 2xx response means accepted; return non-2xx on validation/delivery failures. Configure CORS for the production origin. Implement server-side validation, rate limiting/CAPTCHA as appropriate, secure storage, access control and email notifications on that server. Do not put API keys in frontend code. Publish verified privacy contact, retention and processor information before enabling collection.

When no backend is configured, the interface explicitly says **not sent** and offers a downloadable text draft. Client-side anti-spam checks are convenience measures, not a substitute for server controls.

WhatsApp, click-to-call and email links are rendered only after real values are configured. The floating contact control leads to the contact page while WhatsApp is unconfigured.

### Tracking backend integration

Set `settings.trackingEndpoint` to a secure service. The frontend GETs `?reference=...` and accepts `{reference, collection, destination, status, lastUpdated, events?: [{status,date}]}`. Protect shipment details with customer authorisation or secure non-guessable references; do not expose sensitive addresses. Only return verified data. With no endpoint, the site asks the customer to contact the team.

## GitHub Pages deployment

Repository: https://github.com/andrewmadume/ab-logistics

In **Settings → Pages**, set **Source: GitHub Actions**. The `main` branch is the production branch. `.github/workflows/deploy.yml` installs locked dependencies, checks TypeScript, builds, uploads `dist` and deploys using the `github-pages` environment. Workflow permissions: contents read, pages write and id-token write. No personal tokens are stored in the repository.

On pushes to `main`, monitor the **Deploy AB Logistics to GitHub Pages** workflow. Verify the actual production URL, its assets and hash-route refreshes after deployment. For local production QA run `npm run build` then `npm run preview -- --port 5178`.

## Asset provenance

Photography: Unsplash images `photo-1519003722824-194d4455a60c`, `photo-1601584115197-04ecc0da31d7`, `photo-1586528116311-ad8dd3c8310d`, `photo-1494412519320-aa613dfb7738` and `photo-1500382017468-9049fed747ef`, used as illustrative stock photography, not company-owned fleet evidence. [Unsplash licence](https://unsplash.com/license).

Country shapes: `world-atlas` / Natural Earth, public-domain cartographic data. Map is illustrative and does not imply route availability or border-clearance guarantees. Icons: Lucide (ISC). Fonts: Barlow Condensed and DM Sans via Fontsource (SIL Open Font License); packaged font licences are included in their npm dependencies.
