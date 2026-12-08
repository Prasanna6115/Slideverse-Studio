# Slideverse Owner Dashboard — setup notes

## Included now
- `/owner/` private sign-in and owner template manager UI.
- Supabase Auth integration (email/password).
- PPTX upload to a **private** `template-files` Storage bucket.
- Template metadata saved as unpublished drafts.
- Owner-only publish/unpublish controls.
- SQL schema with row-level security and an explicit owner allow-list.
- Three existing PPTX decks rendered into 30 real WebP slide previews.
- Public gallery cards now use real first-slide thumbnails and include a slide-preview modal with thumbnails, previous/next, keyboard arrows and Escape.

## Required one-time setup (not possible without your own account credentials)
1. Create a Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Create your owner login under Authentication → Users.
4. Copy that user's UUID and insert it into `public.site_owners` using the SQL comment at the bottom of the schema.
5. Put the Supabase project URL and **anon/public key only** in `owner/config.js`.
6. Never put a `service_role` key in browser files or commit it to GitHub.

## Important limitations to finish before public owner uploads
- The upload interface currently stores PPTX files privately and creates drafts. It does **not yet automatically render slides for newly uploaded PPTX files**. A server-side conversion worker (LibreOffice-based, isolated from the public browser) must be deployed and connected before enabling automatic preview generation. Do not pretend this is done.
- The public gallery currently uses the three bundled sample templates as its fallback catalogue. The Supabase public-catalogue loader and secure free/premium delivery endpoint must be connected before owner-created records automatically appear on the public page.
- Premium downloads must remain private and must only be released by a server endpoint after verified payment. Payment gateway integration is intentionally not included yet.
- Do not use direct public file URLs for premium files.
- Static host deploy alone does not configure Supabase. Complete the setup and test with a private/staging deployment before publishing.

## Local preview
Open `index.html` with a local static server (recommended) or use the existing Netlify preview. The owner dashboard is at `/owner/`.
