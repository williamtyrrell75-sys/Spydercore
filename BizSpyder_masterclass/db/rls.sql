
alter table public.licenses enable row level security;
alter table public.license_activations enable row level security;
drop policy if exists licenses_service_all on public.licenses;
create policy licenses_service_all on public.licenses for all to service_role using (true) with check (true);
drop policy if exists license_activations_service_all on public.license_activations;
create policy license_activations_service_all on public.license_activations for all to service_role using (true) with check (true);
