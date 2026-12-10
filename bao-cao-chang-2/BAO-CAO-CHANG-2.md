# Báo cáo Chặng 2 — Thiệp cưới Hồng & Hiệp

Đã đối chiếu 27 mục được duyệt với báo cáo Chặng 1 và diff từ mốc `d03d238`. Các đường dẫn CSS/JS nội bộ trên hai trang cùng dùng `?v=23`. Phần kiểm thử bên dưới đã chạy trên repo và bằng mô phỏng. Safari trên iPhone và kết nối Google Sheets qua Web App cần thử trực tiếp sau khi triển khai.

## 27 mục đã sửa

| Mục | Tệp | Đã làm gì |
| --- | --- | --- |
| #1 | `calendar.js` | Bổ sung dấu thời gian tạo lịch, quy đổi giờ Việt Nam sang UTC và chuẩn hóa ngắt dòng theo định dạng `.ics`. |
| #2 | `app.js` | Lưu RSVP trên máy khi chưa nối Sheets, khôi phục sau khi tải lại và ghi rõ trạng thái lưu. |
| #3 | `app.js`, `Code.gs`, `hall.js`, `gift.js` | Gửi POST dạng `text/plain` để tránh preflight, đọc JSON xác nhận và giới hạn chờ 12 giây. Sổ lưu bút trong sảnh và hộp mừng cưới chờ kết quả lưu hoặc gửi, giữ lời chúc khi gửi lỗi. |
| #4 | `app.js` | Bắt lỗi đọc và ghi bộ nhớ. Giữ lời chúc trong phiên và vẫn thử gửi lên Sheets nếu đã kết nối. |
| #5 | `Code.gs` | Ghi dữ liệu chữ dưới dạng văn bản, xử lý ký tự mở đầu giống công thức và ghi số người dưới dạng số. |
| #6 | `hall.js` | Chạm nền ở Cổng hoa hoặc vùng trống trong sảnh tiệc dọc trước khi ngồi để di chuyển Chibi bằng CSS, cập nhật ngay trên nhân vật. |
| #7 | `hall.js`, `hall.css` | Dùng chiều cao vùng nhìn thấy khi bàn phím mở để điều chỉnh khung chat. Ô nhập trên điện thoại dùng chữ 16 px. |
| #8 | `hall.js`, `hall-fun.js` | Phản hồi chậm kiểm tra cảnh, bàn và lượt ngồi trước khi hiện vào chat. |
| #9 | `hall.js` | Dùng bộ hẹn giờ riêng cho tư thế nâng ly cả bàn và phản ứng cá nhân. |
| #10 | `hall-extras.js` | Thu nhỏ ảnh ghép còn tối đa 512 px theo cạnh dài, xử lý chiều ảnh theo bộ giải mã và báo khi ảnh lỗi hoặc định dạng không đọc được. |
| #11 | `hall-extras.js` | Chỉ lượt vẽ mới nhất được cập nhật. Khóa nút tải khi ảnh đang vẽ và kiểm tra PNG trước khi mở tải. |
| #12 | `style.css`, `tao-link.html` | Ngắt dòng tên dài, giới hạn vùng tên trên phong bì và cho tên hiển thị đầy đủ trong lời mời bên trong. |
| #13 | `tao-link.html` | Dùng bộ xử lý URL để đặt `guest` trước phần `#`, giữ các tham số khác và báo URL sai. |
| #14 | `tao-link.html`, `gift.js` | Khi sao chép tự động gặp lỗi, mở ô chữ hoặc số tài khoản đã chọn sẵn để chép tay. |
| #15 | `gift.js`, `style.css` | Kiểm tra số tiền nguyên dương khi có nhập, báo trạng thái tải hoặc lỗi QR và làm rõ số tài khoản. |
| #17 | `share-card.js` | Gỡ tên khách và phần `#` khỏi URL chia sẻ, dùng nền tối dễ đọc khi ảnh cưới lỗi và khóa xuất khi không tạo được QR. |
| #18 | `share-card.js`, `calendar.js` | Thông báo đúng trạng thái mở hoặc bắt đầu tải tệp. Có nút mở PNG để chạm giữ lưu ảnh. |
| #19 | `app.js`, `Code.gs`, `hall.js`, `gift.js` | Khóa nút khi gửi, chốt nội dung đã bấm và dùng ID để cập nhật đúng dòng RSVP hoặc tránh trùng lời chúc khi thử lại. |
| #20 | `app.js`, `Code.gs` | Kiểm tra trường chỉ có dấu cách, giới hạn tên 60, ghi chú 300, lời chúc 500 ký tự và kiểm tra số người nguyên từ 1 đến 10. |
| #21 | `app.js`, `Code.gs` | Khóa khi tạo tab và ghi Sheets, đọc tối đa 100 dòng lời chúc gần đây và gộp với lời chúc trên máy theo ID. |
| #27 | `hall.css` | Cho tên dài ngắt dòng và bàn tiệc dọc co theo màn hình, tối đa 340 px. |
| #32 | `hall.js` | Hủy lượt qua cổng khi rời cảnh. Sau màn Ra về, mở lại tiệc sẽ về màn tạo nhân vật. |
| #33 | `hall.js`, `hall-fun.js` | Dừng MP3 tiếng hô, dọn bộ hẹn giờ, chữ, pháo giấy và hiệu ứng tung hoa khi rời bàn hoặc thoát sảnh. Khôi phục cách bấm phát Zô và Tung hoa như trước theo phạm vi đã duyệt. |
| #34 | `hall.js`, `hall-fun.js` | Mỗi bàn chỉ chạy một lượt xoay mâm và sân khấu chỉ chạy một nghi thức cùng lúc. Tách tư thế nâng ly Champagne khỏi Zô. |
| #35 | `hall.js`, `hall-fun.js`, `hall-extras.js`, `hall.css` | Chỉ cho chia sẻ Quẻ và Đố vui khi đang ở đúng bàn trong sảnh tiệc. Khóa nút sau khi bấm và đặt hộp thoại trên hiệu ứng. |
| #36 | `hall.js`, `hall-extras.js` | Đóng Photo Booth, hủy lượt đọc ảnh đang chờ và giải phóng ảnh ghép khi đóng hộp thoại hoặc rời cảnh. |
| #40 | `index.html`, `tao-link.html` | Gắn `?v=23` cho 12 tệp CSS/JS nội bộ ở trang thiệp và 2 tệp ở trang tạo link. |

