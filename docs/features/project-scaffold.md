# Khung dự án, ngôn ngữ VI/EN và deploy Vercel
Bước trong plan: 1 · Nhánh: feat/project-scaffold · Ngày: 2026-12-17

## Mục tiêu
Dựng khung app Next.js có một trang tạm (tên Memora, một dòng giới thiệu, nút VI/EN ở góc phải), đúng màu và font của bản thiết kế, rồi đưa lên Vercel. Chưa có đăng nhập, database hay ghi chú.

## Tiêu chí hoàn thành (✔)
- Mở link Vercel thấy trang bằng tiếng Việt; bấm EN thì chữ đổi sang tiếng Anh, bấm VI đổi lại.
- Tải lại trang vẫn giữ ngôn ngữ đã chọn.
- Chạy được trên máy: `pnpm dev`, lint, typecheck và test đều sạch.

## Quyết định đã chốt
- Công cụ cài thư viện → **pnpm**
- Công cụ test → **Vitest**
- Cách viết giao diện → **Tailwind CSS** (màu và cỡ chữ vẫn khai báo một chỗ trong `globals.css`)
- Nhớ ngôn ngữ → **localStorage** (xem mục Rủi ro về việc chữ có thể nháy)
- Next.js App Router, TypeScript `strict`, mã nguồn trong `src/` → giả định, theo đúng cây thư mục trong rule
- Font Be Vietnam Pro nạp sẵn bằng `next/font` (có bộ chữ tiếng Việt) → giả định
- Không có chế độ tối; máy tính chỉ là cột giữa rộng tối đa 520px → giả định, theo thiết kế
- Trang tạm đặt ở `src/app/(app)/page.tsx`, sẽ được thay bằng màn Ghi chú ở bước 4 → giả định
- Vercel: bạn tự tạo dự án và nối kho GitHub trong trang web Vercel (mình không đăng nhập thay bạn được); Vercel không cần biến môi trường ở bước này → giả định
- Node: dùng bản 22 hoặc 24 (máy đã có qua nvm)

## Thư viện mới cần bạn đồng ý
Mình sẽ cài các thư viện sau (đây là "thư viện mới" theo quy tắc dự án, nên cần bạn duyệt plan này):
- `next`, `react`, `react-dom`, `typescript`: nền của app.
- `eslint`, `eslint-config-next`: kiểm tra lỗi code.
- `tailwindcss`, `@tailwindcss/postcss`: viết giao diện.
- `vitest`, `jsdom`, `@testing-library/react`, `@vitejs/plugin-react`: chạy test, gồm cả test cho nút đổi ngôn ngữ (`@vitejs/plugin-react` giúp test đọc được file giao diện).
- `@types/node`, `@types/react`, `@types/react-dom`: bộ mô tả kiểu cho TypeScript (không chạy trong app).
- Ghi chú: ESLint dùng bản 9 và TypeScript bản 6 vì bản mới hơn chưa khớp với plugin kiểm tra code.

