-- dilo : mise à jour « dossiers » (à lancer une fois dans Supabase → SQL Editor → Run)
alter table public.files add column if not exists folder text;
