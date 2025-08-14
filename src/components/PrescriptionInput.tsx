import React from 'react'

type Props = {
  text: string
  setText: (v: string) => void
  age: number
  setAge: (n: number) => void
  onAnalyze: () => void
  loading?: boolean
}

export default function PrescriptionInput({ text, setText, age, setAge, onAnalyze, loading }: Props){
  return (
    <div className="card">
      <h2 className="title">AI Medical Prescription Verification</h2>
      <p className="subtitle">Enter the prescription text and patient age. The system will extract drugs, check interactions, validate dosages, and suggest safer alternatives.</p>
      <div className="grid" style={{gridTemplateColumns:'1fr 320px'}}>
        <div>
          <label style={{display:'block', fontWeight:600, marginBottom:8}}>Prescription text</label>
          <textarea
            placeholder="e.g., aspirin 100mg daily, ibuprofen 200mg prn, warfarin 5mg at night"
            value={text}
            onChange={e => setText(e.target.value)}
          />
        </div>
        <div>
          <label style={{display:'block', fontWeight:600, marginBottom:8}}>Patient Age</label>
          <input type="number" value={age} min={0} max={120} onChange={e => setAge(parseInt(e.target.value||'0',10))} />
          <div style={{height:12}}/>
          <button className="btn" onClick={onAnalyze} disabled={loading || text.trim().length===0}>
            {loading ? 'Analyzing…' : 'Analyze Prescription'}
          </button>
          <div style={{fontSize:12, color:'#64748B', marginTop:8}}>
            Try: <code>aspirin 100mg\nibuprofen 200mg</code> or <code>warfarin 5mg + aspirin 100mg</code>
          </div>
        </div>
      </div>
    </div>
  )
}
