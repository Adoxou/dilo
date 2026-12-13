-- dilo : à coller dans Supabase → SQL Editor → New query → Run (une seule fois)

-- 1. La table de l'historique
create table if not exists public.files (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null,
  size bigint default 0,
  mime text,
  kind text,
  path text,
  text text,
  from_device text,
  folder text,
  created_at timestamptz not null default now()
);
alter table public.files enable row level security;
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.files to authenticated;
create policy "relais: mes lignes" on public.files
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2. Mise à jour en direct entre les deux iPhone
alter publication supabase_realtime add table public.files;

-- 3. Le dossier privé pour les fichiers
insert into storage.buckets (id, name, public) values ('relais', 'relais', false)
  on conflict (id) do nothing;
create policy "relais: lire mes fichiers" on storage.objects for select
  using (bucket_id = 'relais' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "relais: envoyer mes fichiers" on storage.objects for insert
  with check (bucket_id = 'relais' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "relais: supprimer mes fichiers" on storage.objects for delete
  using (bucket_id = 'relais' and (storage.foldername(name))[1] = auth.uid()::text);
