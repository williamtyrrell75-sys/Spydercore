
import { NextResponse } from 'next/server'
import { Pool } from 'pg'
import crypto from 'crypto'
import { presign } from '../_lib/r2'
export const runtime = 'nodejs'
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const MAP: Record<string,string|undefined> = {
  win: process.env.INSTALLER_WIN_KEY,
  mac: process.env.INSTALLER_MAC_KEY,
  linux: process.env.INSTALLER_LINUX_KEY,
}
function genKey(){ const raw = crypto.randomBytes(16).toString('base64url').toUpperCase().replace(/[^A-Z0-9]/g,''); const k=raw.slice(0,20); return `${k.slice(0,5)}-${k.slice(5,10)}-${k.slice(10,15)}-${k.slice(15,20)}` }
export async function POST(req: Request){
  const { os, plan='standard', ref } = await req.json().catch(()=>({}))
  if(!['win','mac','linux'].includes(os)) return NextResponse.json({ error:'Unsupported OS' }, { status:400 })
  const key = genKey(); await pool.query('insert into licenses(license_key, plan, max_devices) values ($1,$2,$3)',[key,plan,3])
  const objectKey = MAP[os]; if(!objectKey) return NextResponse.json({ error:'Installer not configured' }, { status:500 })
  const signed = await presign(objectKey, 60*5); return NextResponse.json({ installer_url: signed, license_key: key })
}
