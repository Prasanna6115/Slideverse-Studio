# Slideverse Owner Dashboard — setup notes

## Included now
- `/owner/` private sign-in and owner template manager UI.
- Supabase Auth integration (email/password).
- PPTX upload to a **private** `template-files` Storage bucket.
- Template metadata saved as unpublished drafts.
- Owner-only publish/unpublish controls.
- SQL schema with row-level security and an explicit owner allow-list.
- Public gallery cards use a generated first-slide PNG thumbnail for visual browsing.
- Clicking Preview embeds the original PPTX using Microsoft Office Online Viewer; the preview itself is not a static slide-image gallery.

## Required one-time setup (not possible without your own account credentials)
1. Create a Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Create your owner login under Authentication → Users.
4. Copy that user's UUID and insert it into `public.site_owners` using the SQL comment at the bottom of the schema.
5. Put the Supabase project URL and **anon/public key only** in `owner/config.js`.
6. Never put a `service_role` key in browser files or commit it to GitHub.

## Important limitations to finish before public owner uploads
- The upload interface currently stores PPTX files privately and creates drafts. It does **not yet automatically publish a preview for newly uploaded private PPTX files**. Microsoft's public Office viewer requires a publicly reachable file URL, so it must not be used to expose premium/private files. A protected preview/conversion service is still required for owner-uploaded and premium templates.
- The public gallery currently uses the three bundled sample templates as its fallback catalogue. The Supabase public-catalogue loader and secure free/premium delivery endpoint must be connected before owner-created records automatically appear on the public page.
- Premium downloads must remain private and must only be released by a server endpoint after verified payment. Payment gateway integration is intentionally not included yet.
- Do not use direct public file URLs for premium files.
- Static host deploy alone does not configure Supabase. Complete the setup and test with a private/staging deployment before publishing.

## Local preview
Open `index.html` with a local static server (recommended) or use the existing Netlify preview. The owner dashboard is at `/owner/`.


## Template card behaviour and pricing
- Each existing template card cycles through its 10 generated slide thumbnails automatically (about every 1.8 seconds).
- Hovering a card pauses the carousel and reveals the preview affordance; clicking the mini-slide or Preview button opens the original PPTX in the Office Online Viewer.
- Owner upload form includes category, Free/Premium and INR price for Premium items.
- For an existing Supabase project, run `supabase/migrations/20261208_add_template_price.sql` once to add the price column.
- The current owner upload still creates a draft. The existing static catalogue does not yet automatically sync newly uploaded Supabase records into the public gallery. That needs the next integration step: public catalogue query + preview generation/storage workflow. The three sample decks' mini-slide assets are already generated.
