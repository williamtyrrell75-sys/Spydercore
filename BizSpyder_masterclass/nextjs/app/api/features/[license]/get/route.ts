
import { NextResponse } from 'next/server'
import { getFeaturesForLicense } from '../../../_lib/features'
export const runtime = 'nodejs'
export async function GET(_req: Request, { params }: { params: { license: string } }){
  const data = await getFeaturesForLicense(params.license)
  if(!data) return NextResponse.json({ error: 'License not found' }, { status: 404 })
  return NextResponse.json(data)
}
