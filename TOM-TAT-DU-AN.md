# Tóm Tắt Dự Án & Toàn Bộ Cuộc Trò Chuyện — Thiệp Cưới Online Hồng & Hiệp

Tài liệu này tổng hợp toàn bộ yêu cầu, tính năng, các lỗi đã xử lý, cấu trúc mã nguồn và lịch sử triển khai của dự án **Thiệp cưới online & Tiệc cưới tương tác Hồng & Hiệp** trong suốt cuộc trò chuyện.

---

## 1. Thông tin triển khai & Đường dẫn

- **Link thiệp cưới chính thức (miễn phí, GitHub Pages):** https://hiepvq7622-beep.github.io/thiep-cuoi-hong-hiep/
- **Công cụ tạo link mời cá nhân hóa gửi Zalo hàng loạt:** https://hiepvq7622-beep.github.io/thiep-cuoi-hong-hiep/tao-link.html
- **Kho mã nguồn GitHub:** https://github.com/hiepvq7622-beep/thiep-cuoi-hong-hiep (nhánh `main`, tự động deploy qua GitHub Actions)
- **Thư mục mã nguồn trên máy:** `D:\thiep-cuoi` *(hoàn toàn tách biệt với dự án `D:\Tradingview`)*
- **Công nghệ:** Thuần HTML / CSS / Vanilla JavaScript (không cần build) + Google Apps Script (tùy chọn lưu RSVP & Sổ lưu bút về Google Sheets).

---

## 2. Thông tin đám cưới thật đã cấu hình (`config.js`)

