/**
 * CẤU HÌNH THIỆP CƯỚI ONLINE — VŨ QUANG HIỆP & LÊ THỊ HỒNG (17.01.2027)
 * ----------------------------------------------------------------------
 * Mọi thông tin trên thiệp và Tiệc cưới online đều đọc trực tiếp từ file này.
 */

window.WEDDING_CONFIG = {
  // 1. THÔNG TIN CHUNG
  meta: {
    title: "Hồng & Hiệp | Thiệp Mời Cưới",
    description: "Trân trọng kính mời bạn đến chung vui ngày trọng đại của Hồng & Hiệp — 17.01.2027",
    monogramLeft: "H",
    monogramRight: "H",
    defaultGuestName: "Quý khách", // Hiển thị khi URL không có ?guest=...
    badgeText: "Thiệp mời cưới",
    // URL Web App sau khi deploy Google Apps Script (để trống "" sẽ lưu cục bộ để test trước)
    appsScriptUrl: "https://script.google.com/macros/s/AKfycbzP7I3oUKUC0gqOQ_3jnF79Ca8ZFod3AFLqtUhDIfM46uaJR1hyX1M5yDo7-cgUYbaofQ/exec",
  },

  // 2. NHẠC NỀN & NHẠC QUẨY (Phát trực tiếp từ file MP3 nội bộ — 0 quảng cáo, chuẩn iPhone & Android)
  music: {
    enabled: true,
    title: "Young and Beautiful — Lana Del Rey",
    url: "./assets/audio/young-and-beautiful.mp3",
    partyTitle: "999 Đóa Hoa Hồng Remix — DJ Thái Hoàng",
    partyUrl: "./assets/audio/999-doa-hoa-hong-remix.mp3",
    partyStartSeconds: 22,
  },

  // 3. THÔNG TIN CẶP ĐÔI & NGÀY CƯỚI
  couple: {
    groom: {
      name: "Hiệp",
      fullName: "Hiệp",
      role: "Chú rể",
      bio: "Chân thành, ấm áp và luôn là điểm tựa vững chắc trên mọi chặng đường.",
      photo: "./assets/images/07-chu-re-hiep.webp?v=41",
      parentsTitle: "Nhà trai",
      father: "Ông Vũ Đình Hướng",
      mother: "Bà Nguyễn Thị Nhiên",
      address: "Xóm 4, Hải Hưng, Ninh Bình",
    },
    bride: {
      name: "Hồng",
      fullName: "Hồng",
      role: "Cô dâu",
      bio: "Dịu dàng, ấm áp và luôn mang lại niềm vui cho những người xung quanh.",
      photo: "./assets/images/06-co-dau-hong.webp?v=41",
      parentsTitle: "Nhà gái",
      father: "Ông Lê Văn Ái",
      mother: "Bà Lương Thị Mùi",
      address: "Xóm 8, Hải Lộc, Ninh Bình",
    },
    dateDisplay: "17.01.2027",
    weekday: "Chủ nhật",
    lunarDate: "tức ngày 10 tháng 12 năm Bính Ngọ",
    heroPhoto: "./assets/images/04-nen-lich-thang-01.webp?v=41",
    invitationMessage:
      "Sau những năm tháng đồng hành và trưởng thành cùng nhau, chúng mình quyết định về chung một nhà. Sự hiện diện của bạn chính là món quà quý giá nhất để ngày vui của Hồng và Hiệp thêm trọn vẹn.",
  },

  // 4. CHUYỆN TÌNH YÊU (TIMELINE — bạn có thể gửi các mốc thật để tôi sửa lại)
  story: [
    {
      year: "2022",
      title: "Lần đầu gặp gỡ",
      text: "Một cuộc gặp gỡ tình cờ nhưng lại mở ra hành trình thật đẹp của hai đứa.",
      photo: "./assets/images/08-chuyen-tinh-2022.webp?v=41",
    },
    {
      year: "2024",
      title: "Cùng nhau trưởng thành",
      text: "Đi qua biết bao chuyến đi, niềm vui và sẻ chia, hai đứa nhận ra chỉ cần đi cùng đúng người thì ở đâu cũng là nhà.",
      photo: "./assets/images/09-chuyen-tinh-2024.webp?v=41",
    },
    {
      year: "2026",
      title: "Lời cầu hôn",
      text: "Một lời hẹn ước chân thành và cái gật đầu hạnh phúc cho chặng đường trăm năm phía trước.",
      photo: "./assets/images/10-chuyen-tinh-2026.webp?v=41",
    },
    {
      year: "2027",
      title: "Về chung một nhà",
      text: "Ngày 17.01.2027 — Hồng và Hiệp chính thức viết tiếp chương mới bên gia đình, bạn bè và những người thương yêu.",
      photo: "./assets/images/11-chuyen-tinh-2027.webp?v=41",
    },
  ],

  // 5. LỊCH TRÌNH LỄ CƯỚI (2 ngày: Thứ Bảy 16.01.2027 & Chủ nhật 17.01.2027)
  events: [
    {
      id: "buacom-nhatrai",
      side: "groom",
      dayLabel: "Ngày 01 · Thứ Bảy",
      title: "Bữa cơm thân mật",
      inviteLead: "Tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi",
      time: "17:00",
      timeText: "17 giờ 00",
      weekday: "Thứ Bảy",
      dateISO: "2027-01-16",
      startTime: "17:00",
      endTime: "20:00",
      lunarDate: "Tức ngày 09 tháng 12 năm Bính Ngọ",
      venue: "Tư gia nhà trai",
      address: "Xóm 4, Hải Hưng, Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/AZNL3Tfk8GBLpLqh9?g_st=ac",
    },
    {
      id: "thanhhon",
      side: "groom",
      dayLabel: "Ngày 02 · Chủ Nhật",
      title: "Lễ Thành Hôn",
      inviteLead: "Tới dự Lễ Thành Hôn của hai con chúng tôi",
      time: "10:00",
      timeText: "10 giờ 00",
      weekday: "Chủ Nhật",
      dateISO: "2027-01-17",
      startTime: "10:00",
      endTime: "11:30",
      lunarDate: "Tức ngày 10 tháng 12 năm Bính Ngọ",
      venue: "Tư gia nhà trai",
      address: "Xóm 4, Hải Hưng, Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/AZNL3Tfk8GBLpLqh9?g_st=ac",
    },
    {
      id: "buacom-nhagai",
      side: "bride",
      dayLabel: "Ngày 01 · Thứ Bảy",
      title: "Bữa cơm thân mật",
      inviteLead: "Tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi",
      time: "17:00",
      timeText: "17 giờ 00",
      weekday: "Thứ Bảy",
      dateISO: "2027-01-16",
      startTime: "17:00",
      endTime: "20:00",
      lunarDate: "Tức ngày 09 tháng 12 năm Bính Ngọ",
      venue: "Tư gia nhà gái",
      address: "Xóm 8, Hải Lộc, Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/2T4VdVGxx5ACuSJ97?g_st=ac",
    },
    {
      id: "vuquy",
      side: "bride",
      dayLabel: "Ngày 02 · Chủ Nhật",
      title: "Lễ Vu Quy",
      inviteLead: "Tới dự Lễ Vu Quy của hai con chúng tôi",
      time: "08:00",
      timeText: "08 giờ 00",
      weekday: "Chủ Nhật",
      dateISO: "2027-01-17",
      startTime: "08:00",
      endTime: "09:30",
      lunarDate: "Tức ngày 10 tháng 12 năm Bính Ngọ",
      venue: "Tư gia nhà gái",
      address: "Xóm 8, Hải Lộc, Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/2T4VdVGxx5ACuSJ97?g_st=ac",
    },
  ],

  // 6. TIỆC CƯỚI ONLINE (Sảnh tiệc ảo tương tác)
  onlineParty: {
    enabled: true,
    venueName: "Xóm 4, Hải Hưng, Ninh Bình",
    description:
      "Dành cho bạn bè, người thân ở xa muốn ghé qua cổng hoa, chào bố mẹ hai bên, chọn bàn ngồi, cụng ly và trò chuyện chung vui cùng Hồng & Hiệp ngay trên thiệp.",
    menu: [
      { course: "Khai vị", name: "Sương mù bao phủ giang sơn" },
      { course: "Khai vị", name: "Thanh long cuộn ngọc giữa đầm sen" },
      { course: "Món chính", name: "Vũ nữ chân dài tắm lá chanh" },
      { course: "Món chính", name: "Rồng xanh vượt đại dương" },
      { course: "Món chính", name: "Xích long say khướt tắm suối bia" },
      { course: "Món chính", name: "Ngưu Ma Vương nhảy disco trên chảo lửa" },
      { course: "Món chính", name: "Lý Ngư vọng nguyệt tắm hắc thủy" },
      { course: "Món chính", name: "Mặt trời đỏ rực phủ tuyết trắng" },
      { course: "Món lẩu", name: "Hỏa diệm sơn đại chiến thủy cung" },
      { course: "Tráng miệng", name: "Bách quả hội tụ & Bạch ngọc thanh tâm" },
    ],
    tables: [
      { id: 1, name: "Bàn 1", label: "Họ hàng nhà gái", side: "bride", guests: ["Cô chú nhà gái", "Người thân 1", "Người thân 2", "Anh chị nhà gái"] },
      { id: 2, name: "Bàn 2", label: "Bạn thân cô dâu", side: "bride", guests: ["Bạn cô dâu 1", "Bạn cô dâu 2", "Bạn cô dâu 3", "Bạn cô dâu 4"] },
      { id: 3, name: "Bàn 3", label: "Đồng nghiệp cô dâu", side: "bride", guests: ["Đồng nghiệp 1", "Đồng nghiệp 2", "Đồng nghiệp 3"] },
      { id: 4, name: "Bàn 4", label: "Bạn học cô dâu", side: "bride", guests: ["Bạn học 1", "Bạn học 2", "Bạn học 3"] },
      { id: 5, name: "Bàn 5", label: "Họ hàng nhà trai", side: "groom", guests: ["Cô chú nhà trai", "Người thân 1", "Người thân 2", "Anh chị nhà trai"] },
      { id: 6, name: "Bàn 6", label: "Bạn thân chú rể", side: "groom", guests: ["Bạn chú rể 1", "Bạn chú rể 2", "Bạn chú rể 3", "Bạn chú rể 4"] },
      { id: 7, name: "Bàn 7", label: "Đồng nghiệp chú rể", side: "groom", guests: ["Đồng nghiệp 1", "Đồng nghiệp 2", "Đồng nghiệp 3"] },
      { id: 8, name: "Bàn 8", label: "Bạn học chú rể", side: "groom", guests: ["Bạn học 1", "Bạn học 2", "Bạn học 3"] },
    ],
    quiz: [
      {
        q: "Ngày cưới của Hồng & Hiệp là ngày dương lịch nào?",
        options: ["16.01.2027", "17.01.2027", "20.01.2027", "24.01.2027"],
        answer: 1,
        note: "Chủ nhật 17.01.2027 — tức ngày 10 tháng 12 năm Bính Ngọ!",
      },
      {
        q: "Ngày 17.01.2027 rơi vào ngày âm lịch nào?",
        options: ["Mùng 8 tháng Chạp", "Mùng 9 tháng Chạp", "Mùng 10 tháng Chạp năm Bính Ngọ", "Rằm tháng Chạp"],
        answer: 2,
        note: "Đúng ngày mùng 10 tháng 12 năm Bính Ngọ — ngày lành tháng tốt!",
      },
      {
        q: "Bài hát nhạc nền của thiệp cưới Hồng & Hiệp là gì?",
        options: ["Beautiful In White", "Young and Beautiful", "Perfect", "A Thousand Years"],
        answer: 1,
        note: "Young and Beautiful — giai điệu cực kỳ lãng mạn!",
      },
      {
        q: "Món khoái khẩu nhất trên mâm cỗ cưới hôm nay là gì?",
        options: ["Vũ nữ chân dài tắm lá chanh", "Xích long say khướt tắm suối bia", "Ngưu Ma Vương nhảy disco trên chảo lửa", "Món nào cũng ngon hết!"],
        answer: 3,
        note: "Ăn no nê và nâng ly chúc mừng Hồng & Hiệp nhé!",
      },
      {
        q: "Điều quý giá nhất với Hồng & Hiệp trong ngày 17.01.2027 là gì?",
        options: ["Sự hiện diện & lời chúc của bạn", "Bánh cưới 5 tầng", "Trời có tuyết rơi", "Nhạc mở thật to"],
        answer: 0,
        note: "Cảm ơn bạn rất nhiều vì đã chung vui cùng Hồng & Hiệp!",
      },
    ],
  },

  // 7. ALBUM ẢNH (12 ảnh mẫu — thay bằng ảnh cưới thật của Quang Hiệp & Thị Hồng)
  album: [
    { src: "./assets/images/12-album-01.webp?v=41", caption: "Khoảnh khắc đầu ngày" },
    { src: "./assets/images/13-album-02.webp?v=41", caption: "Nắm tay đi qua bốn mùa" },
    { src: "./assets/images/14-album-03.webp?v=41", caption: "Kỷ niệm bên nhau" },
    { src: "./assets/images/15-album-04.webp?v=41", caption: "Nụ cười rạng rỡ" },
    { src: "./assets/images/16-album-05.webp?v=41", caption: "Chiếc nhẫn hẹn ước" },
    { src: "./assets/images/17-album-06-ngang.webp?v=41", caption: "Bình yên bên nhau" },
    { src: "./assets/images/18-album-07-ngang.webp?v=41", caption: "Khoảnh khắc ngọt ngào" },
    { src: "./assets/images/19-album-08.webp?v=41", caption: "Dưới ánh nắng chiều" },
    { src: "./assets/images/20-album-09.webp?v=41", caption: "Hoa cưới tinh khôi" },
    { src: "./assets/images/21-album-10.webp?v=41", caption: "Lời hứa trăm năm" },
    { src: "./assets/images/22-album-11.webp?v=41", caption: "Chung một nhịp đập" },
    { src: "./assets/images/23-album-12.webp?v=41", caption: "Hẹn gặp ngày 17.01.2027" },
  ],

  // 8. MỪNG CƯỚI TỪ XA (VietQR — MB Bank thật của Vũ Quang Hiệp & Lê Thị Hồng)
  gifts: {
    enabled: true,
    presets: [200000, 500000, 1000000, 2000000],
    groom: {
      label: "Chú rể Hiệp",
      bankId: "MB",
      bankName: "MB Bank",
      accountNo: "96983866789",
      accountName: "VU QUANG HIEP",
      defaultNote: "Mung cuoi Hiep Hong",
    },
    bride: {
      label: "Cô dâu Hồng",
      bankId: "MB",
      bankName: "MB Bank",
      accountNo: "4428262802",
      accountName: "LE THI HONG",
      defaultNote: "Mung cuoi Hong Hiep",
    },
  },

  // 9. LỜI CHÚC MẪU BAN ĐẦU (Hiển thị khi Google Sheets chưa có dữ liệu)
  sampleWishes: [
    {
      name: "Người thân hai họ",
      relation: "Gia đình",
      message: "Chúc Hồng và Hiệp trăm năm hạnh phúc, sống thuận hòa, yêu thương nhau suốt đời và sớm có tin vui cho cả hai bên gia đình.",
      hasGift: false,
      createdAt: "2027-01-10",
    },
    {
      name: "Hội bạn thân",
      relation: "Bạn của Hồng & Hiệp",
      message: "Chúc mừng hai bạn về chung một nhà! Hẹn gặp ngày 17.01 tại Hải Hưng để nâng ly chúc mừng.",
      hasGift: false,
      createdAt: "2027-01-12",
    },
  ],
};
