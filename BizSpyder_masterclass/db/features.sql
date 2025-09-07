
create table if not exists public.features_catalog ( feature_key text primary key, label text not null, description text );
create table if not exists public.plan_feature_defaults ( plan text not null, feature_key text not null references public.features_catalog(feature_key) on delete cascade, enabled boolean not null default true, primary key (plan, feature_key) );
create table if not exists public.license_features ( license_id uuid not null references public.licenses(id) on delete cascade, feature_key text not null references public.features_catalog(feature_key) on delete cascade, enabled boolean not null default true, primary key (license_id, feature_key) );
insert into public.features_catalog (feature_key, label, description) values
  ('downloads','Downloads','Allow downloads & updates'),
  ('contracts','Contracts','Contract builder & template merging'),
  ('trust_intake','Trust Intake (Admin)','Admin-only trust intake page'),
  ('intro_video','Intro Video','Show intro video before downloads'),
  ('whitelabel','White Label','Enable whitelabel theming'),
  ('affiliate','Affiliate','Affiliate tracking & links'),
  ('scraping','Lead Scraping','Web data scraping for cold leads')
on conflict do nothing;
insert into public.plan_feature_defaults(plan, feature_key, enabled) values
  ('standard','downloads', true),
  ('standard','contracts', false),
  ('standard','trust_intake', false),
  ('standard','intro_video', true),
  ('standard','whitelabel', false),
  ('standard','affiliate', true),
  ('standard','scraping', false),
  ('pro','downloads', true),
  ('pro','contracts', true),
  ('pro','trust_intake', false),
  ('pro','intro_video', true),
  ('pro','whitelabel', true),
  ('pro','affiliate', true),
  ('pro','scraping', true)
on conflict do nothing;
create or replace function public.apply_plan_defaults_to_license()
returns trigger language plpgsql as $$
begin
  insert into public.license_features(license_id, feature_key, enabled)
  select NEW.id, d.feature_key, d.enabled from public.plan_feature_defaults d where d.plan = NEW.plan
  on conflict do nothing;
  return NEW;
end; $$;
drop trigger if exists trg_apply_plan_defaults_to_license on public.licenses;
create trigger trg_apply_plan_defaults_to_license after insert on public.licenses for each row execute function public.apply_plan_defaults_to_license();
