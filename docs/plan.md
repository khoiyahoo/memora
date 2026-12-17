# Kế hoạch app Memora

> Cập nhật 17/12/2026: đổi hướng từ "danh sách việc cần làm" sang **sổ ghi chú thông minh** (giống notepad). Bản thiết kế mới ở `design/`.
> Cập nhật 17/12/2026: đổi database và đăng nhập từ Supabase sang **Firebase** (Firestore + Authentication + Cloud Storage). Vercel và Claude API giữ nguyên.

## 1. Bối cảnh
Thông tin hữu ích gặp khi lướt web, Zalo, Facebook, email, nghe điện thoại nằm rải rác, hay quên và khó tìm lại.
Memora là nơi lưu những thông tin đó: bạn dán nội dung vào → AI đọc, tóm tắt ý chính, gắn loại và thẻ → bạn xem lại, sửa, bấm duyệt → mới lưu thành một ghi chú. Sau đó tìm lại bằng ô tìm kiếm (hỏi bằng lời thường) và bấm vào ghi chú để xem chi tiết.

## 2. Đã chốt qua phỏng vấn
- Người dùng: chỉ mình bạn (bản đầu). Điện thoại là chính, máy tính phụ.
- Cách nhập: dán chữ, tải ảnh (ảnh chụp màn hình), dán link, tải PDF/Word. Có nút "Chia sẻ" từ điện thoại vào app. Video chỉ lưu link.
- AI rút ra cho mỗi ghi chú: tiêu đề, tóm tắt, các ý chính, thông tin kèm theo (người, ngày, link, số điện thoại nếu có), phân loại, thẻ (tag).
- Phân loại: 6 loại có sẵn (Công việc, Học tập, Tài chính, Sức khoẻ, Mua sắm, Ăn uống & Du lịch); AI chọn sẵn, bạn đổi được. Thẻ (tag) AI gắn tự do, bạn sửa được.
- Duyệt: mỗi mục là một thẻ có Duyệt / Sửa / Bỏ; một nút "Lưu ghi chú".
- Tìm kiếm: gõ bằng lời thường → AI trả lời ngắn kèm nguồn + danh sách ghi chú liên quan.
- Đăng nhập: Google + email/mật khẩu.
- Riêng tư: ghi rõ trong app nội dung được gửi cho Claude; có nút xoá từng ghi chú và xoá hết.
- Thêm: xuất dữ liệu (JSON/Markdown). Giao diện tiếng Việt, nút đổi sang tiếng Anh.
- **Đã bỏ khỏi bản đầu** (so với kế hoạch cũ): màn "Hôm nay", việc cần làm có hạn, email nhắc mỗi sáng, ngày diễn ra cuộc trò chuyện. Ngày/người/link nếu có chỉ là dòng "thông tin" trong ghi chú.
- Để sau: nhắc lại ghi chú quan trọng, ôn lại cuối tuần, xuất lịch .ics, chat nhiều lượt với kho ghi chú, push notification, nhiều người/nhóm, che số điện thoại trước khi gửi AI, ghim ghi chú, sửa ghi chú sau khi lưu.

## 3. Các màn hình
1. **Đăng nhập** (Google / email + mật khẩu).
2. **Ghi chú** (màn chính): danh sách ghi chú mới nhất trước, ô tìm kiếm ở trên, hàng lọc theo loại (có số lượng). Mỗi ghi chú hiện nguồn (Zalo, Facebook, Web, Email, Video, Dán tay), ngày lưu, tiêu đề, 2 dòng tóm tắt, loại và thẻ.
3. **Chi tiết ghi chú**: tiêu đề, nguồn, ngày, loại, thẻ, Tóm tắt, Ý chính, Thông tin khác, nút "Xem nội dung gốc", nút xoá (có hỏi lại).
4. **Thêm ghi chú**: ô dán nội dung, ô link nguồn (không bắt buộc). Sau này thêm tải ảnh/file và nhận từ nút Chia sẻ.
5. **Duyệt**: các thẻ AI đề xuất (Tiêu đề, Tóm tắt, Ý chính, Thông tin, Thẻ), mỗi thẻ có Duyệt / Sửa / Bỏ; chọn lại phân loại; "Lưu ghi chú".
6. **Tìm kiếm**: gõ câu hỏi → câu trả lời ngắn của AI kèm nguồn bấm được + danh sách ghi chú liên quan; có gợi ý để thử.
7. **Cài đặt** (chưa thiết kế): ngôn ngữ, xuất dữ liệu, xoá hết dữ liệu, ghi chú riêng tư.

