-- Run once in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- Creates the table that api/quote.js writes to. Safe to run again.

create table if not exists public.quotes (
  id bigint generated always as identity primary key,
  quote_number text not null unique,
  name text not null,
  email text not null,
  phone text not null,
  address text,
  requirements text not null,
  expected_completion text,
  budget text,
  build_type text[] not null default '{}',
  status text not null default 'emailed',
  created_at timestamptz not null default now()
);

create index if not exists quotes_email_created_at_idx
  on public.quotes (email, created_at desc);

-- Customer details: only the server (service role) may read or write.
-- No policies are defined on purpose, so public keys get nothing.
alter table public.quotes enable row level security;
revoke all on public.quotes from anon, authenticated;
grant select, insert, update, delete on public.quotes to service_role;
