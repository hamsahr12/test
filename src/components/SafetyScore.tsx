import React, { useMemo } from 'react'
import type { ExtractedDrug } from '@/types/medical'
import { INTERACTIONS } from '@/utils/drugDatabase'

function computeScore(extracted: ExtractedDrug[]): {score:number, label:string} {
  // Naive scoring: start at 100, subtract 40 per interaction, subtract 10 per missing dose
  let score = 100
  const names = Array.from(new Set(extracted.map(e => e.drug.toLowerCase())))
  for(let i=0;i<names.length;i++){
    for(let j=i+1;j<names.length;j++){
      const a = names[i], b = names[j]
      const match = INTERACTIONS.find(x => (x.a===a && x.b===b) || (x.a===b && x.b===a))
      if(match) score -= 40
    }
  }
  for(const e of extracted){
    if(!e.dose) score -= 10
  }
  if(score < 0) score = 0

  let label = 'Good'
  if(score < 80) label = 'Caution'
  if(score < 60) label = 'Risky'
  if(score < 40) label = 'Critical'
  return {score, label}
}

export default function SafetyScore({ extracted }:{ extracted: ExtractedDrug[] }){
  const {score, label} = useMemo(()=>computeScore(extracted), [extracted])
  const className = label==='Good' ? 'ok' : (label==='Caution' ? 'warn' : 'danger')
  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <h3 className="title" style={{fontSize:22, margin:0}}>🛡 Safety Score</h3>
        <span className={`badge ${className}`}>{label}</span>
      </div>
      <div style={{fontSize:36, fontWeight:800}}>{score}/100</div>
      <p className="subtitle">Higher is safer. Score penalizes interactions and missing doses.</p>
    </div>
  )
}
