
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
export const runtime = 'nodejs'
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
export async function GET(){ const q = await pool.query('select id, name from contract_templates order by created_at desc limit 50'); return NextResponse.json({ templates: q.rows }) }
