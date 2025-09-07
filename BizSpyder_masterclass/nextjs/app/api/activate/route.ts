
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
export const runtime = 'nodejs'
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
export async function POST(req: Request){
  const { key, device_hash, os, hostname } = await req.json().catch(()=>({}))
  if(!key||!device_hash||!os) return NextResponse.json({ error:'Missing fields' }, { status:400 })
  const L = await pool.query('select * from licenses where license_key=$1', [key])
  if(!L.rowCount) return NextResponse.json({ error:'Invalid key' }, { status:404 })
  const lic = L.rows[0]; if(lic.status!=='active') return NextResponse.json({ error:'License not active' }, { status:403 })
  const used = await pool.query('select count(*)::int as c from license_activations where license_id=$1', [lic.id])
  const count = used.rows[0].c
  const exist = await pool.query('select 1 from license_activations where license_id=$1 and device_hash=$2', [lic.id, device_hash])
  if(!exist.rowCount && count >= lic.max_devices) return NextResponse.json({ error:'Device limit reached (3/3).' }, { status:409 })
  if(!exist.rowCount) await pool.query('insert into license_activations(license_id, device_hash, os, hostname) values ($1,$2,$3,$4)', [lic.id, device_hash, os, hostname||null])
  return NextResponse.json({ ok:true, max: lic.max_devices })
}