Menu dưới đáy: Ghi chú · Thêm · Tìm.

## 4. Dữ liệu cần lưu (Firebase: Firestore + Cloud Storage)
Firestore lưu dữ liệu thành các "tài liệu" nằm trong "bộ sưu tập" (không có bảng nối như database kiểu cũ). Mọi thứ của một người nằm dưới `users/{uid}` (uid là mã người dùng do Firebase Authentication cấp):
- `users/{uid}`: ngôn ngữ.
- `users/{uid}/notes/{noteId}`: tiêu đề, tóm tắt, loại nguồn (zalo/fb/web/mail/video/paste/ảnh/tài liệu), link nguồn, nội dung gốc, phân loại (1 trong 6 khoá), ngày tạo. Ngay trong cùng tài liệu có thêm: danh sách ý chính, danh sách thông tin (người, ngày, link, số điện thoại… dạng chữ tự do), danh sách thẻ (tag), danh sách tệp đính kèm (đường dẫn Cloud Storage, loại file, dung lượng) và `searchText` (toàn bộ chữ của ghi chú đã bỏ dấu, viết thường, dùng để tìm kiếm).
- 6 loại phân loại là danh sách cố định trong code (tên tiếng Việt/Anh nằm ở file ngôn ngữ), không lưu thành bộ sưu tập riêng.
- `users/{uid}/usage/{ngày}`: số lần gọi AI trong ngày (để giới hạn chi phí).
- Cloud Storage: file ảnh/PDF/Word nằm ở `users/{uid}/...`.
- Trạng thái "nháp" chỉ tồn tại ở màn Duyệt (chưa lưu vào database cho đến khi bấm Lưu).
- Tìm kiếm: Firestore không tự tìm theo chữ. Vì chỉ một người dùng với vài trăm ghi chú, server lấy ~200 ghi chú gần nhất, lọc theo `searchText` (đã bỏ dấu tiếng Việt), đưa ~20 ghi chú khớp nhất cho Claude đọc và trả lời kèm nguồn. Không cần embedding ở bản đầu. Nếu sau này có hàng nghìn ghi chú thì thêm dịch vụ tìm kiếm riêng.

## 5. Ai được làm gì
- Chỉ có một vai trò: chủ tài khoản. Chỉ thấy/sửa/xoá dữ liệu của chính mình.
- Bảo vệ bằng Security Rules của Firebase: chỉ cho đọc/ghi dữ liệu dưới `users/{uid}` khi uid trùng người đang đăng nhập; Cloud Storage cũng có rules theo thư mục riêng từng người. Mặc định chặn hết, chỉ mở đúng những gì cần.
- Khoá Claude API và service key chỉ nằm ở server (biến môi trường Vercel), không bao giờ ở trình duyệt.
- Giới hạn số lần gọi AI mỗi ngày để tránh tốn tiền.
- Nút xoá hết dữ liệu xoá cả file trong Storage.

