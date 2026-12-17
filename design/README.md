# Thiết kế giao diện Memora

Memora là **sổ ghi chú thông minh**: lưu thông tin hay gặp trên web, Zalo, Facebook…; AI tóm tắt và phân loại; tìm lại và xem chi tiết. Không phải danh sách việc cần làm.

Bản thiết kế bấm thử, làm bằng công cụ Design của Claude.
- Xem trực tuyến: https://claude.ai/artifact/JEapEEogukHuTgGSXVeiBj
- File nguồn: [Main.dc.html](Main.dc.html). Đây là định dạng của công cụ thiết kế, KHÔNG phải code để chạy trong app. Dùng nó làm bản vẽ để đọc: bố cục, màu, chữ, luồng bấm.
- Khi làm app thật (Next.js), dựng lại theo bản vẽ này. Chữ giao diện nằm trong hàm `dict()` của file nguồn (tiếng Việt và tiếng Anh), có thể chép sang file ngôn ngữ (xem [CLAUDE.md](../CLAUDE.md)).

## Phong cách
- Gọn, sáng, chữ dễ đọc cho người không rành công nghệ. Thiết kế cho điện thoại trước (khung 390px); ra máy tính thì căn giữa, rộng tối đa 520px.
- Font: Be Vietnam Pro (400/500/600/700). Chữ thường 17px, tiêu đề 28–30px, chữ phụ 15px (không nhỏ hơn).
- Nút và vùng bấm cao tối thiểu 44px (nút chính 52px). Không dùng emoji; biểu tượng là SVG nét mảnh.

## Màu
| Dùng cho | Màu |
|---|---|
| Nền trang | `#F6F8F7` |
| Thẻ, ô nhập | `#FFFFFF`, viền `#E1E6EA` / `#D3D9DF` |
| Chữ chính | `#1F2933` |
| Chữ phụ | `#52606D` |
| Màu chủ đạo (nút chính, mục đang chọn) | `#0F766E` |
| Nền nhạt chủ đạo / chữ đậm trên nền đó | `#E6F4F1` / `#0B5E57` |
| Nút Bỏ, nút Xoá, cảnh báo xoá | `#B42318` (nền cảnh báo `#FEF3F2`, viền `#F3C1BB`) |
| Nhãn nguồn: Zalo | nền `#DBEAFE`, chữ `#1E40AF` (xanh dương) |
| Nhãn nguồn: Facebook | nền `#EDE9FE`, chữ `#5B21B6` (tím) |
| Nhãn nguồn: Web | nền `#DCFCE7`, chữ `#166534` (xanh lá) |
| Nhãn nguồn: Email | nền `#FEF3C7`, chữ `#8A4B08` (vàng) |
| Nhãn nguồn: Video | nền `#FEE2E2`, chữ `#991B1B` (đỏ) |
| Nhãn nguồn: Dán tay | nền `#E5E7EB`, chữ `#374151` (xám) |
| Nhãn "Ý chính" | nền `#DBEAFE`, chữ `#1E40AF` |
| Nhãn "Thông tin" | nền `#EDE9FE`, chữ `#5B21B6` |
| Nhãn "Thẻ", thẻ tag | nền `#E5E7EB`, chữ `#374151` |

## Các màn hình và luồng
Luồng: Đăng nhập → **Ghi chú** ⇄ Chi tiết · Thêm → (AI đang đọc) → Duyệt → Đã lưu → Chi tiết · Tìm → Chi tiết.

