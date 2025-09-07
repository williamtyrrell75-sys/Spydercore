
create table if not exists public.trust_intakes (
  id uuid primary key default gen_random_uuid(),
  full_name text,
  email text,
  jurisdiction text,
  trust_type text,
  beneficiaries text,
  notes text,
  created_at timestamptz not null default now()
);
