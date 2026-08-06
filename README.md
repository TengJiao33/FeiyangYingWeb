# Feiyang Ying — Personal Research Archive

A bilingual, research-first personal website for Feiyang Ying (应飞扬).

The site is intentionally dependency-free: plain HTML, CSS, and JavaScript. It can be hosted on Vercel, GitHub Pages, Cloudflare Pages, or any static web host.

Browser behavior is split into native ES modules. The shared entry initializes each feature independently so that an optional interaction cannot prevent the rest of the page from loading.

The visual system is an editorial research archive rather than a product-style landing page:

- Times New Roman for English and Noto Serif SC for Chinese;
- cold white, charcoal, and Prussian blue;
- strict rules, asymmetric editorial grids, and no rounded card system;
- EN by default, with a persistent EN/CN view switch;
- pointer coordinates, a custom cursor, and restrained hover interactions.

## Local preview

From this directory:

```powershell
npm run dev
```

Then open <http://localhost:4173>.

Do not open `index.html` through a `file://` URL. Browsers do not resolve clean directory
links to their `index.html` files in that mode, and native ES modules require an HTTP origin.

Run the zero-dependency site checks before publishing:

```powershell
npm run check
```

## Structure

- `index.html` — homepage
- `research/index.html` — selected research
- `projects/index.html` — selected engineering and research systems
- `notes/index.html` — notes archive
- `notes/why-notes/index.html` — introductory note
- `assets/styles.css` — editorial design system and responsive layout
- `assets/app.js` — bilingual copy and isolated feature orchestration
- `assets/js/` — core navigation, safe storage, reveal, pointer, terminal, heart, and contact modules
- `assets/contact-qr/` — public-facing contact QR images
- `scripts/check-site.mjs` — syntax, link, manifest, page-structure, and translation checks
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
