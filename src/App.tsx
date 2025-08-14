import React, { useState } from 'react'
import PrescriptionInput from './components/PrescriptionInput'
import DrugExtraction from './components/DrugExtraction'
import InteractionAlerts from './components/InteractionAlerts'
import DosageAlerts from './components/DosageAlerts'
import AlternativeSuggestions from './components/AlternativeSuggestions'
import SafetyScore from './components/SafetyScore'
import { extractFromText } from './utils/nlpSimulator'
import type { ExtractedDrug } from './types/medical'

export default function App(){
  const [text, setText] = useState('aspirin 100mg\nibuprofen 200mg')
  const [age, setAge] = useState(30)
  const [loading, setLoading] = useState(false)
  const [extracted, setExtracted] = useState<ExtractedDrug[]>([])

  const onAnalyze = () => {
    setLoading(true)
    setTimeout(() => { // simulate processing latency
      const res = extractFromText(text)
      setExtracted(res)
      setLoading(false)
      // Scroll to results
      setTimeout(() => window.scrollTo({top: 1000, behavior: 'smooth'}), 10)
    }, 400)
  }

  return (
    <div className="container">
      <div className="grid">
        <div className="grid" style={{gap:16}}>
          <PrescriptionInput text={text} setText={setText} age={age} setAge={setAge} onAnalyze={onAnalyze} loading={loading} />
          <DrugExtraction extracted={extracted} />
          <InteractionAlerts extracted={extracted} />
          <DosageAlerts extracted={extracted} age={age} />
        </div>
        <div className="grid" style={{gap:16}}>
          <SafetyScore extracted={extracted} />
          <AlternativeSuggestions extracted={extracted} />
          <div className="card">
            <h3 className="title" style={{fontSize:22, margin:0}}>ℹ️ Notes</h3>
            <p className="subtitle">This is an MVP demo. Not for clinical use. Always consult qualified clinicians and official drug references.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
