create table if not exists public.products (
  id text primary key,
  name text not null,
  price_ngn integer not null check (price_ngn >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.store_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.store_admins enable row level security;

create or replace function public.is_store_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.store_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_store_admin() from public;
grant execute on function public.is_store_admin() to authenticated;

drop policy if exists "Anyone can read store products" on public.products;
create policy "Anyone can read store products"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "Store admins can update product prices" on public.products;
create policy "Store admins can update product prices"
  on public.products for update
  to authenticated
  using ((select public.is_store_admin()))
  with check ((select public.is_store_admin()));

drop policy if exists "Store admins can read their own access" on public.store_admins;
create policy "Store admins can read their own access"
  on public.store_admins for select
  to authenticated
  using (user_id = (select auth.uid()));

grant select on public.products to anon, authenticated;
grant update (price_ngn) on public.products to authenticated;
grant select on public.store_admins to authenticated;

insert into public.products (id, name, price_ngn)
values
  ('jeans', 'Relaxed baggy jeans', 42000),
  ('polo', 'Essential cotton polo', 28000),
  ('hoodie', 'Everyday fleece hoodie', 52000),
  ('bag', 'Essential carry-all bag', 38000),
  ('shoes', 'Everyday street sneakers', 65000)
on conflict (id) do nothing;

delete from public.products
where id in ('aria', 'sade', 'cove', 'kola', 'nkem', 'ade', 'ife');

do $$
begin
  alter publication supabase_realtime add table public.products;
exception
  when duplicate_object then null;
  when undefined_object then
    raise notice 'supabase_realtime publication is unavailable; enable product-table Realtime in the Supabase dashboard.';
end;
$$;
