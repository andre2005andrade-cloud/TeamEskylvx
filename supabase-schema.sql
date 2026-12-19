-- ESKLYVX database setup for Supabase
-- Run in Supabase SQL Editor. Then create an Auth user and grant admin role using the Dashboard.
create extension if not exists pgcrypto;
create table if not exists public.players (
 id uuid primary key default gen_random_uuid(), nickname text not null, real_name text, game text not null, division text not null check (division in ('CS2','R6')), role text, country text, photo_url text, status text not null default 'active' check(status in ('active','substitute','inactive')), created_at timestamptz not null default now()
);
create table if not exists public.news (
 id uuid primary key default gen_random_uuid(), title text not null, excerpt text, body text, category text, cover_url text, published boolean not null default false, published_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.matches (
 id uuid primary key default gen_random_uuid(), division text not null check(division in ('CS2','R6')), opponent text not null, our_score integer not null default 0 check(our_score>=0), their_score integer not null default 0 check(their_score>=0), competition text, played_at timestamptz, published boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.sponsors (
 id uuid primary key default gen_random_uuid(), name text not null, website text, logo_url text, description text, active boolean not null default true, created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
 id uuid primary key default gen_random_uuid(), name text not null, email text not null, subject text, message text not null, created_at timestamptz not null default now()
);
alter table public.players enable row level security;
alter table public.news enable row level security;
alter table public.matches enable row level security;
alter table public.sponsors enable row level security;
alter table public.contact_messages enable row level security;
-- Public can only read active roster and published content.
drop policy if exists "Public read active players" on public.players;
create policy "Public read active players" on public.players for select to anon, authenticated using (status='active');
drop policy if exists "Public read published news" on public.news;
create policy "Public read published news" on public.news for select to anon, authenticated using (published=true);
drop policy if exists "Public read published matches" on public.matches;
create policy "Public read published matches" on public.matches for select to anon, authenticated using (published=true);
drop policy if exists "Public read active sponsors" on public.sponsors;
create policy "Public read active sponsors" on public.sponsors for select to anon, authenticated using (active=true);
-- Admin is granted via Supabase Auth app_metadata.role = admin (not user-editable metadata).
drop policy if exists "Admins manage players" on public.players;
create policy "Admins manage players" on public.players for all to authenticated using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Admins manage news" on public.news;
create policy "Admins manage news" on public.news for all to authenticated using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Admins manage matches" on public.matches;
create policy "Admins manage matches" on public.matches for all to authenticated using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Admins manage sponsors" on public.sponsors;
create policy "Admins manage sponsors" on public.sponsors for all to authenticated using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Public submit contact messages" on public.contact_messages;
create policy "Public submit contact messages" on public.contact_messages for insert to anon, authenticated with check (char_length(name) between 1 and 100 and char_length(email) between 3 and 180 and char_length(message) between 1 and 3000);
drop policy if exists "Admins read and delete contact messages" on public.contact_messages;
create policy "Admins read and delete contact messages" on public.contact_messages for all to authenticated using ((auth.jwt()->'app_metadata'->>'role')='admin') with check ((auth.jwt()->'app_metadata'->>'role')='admin');
-- In Supabase Dashboard > Authentication > Users, create the administrator.
-- Then set app_metadata to {"role":"admin"} using the Dashboard's user management controls.
-- Never expose the service_role key in config.js or client-side code.
