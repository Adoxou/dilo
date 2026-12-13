-- dilo : mise à jour « Tâches + Notifications » (à lancer une fois dans Supabase → SQL Editor → Run)

-- Tâches
create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  text text not null,
  done boolean not null default false,
  due date,
  created_at timestamptz not null default now(),
  done_at timestamptz
);
alter table public.todos enable row level security;
create policy "dilo: mes taches" on public.todos
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.todos to authenticated;
alter publication supabase_realtime add table public.todos;

-- Abonnements aux notifications (un par appareil)
create table if not exists public.push_subs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  endpoint text not null unique,
  sub jsonb not null,
  device text,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
create policy "dilo: mes abonnements" on public.push_subs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.push_subs to authenticated;
