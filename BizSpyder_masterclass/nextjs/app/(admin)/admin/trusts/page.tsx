
'use client'
import { useState } from 'react'
export default function TrustIntakeAdmin(){
  const [form, setForm] = useState({ full_name:'', email:'', jurisdiction:'', trust_type:'', beneficiaries:'', notes:'' })
  async function save(){
    const res = await fetch('/api/admin/trusts', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    const data = await res.json()
    if(!res.ok){ alert(data.error||'Error'); return }
    alert('Saved'); setForm({ full_name:'', email:'', jurisdiction:'', trust_type:'', beneficiaries:'', notes:'' })
  }
  return (
    <div style={{maxWidth:720, margin:'40px auto', padding:'0 16px', color:'#e6e6e6', fontFamily:'system-ui'}}>
      <h1>Admin • Trust Intake (Private)</h1>
      <p>Internal-only intake for trust setups. (Not legal advice; route to partner counsel.)</p>
      <div style={{display:'grid', gap:8}}>
        {Object.keys(form).map(k => (
          <input key={k} placeholder={k} value={(form as any)[k]} onChange={e=>setForm({ ...form, [k]: e.target.value })} style={{padding:10,borderRadius:8,border:'1px solid #23283b', background:'#121620', color:'#e6e6e6'}}/>
        ))}
      </div>
      <button onClick={save} style={{marginTop:12,padding:'10px 14px'}}>Save</button>
    </div>
  )
}
