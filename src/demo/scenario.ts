import type { DemoInputs, ScenarioStep } from '../types'

const INDUSTRY_LABELS: Record<string, string> = {
  manufacturing: 'manufacturing',
  healthcare: 'healthcare',
  finance: 'financial services',
  retail: 'retail',
}

// Light, in-browser "data processing": derive a personalized walkthrough from
// the form inputs. No backend — just plain functions over the input values.
export function buildScenario(inputs: DemoInputs): ScenarioStep[] {
  const { companyName, industry, teamSize, primaryGoal } = inputs
  const sector = INDUSTRY_LABELS[industry] ?? industry
  const seats = Math.max(1, Math.round(teamSize))
  const rollout = seats > 100 ? 'phased, team-by-team rollout' : 'single-wave rollout'
  const weeks = seats > 100 ? 6 : 2

  return [
    {
      title: `Welcome, ${companyName}`,
      body: [
        `We've tailored this onboarding walkthrough for a ${sector} organization.`,
        `Goal on record: "${primaryGoal}".`,
      ],
    },
    {
      title: 'Step 1 — Provision workspace',
      body: [
        `We create a workspace for ${companyName} and reserve ${seats} seats.`,
        `Based on your size, we recommend a ${rollout}.`,
      ],
    },
    {
      title: 'Step 2 — Invite the team',
      body: [
        `Admins invite users in batches. With ${seats} seats, expect setup to take ~${weeks} weeks.`,
        `Each invitee lands on a role-specific getting-started checklist.`,
      ],
    },
    {
      title: 'Step 3 — First value milestone',
      body: [
        `Within the first week, teams complete a guided task aligned to "${primaryGoal}".`,
        `Progress is tracked on a shared dashboard so leadership sees adoption early.`,
      ],
    },
    {
      title: 'You’re all set',
      body: [
        `${companyName} now has a repeatable onboarding motion for ${sector}.`,
        `Restart to try different inputs and see how the walkthrough adapts.`,
      ],
    },
  ]
}
