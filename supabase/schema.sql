-- Skema Supabase untuk DevSecOps Tracker.
-- Jalankan di Supabase SQL Editor. Opsional: app tetap jalan tanpa ini (pakai localStorage).

create table if not exists public.progress (
  task_id text primary key,
  done boolean not null default false,
  note text,
  updated_at timestamptz not null default now()
);

-- Untuk penggunaan pribadi single-user, aktifkan RLS lalu izinkan anon.
-- Jika ingin multi-user, ganti dengan kebijakan berbasis auth.uid().
alter table public.progress enable row level security;

create policy "allow anon read"  on public.progress for select using (true);
create policy "allow anon write" on public.progress for insert with check (true);
create policy "allow anon update" on public.progress for update using (true);

-- Auto-update updated_at
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists trg_touch on public.progress;
create trigger trg_touch before update on public.progress
for each row execute function public.touch_updated_at();
