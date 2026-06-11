import { useState } from 'react'
import type { DemoInputs } from '../types'
import { buildScenario } from './scenario'

// The walkthrough: steps the viewer advances through with Previous / Next.
export function ScenarioView({
  inputs,
  onRestart,
}: {
  inputs: DemoInputs
  onRestart: () => void
}) {
  const steps = buildScenario(inputs)
  const [index, setIndex] = useState(0)
  const step = steps[index]
  const isLast = index === steps.length - 1

  return (
    <article>
      <progress value={index + 1} max={steps.length} />
      <small>
        Step {index + 1} of {steps.length}
      </small>

      <h2>{step.title}</h2>
      {step.body.map((line, i) => (
        <p key={i}>{line}</p>
      ))}

      <footer className="grid">
        <button
          className="secondary"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
        >
          Previous
        </button>
        {isLast ? (
          <button onClick={onRestart}>Restart</button>
        ) : (
          <button onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}>
            Next
          </button>
        )}
      </footer>
    </article>
  )
}
