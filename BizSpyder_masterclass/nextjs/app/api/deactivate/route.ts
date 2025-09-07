
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
export const runtime = 'nodejs'
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
export async function POST(req: Request){
  const { key, device_hash } = await req.json().catch(()=>({}))
  const L = await pool.query('select id from licenses where license_key=$1', [key])
  if(!L.rowCount) return NextResponse.json({ error:'Invalid key' }, { status:404 })
  await pool.query('delete from license_activations where license_id=$1 and device_hash=$2', [L.rows[0].id, device_hash])
  return NextResponse.json({ ok:true })
}
