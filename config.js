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
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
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
      photo: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
      parentsTitle: "Nhà gái",
      father: "Ông Lê Văn Ái",
      mother: "Bà Lương Thị Mùi",
      address: "Xóm 8, Hải Lộc, Ninh Bình",
    },
    dateDisplay: "17.01.2027",
    weekday: "Chủ nhật",
    lunarDate: "tức ngày 10 tháng 12 năm Bính Ngọ",
    heroPhoto: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=85",
    invitationMessage:
      "Sau những năm tháng đồng hành và trưởng thành cùng nhau, chúng mình quyết định về chung một nhà. Sự hiện diện của bạn chính là món quà quý giá nhất để ngày vui của Hồng và Hiệp thêm trọn vẹn.",
  },

  // 4. CHUYỆN TÌNH YÊU (TIMELINE — bạn có thể gửi các mốc thật để tôi sửa lại)
  story: [
    {
      year: "2022",
      title: "Lần đầu gặp gỡ",
      text: "Một cuộc gặp gỡ tình cờ nhưng lại mở ra hành trình thật đẹp của hai đứa.",
      photo: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85",
    },
    {
      year: "2024",
      title: "Cùng nhau trưởng thành",
      text: "Đi qua biết bao chuyến đi, niềm vui và sẻ chia, hai đứa nhận ra chỉ cần đi cùng đúng người thì ở đâu cũng là nhà.",
      photo: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=900&q=85",
    },
    {
      year: "2026",
      title: "Lời cầu hôn",
      text: "Một lời hẹn ước chân thành và cái gật đầu hạnh phúc cho chặng đường trăm năm phía trước.",
      photo: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=85",
    },
    {
      year: "2027",
      title: "Về chung một nhà",
      text: "Ngày 17.01.2027 — Hồng và Hiệp chính thức viết tiếp chương mới bên gia đình, bạn bè và những người thương yêu.",
      photo: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85",
    },
  ],

  // 5. LỊCH TRÌNH LỄ CƯỚI
  events: [
    {
      id: "vuquy",
      title: "Lễ vu quy",
      time: "08:00",
      dateISO: "2027-01-17",
      startTime: "08:00",
      endTime: "09:30",
      venue: "Tư gia nhà gái",
      address: "Xóm 8, Hải Lộc, Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/2T4VdVGxx5ACuSJ97?g_st=ac",
    },
    {
      id: "thanhhon",
      title: "Lễ thành hôn",
      time: "10:00",
      dateISO: "2027-01-17",
      startTime: "10:00",
      endTime: "11:30",
      venue: "Tư gia nhà trai",
      address: "Xóm 4, Hải Hưng, Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/AZNL3Tfk8GBLpLqh9?g_st=ac",
    },
    {
      id: "tieccuoi",
      title: "Tiệc cưới",
      time: "11:30",
      dateISO: "2027-01-17",
      startTime: "11:30",
      endTime: "14:00",
      venue: "Tư gia nhà trai",
      address: "Xóm 4, Hải Hưng, Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/AZNL3Tfk8GBLpLqh9?g_st=ac",
    },
  ],

  // 6. TIỆC CƯỚI ONLINE (Sảnh tiệc ảo tương tác)
  onlineParty: {
    enabled: true,
    venueName: "Xóm 4, Hải Hưng, Ninh Bình",
    description:
      "Dành cho bạn bè, người thân ở xa muốn ghé qua cổng hoa, chào bố mẹ hai bên, chọn bàn ngồi, cụng ly và trò chuyện chung vui cùng Hồng & Hiệp ngay trên thiệp.",
    menu: [
      { course: "Khai vị", name: "Sương mù bao phủ giang sơn", real: "Súp cua gà xé nấm đông cô" },
      { course: "Khai vị", name: "Thanh long cuộn ngọc giữa đầm sen", real: "Gỏi ngó sen tôm thịt bánh phồng" },
      { course: "Món chính", name: "Vũ nữ chân dài tắm lá chanh", real: "Gà ta luộc lá chanh muối tiêu" },
      { course: "Món chính", name: "Rồng xanh vượt đại dương", real: "Rau muống xào tỏi" },
      { course: "Món chính", name: "Xích long say khướt tắm suối bia", real: "Tôm sú hấp bia sả gừng" },
      { course: "Món chính", name: "Ngưu Ma Vương nhảy disco trên chảo lửa", real: "Bò lúc lắc khoai tây chiên" },
      { course: "Món chính", name: "Lý Ngư vọng nguyệt tắm hắc thủy", real: "Cá chẽm hấp xì dầu" },
      { course: "Món chính", name: "Mặt trời đỏ rực phủ tuyết trắng", real: "Xôi gấc đậu xanh dừa nạo" },
      { course: "Món lẩu", name: "Hỏa diệm sơn đại chiến thủy cung", real: "Lẩu Thái hải sản chua cay" },
      { course: "Tráng miệng", name: "Bách quả hội tụ & Bạch ngọc thanh tâm", real: "Trái cây theo mùa & chè hạt sen" },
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
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85", caption: "Khoảnh khắc đầu ngày" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85", caption: "Nắm tay đi qua bốn mùa" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85", caption: "Kỷ niệm bên nhau" },
    { src: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1400&q=85", caption: "Nụ cười rạng rỡ" },
    { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1400&q=85", caption: "Chiếc nhẫn hẹn ước" },
    { src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85", caption: "Bình yên bên nhau" },
    { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1400&q=85", caption: "Khoảnh khắc ngọt ngào" },
    { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=85", caption: "Dưới ánh nắng chiều" },
    { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85", caption: "Hoa cưới tinh khôi" },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=85", caption: "Lời hứa trăm năm" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=85", caption: "Chung một nhịp đập" },
    { src: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1400&q=85", caption: "Hẹn gặp ngày 17.01.2027" },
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
