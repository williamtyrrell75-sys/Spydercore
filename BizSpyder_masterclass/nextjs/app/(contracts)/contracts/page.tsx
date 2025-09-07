
'use client'
import { useEffect, useState } from 'react'
export default function ContractsPage(){
  const [templates, setTemplates] = useState<any[]>([])
  const [selected, setSelected] = useState<string>('')
  const [vars, setVars] = useState<Record<string,string>>({CompanyName:'', EffectiveDate:'', Counterparty:''})
  const [merged, setMerged] = useState<string>('')
  useEffect(()=>{ (async ()=>{
    const res = await fetch('/api/contracts/list').catch(()=>null)
    const data = res ? await res.json() : { templates: [] }
    setTemplates(data.templates||[])
  })() }, [])
  async function merge(){
    if(!selected) return alert('Choose a template')
    const res = await fetch(`/api/contracts/templates/${selected}`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ variables: vars, title: `${vars.CompanyName || 'Contract'} - ${vars.Counterparty || 'Party'}` })
    })
    const data = await res.json()
    if(!res.ok){ alert(data.error||'Error'); return }
    setMerged(data.merged)
  }
  return (
    <div style={{maxWidth:900, margin:'40px auto', padding:'0 16px', color:'#e6e6e6', fontFamily:'system-ui'}}>
      <h1>Contract Builder</h1>
      <p>Select a template and merge your variables.</p>
      <div style={{display:'flex', gap:16}}>
        <div style={{flex:1}}>
          <label>Template</label>
          <select value={selected} onChange={e=>setSelected(e.target.value)} style={{width:'100%', padding:8}}>
            <option value="">-- choose --</option>
            {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
          <div style={{marginTop:12}}>
            <label>CompanyName</label>
            <input value={vars.CompanyName||''} onChange={e=>setVars({...vars, CompanyName:e.target.value})} style={{width:'100%', padding:8}}/>
            <label>EffectiveDate</label>
            <input value={vars.EffectiveDate||''} onChange={e=>setVars({...vars, EffectiveDate:e.target.value})} style={{width:'100%', padding:8}}/>
            <label>Counterparty</label>
            <input value={vars.Counterparty||''} onChange={e=>setVars({...vars, Counterparty:e.target.value})} style={{width:'100%', padding:8}}/>
          </div>
          <button onClick={merge} style={{marginTop:12, padding:'10px 14px'}}>Merge</button>
        </div>
        <div style={{flex:1, background:'#121620', border:'1px solid #23283b', borderRadius:12, padding:12, whiteSpace:'pre-wrap'}}>
          {merged || 'Merged document will appear here.'}
        </div>
      </div>
    </div>
  )
}
