import type { Drug, Interaction } from '@/types/medical'

export const DRUGS: Drug[] = [
  { name: 'aspirin', common_dose_mg: 100, alternatives: ['acetaminophen'] },
  { name: 'ibuprofen', common_dose_mg: 200, alternatives: ['acetaminophen'] },
  { name: 'warfarin', common_dose_mg: 5, alternatives: [] },
  { name: 'acetaminophen', common_dose_mg: 500, alternatives: [] },
  { name: 'amoxicillin', common_dose_mg: 500, alternatives: ['doxycycline'] },
]

export const INTERACTIONS: Interaction[] = [
  { a: 'aspirin', b: 'ibuprofen', risk: 'High — increased GI bleeding risk', advice: 'Avoid combining; consider acetaminophen for pain.' },
  { a: 'warfarin', b: 'amoxicillin', risk: 'Moderate — dose monitoring required', advice: 'Consult physician; monitor INR.' },
  { a: 'warfarin', b: 'aspirin', risk: 'High — bleeding risk', advice: 'Avoid unless clinically justified; monitor INR closely.' }
]

export const DRUG_SET = new Set(DRUGS.map(d => d.name.toLowerCase()))

export function getAlternatives(name: string): string[] {
  const d = DRUGS.find(x => x.name.toLowerCase() === name.toLowerCase())
  return d?.alternatives ?? []
}
