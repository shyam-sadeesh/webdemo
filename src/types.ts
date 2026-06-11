// Shared types for the demo. Replace these to match your own inputs/scenario.

export interface DemoInputs {
  companyName: string
  industry: string
  teamSize: number
  primaryGoal: string
}

export interface ScenarioStep {
  title: string
  /** Plain-text body lines; rendered as paragraphs. */
  body: string[]
}
