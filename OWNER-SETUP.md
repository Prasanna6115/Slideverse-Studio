# Slideverse Admin Workspace setup

The `/owner/` workspace uses Supabase email/password authentication and the original Slideverse logo. The owner allow-list and database policies remain responsible for protecting edits. The browser uses only the Supabase anon/publishable key in `config.js`.

## First-time setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Create an owner login in Authentication → Users.
4. Insert that user's UUID into `public.site_owners`, following the commented example at the end of `schema.sql`.
5. Set the Supabase project URL and public anon/publishable key in `owner/config.js`.
6. Serve the site over HTTPS and check owner sign-in, upload, publish, edits, deletion, and public listing visibility.

If the project already has the original tables, run `supabase/migrations/20261208_add_template_price.sql` once. It adds the price and optional preview URL fields. Do not run it instead of the full schema on a new project.

## Working features

- Overview counts for total, published, draft, and paid templates
- Search and filters for templates
- PPTX upload to private storage as a draft
- Edit title, category, description, Free/Paid access, and INR price
- Set or change an optional public HTTPS preview image URL
- Publish/unpublish and delete records
- Public Templates page loads published metadata from Supabase and refreshes regularly
- Original bundled templates remain visible as fallbacks

The public site requests metadata fields only. It does not receive `file_path` or expose private PowerPoint objects. Published title, category, description, access, price, and public preview image URL propagate to the catalog.

## Delivery still needs server-side work

The Supabase `template-files` bucket is private. The package does not contain a PPTX conversion worker, a safe free-download endpoint, or a payment gateway and verified premium-delivery service. A preview image can be attached by entering an HTTPS image URL intended for public display. Do not put private PPTX URLs in `preview_url`, make the file bucket public, or pass private files to the Microsoft Office Online Viewer.

Premium records currently display their access type and price, but the site does not accept payment or release premium files. Free records created in the dashboard also do not yet have a public download link. Implement and deploy a server-side delivery service before enabling either kind of file delivery.
