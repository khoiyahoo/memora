---
name: make-plan
description: Plans a Memora feature and breaks it into small, individually verifiable tasks, written to docs/features/<slug>.md. Use after analysis and clarification are done.
---

# Plan and break down tasks

## Required inputs
The analysis (skill `analyze-task`), the codebase report (`codebase-analyst`), and the decisions already made (skill `ask-questions`).

## Task breakdown principles
- Each task is small enough for one pass and **verifiable on its own** (it has a "✔" line). Good: "Create `normalizeText` that strips Vietnamese accents + test". Bad: "Build search".
- Order by dependency: types/locale → pure logic → server/API → UI → wiring → final tests.
- Each task states: **files to change**, **files to create** (with the reason nothing existing can be reused, and which part of the folder structure in `.claude/rules/code-conventions.md` it fits), **UI text to add** (locale keys), **tests to write**.
- No task for anything out of scope. Put extras under "Later" and tell the user.
- Tasks touching security, Security Rules, AI cost or user data are tagged `[careful]` so the reviewer looks closer.
- Usually 3 to 8 tasks. More than that: consider splitting into two features.

## Write to `docs/features/<slug>.md`
`<slug>` is a short kebab-case name that matches the description part of the branch name. **Write the file in Vietnamese** (the user reads it); keep code identifiers, paths and commands in English.

```
# <Feature name>
Bước trong plan: <n> · Nhánh: <type>/<slug> · Ngày: <YYYY-MM-DD>

## Mục tiêu
One or two sentences, plain words.

## Tiêu chí hoàn thành (✔)
- the ✔ lines from docs/plan.md, plus extras if needed

## Quyết định đã chốt
- <question> → <choice> (mark "giả định" if not confirmed)

## Ảnh hưởng
- Sửa: ...
- Tạo mới: ... (reason)
- Dùng lại: ...

## Các task
- [ ] 1. <what> — file: ... — ✔ <how to verify> — test: ...
- [ ] 2. ...

## Chữ giao diện mới
| key | Tiếng Việt | English |

## Để sau (không làm lần này)
- ...

## Rủi ro
- ...
```

## Presenting to the user
Summarize in plain Vietnamese (skill `explain-simply`): what will be built, in what order, roughly how many tasks, which files are new, and what they will need to check. Then **wait for the user's approval** before coding. If they change the plan, update the plan file and ask again.