## Rà soát chéo

- `node --check` đạt cho cả 9 tệp JavaScript trong `assets/js/` và `config.js`. Đã kiểm tra cú pháp script nhúng ở trang tạo link và chạy `Code.gs` trong môi trường mô phỏng.
- `git diff` của `config.js` rỗng tính từ đầu Chặng 2. Diff không thêm Livestream hoặc tên khách giả. Đã trả cách thay biến mẫu tin của #37 về bản Chặng 1 và rà lại các mục đã loại (#16, #22–#26, #28–#31, #37–#39, #41–#44).
- Đã đối chiếu đường gọi `.play()` ngay trong cú chạm cho nhạc mở thiệp, remix tua đến giây 22 và Zô dài 7,0 giây. URL MP3 giữ mã phiên bản cũ. Mô phỏng xác nhận lệnh dừng Zô hủy lịch hiệu ứng và đặt tiếng hô về đầu.
- Bố cục dọc ở `<= 680px` vẫn có tab Nhà gái (Bàn 1–4) và Nhà trai (Bàn 5–8). Chat, bóng thoại, tư thế nhân vật và chế độ Quẩy tiếp tục cập nhật tại chỗ. `--hall-vvh` và `--hall-kb` khớp giữa JavaScript và CSS.
- Đã kiểm tra các hàm `Extras.closePhotoBooth`, `Extras.closeQuizModal`, `Extras.openQuizModal`, `Fun.cancelEffects` và `Fun.openFortuneModal`. Hai hàm mở hộp thoại nhận tùy chọn `canShare` từ `hall.js`.
- Mô phỏng xác nhận Apps Script trả JSON, từ chối số khách âm, cập nhật cùng dòng RSVP và bỏ lời chúc trùng ID. ID RSVP ở cột G, ID Guestbook ở cột F. POST dùng `Content-Type: text/plain;charset=utf-8` để tránh preflight. Việc đọc phản hồi xuyên miền từ GitHub Pages cần xác nhận bằng Web App thật. [Tài liệu Fetch](https://fetch.spec.whatwg.org/#cors-safelisted-request-header) · [Tài liệu Content Service](https://developers.google.com/apps-script/guides/content#redirects)

## Tệp thay đổi trong cả Chặng 2

- Trang thiệp và công cụ tạo link gồm `index.html`, `tao-link.html`.
- Giao diện gồm `assets/css/style.css` và `assets/css/hall.css`.
- JavaScript gồm `assets/js/app.js`, `assets/js/calendar.js`, `assets/js/gift.js`, `assets/js/share-card.js`, `assets/js/hall.js`, `assets/js/hall-fun.js` và `assets/js/hall-extras.js`.
- Google Sheets dùng `google-apps-script/Code.gs`. Báo cáo nằm tại `bao-cao-chang-2/BAO-CAO-CHANG-2.md`.

## Triển khai lại Google Apps Script

Dán nội dung `google-apps-script/Code.gs` vào Apps Script rồi lưu. Nếu đã có Web App, chọn **Deploy → Manage deployments → Edit → New version → Deploy** để cập nhật bản đang phục vụ và giữ URL `/exec`. Nếu triển khai lần đầu, chọn **Deploy → New deployment → Web app**, thực thi với tư cách **Me** và cấp quyền truy cập **Anyone** cho khách gửi từ thiệp. Sau đó điền URL `/exec` vào `meta.appsScriptUrl` khi sẵn sàng kết nối Sheets. Hiện trường này đang để trống, thiệp lưu RSVP và lời chúc trên máy. [Hướng dẫn cập nhật phiên bản](https://developers.google.com/apps-script/guides/versions) · [Hướng dẫn Web App](https://developers.google.com/apps-script/guides/web)

## 7 thao tác bấm thử trên điện thoại

1. Mở phong bì trên Safari và nghe nhạc nền. Khi chưa nối Sheets, gửi RSVP rồi tải lại đúng link thiệp. Kiểm tra câu trả lời còn hiện và báo “Đã lưu tạm trên máy này”.
2. Bấm **Thêm vào lịch**, chọn tệp `.ics`, mở bản xem trước trên iPhone và so ngày 17.01.2027 cùng giờ lễ với lịch in trên thiệp.
3. Mở **Mừng cưới**, nhập `-5000` rồi `12,5` để xem cảnh báo. Đổi sang `500.000`, chờ QR hiện lại và thử sao chép STK.
4. Giữ điện thoại dọc, vào tiệc và chạm thảm Cổng hoa. Vào sảnh tiệc, chuyển cả hai tab, rồi chạm vùng trống giữa các bàn trước khi ngồi để xem Chibi di chuyển.
5. Ngồi vào một bàn, chạm ô chat và gõ thử. Kiểm tra bàn phím vẫn chừa ô nhập và nút **Gửi**. Gửi rồi đổi bàn ngay để xem phản hồi của bàn cũ có xuất hiện nhầm không.
6. Bấm **Quẩy** để nghe remix bắt đầu từ mốc 22 giây. Bấm **Zô** và rời bàn ngay để kiểm tra tiếng hô dừng, chữ và pháo giấy được dọn.
7. Mở **Photo Booth**, chọn ảnh từ thư viện máy và đổi khung. Chờ vẽ xong, bấm tải PNG rồi mở ảnh để xem đủ nhân vật và ảnh ghép.
