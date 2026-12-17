---
description: Build a Memora feature end to end: analyze, clarify, plan, code, review, test, commit, push
argument-hint: <feature description, e.g. "implement signin">
---

Feature to build: **$ARGUMENTS**

You are running the Memora feature workflow. Go through the phases below in order; do not skip ahead. You are the orchestrator: delegate analysis, review and testing to sub agents, and write the code yourself.

**Language:** talk to the user in Vietnamese, in plain words (skill `explain-simply`). Code, comments, branch names, commit messages and PR text are in English.

Read and follow: `CLAUDE.md`, `.claude/rules/code-conventions.md`, `.claude/rules/git-conventions.md`, `.claude/rules/post-implementation.md` (Phases 5 and 6 below are that rule), `docs/plan.md`, `design/README.md`.

## Mandatory STOP points (wait for the user before continuing)
- Phase 2: after asking the clarifying questions.
- Phase 3: after presenting the plan, wait for approval.
- Phase 7: after the hand-over, wait for the user to check and say "ok" before pushing.

## Phase 0: Prepare
1. If `$ARGUMENTS` is empty: ask the user which feature to build, then stop.
2. Run `git rev-parse --show-toplevel`, `git status --short`, `git branch --show-current`, `git log --oneline -3`, `git remote -v`.
   - If the git root is NOT the Memora folder (git lives in a parent folder with other projects): tell the user, and from now on `git add` only specific Memora paths (see git-conventions). Suggest a separate Memora repo, but do not run `git init` yourself.
   - If there are no commits yet or no `main` branch: tell the user and ask how to handle it before creating a feature branch (for example create the first commit, rename the branch). Do not do it on your own.
   - If the working tree has unrelated uncommitted changes: report them and ask (leave them, or commit separately). Never delete, `reset` or `stash` without asking.
3. Find which step of `docs/plan.md` section 6 the feature belongs to. If it belongs to no step, or jumps ahead of an unfinished step: say so and ask first (CLAUDE.md: follow the order, do not build later steps early).

## Phase 1: Analyze (in parallel)
Call these two sub agents **at the same time**, giving each the feature description and its plan step:
- `spec-analyst`: business analysis (follows skill `analyze-task`).
- `codebase-analyst`: what in the code is affected and what can be reused.

Read both reports and verify the important claims yourself (open the files they cite). If they contradict each other, note it and ask. Give the user a short summary: what the feature is, what it touches, what can be reused.

## Phase 2: Clarify (skill `ask-questions`)
Merge the "Questions to clarify" from both reports, drop any already answered by the documents or code, and ask the user with `AskUserQuestion` following skill `ask-questions`. **STOP and wait for answers.** If nothing needs asking, say why and continue.

## Phase 3: Plan and break down tasks (skill `make-plan`)
1. Create `docs/features/<slug>.md` using the template in skill `make-plan` (expected branch name per `git-conventions.md`).
2. Present the plan with skill `explain-simply` (template 1): what, in what order, which new files, what the user should watch for.
3. **STOP and wait for approval.** If the user changes their mind, update the plan file and ask again. Do not touch code before approval.

## Phase 4: Code
1. Create the branch per `git-conventions.md` from `main` (or from the branch the user named in Phase 0). Never work on `main`.
2. Do the tasks in `docs/features/<slug>.md` one by one:
   - Follow `code-conventions.md`: search for existing code before creating new, no extra pages/components/files, all UI text through the locale files (both `vi` and `en`), no unapproved libraries.
   - Stay inside the task's scope. If you notice other work worth doing, add it to "Để sau" in the plan file; do not do it.
   - After each task run lint and typecheck if the project has them, and tick `[x]` in the plan file.
   - Never print or write keys/passwords; never dump `.env*` to the screen.
3. If you need a new library, a data-structure change, a Security Rules change, or anything outside the plan: stop, explain in plain Vietnamese, and ask.

## Phase 5: Review
1. Call the `code-reviewer` sub agent: review this branch's changes against `main`, and pass the path of the plan file.
2. Fix every **MUST FIX**. Consider **SHOULD FIX** (fix if cheap, otherwise list it in the hand-over). If you disagree with an item, write down why.
3. After fixing MUST FIX items, call `code-reviewer` again on the fixed parts. At most 2 rounds; if issues remain, stop and tell the user.

## Phase 6: Test
1. Call the `tester` sub agent: run lint, typecheck and tests, write tests for the new logic, and prepare the manual click-through steps.
2. If tests fail because the code is wrong, fix the code and call `tester` again. At most 3 rounds; if still red, stop and tell the user exactly what fails.
3. Never ignore a red test, and never delete or loosen a test to make it pass.

## Phase 7: Hand over and wait for the user's check
1. Run `git status --short` and `git diff --stat`; confirm only Memora files and only the intended scope.
2. Hand over with skill `explain-simply` (template 2): what was done, click-through steps, real test results, what could not be verified, review items left unfixed.
3. **STOP and wait** for the user to check. If they ask for changes, go back to Phase 4 (only the parts that need changing, then review and test those again).

## Phase 8: Commit and push (only after the user says "ok")
1. Split into small commits, one thing each, per `git-conventions.md` (`type(scope): English description`). Stage specific paths; check `git status --short` before committing; never include `.env*`, key files, `node_modules`, `.next`.
2. Push: check `git remote -v`.
   - Remote exists: `git push -u origin <branch-name>`. Never push to `main`/`master`, never `--force`.
   - No remote: stop, explain, and tell the user how to add one (that part is theirs to do).
3. Prepare the PR title and body per `git-conventions.md` and show them to the user. Create the PR (`gh pr create`) only if the user agrees.
4. Update `docs/plan.md`: mark the step done (add "✅ xong <date>" next to the step) and commit it separately as `docs(plan): mark step <n> as done`.

## Phase 9: Wrap up
Report briefly, in Vietnamese: which branch, which commits, whether it was pushed, the PR link if any, the "Để sau" items left, and the next step in the plan. Do not start the next step unless asked.

## Always
- Follow the rules in `CLAUDE.md`, especially: no secrets in code or logs; AI only proposes and nothing is saved before the user approves; one small step at a time.
- If a situation is not covered by this workflow or you are unsure: ask the user, do not guess.
