
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
export const runtime = 'nodejs'
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
export async function POST(req: Request){
  const token = process.env.ADMIN_SECRET
  const auth = new URL(req.url).searchParams.get('token') || req.headers.get('x-admin-token')
  if (!token || auth !== token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json().catch(()=>({}))
  const { full_name, email, jurisdiction, trust_type, beneficiaries, notes } = body
  await pool.query('insert into trust_intakes(full_name, email, jurisdiction, trust_type, beneficiaries, notes) values ($1,$2,$3,$4,$5,$6)', [full_name||null, email||null, jurisdiction||null, trust_type||null, beneficiaries||null, notes||null])
  return NextResponse.json({ ok:true })
}
