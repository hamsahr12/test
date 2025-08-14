import React from 'react'
import { getAlternatives } from '@/utils/drugDatabase'
import type { ExtractedDrug } from '@/types/medical'

export default function AlternativeSuggestions({ extracted }:{ extracted: ExtractedDrug[] }){
  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <h3 className="title" style={{fontSize:22, margin:0}}>🔄 Alternatives</h3>
      </div>
      {extracted.length === 0 ? (
        <p className="subtitle">No drugs detected.</p>
      ) : (
        <table>
          <thead><tr><th>Drug</th><th>Suggested Alternatives</th></tr></thead>
          <tbody>
            {extracted.map((d, i) => {
              const alts = getAlternatives(d.drug)
              return (
                <tr key={i}>
                  <td style={{textTransform:'capitalize'}}>{d.drug}</td>
                  <td>{alts.length ? alts.join(', ') : <em style={{color:'#64748B'}}>None listed</em>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
