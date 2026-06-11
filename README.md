# webdemo — forkable standalone web demo

A template for building **standalone, no-backend web demos** (HTML/CSS/JS) with a
coding agent. Each demo opens with an **input form**, then walks the viewer through
a **scenario** — showing a flow or workflow without needing a server. Fork it, write
your requirements, and let Claude Code or GitHub Copilot build the demo.

- **Stack:** React + TypeScript + [Vite](https://vitejs.dev), styled with
  [pico.css](https://picocss.com).
- **One demo per branch** — keep each demo in its own fork *or* in a branch off
  `main` (demo branches are never merged back; `main` stays the clean scaffold).
- **Self-verifying:** [Playwright](https://github.com/microsoft/playwright) drives the
  flow and captures screenshots.
- **Codespaces-ready:** a devcontainer sets up everything for both Claude Code and
  GitHub Copilot.

## Quick start

1. **Pick a home for your demo** — either **fork** this repo, or cut a **branch off
   `main`** (`git checkout main && git checkout -b demo/<name>`). Demo branches are
   never merged back, so `main` stays a clean scaffold you can branch again.
2. Open it in **GitHub Codespaces** (Code → Codespaces → Create). The devcontainer
   installs dependencies, the Playwright browser, the Claude Code CLI, and the
   Claude Code + Copilot VS Code extensions automatically.
3. **Write your demo spec** in [`requirements/requirements.md`](requirements/requirements.md)
   and drop any reference images in `requirements/images/`.
4. **Ask your agent** (Claude Code or Copilot) to *"build the demo from requirements/"*.
   It follows [`AGENTS.md`](AGENTS.md).
5. **Preview** with `make dev`, then **self-verify** with `make verify`.

## Commands

All standard commands run through the **Makefile**:

```
make install   # install deps + Playwright Chromium
make dev       # Vite dev server (http://localhost:5173)
make build     # type-check + build to dist/
make preview   # serve the built dist/ (http://localhost:4173)
make verify    # build, run the Playwright flow, save screenshots/
make clean     # remove dist/, screenshots, node_modules
make help      # list targets
```

> Not in Codespaces? Run `make install` once locally (needs Node 20+). Everything
> else is the same.

## How it works

```
requirements/requirements.md   ─►  the coding agent  ─►  src/ (your demo)
       + requirements/images/                              │
                                                           ▼
                              make verify  ─►  Playwright  ─►  screenshots/
                              make build   ─►  dist/  (downloadable, runs anywhere)
```

The viewer experience is always the same shape: a form collects inputs, then the
app switches to a guided walkthrough whose copy is personalized by **light,
in-browser data processing** — no backend.

## Build output

`make build` produces a `dist/` you can host on any static server (or open after
serving):

- `dist/app.js` — **all custom demo code, in a single file**
- `dist/js/` — library code (React, any added libraries)
- `dist/css/` — pico.css (default styling) + your custom styles

## Customizing

- **Styling / theme:** override pico via `src/styles/custom.css` or the
  `data-theme` on `index.html`. See requirements section 5 to retheme or swap
  pico.css entirely.
- **Extra JS libraries:** list them in requirements section 6; the agent installs
  and wires them in.

## Reference demo

This repo ships with a working **Customer Onboarding Journey** demo so you can run
`make dev` / `make verify` immediately and the agent has a concrete pattern to copy.
Replace it with your own — start by rewriting `requirements/requirements.md`.

## Building demos — for agents

See [`AGENTS.md`](AGENTS.md) (canonical), plus the thin pointers
[`CLAUDE.md`](CLAUDE.md) and
[`.github/copilot-instructions.md`](.github/copilot-instructions.md).