## Ảnh hưởng
- Sửa: `.claude/rules/code-conventions.md` (bỏ chữ "assumed" ở các mục đã chốt, ghi rõ pnpm, Tailwind, Vitest, localStorage). Cuối bước, sau khi bạn ok.
- Tạo mới (chưa có code nên không có gì để dùng lại):
  - `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `vitest.config.mts`: cấu hình khung dự án.
  - `src/app/layout.tsx`, `src/app/globals.css`: khung chung, font, màu.
  - `src/app/(app)/page.tsx`: trang tạm.
  - `src/locales/vi.ts`, `src/locales/en.ts`: toàn bộ chữ giao diện.
  - `src/lib/i18n/`: nạp ngôn ngữ, nhớ lựa chọn, hook `use-language`.
  - `src/components/ui/language-toggle.tsx`: nút VI/EN (dùng ở mọi màn hình sau này).
- Dùng lại: màu, cỡ chữ từ `design/README.md`; câu chữ có sẵn trong `design/Main.dc.html` (hàm `dict()`), đổi tên khoá theo kiểu `màn.phần-tử`.

## Các task
- [x] 1. Dựng khung Next.js + TypeScript strict + ESLint + Vitest bằng tay (không dùng bộ mẫu để khỏi sinh file thừa), cài thư viện bằng pnpm, ghi `engines` Node trong `package.json` — file: các file cấu hình ở trên — ✔ `pnpm lint`, `pnpm typecheck`, `pnpm test` chạy được (chưa có test cũng không báo lỗi cấu hình) — test: không
- [x] 2. File ngôn ngữ `vi.ts` và `en.ts`, kiểu TypeScript buộc hai file phải có cùng khoá — file: `src/locales/vi.ts`, `src/locales/en.ts` — ✔ thiếu một khoá ở file English thì typecheck báo lỗi — test: kiểm tra hai file có cùng bộ khoá
- [x] 3. Logic ngôn ngữ: ngôn ngữ mặc định là tiếng Việt, đọc/ghi lựa chọn vào localStorage (giá trị lạ thì quay về tiếng Việt), hàm lấy chữ theo khoá, cập nhật `<html lang>` — file: `src/lib/i18n/` (provider và `use-language`) — ✔ test chạy xanh — test: đọc giá trị hợp lệ/không hợp lệ, đổi ngôn ngữ thì chữ đổi
- [x] 4. Giao diện chung: màu, cỡ chữ, font Be Vietnam Pro trong `globals.css` (Tailwind), khung layout cột giữa tối đa 520px — file: `src/app/globals.css`, `src/app/layout.tsx` — ✔ trang có nền `#F6F8F7`, chữ đúng font — test: không
- [x] 5. Nút VI/EN (cao tối thiểu 44px, có `aria-label`) và trang tạm — file: `src/components/ui/language-toggle.tsx`, `src/app/(app)/page.tsx` — ✔ `pnpm dev` mở thấy trang, bấm EN/VI chữ đổi, tải lại vẫn giữ — test: bấm nút thì chữ đổi
- [x] 6. Chạy `pnpm build` thử như khi lên Vercel, rồi cập nhật rule `code-conventions.md` — file: `.claude/rules/code-conventions.md` — ✔ build xanh, rule không còn chữ "assumed" ở các mục đã chốt — test: không

Sau khi mình đẩy nhánh lên GitHub và bạn đồng ý, bạn tạo dự án trên Vercel (hướng dẫn từng bước sẽ có ở bàn giao).

## Chữ giao diện mới
| key | Tiếng Việt | English |
|---|---|---|
| `common.appName` | Memora | Memora |
| `home.tagline` | Sổ ghi chú thông minh của bạn | Your smart notebook |
| `home.placeholder` | Trang tạm của bước 1. Danh sách ghi chú sẽ có ở các bước sau. | Temporary page for step 1. The notes list comes in later steps. |
| `language.switch` | Đổi ngôn ngữ | Change language |

(Nhãn "VI" và "EN" trên nút là tên ngôn ngữ viết tắt, giống nhau ở cả hai bản, nên không dịch.)

## Để sau (không làm lần này)
- Menu dưới đáy, màn Đăng nhập, Firebase, ghi chú thật (bước 2 trở đi).
- Màu nhãn nguồn (Zalo, Facebook...) và nhãn Ý chính/Thông tin: thêm vào `globals.css` khi có màn dùng đến.
- Lưu ngôn ngữ vào tài khoản người dùng (khi có đăng nhập).
- Chế độ tối.

## Rủi ro
- localStorage chỉ đọc được ở trình duyệt, nên khi tải lại trang bằng tiếng Anh, chữ tiếng Việt có thể hiện nháy một chút rồi mới đổi. Nếu thấy khó chịu thì đổi sang cookie ở một bước sau (sửa nhỏ, không đổi cách dùng).
- Máy mặc định không có Node trong lệnh; mình sẽ chạy lệnh với Node 24 từ nvm. Lên Vercel thì chọn Node 22 hoặc mới hơn.
- Font phải có bộ chữ tiếng Việt (`vietnamese`), nếu thiếu thì dấu sẽ hiện bằng font khác.
- Dễ bị cám dỗ thêm màn Đăng nhập hay menu đáy cho "đẹp"; những thứ đó nằm ngoài bước này.
