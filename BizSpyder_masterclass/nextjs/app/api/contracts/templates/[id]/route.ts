
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
export const runtime = 'nodejs'
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
function mergeTemplate(tpl: string, vars: Record<string,string>) {
  return tpl.replace(/{{\s*([A-Za-z0-9_]+)\s*}}/g, (_:any, k:string) => (vars[k] ?? ''))
}
export async function POST(req: Request, { params }: { params: { id: string } }){
  const { id } = params; const body = await req.json().catch(()=>({})); const { variables = {}, title = 'Contract' } = body
  const q = await pool.query('select body, name from contract_templates where id=$1', [id])
  if(!q.rowCount) return NextResponse.json({ error: 'Template not found' }, { status: 404 })
  const merged = mergeTemplate(q.rows[0].body, variables)
  const ins = await pool.query('insert into contract_documents (template_id, title, merged_body, meta) values ($1,$2,$3,$4) returning id', [id, title, merged, { variables }])
  return NextResponse.json({ ok:true, document_id: ins.rows[0].id, merged })
}
