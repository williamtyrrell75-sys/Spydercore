
import { NextResponse } from 'next/server'
let memoryBucket = new Map<string,{tokens:number, ts:number}>()
const WINDOW_MS = 10_000
const MAX_TOKENS = 20
export async function middleware(req: Request) {
  const url = new URL(req.url)
  if (!url.pathname.startsWith('/api/')) return NextResponse.next()
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const entry = memoryBucket.get(ip) || { tokens: MAX_TOKENS, ts: now }
  if (now - entry.ts > WINDOW_MS) { entry.tokens = MAX_TOKENS; entry.ts = now }
  if (entry.tokens <= 0) return new NextResponse(JSON.stringify({ error: 'Too many requests' }), { status: 429 })
  entry.tokens -= 1; memoryBucket.set(ip, entry); return NextResponse.next()
}
export const config = { matcher: ['/api/:path*'] }
