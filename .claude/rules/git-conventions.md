# Git conventions: branches, commits, pull requests

## Important: only touch Memora
Git on this machine may be rooted in the parent folder `Khoi`, which holds many other untracked projects.
- Always `git add` specific Memora paths (for example `git add src docs .claude`). **Never** use `git add -A`, `git add .` or `git commit -a`.
- Before every commit run `git status --short` and check that only Memora files are staged.
- If you see unexpected files, `.env*`, a service account JSON, `node_modules` or `.next`: stop, do not stage them, and tell the user.

## Branch names
Format: `<type>/<short-description>`, lowercase ASCII, words joined by hyphens, at most ~40 characters.

| Type | Use for | Example |
|---|---|---|
| `feat` | a new feature | `feat/google-signin` |
| `fix` | a bug fix | `fix/search-accents` |
| `refactor` | restructuring without behavior change | `refactor/note-card` |
| `docs` | documentation only | `docs/update-plan` |
| `test` | tests only | `test/search-normalize` |
| `chore` | config, tooling | `chore/eslint-setup` |

- One branch does one thing (usually one step of `docs/plan.md`).
- Branch from the latest `main`. **Never commit directly to `main`** (or `master`).
- Delete the branch after it is merged.

## Commit messages
Conventional Commits: `<type>(<scope>): <short description in English>`

- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `style` (formatting only).
- Scope, pick one: `auth`, `notes`, `add`, `review`, `search`, `ai`, `db`, `i18n`, `ui`, `settings`, `config`, `docs`, `plan`.
- Description: imperative mood, lowercase start, no trailing period, under ~70 characters, says **what** changed, not which file.
- Body (optional): blank line, then **why**. Do not repeat the diff.
- Good:
  - `feat(auth): add Google sign-in`
  - `fix(search): match notes when typed without accents`
  - `chore(config): add eslint and prettier`
- Bad: `update`, `fix bug`, `many changes`, `wip`.
- One commit does one thing and the build/tests still pass. Over ~300 changed lines: consider splitting.
- No `--no-verify`. No `--amend` or `rebase` on commits that are already pushed. No `push --force`.

## Pull requests
- **Title** is the main commit message of the branch: `feat(auth): add Google sign-in`.
- One PR = one small step of `docs/plan.md`, small enough to read in ~10 minutes.
- **Body** follows this template (English):

```
## Summary
One or two sentences: what can the user do now.

## Changes
- main changes as bullets

## How to verify
- click-through steps, taken from the "✔" line of the step in docs/plan.md
- expected result

## Screenshots
(only if the UI changed)

## Notes / risks
- what is not done, what could not be verified, decisions someone should review
```
- Never put keys, passwords, real project ids or personal data in a PR description.
- Push only your own branch, never straight to `main`. Open the PR only when the user agrees.
