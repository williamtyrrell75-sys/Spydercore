
import { Pool } from 'pg'
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
export async function getLicenseRow(license: string){
  const r = await pool.query('select id, plan from public.licenses where license_key=$1', [license])
  return r.rowCount ? r.rows[0] : null
}
export async function getFeaturesForLicense(license: string){
  const row = await getLicenseRow(license); if(!row) return null
  const r = await pool.query('select feature_key, enabled from public.license_features where license_id=$1 order by feature_key', [row.id])
  const map: Record<string, boolean> = {}; for(const it of r.rows){ map[it.feature_key] = !!it.enabled }
  return { license_id: row.id, plan: row.plan, features: map }
}
export async function setFeature(license: string, feature_key: string, enabled: boolean){
  const row = await getLicenseRow(license); if(!row) return null
  await pool.query(`insert into public.license_features (license_id, feature_key, enabled)
    values ($1,$2,$3) on conflict (license_id, feature_key) do update set enabled=excluded.enabled`,
    [row.id, feature_key, enabled])
  return true
}
