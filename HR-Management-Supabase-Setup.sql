-- HR Management — database setup (Supabase)
-- Run this entire script in Supabase > SQL Editor > New query.
-- Use a dedicated Supabase project for HR Management Portal.
-- Never expose the service_role key in index.html, app.js, or style.css.

create table if not exists public.portal_apps (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 60),
  description text not null default '' check (char_length(description) <= 140),
  url text not null check (url ~* '^https?://'),
  category text not null default 'Lainnya',
  icon text not null default 'grid',
  accent text not null default 'blue',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portal_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists portal_apps_sort_order_idx
  on public.portal_apps (sort_order, created_at);

alter table public.portal_apps enable row level security;
alter table public.portal_admins enable row level security;
revoke all on table public.portal_admins from anon, authenticated;

-- This function checks Admin membership without exposing the portal_admins table.
create or replace function public.is_portal_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.portal_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_portal_admin() from public;
grant execute on function public.is_portal_admin() to anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.portal_apps to anon, authenticated;
grant insert, update, delete on public.portal_apps to authenticated;

-- Public visitors can read active cards only.
drop policy if exists "Public can read active portal apps" on public.portal_apps;
create policy "Public can read active portal apps"
on public.portal_apps
for select
to anon
using (is_active = true);

-- Signed-in users can read active cards; Admins can also read inactive cards.
drop policy if exists "Authenticated can read visible portal apps" on public.portal_apps;
create policy "Authenticated can read visible portal apps"
on public.portal_apps
for select
to authenticated
using (is_active = true or public.is_portal_admin());

-- Only registered portal Admins can create, edit, or delete cards.
drop policy if exists "Portal Admin can insert apps" on public.portal_apps;
create policy "Portal Admin can insert apps"
on public.portal_apps
for insert
to authenticated
with check (public.is_portal_admin());

drop policy if exists "Portal Admin can update apps" on public.portal_apps;
create policy "Portal Admin can update apps"
on public.portal_apps
for update
to authenticated
using (public.is_portal_admin())
with check (public.is_portal_admin());

drop policy if exists "Portal Admin can delete apps" on public.portal_apps;
create policy "Portal Admin can delete apps"
on public.portal_apps
for delete
to authenticated
using (public.is_portal_admin());

-- No direct client policies or grants are created for portal_admins.
-- To add the first Admin:
-- 1) In Supabase > Authentication > Users, create the Admin user with email/password.
-- 2) Copy the user's UUID.
-- 3) Run the statement below, replacing the UUID:
--
-- insert into public.portal_admins (user_id)
-- values ('PASTE-ADMIN-USER-UUID-HERE');
--
-- To add another Admin later, repeat the same process.
