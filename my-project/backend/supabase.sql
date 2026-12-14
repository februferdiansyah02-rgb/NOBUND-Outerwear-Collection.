-- Jalankan di Supabase SQL Editor

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  product_id bigint not null,
  product_name text,
  color text,
  quantity integer not null default 1,
  total numeric not null default 0,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  customer_address text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

-- Contoh policy sederhana (sesuaikan kebutuhan):
-- insert boleh dari service role (backend). Untuk akses publik via anon, buat policy khusus.
