// Self-verification: build is served via `vite preview`, then Playwright walks
// the form -> scenario flow and saves screenshots to screenshots/ for the agent
// to review against requirements/requirements.md.
//
// Run with: make verify   (or: npm run verify)
//
// EDIT the `flow()` function whenever you change the demo's inputs or steps.

import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const PORT = 4173
const BASE = `http://localhost:${PORT}`
const OUT = 'screenshots'

/** Drive the demo. Keep field labels / button names in sync with src/. */
async function flow(page) {
  await page.goto(BASE)
  await page.screenshot({ path: `${OUT}/01-input-form.png`, fullPage: true })

  await page.getByLabel('Company name').fill('Acme Robotics')
  await page.getByLabel('Industry').selectOption('manufacturing')
  await page.getByLabel('Team size').fill('250')
  await page.getByLabel('Primary goal').fill('Reduce onboarding time')
  await page.getByRole('button', { name: /start demo/i }).click()

  await page.getByRole('heading', { level: 2 }).waitFor()

  let step = 1
  // Screenshot the current step, then advance while a Next button exists.
  for (;;) {
    await page.screenshot({
      path: `${OUT}/${String(step + 1).padStart(2, '0')}-scenario-step-${step}.png`,
      fullPage: true,
    })
    const next = page.getByRole('button', { name: /^next$/i })
    if (!(await next.isVisible().catch(() => false)) || step >= 20) break
    await next.click()
    step += 1
  }

  console.log(`Captured ${step + 1} screenshots in ${OUT}/`)
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // server not up yet
    }
    await sleep(500)
  }
  throw new Error(`Preview server did not respond at ${url} within ${timeoutMs}ms`)
}

async function main() {
  await mkdir(OUT, { recursive: true })
  // detached: true puts vite (and the npx wrapper) in their own process group so
  // the finally block can kill the WHOLE group. Killing server.pid alone would
  // only reap the npx wrapper and orphan the real vite child — leaving port 4173
  // occupied and, under a pipe, holding stdout open so `make verify` never exits.
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT)], {
    stdio: 'inherit',
    detached: true,
  })

  let failed = false
  try {
    await waitForServer(BASE)
    const browser = await chromium.launch()
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
    const page = await context.newPage()
    await flow(page)
    await browser.close()
  } catch (err) {
    failed = true
    console.error(err)
  } finally {
    // Negative PID targets the process group, killing vite + its npx wrapper.
    try {
      process.kill(-server.pid, 'SIGTERM')
    } catch {
      server.kill('SIGTERM')
    }
  }
  process.exit(failed ? 1 : 0)
}

main()
