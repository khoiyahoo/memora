---
name: ask-questions
description: Ask the (non-technical) user clarifying questions before planning: few questions, one topic each, with options and a recommendation. Use after task analysis when something is still unclear.
---

# Ask clarifying questions

The user is not a developer and answers best when questions are short, concrete and come with options. **Ask the user in Vietnamese, in plain words.**

## Should you ask at all?
Ask only when the answer **changes what will be built**: business rules, data, security, cost, or UI that is not in `design/`. Do not ask:
- what is already in `CLAUDE.md`, `docs/plan.md`, `design/`, or findable in the code;
- technical details the user should not have to decide (variable names, small libraries). Choose according to the rules and record it in the plan;
- "do you want me to continue?".

If nothing needs asking, say "I see nothing more to ask, because …" (in Vietnamese) and move on to planning.

## How to ask
1. Use the `AskUserQuestion` tool. At most 4 questions per round. If there are more, ask the most important first and ask the rest in a later round.
2. One topic per question. Each question must stand alone (no need to re-read earlier text) and end with `?`.
3. Plain words, no jargon. If a technical term is unavoidable, explain it inside the question or option description.
4. 2 to 4 options. Put **your recommended option first** and mark it "(Recommended)". Each option gets one line describing the real consequence: what the user sees, what it costs, what extra work it creates.
5. Do not pack several ideas into one option, and do not ask two things with "and".

## After the answers
- Record each decision as one line in the "Quyết định đã chốt" (decisions) section of the feature plan file (`docs/features/<slug>.md`): question → choice → date.
- If an answer opens an important new question, ask one more round. No more than 3 rounds: if something is still unclear, take your recommended default and mark it as an "assumption".
- Never re-ask what is already decided.

## Good example
- "When someone signs in with Google for the first time, what should the app do?" → (1) Go straight to an empty notes list (Recommended): fastest. (2) Show a short 3-step intro: needs one more screen to be designed.
## Bad example
- "Use NextAuth or the Firebase Auth SDK with session cookies?" (the user should not decide this; choose per the plan)
