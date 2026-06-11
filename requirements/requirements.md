# Demo Requirements

> This file is the single source of truth the coding agent uses to build the demo.
> Fill in every section, drop supporting images in `requirements/images/`, then ask
> your agent (Claude Code or GitHub Copilot) to "build the demo from requirements/".
>
> The example values below describe the shipped reference demo. **Replace them.**

---

## 1. Demo overview

- **Title:** Customer Onboarding Journey
- **One-line description:** A guided, no-backend walkthrough of how a new customer is onboarded.
- **Audience:** Sales engineers presenting to prospective customers.
- **Scenario goal:** Show the end-to-end onboarding flow, personalized to the viewer's inputs.

## 2. Input form

The demo opens with a form. List every field. Keep labels stable — the Playwright
verification script (`scripts/verify.mjs`) locates fields by these labels.

| Label         | Type     | Options / range                              | Default              | Required |
| ------------- | -------- | -------------------------------------------- | -------------------- | -------- |
| Company name  | text     | —                                            | (empty)              | yes      |
| Industry      | select   | Manufacturing, Healthcare, Finance, Retail   | Manufacturing        | yes      |
| Team size     | number   | 1+                                           | 50                   | no       |
| Primary goal  | text     | —                                            | Reduce onboarding... | no       |

## 3. Scenario walkthrough

Describe the ordered steps the viewer is walked through after submitting the form,
and how the inputs personalize each step (this is the "light data processing").

1. **Welcome** — greet by company name; restate their industry and goal.
2. **Provision workspace** — reserve seats = team size; recommend phased rollout if size > 100.
3. **Invite the team** — estimate setup time from team size.
4. **First value milestone** — tie the first task to their primary goal.
5. **Wrap-up** — summarize; allow restart with new inputs.

## 4. Data processing notes

- All processing is in-browser, no network calls.
- Derived values: rollout strategy and setup duration from `teamSize`; copy interpolated from inputs.

## 5. Styling overrides (optional)

Default styling is **pico.css**. Override here; leave blank to keep defaults.

- **Theme:** `light` | `dark` | `auto`  → set on `<html data-theme="...">` in `index.html`.
- **Primary color:** e.g. `#2563eb` → set `--pico-primary` in `src/styles/custom.css`.
- **Replace pico.css entirely?** no — if yes, name the framework and the agent will swap the import in `src/main.tsx`.
- **Other style notes:** _none_

## 6. Additional JavaScript libraries (optional)

Default stack is **React + TypeScript + Vite**. Add libraries here and the agent
will `npm install` them and wire them in. Library code is bundled into `dist/js/`.

| Library | npm package | Why it's needed |
| ------- | ----------- | --------------- |
| _none_  |             |                 |

## 7. Assets

Reference any images placed in `requirements/images/` and where they should appear.

- _none yet — add files to `requirements/images/` and list them here._

## 8. Acceptance checklist

The demo is done when:

- [ ] The form renders with all fields above and validates required inputs.
- [ ] Submitting transitions to the walkthrough; inputs visibly personalize the steps.
- [ ] Previous/Next navigation works; the final step offers Restart.
- [ ] `make verify` runs clean and screenshots in `screenshots/` match this spec.
