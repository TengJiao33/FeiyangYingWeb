# Feiyang Ying

A bilingual, research-first personal website for Feiyang Ying (应飞扬).

The site is intentionally dependency-free: plain HTML, CSS, and JavaScript. It can be hosted on Vercel, GitHub Pages, Cloudflare Pages, or any static web host.

Browser behavior is split into native ES modules. The shared entry initializes each feature independently so that an optional interaction cannot prevent the rest of the page from loading.

The homepage pairs a compact profile with news, research, open-source projects, experience and honors.
It uses locally hosted Google Sans for Latin text and numerals, with Noto Sans SC for Chinese.
The site opens in English and remembers the language selection. The profile includes a heart counter
and six contact labels. Both the homepage and the research page show each paper’s main figure.
Click a figure to open it, then click any region to zoom. Escape closes the viewer.

Contact marks are local SVGs. The paper rotates separately from the artwork.
The red 163 mark is a custom shorthand for the mail link. The Xiaohongshu wordmark comes from
[Simple Icons 14.0.0](https://app.unpkg.com/simple-icons%4014.0.0/files/icons/xiaohongshu.svg)
with a tighter viewBox and a red fill.

**Print CV** prints the current language using the public homepage content. It requires no separate résumé file.
Keep the English HTML fallback and both dictionaries in `assets/app.js` in sync when editing the profile.
The research titles link to stable article IDs in `research/index.html`. Each thumbnail opens a figure viewer
with a full-resolution PNG link. Without JavaScript the thumbnails link directly to the PNGs.

## Local preview

From this directory:

```powershell
npm run dev
```

Then open <http://localhost:4173>.

Do not open `index.html` through a `file://` URL. Browsers do not resolve clean directory
links to their `index.html` files in that mode, and native ES modules require an HTTP origin.

CSS and JavaScript URLs include a version derived from the file contents. Starting the
preview refreshes these URLs. After editing styles or scripts in a running preview,
refresh the versions and check the site before publishing:

```powershell
npm run assets
npm run check
```

## Shared heart counter

When no database is configured, `npm run dev` keeps likes in memory until the preview server restarts.
The deployed homepage uses `/api/heart`, a Vercel Function backed by Upstash Redis. It stores a
global counter plus anonymous browser identifiers so one browser contributes at most once.

Connect an Upstash Redis resource to the Vercel project through Marketplace Storage. The
integration must provide one of these server-only environment-variable pairs:

- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

or, for Vercel's native Marketplace resource:

- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`

Redeploy after connecting the resource. Never expose either value in browser code or commit it
to the repository.

## Structure

- `index.html` and `assets/home.css` — academic homepage and print layout
- `research/index.html` — selected research
- `projects/index.html` — selected engineering and research systems
- `assets/styles.css` — editorial design system and responsive layout
- `assets/app.js` — bilingual copy and isolated feature orchestration
- `assets/js/` — navigation, storage, scroll effects, likes, and contact dialogs
- `assets/contact-qr/` — public-facing contact QR images
- `api/heart.js` — shared heart-count API and anonymous duplicate prevention
- `scripts/check-site.mjs` — syntax, link, manifest, page-structure, and translation checks
- `scripts/check-heart.mjs` — isolated heart API behavior checks with a mock Redis service
- `scripts/serve.mjs` — zero-dependency local server with deployment-like clean routes

## Content boundary

This public-facing draft includes only a curated subset of the internal evidence archive. Before deployment:

- confirm the public wording of manuscripts with collaborators;
- confirm the final domain and contact email;
- recheck GPA, rank, and manuscript status;
- enable the prepared DOI/PDF links only when public URLs are actually available;
- do not add private mentor conversations, submission IDs, review deadlines, or unsettled collaborations.

## Domain

No production hosting configuration is committed yet. Once domain verification is complete, connect the repository to the chosen static host and add the exact DNS records it provides.
