
create table if not exists public.contract_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  body text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.contract_clauses (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  category text,
  body text not null,
  risk_level int default 1,
  created_at timestamptz not null default now()
);
create table if not exists public.contract_documents (
  id uuid primary key default gen_random_uuid(),
  template_id uuid references public.contract_templates(id) on delete set null,
  title text not null,
  merged_body text not null,
  meta jsonb,
  created_by text,
  created_at timestamptz not null default now()
);
