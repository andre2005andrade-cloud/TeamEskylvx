# ESKLYVX Esports

Official website for ESKLYVX, an independent esports organization.

## Stack
- Static HTML, CSS and JavaScript
- Supabase Auth + Postgres with Row Level Security for the management area

## Local preview
Serve this folder with any static web server (for example `python -m http.server 8000`). Open `http://localhost:8000`.

## Activate the admin area and live content
1. Create a Supabase project.
2. Run the contents of `supabase-schema.sql` in the Supabase SQL Editor.
3. Create an Auth user for the site administrator.
4. In Supabase Dashboard, set the administrator's **app_metadata** to `{"role":"admin"}`. Do not use user-editable metadata for authorization.
5. Copy the Project URL and anon/publishable key into `config.js`.
6. Enable email/password sign-in in Supabase Auth.
7. Deploy the site over HTTPS.

The frontend uses only the Supabase anon/publishable key. Row Level Security policies restrict writes and administrative reads to users whose JWT app_metadata role is admin. Never place the service_role key in this repository.

## Admin features
- Player roster: create, edit and delete
- News: create, edit, publish and delete
- Match results: create, edit and delete
- Sponsors: create, edit and delete
- Contact messages: read and delete

## Important
The contact form inserts messages into Supabase. Public-facing lists only show active players, published news/matches and active sponsors. Image uploads are not included yet; use HTTPS image URLs in the admin fields. Add CAPTCHA/rate limiting and an email notification workflow before using the public contact form at scale.
