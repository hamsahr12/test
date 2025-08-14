import React, { useMemo } from 'react'
import { INTERACTIONS } from '@/utils/drugDatabase'
import type { ExtractedDrug } from '@/types/medical'

export default function InteractionAlerts({ extracted }: { extracted: ExtractedDrug[] }){
  const pairs = useMemo(() => {
    const names = Array.from(new Set(extracted.map(e => e.drug.toLowerCase())))
    const found: {pair:[string,string], risk:string, advice:string}[] = []
    for(let i=0;i<names.length;i++){
      for(let j=i+1;j<names.length;j++){
        const a = names[i], b = names[j]
        const match = INTERACTIONS.find(x => (x.a===a && x.b===b) || (x.a===b && x.b===a))
        if(match){
          found.push({pair:[a,b], risk: match.risk, advice: match.advice})
        }
      }
    }
    return found
  }, [extracted])

  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <h3 className="title" style={{fontSize:22, margin:0}}>⚠️ Interactions</h3>
        <span className={`badge ${pairs.length ? 'danger':'ok'}`}>{pairs.length ? `${pairs.length} risk(s)`:'No significant interactions'}</span>
      </div>
      {pairs.length === 0 ? (
        <p className="subtitle">No flagged drug–drug interactions in the current dataset.</p>
      ) : (
        <div style={{display:'grid', gap:12}}>
          {pairs.map((p, idx) => (
            <div key={idx} className="card" style={{border:'1px solid #fecaca', background:'#fff1f2'}}>
              <div className="row" style={{justifyContent:'space-between'}}>
                <strong style={{textTransform:'capitalize'}}>{p.pair[0]} + {p.pair[1]}</strong>
                <span className="badge danger">{p.risk}</span>
              </div>
              <div style={{marginTop:6}}><em>Advice:</em> {p.advice}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