## 6. Thứ tự làm (mỗi bước kiểm tra được)
1. Khung dự án: Next.js + giao diện tiếng Việt/Anh (nút đổi), deploy lên Vercel. ✔ Mở link Vercel thấy trang, bấm đổi ngôn ngữ chữ đổi theo.
2. Đăng nhập: Firebase Authentication (Google + email/mật khẩu); tạo dự án Firebase; server (Next.js) xác minh người dùng qua phiên đăng nhập (session cookie). ✔ Đăng nhập/đăng xuất được; chưa đăng nhập bị chuyển về trang Đăng nhập.
3. Cơ sở dữ liệu + Security Rules: tạo cấu trúc Firestore, viết quy tắc riêng tư và thử bằng Firebase Emulator (chạy thử trên máy, không đụng dữ liệu thật). ✔ Tạo 2 tài khoản thử, tài khoản này không thấy dữ liệu của tài khoản kia.
4. Danh sách ghi chú + chi tiết + thêm ghi chú bằng tay (chưa AI): dán chữ → lưu → thấy trong danh sách → bấm vào xem chi tiết → xoá được; lọc theo loại. ✔ Lưu rồi tải lại trang vẫn còn.
5. AI tóm tắt chữ dán: gọi Claude trên server, trả JSON (tiêu đề, tóm tắt, ý chính, thông tin, loại, thẻ), hiện màn Duyệt, "Lưu ghi chú". ✔ Dán một bài viết mẫu → ra đúng tiêu đề, tóm tắt, ý chính; bỏ một thẻ thì mục đó không được lưu; đổi loại được.
6. Tìm kiếm bằng ngôn ngữ tự nhiên: ô tìm kiếm + câu trả lời ngắn kèm nguồn. ✔ Hỏi "quán cà phê yên tĩnh ở quận 3" → ra câu trả lời đúng, bấm nguồn mở được ghi chú.
7. Ảnh, PDF/Word, link: tải file lên Storage; Claude đọc ảnh/PDF; link thì lấy tiêu đề + nội dung trang; trang chặn (như Facebook) thì báo và cho dán chữ thay thế. Video chỉ lưu link. ✔ Tải ảnh chụp Zalo → ra thẻ duyệt; dán link bài báo → có tóm tắt.
8. Chia sẻ từ điện thoại (PWA + share target). ✔ Từ Chrome/Zalo bấm Chia sẻ → Memora mở sẵn màn Thêm ghi chú.
9. Hoàn thiện: Cài đặt, xuất JSON/Markdown, xoá hết dữ liệu, giới hạn AI mỗi ngày, xử lý lỗi (AI lỗi, mạng yếu), thử trên điện thoại thật. ✔ Xuất file mở được; xoá hết thì dữ liệu và file mất sạch.

## 7. Rủi ro / ghi chú
- Facebook, một số trang chặn đọc nội dung → có đường lui là dán chữ.
- AI có thể tóm tắt sai hoặc bỏ sót → màn Duyệt cho sửa từng mục, luôn giữ nội dung gốc để xem lại.
- Firebase có gói miễn phí (Spark) nhưng Cloud Storage cho dự án mới có thể bắt buộc nâng lên gói Blaze (trả theo mức dùng, cần thẻ thanh toán, vẫn có hạn mức miễn phí). Kiểm tra chính sách hiện hành trước khi làm bước 2; nếu dùng Blaze thì đặt cảnh báo ngân sách ngay. Nếu không muốn dùng thẻ thì bước 7 chỉ xử lý chữ và link, hoãn tải ảnh/file.
- Khoá quản trị Firebase (service account) cực kỳ nhạy cảm, chỉ để ở biến môi trường trên Vercel. Cấu hình web của Firebase (apiKey…) thì không phải bí mật nhưng vẫn để trong biến môi trường, không viết cứng vào code.
- Xoá hết dữ liệu trên Firestore phải xoá cả các tài liệu con (làm ở server bằng Admin SDK) và cả thư mục file trong Cloud Storage.
- Firestore chỉ lọc được theo những cách đã tính trước (ví dụ theo loại + ngày tạo); khi thêm kiểu lọc mới có thể phải tạo chỉ mục (index).
- Tên model Claude kiểm tra lại lúc code (đề xuất Sonnet cho tóm tắt, Haiku cho trả lời tìm kiếm).

## 8. Kiểm tra tổng thể sau cùng
Chạy cả luồng trên điện thoại: Chia sẻ một bài viết → Duyệt → Lưu → thấy trong danh sách → hỏi tìm lại → mở chi tiết → xuất dữ liệu → xoá hết.
