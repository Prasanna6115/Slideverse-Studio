# Slideverse Studio website

Static website files for Slideverse Designs. The public home page, styles, assets, templates, metadata, and contact details remain part of the original site. The private owner area is at `/owner/`.

## Project structure

- `index.html` — public home page
- `assets/css/` and `assets/js/` — public site styles and behavior
- `assets/images/` — Slideverse logo, favicon, portfolio, and bundled template previews
- `assets/templates/` — bundled PowerPoint templates
- `templates/index.html` — searchable public template catalog
- `assets/js/templates-data.js` — bundled fallback catalog
- `assets/js/public-catalog.js` — Supabase published-metadata loader; never requests PPTX file paths
- `owner/` — private neon-violet admin workspace, sign-in, and configuration
- `supabase/schema.sql` — first-time database and private storage setup
- `supabase/migrations/20261208_add_template_price.sql` — existing-project update for price and public preview URL fields

## Preview locally

Serve this folder through a local static web server, then open `/` for the site or `/owner/` for the admin workspace. Supabase Auth and database features require a configured Supabase project and an allowed owner account.

## Admin features

The admin workspace includes Overview, Templates, Upload Center, Analytics, and Settings. Signed-in owners can upload PPTX files, edit listing details and Free/Paid pricing, publish or unpublish, search/filter, and delete records. Published metadata is queried from Supabase on the public Templates page and refreshes on focus and every 30 seconds. The bundled three templates remain as fallbacks when they do not have a matching live title.

Only the Supabase public anon/publishable key belongs in `owner/config.js`; never put a service-role key there. Access to owner writes is enforced by Supabase Auth, the `site_owners` allow-list, and row-level security. Anonymous SQL grants expose only catalog display columns, not private storage paths.

## Supabase setup

For a new Supabase project:

1. Run `supabase/schema.sql` in the Supabase SQL Editor.
2. Create an owner under Authentication → Users.
3. Add the owner's Auth UUID to `public.site_owners` using the SQL example at the end of the schema.
4. Set `SLIDEVERSE_SUPABASE_URL` and the public anon/publishable key in `owner/config.js`.
5. Serve the site over HTTPS and test login, uploads, and public catalog visibility before publishing.

For a database that already uses the included schema, run `supabase/migrations/20261208_add_template_price.sql` once. Do not run the price migration as a substitute for the first-time schema.

## Delivery and preview limits

Uploaded PowerPoint files remain in the private `template-files` bucket. Public catalog records expose title, category, description, access, price, and an optional HTTPS `preview_url` only. Add a public image meant for display to that field if one is available; never enter a private PPTX URL. Without an image URL, the listing shows that preview is not available yet.

The current package does not include a secure preview conversion worker, a free-file delivery endpoint, or payment verification. New uploaded files are not downloadable from the public site, even when marked Free. Premium access is not sold or released. Those services must be implemented server-side before offering file delivery or paid downloads; do not make the PPTX bucket public or use the Microsoft Office viewer for private uploads.

## Updating the public site

Keep the canonical website address in `index.html`, the templates page metadata, sitemap, and robots rules in sync if the domain changes. Existing portfolio and bundled-template image filenames are referenced by the current page scripts; preserve those paths when replacing assets.
