
'use client'
import { useState } from 'react'
const KNOWN = [
  { key:'downloads', label:'Downloads' },
  { key:'contracts', label:'Contracts' },
  { key:'trust_intake', label:'Trust Intake (Admin)' },
  { key:'intro_video', label:'Intro Video' },
  { key:'whitelabel', label:'White Label' },
  { key:'affiliate', label:'Affiliate' },
  { key:'scraping', label:'Lead Scraping' },
]
export default function MyFeatures(){
  const [license, setLicense] = useState('')
  const [data, setData] = useState<any>(null)
  const [busy, setBusy] = useState(false)
  async function load(){
    if(!license) return
    setBusy(true)
    try{
      const res = await fetch(`/api/features/${encodeURIComponent(license)}/get`)
      const d = await res.json()
      if(!res.ok){ alert(d.error||'Not found'); return }
      setData(d)
    } finally { setBusy(false) }
  }
  async function toggle(key: string, enabled: boolean){
    if(!license) return
    const res = await fetch(`/api/features/${encodeURIComponent(license)}/set`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ feature_key: key, enabled, self: true })
    })
    const d = await res.json()
    if(!res.ok){ alert(d.error||'Error'); return }
    setData((prev:any) => prev ? ({ ...prev, features: { ...prev.features, [key]: enabled } }) : prev)
  }
  return (
    <div style={{maxWidth:780, margin:'40px auto', padding:'0 16px', color:'#e6e6e6', fontFamily:'system-ui'}}>
      <h1>My Features</h1>
      <p>Paste your license key to view and toggle features available to you.</p>
      <div style={{display:'flex', gap:8}}>
        <input placeholder="LICENSE-KEY-XXXXX-XXXXX" value={license} onChange={e=>setLicense(e.target.value)} style={{flex:1,padding:10,borderRadius:8,border:'1px solid #23283b', background:'#121620', color:'#e6e6e6'}}/>
        <button onClick={load} disabled={!license || busy} style={{padding:'10px 14px'}}>Load</button>
      </div>
      {data && (
        <div style={{marginTop:16, padding:16, border:'1px solid #23283b', borderRadius:12, background:'#121620'}}>
          <div style={{opacity:.8, marginBottom:8}}>Plan: <b>{data.plan}</b></div>
          {KNOWN.map(f => (
            <label key={f.key} style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px dashed #23283b'}}>
              <span>{f.label}</span>
              <input type="checkbox" checked={!!data.features[f.key]} onChange={e=>toggle(f.key, e.target.checked)}/>
            </label>
          ))}
          <div style={{fontSize:12, opacity:.7, marginTop:8}}>Note: Some features may require a higher plan.</div>
        </div>
      )}
    </div>
  )
}
