---
name: analyze-task
description: Turns a Memora request/feature into a structured business analysis (goal, flows, data, permissions, risks, open questions). Use when starting a feature or when the user gives a vague task.
---

# Analyze a task

Turn a one-line request ("build sign-in", "add search") into a clear analysis that a non-technical user can read and decide on.

## Principles
- Sources of truth, in order: the user's words > `docs/plan.md` > `design/` > existing code. If they conflict, point it out; do not pick silently.
- Do not guess. If the documents are silent, put it under "Questions to clarify".
- Write the analysis in English for the orchestrator; the orchestrator explains it to the user in plain Vietnamese (skill `explain-simply`).
- Analysis only: no code yet, no task list yet.

## Steps
1. **Restate the request** in one sentence. If it can be read two ways, list both.
2. **Locate it in the plan**: which step of `docs/plan.md` section 6; quote the "✔" criteria verbatim. If it matches no step, say so (it may be outside the plan).
3. **User flow**: main flow (each step the user sees and does), secondary flows, possible errors.
4. **Screens**: which screens from plan section 3 / `design/` are affected; which UI text is needed (both VI and EN).
5. **Data**: what is read/written and where (Firestore `users/{uid}/...`, Cloud Storage), and what is sent to Claude.
6. **Permissions and privacy**: who can do what; any sensitive data; whether new Security Rules are needed.
7. **Cost and limits**: how many AI calls, whether it touches the daily limit, whether it uses storage.
8. **Out of scope**: things that look similar but are not done this time.
9. **Risks** and how to reduce them.
10. **Open questions**: list them, each with a default proposal (for skill `ask-questions` to ask).

## Output template
```
# Analysis: <feature name>
**Goal:** ...
**Plan step:** <number> · **✔ criteria:** ...
## Main flow
1. ...
## Secondary flows and errors
- ...
## Screens · Data · Permissions
- ...
## Out of scope
- ...
## Risks
- ...
## Questions to clarify
1. <question> (proposal: ...)
```
