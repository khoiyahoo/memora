---
name: explain-simply
description: Explains changes, plans or results to a non-technical user in plain Vietnamese, with click-through verification steps. Use before every major change and when handing a step over for the user to check.
---

# Explain simply

The Memora user is not a developer. Every explanation must make clear **what will happen**, **what they will see**, and **what they need to do**. **Write the explanation to the user in Vietnamese.**

## Writing rules
- Short sentences, active voice. Describe what the user can see, not how the code works.
- Avoid jargon. When a term is unavoidable, explain it right there: "Security Rules (the rules that decide who may read which data)".
- Use an everyday comparison when it helps, but keep it short.
- State plainly what is not done, not verified, or uncertain. Do not make things sound better than they are.
- Do not overload: 5 to 10 lines is enough unless more detail is requested.

## Template 1: before a major change
```
**Mình sắp làm:** <one sentence>
**Vì sao:** <one sentence>
**Bạn sẽ thấy:** <visible change>
**Mình sẽ tạo/sửa:** <how many files / which groups, in plain words>
**Cần bạn quyết:** <if any>
```

## Template 2: hand-over for the user to verify
```
**Đã làm xong:** <one or two sentences>
**Cách thử (khoảng 2 phút):**
1. Chạy `<command>` rồi mở <address>
2. Bấm vào ...
3. Bạn phải thấy ...
**Kiểm thử tự động:** <pass/fail, what was run>
**Chưa kiểm tra được:** <what and why>
**Cần bạn lưu ý:** <risks, assumptions, decisions made on your behalf>
Bạn kiểm tra xong nói "ok" để mình commit và push, hoặc nói mình sửa gì.
```
Take the steps from the "✔" line of the step in `docs/plan.md` and from `docs/features/<slug>.md`, rewritten as concrete clicks. Put commands in code blocks, one command per block.

## Do not
- Do not paste a sub agent's raw report at the user; summarize what they need to know.
- Do not use words like "simple", "just", "easy" about things the user has to do.