1. **Đăng nhập**: nút "Đăng nhập bằng Google", ô email + mật khẩu, dòng báo nội dung được gửi cho Claude. Nút VI / EN ở góc trên phải, có trên mọi màn hình.
2. **Ghi chú** (màn chính): tiêu đề "Ghi chú của tôi" + số ghi chú + nút Đăng xuất; ô "Tìm trong ghi chú…" (bấm vào mở màn Tìm kiếm); hàng nút lọc theo loại, có số lượng (Tất cả, Công việc, Học tập, Tài chính, Sức khoẻ, Mua sắm, Ăn uống & Du lịch), cuộn ngang được. Mỗi ghi chú là một thẻ: nhãn nguồn (Zalo/Facebook/Web/Email/Video/Dán tay), ngày (Hôm nay / Hôm qua / ngày), tiêu đề đậm, tóm tắt tối đa 2 dòng, dòng "Loại · #thẻ". Mới nhất ở trên.
3. **Chi tiết ghi chú**: nút "‹ Ghi chú" quay lại (về Tìm kiếm nếu mở từ đó); nhãn nguồn + ngày; tiêu đề lớn; loại (nền xanh) + thẻ; khối **Tóm tắt**; khối **Ý chính** (gạch đầu dòng); khối **Thông tin khác** (người, link… nếu có); nút "Xem nội dung gốc" (mở/ẩn); nút "Xoá ghi chú" → hỏi lại "Xoá ghi chú này? Không thể khôi phục." với Giữ lại / Xoá.
4. **Thêm ghi chú**: ô "Dán nội dung" (bài viết, tin nhắn, email, ghi chú cuộc gọi…), nút "Dùng nội dung mẫu", ô "Link nguồn (không bắt buộc)", nút "Nhờ AI tóm tắt" (mờ khi ô dán trống).
5. **AI đang đọc**: vòng xoay + "Chờ một chút, chưa có gì được lưu." (menu ẩn).
6. **Duyệt**: các thẻ AI đề xuất, mỗi thẻ có nhãn loại và 3 nút **Duyệt** (viền xanh, hiện "Đã duyệt") / **Sửa** (gõ lại rồi bấm Xong) / **Bỏ** (thẻ mờ, có Hoàn tác): Tiêu đề, Tóm tắt, các Ý chính, Thông tin, Thẻ (cách nhau bằng dấu phẩy). Dưới cùng khối **Phân loại** với 6 nút, AI chọn sẵn một, bấm để đổi. Nút "Lưu ghi chú" và "Quay lại". Menu ẩn ở màn này.
7. **Đã lưu**: tích xanh to, "Đã lưu ghi chú", nút "Xem ghi chú", "Thêm ghi chú khác", "Về danh sách".
8. **Tìm kiếm**: ô hỏi bằng lời thường; khi chưa gõ có gợi ý bấm thử (lãi suất tiết kiệm, quán cà phê, visa Nhật). Khi có kết quả: khối **AI trả lời** (nền xanh nhạt, "dựa trên ghi chú của bạn") + hàng nút **Nguồn** bấm mở ghi chú; rồi danh sách **Ghi chú liên quan**. Không có kết quả thì báo "Không tìm thấy ghi chú nào khớp. Thử từ khác nhé."

**Menu dưới đáy** (hiện ở Ghi chú, Thêm, Tìm, Đã lưu; ẩn ở Đăng nhập, Chi tiết, Đang đọc, Duyệt): Ghi chú · Thêm · Tìm. Mục đang mở màu xanh chủ đạo.

## Lưu ý khi làm app thật
- Dữ liệu trong bản vẽ là dữ liệu mẫu (6 ghi chú). Kết quả AI ở màn Duyệt là kết quả cố định (bài "5 cách luyện nghe tiếng Anh"); câu trả lời ở màn Tìm là ghép từ tóm tắt ghi chú khớp nhất. Bản thật phải gọi Claude (xem `docs/plan.md`, bước 5 và 6).
- Tìm kiếm trong bản vẽ bỏ dấu tiếng Việt khi so khớp và bỏ các từ như "là, gì, ở đâu, ghi chú…". Bản thật nên làm tương tự: lưu sẵn một trường `searchText` (chữ đã bỏ dấu, viết thường) trong mỗi ghi chú trên Firestore rồi so khớp với câu hỏi đã bỏ dấu.
- Tên, tiêu đề, tóm tắt, thẻ là nội dung của người dùng nên giữ nguyên, không dịch khi đổi VI/EN. Chỉ chữ giao diện (nút, nhãn, tên loại, tên nguồn) mới đổi.
- Chưa thiết kế: màn Cài đặt, tải ảnh/tệp ở màn Thêm, sửa ghi chú sau khi lưu, trạng thái lỗi (AI lỗi, mất mạng), trạng thái rỗng khi chưa có ghi chú nào.
