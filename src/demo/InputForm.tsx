import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { DemoInputs } from '../types'

const INDUSTRIES = [
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'finance', label: 'Financial Services' },
  { value: 'retail', label: 'Retail' },
] as const

// The starting form. Keep labels stable — scripts/verify.mjs locates fields by label.
export function InputForm({ onSubmit }: { onSubmit: (inputs: DemoInputs) => void }) {
  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState<string>(INDUSTRIES[0].value)
  const [teamSize, setTeamSize] = useState(50)
  const [primaryGoal, setPrimaryGoal] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit({
      companyName: companyName.trim() || 'Your Company',
      industry,
      teamSize,
      primaryGoal: primaryGoal.trim() || 'Get started faster',
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Company name
        <input
          value={companyName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setCompanyName(e.target.value)}
          placeholder="Acme Robotics"
          required
        />
      </label>

      <label>
        Industry
        <select
          value={industry}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => setIndustry(e.target.value)}
        >
          {INDUSTRIES.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Team size
        <input
          type="number"
          min={1}
          value={teamSize}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setTeamSize(Number(e.target.value))}
        />
      </label>

      <label>
        Primary goal
        <input
          value={primaryGoal}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setPrimaryGoal(e.target.value)}
          placeholder="Reduce onboarding time"
        />
      </label>

      <button type="submit">Start demo</button>
    </form>
  )
}
