-- Kartki Alasia: uruchom ten skrypt w SQL Editor projektu Supabase.
create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

alter table public.cards enable row level security;

-- Każdy może przeglądać opublikowane kartki.
create policy "Public can view cards" on public.cards
  for select using (true);

-- Dodawanie/usuwanie/edycja tylko przez zalogowanych administratorów.
-- Po skonfigurowaniu konta admina dodamy kontrolę roli i polityki zapisu.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('kartki', 'kartki', true, 10485760, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "Public can view greeting card images" on storage.objects
  for select using (bucket_id = 'kartki');
