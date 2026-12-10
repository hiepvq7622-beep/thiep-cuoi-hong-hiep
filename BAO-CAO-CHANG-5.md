# Báo cáo Chặng 5

## Tệp thay đổi so với `797aef3`

- `assets/css/hall.css` điều chỉnh bố cục tiệc online trên desktop và cách xuống dòng trong hộp thoại Thực đơn.
- `assets/js/hall.js` điều chỉnh khung cảnh desktop và hiển thị tên món thật bên dưới tên hài hước.
- `config.js`, `assets/js/hall-fun.js` và `assets/js/hall-extras.js` cập nhật thực đơn, trò Xoay mâm cỗ và các lựa chọn quiz món ăn.
- `index.html` và `tao-link.html` nâng đồng bộ 14 tham chiếu CSS/JS nội bộ lên `?v=25`.
- `BAO-CAO-CHANG-5.md` ghi kết quả kiểm thử và các mục cần xem trên desktop.

## Kết quả kiểm thử

- Cả hai trang đều hết `?v=24`. Mọi tham chiếu CSS/JS nội bộ đều dùng `?v=25`.
- `node --check` đạt trên `config.js` và cả 9 tệp trong `assets/js/`.
- So với `797aef3`, `config.js` chỉ đổi `onlineParty.menu` và các lựa chọn của câu quiz món ăn. Tên Hồng & Hiệp, ngày 17.01.2027, thông tin bố mẹ hai bên, địa chỉ, Google Maps, VietQR và `appsScriptUrl` giữ nguyên.
- Thực đơn có đúng 10 món theo thứ tự và nhãn nhóm yêu cầu, đủ `name`, `real`, `course`. `DISHES` có 10 món tương ứng cùng lời thoại của khách và người cùng bàn.
- Khối `@media (max-width: 680px)` trong `hall.css` và các hàm dựng bốn cảnh điện thoại giữ nguyên. Mã nguồn giữ luồng phát 3 MP3 nội bộ và cơ chế cập nhật bóng thoại, tin nhắn, trạng thái nhân vật ngay trên DOM hiện có.
- Hiển thị thực tế trên trình duyệt và phát nhạc trên iPhone Safari chưa được kiểm thử trong bước này.

## Kiểm tra trực quan trên máy tính

Ở từng kích thước vùng hiển thị **1280×720, 1366×768 và 1920×1080**:

1. Đi qua cả bốn cảnh, xem khung cảnh có tận dụng chiều ngang và khớp chiều cao không. Riêng Sảnh ngoài, kiểm tra đầu trang, cảnh và thanh nút nằm trong một màn hình và không phát sinh cuộn dọc.
2. Ở Cổng hoa, Sảnh ngoài và Bố mẹ đón khách, xem bảng tên nhân vật có hiện trọn vẹn và bóng thoại thông thường có xuống khoảng 2–3 dòng hay không.
3. Ở Sảnh tiệc, xem bảng tên bốn phụ huynh có tách khỏi hai biển khu vực không. Kiểm tra tên 8 bàn, thử bấm ghế trống `+` và xem khung cảnh khi chat mở.
4. Mở Thực đơn và thử Xoay mâm cỗ. Xem tên món dài có xuống dòng trong khung, tên món thật và nhãn nhóm có dễ đọc không.
