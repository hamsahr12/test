import { DRUG_SET } from './drugDatabase'
import type { ExtractedDrug } from '@/types/medical'

// Very simple NLP simulation: finds known drug names and doses like '100mg', '5 mg', '1g'
export function extractFromText(text: string): ExtractedDrug[] {
  const lower = text.toLowerCase()
  const tokens = Array.from(DRUG_SET)
  const results: ExtractedDrug[] = []

  tokens.forEach(name => {
    let idx = lower.indexOf(name)
    while (idx !== -1) {
      const snippet = lower.slice(Math.max(0, idx - 10), idx + 80)
      const doseMatch = snippet.match(/(\d+(?:\.\d+)?)\s?(mg|g|ml|mcg)/i)
      const dose = doseMatch ? `${doseMatch[1]}${doseMatch[2]}`.toLowerCase() : null
      results.push({
        drug: name,
        dose,
        raw_text_snippet: snippet.trim()
      })
      idx = lower.indexOf(name, idx + name.length)
    }
  })

  // Deduplicate by drug+dose+snippet
  const unique = new Map<string, ExtractedDrug>()
  for (const r of results) {
    unique.set(`${r.drug}|${r.dose}|${r.raw_text_snippet}`, r)
  }
  return Array.from(unique.values())
}
