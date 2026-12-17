# Memora: quy tắc dự án

Memora là **sổ ghi chú thông minh** (giống notepad), KHÔNG phải app danh sách việc cần làm. Dùng để lưu thông tin hữu ích gặp khi lướt web, Zalo, Facebook, email…

Luồng chính: người dùng dán nội dung (chữ, link, ảnh, file) vào mục Thêm → AI tóm tắt ý chính, gắn loại và thẻ → người dùng duyệt (Duyệt / Sửa / Bỏ) rồi mới lưu thành ghi chú → tìm lại bằng ô tìm kiếm (hỏi bằng lời thường) → bấm vào ghi chú để xem chi tiết.

Công nghệ: Next.js, Firebase (Firestore làm database, Authentication để đăng nhập, Cloud Storage cho file), Vercel, Claude API. Chỉ một người dùng ở bản đầu, điện thoại là chính.

Tài liệu cần đọc:
- `docs/plan.md`: kế hoạch (màn hình, dữ liệu, quyền, các bước làm). Là nguồn chính, đã bỏ phần việc-cần-làm / màn Hôm nay / email nhắc việc.
- `design/README.md` và `design/Main.dc.html`: bản thiết kế giao diện. Khi làm màn hình nào, dựng theo bản thiết kế đó. Chưa thiết kế: Cài đặt, tải ảnh/file, sửa ghi chú, trạng thái lỗi. Làm đến đó thì hỏi người dùng trước.

## Quy trình và quy chuẩn (thư mục `.claude/`)
- Lệnh `/feature-workflow <mô tả tính năng>` (ví dụ `/feature-workflow implement signin`) chạy trọn quy trình: phân tích → hỏi làm rõ → lập plan → code → review → test → bàn giao → commit và push. Có 3 điểm dừng chờ người dùng (sau câu hỏi, sau plan, sau bàn giao).
- Rules (tự nạp mỗi phiên): `.claude/rules/code-conventions.md` (cấu trúc thư mục, không tạo thừa, đặt tên, i18n), `.claude/rules/git-conventions.md` (tên nhánh, commit, tiêu đề PR) và `.claude/rules/post-implementation.md` (làm xong tính năng hoặc sửa lỗi thì bắt buộc chạy `code-reviewer` rồi `tester` trước khi báo xong).
- Sub agents: `spec-analyst`, `codebase-analyst`, `code-reviewer`, `tester`.
- Skills: `analyze-task`, `ask-questions`, `make-plan`, `explain-simply`.
- Plan của từng tính năng nằm ở `docs/features/<slug>.md`.
- Git: chỉ `git add` theo đường dẫn cụ thể của Memora, không bao giờ `git add -A` hay `git add .`; không push lên `main`/`master`, không `--force`.

## Quy tắc

1. **Ngôn ngữ giao diện**
   - Giao diện mặc định là tiếng Việt, luôn có nút chuyển sang tiếng Anh.
   - Mọi chữ hiển thị trên giao diện phải nằm trong file ngôn ngữ (một file cho tiếng Việt, một file cho tiếng Anh). Không viết chữ thẳng vào code giao diện.
   - Thêm chữ mới thì thêm vào cả hai file ngôn ngữ.
   - Nội dung của người dùng (tiêu đề, tóm tắt, thẻ ghi chú) giữ nguyên, không dịch khi đổi ngôn ngữ. Chỉ chữ giao diện (nút, nhãn, tên loại, tên nguồn) mới đổi.

2. **Giải thích bằng lời đơn giản**
   - Trước mỗi thay đổi lớn (thêm màn hình, đổi cấu trúc dữ liệu, thêm thư viện, thay đổi cách đăng nhập hay phân quyền), giải thích cho người dùng bằng lời đơn giản, tránh thuật ngữ.
   - Người dùng không phải lập trình viên. Nếu phải dùng từ kỹ thuật, giải thích ngay bên cạnh.

3. **Bí mật (key, mật khẩu)**
   - Không bao giờ ghi key, token hay mật khẩu vào code, file `plan`, hay commit.
   - Chỉ để trong biến môi trường (`.env.local` khi chạy máy, Vercel khi đưa lên mạng). `.env*` phải nằm trong `.gitignore`.
   - Không in key ra màn hình, terminal hay log. Khi cần nhắc đến, chỉ nói tên biến.
   - Khoá Claude API và khoá quản trị Firebase (service account, file JSON) chỉ dùng ở server, không bao giờ đưa xuống trình duyệt, không commit file JSON đó.

4. **Làm từng bước nhỏ**
   - Làm theo đúng thứ tự các bước trong `docs/plan.md`.
   - Làm xong một bước thì dừng lại: nói bước đó đã làm gì, hướng dẫn người dùng cách kiểm tra (theo mục ✔ của bước), rồi chờ người dùng xác nhận mới sang bước tiếp theo.
   - Không làm trước bước sau, không thêm tính năng ngoài plan khi chưa hỏi.

5. **Riêng tư và AI**
   - Nội dung người dùng dán có thể riêng tư (chat, số điện thoại). Chỉ gửi cho Claude khi người dùng bấm "Nhờ AI tóm tắt"; app luôn ghi rõ điều này.
   - AI chỉ đề xuất. Không lưu gì vào database cho đến khi người dùng duyệt và bấm "Lưu ghi chú".
   - Mọi dữ liệu nằm dưới `users/{uid}` và được bảo vệ bằng Security Rules của Firebase (mặc định chặn hết, chỉ mở đúng cần). Mỗi lần sửa rules phải thử bằng Firebase Emulator. Luôn có cách xoá từng ghi chú và xoá hết (kể cả file trong Cloud Storage).
   - Giới hạn số lần gọi AI mỗi ngày.

6. **Cách giao tiếp**
   - Trả lời người dùng bằng tiếng Việt.
   - Khi sửa thiết kế trên Claude (artifact), cũng lưu bản mới vào `design/` để hai nơi khớp nhau.
