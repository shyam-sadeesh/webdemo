# Agent guide — building the demo

This repo is a **forkable, no-backend web demo** scaffold. A coding agent (Claude
Code or GitHub Copilot) reads `requirements/requirements.md` plus images in
`requirements/images/` and builds the demo.

**One demo per branch.** A demo lives in its own place — either:

- **a fork** (one fork holds one demo), or
- **a branch off `main`** (one branch holds one demo).

Branch-per-demo lets a single repo hold many demos side by side. These demo
branches are **never merged back into `main`** — `main` stays the clean scaffold.
To start a demo branch, cut it from `main` (`git checkout main && git checkout -b
demo/<name>`), write `requirements/requirements.md`, and build there. Keep `main`
free of demo-specific code so every new branch starts from the same scaffold.

## The pattern every demo follows

1. **Input form** collects a few values (see requirements section 2).
2. On submit, the view switches to a **guided walkthrough** of a scenario
   (requirements section 3), personalized via **light, in-browser data processing**
   (no backend, no network calls).

The shipped reference demo (Customer Onboarding Journey) is a working example of
this pattern — read `src/` to see the shape, then replace it.

## Stack (defaults)

- **React + TypeScript**, bundled by **Vite**.
- **pico.css** for default styling (classless). Override via `src/styles/custom.css`
  or swap entirely per requirements section 5.
- Extra libraries come from requirements section 6 — `npm install` them and wire in.

## Repo layout

```
index.html              App shell + <html data-theme> + <title>
src/main.tsx            Entry; imports pico.css + custom.css
src/App.tsx             Form <-> walkthrough switch
src/demo/               The demo: InputForm, ScenarioView, scenario.ts (logic)
src/styles/custom.css   Custom styling / theme overrides
src/types.ts            Input + step types
scripts/verify.mjs      Playwright flow -> screenshots/
vite.config.ts          Split build (dist/) for dev/preview/verify
vite.config.standalone.ts  Inlined single-file build (dist-standalone/)
requirements/           requirements.md (spec) + images/
```

## Commands (use the Makefile)

| Command        | What it does                                              |
| -------------- | -------------------------------------------------------- |
| `make install` | npm install + Playwright Chromium                        |
| `make dev`     | Vite dev server on :5173                                 |
| `make build`   | Type-check + build the self-contained demo to `dist-standalone/` |
| `make verify`  | Split-build to `dist/`, run the Playwright flow, save screenshots |
| `make preview` | Serve the split build (`dist/`) on :4173                 |

Any `make` target auto-runs `npm install` first when `node_modules/` is missing
(e.g. right after `make clean`).

## Build outputs (do not break)

There are **two** builds:

**1. Standalone distributable — `make build`.** Emits a single
`dist-standalone/index.html` with all JS + CSS **inlined** (no ES modules, no external
requests), via `vite.config.standalone.ts` (the `vite-plugin-singlefile` plugin). It
runs by **double-clicking** the file — no server — so it opens directly on Windows.
This is the shippable artifact.

**2. Split dev/preview build — `vite.config.ts`, used by `make dev`/`preview`/`verify`.**
Emits:

- `dist/app.js` — **all custom demo code in a single file**
- `dist/js/` — library code (React, added libraries)
- `dist/css/` — pico.css (default styling) + custom styles

Keep custom code out of `node_modules` so it stays in `app.js`. The two configs
share `src/`, so anything that works in the split build also inlines cleanly into the
standalone.

## How to build a demo from requirements

1. Read `requirements/requirements.md` and everything in `requirements/images/`.
2. Update `index.html` title + theme, `src/types.ts`, `src/demo/InputForm.tsx`,
   `src/demo/scenario.ts`, and `src/demo/ScenarioView.tsx` to match the spec.
3. Apply styling overrides (section 5) and install added libraries (section 6).
4. **Update `scripts/verify.mjs`** so its `flow()` matches the new fields/steps —
   it locates form fields by their **label text**, so keep labels in sync.
5. Run `make verify` and review `screenshots/` against the spec.
6. Self-check every box in requirements section 8 before declaring done.

## Constraints

- No backend, no server calls — everything runs client-side.
- Keep the form-first → walkthrough structure.
- Keep field **labels** stable with the verify script.
