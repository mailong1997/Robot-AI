# Robot AI thông minh hỗ trợ quản lý phòng học

## Chạy website
1. Giải nén ZIP (không mở index.html ngay trong ZIP).
2. Mở thư mục Robot_AI_Hoc_sinh bằng Visual Studio Code.
3. Mở index.html bằng Chrome/Edge hoặc sử dụng Live Server (khuyến nghị).
4. Không cần npm, không cần tài khoản hoặc máy chủ AI. Internet chỉ giúp nạp font Google tùy chọn.

## Cấu trúc
- index.html: bố cục, nội dung báo cáo, SVG robot và sơ đồ.
- style.css: CSS tùy chỉnh, chuyển động Robot, mắt, sóng âm, Wi-Fi, quạt.
- tailwind-config.js: màu thương hiệu, font và dark mode.
- app.js: xử lý nút bấm, Relay, sơ đồ, bảng linh kiện, tải ảnh và lưu ảnh.
- : hình ảnh báo cáo và linh kiện.
- : Tailwind CSS 3.4.17 dùng trực tiếp trong trình duyệt, không cần lệnh cài đặt.

## Gợi ý phát triển
1. Thêm thiết bị mới: bổ sung card HTML và sơ đồ SVG; mở rộng deviceState, deviceNames và palette trong app.js.
2. Thay đổi hình dáng, biểu cảm robot: sửa SVG ở trang chủ và CSS tương ứng.
3. Thêm câu hỏi mẫu: mở rộng sendQuickCommand() hoặc tạo danh sách hỏi đáp riêng.
4. Thêm nhật ký thao tác, đặt lịch bật/tắt hoặc bộ đếm thời gian sử dụng.
5. Sửa bảng linh kiện trong bomData sau khi đối chiếu báo cáo gốc.
6. Triển khai: đưa toàn bộ thư mục (không chỉ index.html) lên dịch vụ lưu trữ web tĩnh.

## Lưu ý
- Đây là mô phỏng trình duyệt; không kết nối trực tiếp ESP32, Relay thực, micro hay API Xiaozhi.
- Kiểm tra số liệu nguồn: tổng theo báo cáo là 806.000đ; số lượng × đơn giá của TFT và LCD chưa khớp, tổng tính lại là 676.000đ. Chưa tự ý thay báo cáo.
- Không đấu nối điện lưới qua website. Khi dùng ảnh học sinh ngoài lớp, cần quyền sử dụng phù hợp.
- Tailwind CSS là thư viện bên thứ ba; không sửa trực tiếp file vendor, hãy sửa config và CSS của dự án.
