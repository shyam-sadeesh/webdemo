---
name: document-cleanup
description: Tighten a document and strip AI writing tells ("slop"), editing the file in place. Use this skill whenever the user wants a document cleaned up, tightened, de-slopped, or edited for concision and clarity — including READMEs, architecture docs, design docs, specs, blog posts, and any markdown or prose file. Trigger it when the user says a draft "reads like AI," "sounds robotic / generic," "is too wordy," "needs editing," or asks you to "clean up," "tighten," "polish," or "review" a document. Also use it proactively before presenting a long written document to the user for review, so they receive a tight draft rather than a bloated one.
---

# Document Cleanup

Take a bloated or AI-flavored document and return a tight, human-sounding version of the same document — same meaning, same structure, fewer words, no slop. Edit the file in place; do not produce a separate summary of changes.

## Procedure

1. **Read the entire document first.** Understand its scope, audience, and structure before changing a single word. Editing mid-document without the full picture produces inconsistent terminology and broken cross-references.
2. **Load the tells catalogue.** Read `references/ai-writing-tells.md`. It lists the specific AI patterns to hunt for, why each appears, and what they look like. Keep it in mind for the whole pass.
3. **Edit in one pass**, top to bottom, applying every rule below at once rather than doing repeated single-purpose sweeps.
4. **Edit in place.** Overwrite the original with the cleaned version. The deliverable is the cleaned document itself — not a changelog, diff, or summary of what you changed. (If the source file is read-only, write the cleaned version to the outputs directory under the same filename. If the document was pasted into the conversation rather than supplied as a file, return the cleaned version inline.)
5. **Only cut, consolidate, and clarify.** Do not add new claims, sections, examples, or facts. If something is unclear or seems wrong, leave the meaning intact and flag it to the user separately — don't invent a fix.
6. **Preserve technical accuracy, meaning, and structure.** Keep headings, lists, and code blocks unless merging or dropping them removes real duplication. The reader should get the same information, faster.

## General editing rules

Apply these alongside the AI-tells removal:

- **Cut what doesn't earn its place.** Delete filler ("it is important to note that," "in order to," "please be aware," "due to the fact that"). Prefer the short word ("because," not "due to the fact that"; "to," not "in order to").
- **Remove duplication.** State each fact, concept, or instruction once, in the place it belongs. Cut restatements, and merge sections that cover the same ground.
- **Make guidance direct.** Where the intent is prescriptive, replace hedges ("you may want to," "consider," "it might be a good idea to") with imperatives ("do X," "use Y," "avoid Z").
- **Prefer active voice and one idea per paragraph.** Use imperative verbs for instructions.
- **Be specific.** Replace vague verbs like "handle" or "deal with" with what actually happens. Use consistent terminology throughout, and expand an acronym on first use.
- **Bold sparingly.** Reserve it for genuinely critical terms or actions, not as a default for every list item or key phrase.
- **Keep concrete examples.** Abstract guidance needs a worked example, an edge case, or a before/after to land. Don't delete these to save words.
- **Aim for a reader who is competent but new to the topic.** They should be able to follow it without already knowing the answer.

## Removing AI tells

The full catalogue is in `references/ai-writing-tells.md` — consult it for the complete set and examples. The patterns that show up most and do the most damage:

- **Negative parallelism** — "It's not X, it's Y." The single most common tell. Rewrite as a plain statement.
- **Rhetorical-question-and-answer** — "The result? Devastating." Just state the result.
- **Manufactured fragments** — short standalone sentences or verbless gerund lists ("Shipping faster. Moving quicker.") used for drama. Fold them back into real sentences.
- **Em-dash overuse** — if a piece has many em-dash asides, most can become commas, periods, or parentheses.
- **Filler transitions** — "It's worth noting," "Here's the thing," "Let's break this down," "Importantly." Delete or replace with a real connective.
- **Inflated diction** — "serves as / stands as" for "is"; "leverage," "utilize," "delve," "robust," "tapestry," "landscape." Swap in the plain word.
- **Bold-first bullets** and **unicode decoration** (smart quotes, arrow glyphs) — strip them; use straight quotes and plain punctuation.
- **Signposted conclusions** and **fractal summaries** — "In conclusion," "as we've seen." Cut the scaffolding; let the content end where it ends.
- **Stakes inflation, vague attributions, invented concept labels** — tone the claims down to what's actually supported.

The goal is not to mechanically purge every flagged word — it is to make the text read like a sharp human wrote it. A single em dash or one tricolon is fine; the tell is the *pattern* and the *volume*.

## Example

**Before:**
> It's worth noting that caching isn't just an optimization — it's the backbone of the entire system. The result? Dramatically faster responses. By leveraging a robust caching layer, we can quietly transform the user experience, contributing to higher engagement across the board.

**After:**
> Caching is central to the system, not just an optimization: it makes responses dramatically faster. A caching layer improves the user experience and tends to raise engagement.

The cleaned version keeps every real claim (caching is central, it speeds responses, it helps engagement) and drops the slop (negative parallelism, the rhetorical question, "leveraging," "robust," "quietly," the "-ing" superficial-analysis tail).
