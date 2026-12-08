-- Run in the Supabase SQL Editor. Create an Auth user for the owner first.
create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text default '',
  access text not null check (access in ('free','paid')),
  price numeric(10,2) not null default 0 check (price >= 0),
  status text not null default 'draft' check (status in ('draft','published')),
  file_path text not null,
  preview_path text,
  preview_url text,
  slide_count integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.templates enable row level security;
-- Public visitors can read only published catalogue metadata.
drop policy if exists "Public can read published templates" on public.templates;
create policy "Public can read published templates" on public.templates for select using (status='published');
-- Limit anonymous catalog reads to display fields; never expose private storage paths.
revoke select on public.templates from anon;
grant select (id,title,category,description,access,price,status,preview_url,slide_count,created_at,updated_at) on public.templates to anon;
-- Only authenticated owner accounts explicitly allow-listed below can manage records.
create table if not exists public.site_owners(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.site_owners enable row level security;
drop policy if exists "Owners can read own allowlist row" on public.site_owners;
create policy "Owners can read own allowlist row" on public.site_owners for select to authenticated using (user_id=auth.uid());
create or replace function public.is_slideverse_owner()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.site_owners where user_id=auth.uid()); $$;
drop policy if exists "Owners manage templates" on public.templates;
create policy "Owners manage templates" on public.templates for all to authenticated
using (public.is_slideverse_owner()) with check (public.is_slideverse_owner());
-- Private bucket: PPTX files are never publicly addressable.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('template-files','template-files',false,52428800,array['application/vnd.openxmlformats-officedocument.presentationml.presentation'])
on conflict (id) do update set public=false;
drop policy if exists "Owners upload template files" on storage.objects;
create policy "Owners upload template files" on storage.objects for insert to authenticated
with check (bucket_id='template-files' and public.is_slideverse_owner());
drop policy if exists "Owners read template files" on storage.objects;
create policy "Owners read template files" on storage.objects for select to authenticated
using (bucket_id='template-files' and public.is_slideverse_owner());
drop policy if exists "Owners delete template files" on storage.objects;
create policy "Owners delete template files" on storage.objects for delete to authenticated
using (bucket_id='template-files' and public.is_slideverse_owner());
-- After creating the owner in Supabase Authentication, add their UUID:
-- insert into public.site_owners(user_id) values ('YOUR-AUTH-USER-UUID');
