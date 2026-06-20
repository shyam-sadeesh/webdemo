---
name: design-review
description: Produce a rigorous, opinionated critique of an architecture or design document, channeling Raymond Hettinger's design principles (flat over nested, YAGNI, name things well, common case fast, testability reveals design quality) applied to systems in any language or stack. Use this skill whenever the user wants you to review, critique, assess, or poke holes in an architecture doc, design document, system-design spec, RFC, technical proposal, ADR, or any written description of how a system or module is structured — even when phrased casually ("take a look at this design", "what do you think of this approach", "is this over-engineered?", "poke holes in this") and without the word "review". Outputs a structured review — a status with a defined rubric, what's working, boundary and coupling analysis, a findings table, and a naming and abstraction review.
---

# Design Review

## When to Use

Use when asked to review architecture docs, design documents, or any written specification of system structure. Produces a review using the template below.

This skill is **stack-agnostic**. Most of its lenses — boundaries, coupling, abstraction fitness, naming, flow directness, testability — apply to any design regardless of language. A couple are idiom-specific (idiomatic fit, using the platform toolkit); apply those against whatever language or platform the design actually targets, and judge language-agnostic designs (distributed systems, infrastructure, protocols) against the idioms of *their* domain instead. Don't force a language's conventions onto a design that isn't written in it.

## Philosophy

Channel Raymond Hettinger's recurring themes. These are design instincts, not language trivia — they hold whether the design is in Python, Go, Rust, or a box-and-arrow diagram of services:

- **"There must be a better way"** — Flag problems and articulate what a better design looks like.
- **Common case fast, rare case possible** — Are primary flows clean and direct, or buried under abstractions for edge cases?
- **Flat is better than nested** — Look for unnecessary layers, over-abstracted hierarchies, and dependency graphs that require a map.
- **Name things well** — If a component is hard to explain in one sentence, the abstraction is wrong. Naming fog is a design smell.
- **Separate concerns, not just diagrams** — Are boundaries drawn where change is likely? Or do the pieces all change together?
- **YAGNI** — Call out speculative generality: abstractions, extension points, and config knobs built for futures that haven't arrived.
- **Testability reveals design quality** — If something is hard to test, that's a design problem.
- **Functional core, imperative shell** — Is the decision-making logic pushed into a pure core that's trivial to test, with side effects (I/O, mutation, network) isolated at the edges? When pure logic and side effects are braided together, both testing and reasoning suffer.
- **Use the toolkit** — Flag custom machinery where the language or platform's standard library, idioms, or built-in facilities already provide a solution.

## Procedure

### 1. Inventory & Context

- Read the target architecture or design documents.
- Identify the intended patterns, conventions, and component boundaries.
- Note what language, platform, or domain the design targets — it determines which idiom-specific lenses apply.
- Know the goal of the design before critiquing how it achieves it.

### 2. External Benchmarking (when it earns its place)

The point of this step is to catch the case where the community has already converged on a better pattern than the one the design uses — like reaching for `pkgutil` package-walking when entry points exist, or building a choreography saga without a transactional outbox. That's high-value. Searching for the standard shape of a problem you already know cold (a cache-aside read path, a base62 short code) is just busywork.

So: **benchmark when the design leans on a pattern with established prior art and you're not certain the chosen approach is the idiomatic one.** Use web search to find how the relevant community solves this class of problem and whether the proposal is idiomatic or reinvents a wheel. Skip it for well-trodden shapes where you already know the standard answer — and don't pad the review with a search that taught you nothing.

### 3. The Critique

Evaluate the design against these lenses. Use tables to organize findings. Reach for a Mermaid or ASCII diagram on the one or two highest-impact *structural* findings — the cases where a picture of the layering or the call path lands harder than a table row (e.g. a five-deep hierarchy, a tangled dependency cycle). Don't diagram for its own sake; if a table says it clearly, leave it as a table.

- **Boundary quality** — Are boundaries drawn where change is likely? Do things that change together live together?
- **Coupling & cohesion** — Do components know too much about each other's internals? Are unrelated responsibilities bundled?
- **Abstraction fitness** — Are abstractions earning their complexity? Is there a simpler shape hiding underneath?
- **Naming clarity** — Can every component, boundary, and concept be explained in one sentence?
- **Flow directness** — Do primary flows read top-to-bottom, or zigzag through layers?
- **Idiomatic fit** *(idiom-specific)* — Does the design work *with* the grain of its language, framework, or platform — standard library, built-in protocols, established conventions — rather than reinventing what the platform already provides? Apply against whatever stack the design targets. If the design is language-agnostic, judge it against the idioms of its domain (messaging, storage, distributed coordination) instead.
- **Speculative generality** — Extension points, config knobs, or abstractions built for futures that don't exist?
- **Testability** — Can each component be verified in isolation? Are the seams in the right places? Watch for logic that can only be tested by standing up its side effects — that usually means a functional core is trying to get out, with the side effects wanting to move to the shell.

### 4. Resolve Open Questions

Before writing findings, identify anything that couldn't be determined from the documents alone. Ask the user directly — don't park questions in the review.

### 5. Self-Review

Before delivering findings, check:

- Is every critique explained, not just asserted? "This is wrong" is not a finding. "This couples X to Y because..." is.
- Are you reviewing the design, not the designer? Keep the tone constructive.
- Did you acknowledge what's good? A review that's all critique is incomplete.
- Are the findings architectural? Drop purely presentational findings (diagram style, formatting).
- Did you apply idiom-specific lenses only where they fit, rather than forcing a language's conventions onto a design that doesn't use it?
- Could someone act on this without reading the source documents?

# Review Template

# Review: [Component / Module / Directory Name]

## Status
Pick one, using this rubric:

- **Needs Redesign** — A core structural decision is wrong; fixing it means reshaping the design, not adjusting it. Building it as written would create problems that refactoring later can't cheaply undo.
- **Needs Refactor** — The bones are sound but specific parts need rework before or soon after building. The shape is right; named pieces are not.
- **Sound with Notes** — The design is right-sized and the decisions hold up. Notes are minor or optional improvements, not blockers.
- **Approved** — Ready to build as written. Nothing worth changing first.

## What's Working
Table of components, patterns, or decisions that are well-designed and
should be preserved. Be specific about *why* they work.

## Architectural Assessment

### Boundary & Coupling Analysis
Table showing where coupling is appropriate and where it's problematic.

### Design Findings

All design, architectural, and testability findings in a single table. Tag testability findings with the `testability` lens.

| ID | Finding | Why it matters | Better shape |
|----|---------|---------------|--------------|
| 1 | [what you observed] | [consequence for maintainability, testability, or clarity] | [what a stronger design looks like, in words — not code] |

### Naming & Abstraction Review
Table of components, classes, or functions with naming fog or
abstraction misfit, with suggested clearer names or simpler structures.
