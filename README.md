# Slideverse Studio website

Static website files for Slideverse Designs. The archive's existing page, branding, contact details, metadata, robots rules, and sitemap are retained. The canonical website remains `https://slideversestudio.netlify.app/`.

## Project structure

- `index.html` — page content, SEO metadata, and structured data
- `assets/css/style.css` — site styles and responsive layout
- `assets/js/script.js` — navigation, contact links, animations, and portfolio slideshow
- `assets/images/` — logo, favicon, social preview, and portfolio slide images
- `assets/templates/` — downloadable PowerPoint template files
- `assets/js/templates-data.js` — template catalog entries and access settings
- `templates/index.html` — searchable, filterable template catalog page
- `assets/css/templates.css` — catalog page styles
- `assets/js/templates.js` — catalog rendering, search, and filters
- `sitemap.xml` — current sitemap
- `robots.txt` — crawler rules and sitemap location

## Preview locally

Open `index.html` in a browser, or serve this folder with a local static file server. The site uses Google Fonts when online and falls back to system fonts offline.

## Updating the site

- Edit the page in `index.html`; keep the existing public site URL in canonical, Open Graph, and structured data unless the live domain changes.
- Edit styles in `assets/css/style.css` and behavior in `assets/js/script.js`.
- Replace portfolio slides in `assets/images/portfolio-deck/` using the existing filenames (`slide-1.webp` through `slide-7.webp`) to keep the page references working.
- Contact settings are defined near the top of `assets/js/script.js` in `CONTACT_CONFIG`.
- Add future templates by placing the `.pptx` file in `assets/templates/` and adding one entry to `assets/js/templates-data.js`. Set `access` to `free` or `paid`; paid entries can include a `priceLabel` and `purchaseUrl` when those details are ready.
- If the live website address changes, update the canonical/social metadata and structured data in `index.html`, plus the sitemap and robots sitemap URL.
- Update `lastmod` in `sitemap.xml` when the indexed page changes.

The site is static and sends enquiries through the listed WhatsApp and email links; it does not store customer submissions.


## Owner dashboard development
See `OWNER-SETUP.md` and `supabase/schema.sql` before enabling `/owner/`. The owner dashboard requires Supabase project configuration. Newly uploaded PPTX preview rendering needs a separately deployed server-side conversion worker; payment and premium delivery are not enabled yet.


## PowerPoint previews
The public template preview modal embeds the original PPTX using Microsoft Office Online Viewer. The source PPTX must be publicly reachable for this viewer to load it. Do not use this method for premium/private files; those require a protected preview service.