| Hạng mục | Chi tiết |
|---|---|
| **Tên hiển thị cặp đôi** | **Hồng & Hiệp** *(Monogram `H 囍 H`, hiển thị gọn không dùng tên đệm theo yêu cầu)* |
| **Ngày cưới** | **Chủ nhật, 17.01.2027** *(tức ngày 10 tháng 12 năm Bính Ngọ)* |
| **Nhà gái** | **Ông Lê Văn Ái** & **Bà Lương Thị Mùi** — *Xóm 8, Hải Lộc, Ninh Bình* ([Google Maps](https://maps.app.goo.gl/2T4VdVGxx5ACuSJ97?g_st=ac)) |
| **Nhà trai** | **Ông Vũ Đình Hướng** & **Bà Nguyễn Thị Nhiên** — *Xóm 4, Hải Hưng, Ninh Bình* ([Google Maps](https://maps.app.goo.gl/AZNL3Tfk8GBLpLqh9?g_st=ac)) |
| **Mừng cưới VietQR — Chú rể** | Ngân hàng **MB Bank** · STK `96983866789` · `VU QUANG HIEP` |
| **Mừng cưới VietQR — Cô dâu** | Ngân hàng **MB Bank** · STK `4428262802` · `LE THI HONG` |

---

## 3. Các tính năng đã xây dựng

### A. Thiệp mời cưới chính (`index.html`)
- **Phong bì mở thiệp (Splash Screen):** Cá nhân hóa lời mời theo tên khách qua tham số `?guest=Tên+Khách`, bấm mở phong bì kích hoạt nhạc nền đồng bộ tức thì.
- **Thông tin 2 bên gia đình, Chuyện tình yêu, Lịch trình sự kiện** (có nút chỉ đường Google Maps & xuất lịch `.ics` / Google Calendar).
- **Album ảnh cưới & Lightbox** xem ảnh toàn màn hình.
- **Xác nhận tham dự (RSVP) & Sổ lưu bút** (hoạt động sẵn bằng `localStorage`, sẵn sàng nối Google Sheets qua `google-apps-script/Code.gs`).
- **Hộp mừng cưới VietQR động** (tự sinh mã QR theo số tiền & lời chúc, có nút sao chép STK).
- **Tạo ảnh báo hỷ (`<canvas>`)** nhiều khổ ảnh & chủ đề kèm mã QR để chia sẻ Facebook/Zalo.
- **Đã gỡ bỏ hoàn toàn mục Livestream (`LIVE`)** theo đúng yêu cầu.

### B. Tiệc cưới online tương tác (`#tiec-cuoi`)
- **Tạo nhân vật Chibi (Bước 0):** Chọn 6 kiểu nhân vật, 3 trang phục, 3 màu da, phe Nhà gái / Nhà trai và 16 vai vế khách mời.
- **4 chặng tham quan + màn hình Ra về:**
  1. **Cổng hoa** (chạm thảm để bước đi tự do, cô dâu & chú rể đứng đón).
  2. **Sảnh ngoài** (Chụp ảnh kỷ niệm 3 khung + ghép ảnh thật/selfie, Rút quẻ đi ăn cưới, Mừng cưới VietQR, Ký sổ lưu bút nhanh, Đố vui 5 câu hiểu cặp đôi nhận danh hiệu VIP).
  3. **Bố mẹ 2 bên đón khách** (đầy đủ 4 phụ huynh đúng tên thật, tóc đen, bố cô dâu mặc vest đen).
  4. **Sảnh tiệc 8 bàn × 10 ghế** (4 bàn Nhà gái + 4 bàn Nhà trai, gợi ý ghế ngồi theo phe, chat bàn tiệc thời gian thực).
- **Diện mạo độc quyền Cô dâu & Chú rể:**
  - **Cô dâu Hồng:** Váy cưới công chúa trắng, khăn voan, vương miện, tóc nâu hạt dẻ, hoa cưới.
  - **Chú rể Hiệp:** Vest đen tuxedo, áo sơ mi trắng, nơ đen, hoa cài áo đỏ.
  - **Không còn bất kỳ tên người giả/tên mẫu nào** (toàn bộ bàn tiệc dùng nhãn vai trò trung tính như *Bạn cô dâu, Đồng nghiệp, Họ hàng nhà trai...*).
- **10 trò vui tương tác trong sảnh tiệc:**
  1. **Đi dạo tự do** (click/chạm sàn di chuyển nhân vật).
  2. **🍻 Hô 1-2-3 DZÔ! cả bàn:** Phát file đồng thanh 7.0 giây thật cực cháy + chữ bật khớp nhịp + cụng ly + pháo giấy + trạng thái say nhẹ ửng má từ ly thứ 3.
  3. **🍗 Xoay mâm cỗ:** Xoay bàn ăn & gắp ngẫu nhiên các món tiệc cưới kèm lời thoại hài hước.
  4. **💐 Tung hoa cưới:** Hiệu ứng bó hoa bay + nhạc Web Audio 2 chặng (tiếng vút + đàn Harp khi tung → pháo nổ + kèn chúc mừng + vỗ tay khi bắt hoa) + tự hạ nhỏ nhạc nền.
  5. **🕺 Quẩy (Điệu Múa Quạt Việt Nam 142 BPM):** Đèn sân khấu đổi màu, cả sảnh múa quạt kèm vệt sáng tay (`.av-fan-trail`) và tự chuyển sang nhạc **`999 Đóa Hoa Hồng Remix`** bắt đầu ngay từ **giây thứ 22**.
  6. **🎤 Cầm mic sân khấu** hát góp vui / chúc phúc.
  7. **🥂 Rót tháp Champagne** & **🎂 Cắt bánh cưới**.
  8. **🧧 Rút quẻ đi ăn cưới** hài hước (chia sẻ vào chat bàn).
  9. **🎯 Đố vui 5 câu** về cặp đôi + gắn danh hiệu VIP.
  10. **📷 Chụp ảnh kỷ niệm** 3 khung hình + tải ảnh PNG (hỗ trợ ghép ảnh thật từ máy).

---

## 4. Quá trình tinh chỉnh & các vấn đề đã giải quyết trong cuộc trò chuyện

1. **Chỉnh ngoại hình bố mẹ hai bên:** Chuyển tóc cả 4 bố mẹ sang màu đen và đổi trang phục bố cô dâu (`Ông Lê Văn Ái`) sang vest đen.
2. **Đưa web lên mạng miễn phí:** Khởi tạo git, tạo kho công khai `thiep-cuoi-hong-hiep` trên tài khoản GitHub `hiepvq7622-beep` và bật GitHub Pages miễn phí.
3. **Sửa lỗi hiển thị trên điện thoại (tràn khung → chữ quá bé → chuẩn Portrait-Native):**
   - Ban đầu sảnh 1200–1600px bị tràn ngang màn hình điện thoại; khi thu nhỏ vừa khít thì chữ lại quá bé (~3–4px).
   - **Giải pháp triệt để:** Thiết kế hẳn **giao diện Portrait-Native riêng cho màn hình dọc (`<= 680px`)** cho cả 4 cảnh, chia sảnh tiệc thành 2 tab **`Nhà gái (Bàn 1–4)` / `Nhà trai (Bàn 5–8)`**, bàn tiệc lớn rõ nét (`340px`), chữ `11px–28px` dễ đọc, không tràn ngang.
4. **Sửa lỗi co giật khung hình ("co lại giãn ra liên tục") trong sảnh tiệc:**
   - **Nguyên nhân:** Mỗi lần có bóng thoại, chat bàn hay thả cảm xúc, code cũ render lại toàn bộ DOM (`innerHTML`) kết hợp `transition: transform` và gọi `fitWorld()` làm khung hình bị giật liên hồi.
   - **Giải pháp:** Chuyển sang cập nhật DOM trực tiếp tại chỗ (bóng thoại `[data-bub-slot]`, khung chat `#tchat-log`, tư thế nâng ly `.av--toast`, chế độ quẩy `.is-party-mode`) và chỉ bật `transition` khi người dùng chủ động zoom (`.world.is-zooming`).
5. **Khắc phục triệt để quảng cáo nhạc, tiếng bé & lỗi mất nhạc trên iPhone Safari:**
   - Gỡ bỏ hoàn toàn YouTube embed (vốn bị dính quảng cáo đầu clip và bị iOS chặn phát sau lệnh bất đồng bộ).
   - Chuyển sang **100% file MP3 nội bộ** trong `assets/audio/`:
     - `young-and-beautiful.mp3` (nhạc nền chính, âm lượng `0.92`, lặp vô hạn).
     - `999-doa-hoa-hong-remix.mp3` (nhạc quẩy, âm lượng `1.0`, tự động tua thẳng tới **giây thứ 22** và tắt tiếng tạm trong tích tắc đang seek để không lọt đoạn intro đầu).
   - Khởi tạo sẵn đối tượng `Audio` và gọi `.play()` **đồng bộ ngay trong sự kiện chạm tay** → chạy mượt trên cả **iPhone Safari** lẫn **Android**.
6. **Nâng cấp điệu Quẩy sang Múa Quạt Việt Nam & thêm nhạc tung hoa cưới:**
   - Thiết kế animation múa quạt 142 BPM với vệt sáng cổ tay và thêm hiệu ứng âm thanh 2 chặng lãng mạn/bùng nổ cho nút **Tung hoa**.
7. **Gỡ thanh thông báo `"Đang phát nhạc nền..."` ở góc dưới:**
   - Xóa các popup toast thừa khi mở thiệp, bấm Quẩy hoặc bật/tắt nhạc (`app.js`), giữ giao diện gọn gàng hơn trong khi nhạc vẫn phát bình thường.
8. **Lồng tiếng hô "1, 2, 3, Zô!" thực tế cực cháy:**
   - Thay giọng AI đọc ban đầu bằng file đồng thanh thực tế bạn gửi lên (`1, 2, 3, Zô.mp3`).
   - Cắt không giảm chất lượng đúng **7.0 giây** đầu (`112 KB`, lưu tại `assets/audio/123-zo.mp3`), bỏ trọn phần nhạc không liên quan phía sau từ giây `7.1`.
   - Căn khớp từng mốc hiển thị chữ giữa màn hình: `📣 ANH EM ƠIII!!` → `🙌 ƠIIII!!!` → `1… 2… 3… DZÔ!!! 🍻` → `2… 3… DZÔ!!! 🍻` → `2… 3… UỐNG 100%!!! 🥂`, đồng thời tự hạ nhỏ nhạc nền ~7.6 giây.

---

## 5. Cấu trúc tệp dự án (`D:\thiep-cuoi`)

```text
D:\thiep-cuoi\
├── index.html                           # Trang thiệp cưới chính (đã gắn cache-buster ?v=22)
├── config.js                            # Toàn bộ cấu hình tên, ngày cưới, địa chỉ, ảnh, nhạc, VietQR
├── tao-link.html                        # Công cụ tạo danh sách link ?guest= gửi Zalo hàng loạt
├── README.md                            # Hướng dẫn sử dụng dự án
├── TOM-TAT-DU-AN.md                     # File tóm tắt toàn bộ dự án & cuộc trò chuyện (file này)
├── .nojekyll                            # Tắt Jekyll để GitHub Pages phục vụ file tĩnh nhanh nhất
├── google-apps-script\
│   └── Code.gs                          # Script kết nối Google Sheets lưu RSVP & Sổ lưu bút
└── assets\
    ├── audio\
    │   ├── young-and-beautiful.mp3      # Nhạc nền chính (9.5 MB)
    │   ├── 999-doa-hoa-hong-remix.mp3   # Nhạc quẩy Múa Quạt, phát từ giây 22 (8.1 MB)
    │   ├── 123-zo.mp3                   # Tiếng hô đồng thanh 1-2-3 Zô đã cắt gọn 7.0s (112 KB)
    │   └── HUONG-DAN-DAT-NHAC.txt       # Ghi chú đặt file nhạc
    ├── css\
    │   ├── style.css                    # Giao diện thiệp mời chính (responsive Desktop & Mobile)
    │   └── hall.css                     # Giao diện Tiệc cưới online (Desktop + Portrait-Native Mobile + Múa Quạt)
    └── js\
        ├── app.js                       # Điều phối chính, nhạc nền MP3 iOS/Android, RSVP, Sổ lưu bút
        ├── calendar.js                  # Tạo file lịch .ics & liên kết Google Calendar
        ├── lightbox.js                  # Trình xem ảnh cưới toàn màn hình
        ├── gift.js                      # Tạo mã VietQR động & sao chép STK
        ├── share-card.js                # Vẽ Ảnh báo hỷ <canvas> kèm mã QR
        ├── hall-art.js                  # Đồ họa SVG nhân vật Chibi, Cô dâu/Chú rể, 4 phụ huynh
        ├── hall-fun.js                  # 6 trò vui: 1-2-3 Zô (audio 7s), Tung hoa (SFX 2 chặng), Xoay mâm, Quẻ...
        ├── hall-extras.js               # Đố vui 5 câu, Photo Booth 3 khung + ghép ảnh thật
        └── hall.js                      # Bộ điều khiển sảnh tiệc 4 chặng & cập nhật DOM chống giật
```

---

## 6. Lịch sử các bản phát hành (Git Commits trên `main`)

| Commit | Nội dung cập nhật |
|---|---|
| `023a9b1` | Khởi tạo bản hoàn chỉnh Thiệp cưới online Hồng & Hiệp 17.01.2027 |
| `87438ac` | Sửa lỗi tràn khung hình trên điện thoại ở cả 4 cảnh và thanh đầu trang |
| `ff9f0fc` | Bổ sung giao diện Portrait-Native riêng cho điện thoại ở cả 4 cảnh tiệc online |
| `c81335b` | Tinh chỉnh tab Nhà gái/Nhà trai, nút ghế và xuống dòng bóng thoại trên mobile |
| `cde288a` | Xử lý triệt để lỗi co giật khung hình sảnh tiệc và đổi nhạc quẩy sôi động |
| `3fa9ccf` | Sửa phát nhạc đồng bộ chuẩn iPhone Safari, tăng âm lượng và hỗ trợ MP3 không quảng cáo |
| `3775a3d` | Tích hợp 2 file MP3 nội bộ: `Young and Beautiful` + `999 Đóa Hoa Hồng Remix` từ giây 22 |
| `f89d768` | Nâng cấp điệu quẩy thành **Múa Quạt Việt Nam** & thêm nhạc hiệu ứng 2 chặng khi tung hoa |
| `7245e59` | Thêm lồng tiếng `1-2-3 Zô` & gỡ thanh thông báo `"Đang phát nhạc nền..."` |
| `849cb51` | Thay bằng file hô đồng thanh thật 7.0 giây (đã cắt sạch nhạc đuôi) & khớp chuẩn nhịp chữ |

---

## 7. Ghi chú khi cần cập nhật sau này

- **Đổi ảnh cưới / lời mời / mốc chuyện tình / câu hỏi đố vui:** Chỉ cần sửa trong `D:\thiep-cuoi\config.js`.
- **Nối Google Sheets để tự lưu danh sách khách RSVP & lời chúc:** Triển khai `google-apps-script/Code.gs` dạng Web App rồi dán URL vào `appsScriptUrl` trong `config.js`.
- **Đẩy thay đổi lên web:** Chạy 3 lệnh trong thư mục `D:\thiep-cuoi`:
  ```powershell
  git add -A
  git commit -m "Cap nhat thiep cuoi"
  git push origin main
  ```
  *(GitHub Pages sẽ tự động build và cập nhật sau khoảng 30 giây.)*
