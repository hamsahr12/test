export type Drug = {
  name: string
  common_dose_mg: number
  alternatives: string[]
}

export type Interaction = {
  a: string
  b: string
  risk: string
  advice: string
}

export type ExtractedDrug = {
  drug: string
  dose?: string | null
  raw_text_snippet: string
}
