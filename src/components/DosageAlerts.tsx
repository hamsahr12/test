import React from 'react'
import type { ExtractedDrug } from '@/types/medical'

function ageHint(age:number){
  if(age < 12) return 'Pediatric: consider ~50% adult dose or consult pediatrician.'
  if(age > 65) return 'Elderly: consider ~25% lower dose and monitor.'
  return 'Adult standard dose.'
}

export default function DosageAlerts({ extracted, age }:{ extracted: ExtractedDrug[], age: number }){
  const hint = ageHint(age)
  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <h3 className="title" style={{fontSize:22, margin:0}}>💊 Age-based Dosage Hints</h3>
        <span className="badge ok">{age} years</span>
      </div>
      {extracted.length === 0 ? (
        <p className="subtitle">No drugs detected.</p>
      ) : (
        <table>
          <thead><tr><th>Drug</th><th>Detected Dose</th><th>Guidance</th></tr></thead>
          <tbody>
            {extracted.map((d, i) => (
              <tr key={i}>
                <td style={{textTransform:'capitalize'}}>{d.drug}</td>
                <td>{d.dose ?? <em style={{color:'#64748B'}}>—</em>}</td>
                <td>{hint}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
