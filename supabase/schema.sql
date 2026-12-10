-- TASKLIST – Datenbank für Supabase. Im Supabase-Dashboard: SQL Editor -> New query -> alles einfügen -> Run.
-- VORHER: unten bei "allowed_emails" die E-Mail-Adressen eintragen, die die App benutzen dürfen (Andreas + Sandra).

-- 1) Wer darf rein? (nur diese Adressen sehen überhaupt Daten)
create table if not exists public.allowed_emails (email text primary key);
alter table public.allowed_emails enable row level security;   -- keine Policy = von außen nicht lesbar
insert into public.allowed_emails (email) values
  ('andreas@stargroup.at')
  -- , ('SANDRA@EXAMPLE.AT')   <- Sandras Adresse hier eintragen (Komma-Zeile aktivieren)
on conflict do nothing;

create or replace function public.is_allowed() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.allowed_emails where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- 2) Alle Aufgaben/Kategorien/Einstellungen als Dokumente
--    collection = 'shared'                 -> geteilte Kategorien (sehen/bearbeiten alle erlaubten Personen)
--    collection = 'data/users/<user-id>'   -> privat (nur der Besitzer)
create table if not exists public.docs (
  collection text not null,
  id         text not null,
  owner      uuid default auth.uid(),
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);
alter table public.docs enable row level security;

drop policy if exists docs_access on public.docs;
create policy docs_access on public.docs for all to authenticated
  using      (public.is_allowed() and (collection = 'shared' or collection = 'data/users/' || auth.uid()::text))
  with check (public.is_allowed() and (collection = 'shared' or collection = 'data/users/' || auth.uid()::text));

-- 3) Live-Abgleich zwischen den Geräten
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;

-- 4) Anhänge (Fotos, PDFs): öffentlicher Bucket, Dateinamen sind zufällig (nicht erratbar); Hochladen nur für erlaubte Personen
insert into storage.buckets (id, name, public) values ('attachments', 'attachments', true) on conflict (id) do nothing;
drop policy if exists att_insert on storage.objects;
create policy att_insert on storage.objects for insert to authenticated with check (bucket_id = 'attachments' and public.is_allowed());
drop policy if exists att_delete on storage.objects;
create policy att_delete on storage.objects for delete to authenticated using (bucket_id = 'attachments' and public.is_allowed());
