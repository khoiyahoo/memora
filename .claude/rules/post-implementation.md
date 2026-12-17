# After implementing a feature: review and test

Applies every time you finish implementing a feature or a bug fix, whether or not `/feature-workflow` was used. Do not report the work as done, commit, or hand it to the user until both steps below have run.

## Required steps, in this order
1. **Run the `code-reviewer` sub agent** on the changes (this branch against `main`, including uncommitted files). Pass the path of the feature plan (`docs/features/<slug>.md`) if one exists.
   - Fix every MUST FIX item. Fix SHOULD FIX items if cheap; otherwise list them in the hand-over. If you disagree with an item, write down why.
   - After fixing MUST FIX items, run `code-reviewer` again on the fixed parts. At most 2 rounds; if issues remain, stop and tell the user.
2. **Run the `tester` sub agent** only after the review is clean: lint, typecheck, existing tests, new tests for the new logic, and a manual click-through checklist.
   - If a test fails because the code is wrong, fix the code and run `tester` again. At most 3 rounds; if still red, stop and tell the user exactly what fails.
   - Never delete, skip or loosen a test to make it pass.

If you change code after the tester has run (for example to fix a failure), run `tester` again before finishing. A review fix that touches logic means running `tester` again too.

## What to tell the user
In Vietnamese, plain words (skill `explain-simply`): that the review and the tests were run, what they found, what was fixed, what could not be verified (for example needs a real phone or the real Claude API), and the click-through steps for them to try. Never say "reviewed" or "tests pass" for something that was not actually run.

## When this can be skipped
Only for changes that cannot affect behavior: documentation-only edits, comments, typo fixes in text, or edits inside `.claude/`. Say in one line that you skipped it and why. If unsure whether a change can affect behavior, run both.
