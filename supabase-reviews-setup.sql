-- Выполните этот файл один раз в Supabase: SQL Editor -> New query -> Run.
-- Он добавляет отзывы без регистрации и разрешает владельцу сайта их проверять.

create table if not exists public.reviews (
    id bigint generated always as identity primary key,
    name text not null check (char_length(trim(name)) between 2 and 60),
    route text check (route is null or char_length(trim(route)) between 2 and 100),
    rating smallint not null check (rating between 1 and 5),
    review text not null check (char_length(trim(review)) between 10 and 700),
    approved boolean not null default false,
    created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

grant select on public.reviews to anon, authenticated;
grant insert on public.reviews to anon;
grant update, delete on public.reviews to authenticated;
grant usage, select on sequence public.reviews_id_seq to anon, authenticated;

drop policy if exists "Public can read approved reviews" on public.reviews;
create policy "Public can read approved reviews"
on public.reviews for select
to anon, authenticated
using (approved = true);

drop policy if exists "Anyone can submit a review" on public.reviews;
create policy "Anyone can submit a review"
on public.reviews for insert
to anon
with check (
    approved = false
    and char_length(trim(name)) between 2 and 60
    and (route is null or char_length(trim(route)) between 2 and 100)
    and rating between 1 and 5
    and char_length(trim(review)) between 10 and 700
);

drop policy if exists "Owner can read all reviews" on public.reviews;
create policy "Owner can read all reviews"
on public.reviews for select
to authenticated
using ((auth.jwt() ->> 'email') = 'time312kg@gmail.com');

drop policy if exists "Owner can moderate reviews" on public.reviews;
create policy "Owner can moderate reviews"
on public.reviews for update
to authenticated
using ((auth.jwt() ->> 'email') = 'time312kg@gmail.com')
with check ((auth.jwt() ->> 'email') = 'time312kg@gmail.com');

drop policy if exists "Owner can delete reviews" on public.reviews;
create policy "Owner can delete reviews"
on public.reviews for delete
to authenticated
using ((auth.jwt() ->> 'email') = 'time312kg@gmail.com');
