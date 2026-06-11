import { useState } from 'react'
import { InputForm } from './demo/InputForm'
import { ScenarioView } from './demo/ScenarioView'
import type { DemoInputs } from './types'

// Every demo follows the same shape: an input form collects a few values,
// then the view switches to a guided, no-backend walkthrough of a scenario.
export function App() {
  const [inputs, setInputs] = useState<DemoInputs | null>(null)

  return (
    <main className="container">
      <header>
        <hgroup>
          <h1>Customer Onboarding Journey</h1>
          <p>A no-backend walkthrough demo. Reference example — replace with your own.</p>
        </hgroup>
      </header>

      {inputs === null ? (
        <InputForm onSubmit={setInputs} />
      ) : (
        <ScenarioView inputs={inputs} onRestart={() => setInputs(null)} />
      )}
    </main>
  )
}
