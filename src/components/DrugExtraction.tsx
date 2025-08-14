import React from 'react'
import type { ExtractedDrug } from '@/types/medical'

export default function DrugExtraction({ extracted }: { extracted: ExtractedDrug[] }){
  return (
    <div className="card">
      <div className="row" style={{justifyContent:'space-between'}}>
        <h3 className="title" style={{fontSize:22, margin:0}}>📋 Extracted Drugs</h3>
        <span className="badge ok">{extracted.length} found</span>
      </div>
      {extracted.length === 0 ? (
        <p className="subtitle">No drugs detected.</p>
      ) : (
        <div style={{overflowX:'auto'}}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Drug</th>
                <th>Dose</th>
                <th>Raw Text Snippet</th>
              </tr>
            </thead>
            <tbody>
              {extracted.map((d, i) => (
                <tr key={i}>
                  <td>{i+1}</td>
                  <td style={{textTransform:'capitalize'}}>{d.drug}</td>
                  <td>{d.dose ?? <em style={{color:'#64748B'}}>—</em>}</td>
                  <td><code>{d.raw_text_snippet}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
