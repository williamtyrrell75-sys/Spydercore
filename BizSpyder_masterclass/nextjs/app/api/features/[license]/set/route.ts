
import { NextResponse } from 'next/server'
import { setFeature } from '../../../_lib/features'
export const runtime = 'nodejs'
export async function POST(req: Request, { params }: { params: { license: string } }){
  const admin = process.env.ADMIN_SECRET
  const token = new URL(req.url).searchParams.get('token') || req.headers.get('x-admin-token')
  const body = await req.json().catch(()=>({}))
  const { feature_key, enabled, self } = body || {}
  if (!feature_key || typeof enabled !== 'boolean') return NextResponse.json({ error: 'Missing feature_key/enabled' }, { status: 400 })
  if (!self) { if (!admin || token !== admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) }
  const ok = await setFeature(params.license, feature_key, !!enabled)
  if (!ok) return NextResponse.json({ error: 'License not found' }, { status: 404 })
  return NextResponse.json({ ok: true })
}
