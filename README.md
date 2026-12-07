# Thiệp Cưới Online (Phong cách Sơn Son)

Thiệp cưới cá nhân gọn nhẹ viết bằng **HTML / CSS / JS thuần** (không cần build), hỗ trợ:
- Màn hình chạm mở phong bì đỏ sơn son + tự phát nhạc nền
- Cá nhân hóa tên khách mời theo từng link (`?guest=Anh+Minh`)
- Gia đình hai bên, Cô dâu – Chú rể, Timeline Chuyện tình
- Lịch trình lễ cưới kèm nút chỉ đường Google Maps & **Thêm vào lịch** (`.ics` + Google Calendar)
- Album 12 ảnh kèm Lightbox vuốt trên điện thoại
- Form **Xác nhận tham dự (RSVP)** và **Sổ lưu bút** lưu thẳng vào **Google Sheets** (0đ)
- **Mừng cưới VietQR** tự sinh mã QR động theo mệnh giá
- **Tạo Ảnh Báo Hỷ (`<canvas>`)** nhiều khổ (`4:5`, `9:16`, `1:1`) kèm mã QR để đăng Facebook

---

## 1. Cách chỉnh sửa nội dung thiệp

Mở duy nhất file `config.js` và thay thông tin của bạn:
- `couple`: tên cô dâu/chú rể, bố mẹ 2 bên, địa chỉ, ngày dương & âm lịch, lời mời.
- `story`: các mốc chuyện tình.
- `events`: giờ giấc, địa điểm, link Google Maps.
- `livestream`: đặt `enabled: false` nếu không phát trực tiếp.
- `album`: đặt ảnh cưới vào thư mục `assets/images/` (ví dụ `assets/images/01.jpg`) rồi sửa đường dẫn trong `config.js`.
- `music`: tải 1 file `.mp3` đặt vào `assets/audio/wedding.mp3` rồi cập nhật `music.url`.
- `gifts`: điền đúng `bankId` (`VCB`, `TCB`, `MB`, `ACB`, `BIDV`, `VPB`, `TPB`...), `accountNo`, `accountName`.

> **Mẹo dùng ảnh cưới trong máy**: Khi bạn lưu ảnh ngay trong thư mục `assets/images/`, tính năng **Tạo Ảnh Báo Hỷ -> mẫu Ảnh cưới** sẽ xuất file PNG mượt mà 100% không bị chặn CORS.

---

## 2. Tạo link mời cá nhân hóa cho từng khách

- **Cách nhanh nhất (hàng loạt)**: Mở trang **`tao-link.html`** (ví dụ `http://localhost:8765/tao-link.html` hoặc `https://tenmiencuaban.com/tao-link.html`), dán danh sách hàng trăm tên khách mời (mỗi dòng 1 tên) để tự động sinh link + tin nhắn mời Zalo bấm 1 phát là sao chép!
- **Hoặc tạo thủ công** bằng cách thêm `?guest=Tên+Khách` vào cuối link thiệp:
  - `https://tenmiencuaban.com/?guest=Anh%20Minh`
  - `https://tenmiencuaban.com/?guest=Gia%20đình%20chị%20Lan`

Tên khách sẽ tự động hiển thị trên **phong bì mở thiệp**, **phần Trân trọng kính mời**, và điền sẵn vào **form RSVP & Lưu bút**.

---

## 3. Nối Google Sheets để lưu RSVP & Sổ lưu bút (3 phút, miễn phí)

1. Tạo 1 file **Google Sheets** mới trên Google Drive.
2. Vào **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Dán toàn bộ code từ file `google-apps-script/Code.gs` vào và bấm **Lưu**.
4. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Loại: **Ứng dụng web (Web app)**
   - Thực thi với tư cách: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
5. Copy đường link Web App (dạng `https://script.google.com/macros/s/.../exec`) dán vào `meta.appsScriptUrl` trong file `config.js`.

Khi khách gửi RSVP hoặc Lời chúc, Google Sheets sẽ tự động tạo 2 trang tính `RSVP` và `Guestbook` để hai bên gia đình theo dõi.

---

## 4. Đưa lên mạng miễn phí (0đ)

Vì toàn bộ là file tĩnh, bạn chỉ cần kéo thả thư mục `D:\thiep-cuoi` lên một trong các dịch vụ miễn phí sau:
- **Netlify Drop**: https://app.netlify.com/drop (kéo thả thư mục là có link ngay trong 10 giây)
- **Cloudflare Pages**: kết nối GitHub hoặc upload trực tiếp thư mục
- **GitHub Pages**: đẩy lên repo GitHub và bật Pages ở nhánh `main`
