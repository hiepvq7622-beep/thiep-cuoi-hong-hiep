/**
 * Đồ họa SVG cho Tiệc Cưới Online — Hệ thống nhân vật Chibi đa dạng & cảnh nền
 *
 * Giao diện hàm export trên window.WeddingHallArt:
 * - getOutfits(charType, side='gai'): Trả về 3 trang phục riêng theo phe ('gai' ấm/pastel, 'trai' mát/hiện đại)
 *   cho 6 nhóm khách ('nam', 'nu', 'betrai', 'begai', 'ong', 'ba'). Mỗi outfit có trường `label` và `side`.
 * - characterSVG(opts): Vẽ nhân vật SVG toàn thân/ngồi (viewBox 0 0 100 154 | seated 0 14 100 105) với ID duy nhất.
 *   Hỗ trợ { charType, side, outfit, skin, hairColor, hairStyle, accessory, preset, special,
 *   wave, walk, toast, clap, tipsy, back, seated, facingLeft, blinkDelay }.
 *   Preset độc quyền: 'bride', 'groom', 'boCoDau', 'boChuRe', 'meCoDau', 'meChuRe'.
 * - parentPreset(role): Trả về opts đầy đủ cho 4 phụ huynh ('boCoDau'|'boChuRe'|'meCoDau'|'meChuRe') với tóc đen.
 * - guestProfile(tableIndex, seatIndex, charType?): Tạo hồ sơ ngoại hình tất định, không trùng lặp cho
 *   toàn bộ 8 bàn (0-3: Nhà gái, 4-7: Nhà trai) x 12 ghế (0-11), tách biệt hoàn toàn với Cô dâu, Chú rể & 4 bố mẹ.
 * - Cảnh nền & bàn ghế: congHoaBG, sanhNgoaiBG, boMeBG, sanhTiecBG, tableSVG, chairSVG.
 */
window.WeddingHallArt = (function () {
  let uidCounter = 0;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeSide(side) {
    if (side === "trai" || side === "groom") return "trai";
    return "gai";
  }

  function getGroup(charType) {
    return charType === "nu" || charType === "begai" || charType === "ba" ? "female" : "male";
  }

  function lightenHex(hex, ratio) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return "#56382d";
    const n = parseInt(m[1], 16);
    const r = Math.min(255, Math.round(((n >> 16) & 255) + (255 - ((n >> 16) & 255)) * ratio));
    const g = Math.min(255, Math.round(((n >> 8) & 255) + (255 - ((n >> 8) & 255)) * ratio));
    const b = Math.min(255, Math.round((n & 255) + (255 - (n & 255)) * ratio));
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  function isDarkHex(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return false;
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 < 120;
  }

  const SKIN_SHADES = {
    "#f9dbc1": "#e5bc9c",
    "#f7d5b9": "#e2b896",
    "#f2c8a7": "#d8aa85",
    "#e7b992": "#ce9d74",
    "#d9a67e": "#be8a63",
    "#cf976b": "#b37c52",
  };

  /* =========================================================
     TRANG PHỤC RIÊNG THEO PHE (NHÀ GÁI: ẤM/PASTEL, NHÀ TRAI: MÁT/HIỆN ĐẠI)
     3 trang phục riêng cho mỗi (charType x side) — KHÔNG trùng Cô dâu, Chú rể, 4 bố mẹ
     ========================================================= */
  const OUTFITS_BY_SIDE = {
    gai: {
      nu: [
        { id: "gai_nu_aodai_hongphan", side: "gai", label: "Áo dài hồng phấn", c1: "#e88ca3", c1d: "#c5647c", c2: "#fff6f8", c3: "#f6d899", style: "aodai", pattern: "lotus", pantsColor: "#fff4f6" },
        { id: "gai_nu_vay_sanho", side: "gai", label: "Váy dạ hội san hô", c1: "#e87860", c1d: "#bf523c", c2: "#fff1eb", c3: "#f7dba7", style: "dress", pattern: "pleat", pantsColor: "#f8e8e0" },
        { id: "gai_nu_vay_kemmo", side: "gai", label: "Váy lụa kem mơ", c1: "#f0b984", c1d: "#cc9159", c2: "#fff8f0", c3: "#d97b59", style: "dress_midi", pattern: "ribbon", pantsColor: "#f7ede2" },
      ],
      nam: [
        { id: "gai_nam_vest_be", side: "gai", label: "Vest màu be sáng", c1: "#c7ae8e", c1d: "#9c8262", c2: "#fffaf3", c3: "#c96a50", style: "vest", pattern: "solid", pantsColor: "#8b7256" },
        { id: "gai_nam_somi_kem", side: "gai", label: "Sơ mi kem phối gile", c1: "#d6b892", c1d: "#a88b67", c2: "#fffcf7", c3: "#b85c42", style: "gile", pattern: "check", pantsColor: "#6e5540" },
        { id: "gai_nam_aodai_vangmat", side: "gai", label: "Áo dài gấm vàng mật", c1: "#cc8c42", c1d: "#9c6324", c2: "#fff6e8", c3: "#f7df9c", style: "aodai_m", pattern: "diamond", pantsColor: "#5e432c" },
      ],
      begai: [
        { id: "gai_begai_vay_hongdao", side: "gai", label: "Váy xòe hồng đào", c1: "#f29ab0", c1d: "#d46e88", c2: "#fff4f7", c3: "#f7d486", style: "dress", pattern: "dots", pantsColor: "#fff4f7" },
        { id: "gai_begai_aodai_cammo", side: "gai", label: "Áo dài nhí cam mơ", c1: "#f09c6e", c1d: "#cc7445", c2: "#fff6ef", c3: "#ffe29e", style: "aodai", pattern: "flower", pantsColor: "#fff4eb" },
        { id: "gai_begai_vay_vangnang", side: "gai", label: "Váy lụa vàng nắng", c1: "#edc468", c1d: "#c99c3e", c2: "#fffbf0", c3: "#e87860", style: "dress_midi", pattern: "ribbon", pantsColor: "#fff8e8" },
      ],
      betrai: [
        { id: "gai_betrai_somi_be", side: "gai", label: "Sơ mi be phối gile", c1: "#d6b896", c1d: "#ad8e6b", c2: "#fffaf2", c3: "#de6d56", style: "gile", pattern: "solid", pantsColor: "#82684d" },
        { id: "gai_betrai_yem_nau", side: "gai", label: "Sơ mi kem dây đeo nâu", c1: "#b57c56", c1d: "#8a5938", c2: "#fff5e6", c3: "#d98c45", style: "suspender", pattern: "solid", pantsColor: "#7a543b" },
        { id: "gai_betrai_aodai_vang", side: "gai", label: "Áo dài nhí vàng hổ phách", c1: "#d99e4c", c1d: "#b0782c", c2: "#fff8eb", c3: "#c94c4c", style: "aodai_m", pattern: "diamond", pantsColor: "#6b5038" },
      ],
      ba: [
        { id: "gai_ba_aodai_hongdat", side: "gai", label: "Áo dài gấm hồng đất", c1: "#c76d7c", c1d: "#994856", c2: "#fff5f7", c3: "#f2d291", style: "aodai", pattern: "brocade", pantsColor: "#f7e6e9" },
        { id: "gai_ba_aodai_dong", side: "gai", label: "Áo dài lụa vàng đồng", c1: "#c4944e", c1d: "#966c2f", c2: "#fff8eb", c3: "#f7e2a8", style: "aodai", pattern: "lotus", pantsColor: "#f5ebd8" },
        { id: "gai_ba_aodai_timpastel", side: "gai", label: "Áo dài tím mận dịu", c1: "#a86486", c1d: "#7d4160", c2: "#fcf2f7", c3: "#edd19a", style: "aodai", pattern: "brocade", pantsColor: "#f3e3ec" },
      ],
      ong: [
        { id: "gai_ong_vest_be", side: "gai", label: "Vest màu be trang trọng", c1: "#b59a7b", c1d: "#8a7054", c2: "#fffaf2", c3: "#a8523d", style: "vest", pattern: "solid", pantsColor: "#755f47" },
        { id: "gai_ong_vest_nautra", side: "gai", label: "Vest nâu trà ấm", c1: "#85624a", c1d: "#5e422f", c2: "#fdf5ec", c3: "#cf8c4a", style: "vest", pattern: "stripe", pantsColor: "#543b2a" },
        { id: "gai_ong_aodai_vangkem", side: "gai", label: "Áo dài gấm vàng kem", c1: "#c79a58", c1d: "#997035", c2: "#fff7ea", c3: "#f5dea2", style: "aodai_m", pattern: "brocade", pantsColor: "#634c33" },
      ],
    },
    trai: {
      nu: [
        { id: "trai_nu_aodai_bacha", side: "trai", label: "Áo dài xanh bạc hà", c1: "#58b09c", c1d: "#398876", c2: "#eefaf6", c3: "#d4e8f0", style: "aodai", pattern: "wave", pantsColor: "#eefaf6" },
        { id: "trai_nu_vay_oaihuong", side: "trai", label: "Váy tím oải hương", c1: "#8d7cc4", c1d: "#66569c", c2: "#f5f2fc", c3: "#dcd2f5", style: "dress", pattern: "lace", pantsColor: "#f0ecfa" },
        { id: "trai_nu_vay_xanhbien", side: "trai", label: "Váy xanh dương nhạt", c1: "#5e9ad4", c1d: "#3d74ab", c2: "#eef6fd", c3: "#cfe5fa", style: "dress_midi", pattern: "ribbon", pantsColor: "#e6f1fb" },
      ],
      nam: [
        { id: "trai_nam_vest_ghi", side: "trai", label: "Vest ghi sáng cà vạt xanh", c1: "#8896a6", c1d: "#616f80", c2: "#f5f9fc", c3: "#2f6fb3", style: "vest", pattern: "stripe", pantsColor: "#525e6c" },
        { id: "trai_nam_somi_xanh", side: "trai", label: "Sơ mi xanh da trời phối gile", c1: "#4d7aa8", c1d: "#335982", c2: "#d9ecfc", c3: "#2b4d70", style: "gile", pattern: "solid", pantsColor: "#334457" },
        { id: "trai_nam_vest_xanhkhoi", side: "trai", label: "Vest xanh khói hiện đại", c1: "#4b6b7d", c1d: "#314b5a", c2: "#f0f7fa", c3: "#68b5ad", style: "vest", pattern: "solid", pantsColor: "#2f4452" },
      ],
      begai: [
        { id: "trai_begai_vay_bacha", side: "trai", label: "Váy xòe xanh bạc hà", c1: "#6ec7b4", c1d: "#479e8b", c2: "#effbf8", c3: "#fff3b8", style: "dress", pattern: "dots", pantsColor: "#effbf8" },
        { id: "trai_begai_vay_oaihuong", side: "trai", label: "Váy tím oải hương nhí", c1: "#a694db", c1d: "#7c6ab3", c2: "#f6f3fd", c3: "#f5c4df", style: "dress_midi", pattern: "ribbon", pantsColor: "#f3effc" },
        { id: "trai_begai_aodai_xanhmay", side: "trai", label: "Áo dài nhí xanh mây", c1: "#6cb0e0", c1d: "#4686b5", c2: "#f0f8ff", c3: "#d7efff", style: "aodai", pattern: "flower", pantsColor: "#eef7ff" },
      ],
      betrai: [
        { id: "trai_betrai_vest_ghi", side: "trai", label: "Vest ghi sáng cà vạt xanh", c1: "#90a0b0", c1d: "#68788a", c2: "#f4f9fd", c3: "#3578bd", style: "vest", pattern: "solid", pantsColor: "#506070" },
        { id: "trai_betrai_somi_xanh", side: "trai", label: "Sơ mi xanh da trời gile", c1: "#588ec2", c1d: "#3a6999", c2: "#e1f2ff", c3: "#2f5780", style: "gile", pattern: "check", pantsColor: "#394f66" },
        { id: "trai_betrai_yem_xanh", side: "trai", label: "Sơ mi trắng dây đeo xanh", c1: "#497ea6", c1d: "#2f5d80", c2: "#f0f7fc", c3: "#5cb8a8", style: "suspender", pattern: "solid", pantsColor: "#38556e" },
      ],
      ba: [
        { id: "trai_ba_aodai_xanhlam", side: "trai", label: "Áo dài xanh lam nhã", c1: "#4d7ea8", c1d: "#325b80", c2: "#eef6fc", c3: "#d4e6f5", style: "aodai", pattern: "brocade", pantsColor: "#e4f0f8" },
        { id: "trai_ba_aodai_oaihuong", side: "trai", label: "Áo dài tím oải hương", c1: "#7d6cb3", c1d: "#594a8a", c2: "#f3f0fc", c3: "#d8cef5", style: "aodai", pattern: "wave", pantsColor: "#eae6f7" },
        { id: "trai_ba_aodai_bacha", side: "trai", label: "Áo dài xanh bạc hà dịu", c1: "#4d9c92", c1d: "#31736b", c2: "#ebf8f6", c3: "#cdebe6", style: "aodai", pattern: "lotus", pantsColor: "#e2f3f0" },
      ],
      ong: [
        { id: "trai_ong_vest_ghi", side: "trai", label: "Vest ghi sáng cà vạt xanh", c1: "#7f8f9e", c1d: "#5a6875", c2: "#f5f9fc", c3: "#356ba3", style: "vest", pattern: "solid", pantsColor: "#4b5763" },
        { id: "trai_ong_gile_xanh", side: "trai", label: "Sơ mi xanh phối gile xám", c1: "#62798f", c1d: "#43586b", c2: "#dceeff", c3: "#3a5c7d", style: "gile", pattern: "solid", pantsColor: "#3d4d5c" },
        { id: "trai_ong_aodai_xanhlam", side: "trai", label: "Áo dài gấm xanh lam", c1: "#45739e", c1d: "#2c5275", c2: "#edf6fc", c3: "#cde3f5", style: "aodai_m", pattern: "brocade", pantsColor: "#334d66" },
      ],
    },
  };

  function getOutfits(charType, side) {
    const s = normalizeSide(side);
    const sideMap = OUTFITS_BY_SIDE[s] || OUTFITS_BY_SIDE.gai;
    const list = sideMap[charType] || sideMap[getGroup(charType) === "female" ? "nu" : "nam"];
    return list.map(function (o) {
      return Object.assign({}, o);
    });
  }

  /* =========================================================
     4 PHỤ HUYNH ĐỘC QUYỀN (TÓC ĐEN, KHÁC NHAU HOÀN TOÀN)
     ========================================================= */
  const PARENT_PRESETS = {
    boCoDau: {
      charType: "ong",
      preset: "boCoDau",
      outfit: {
        id: "parent_bo_co_dau",
        side: "gai",
        label: "Vest đen cà vạt đỏ đô",
        c1: "#1a1b20",
        c1d: "#0d0e12",
        c2: "#ffffff",
        c3: "#8a1a24",
        style: "vest",
        pattern: "solid",
        pantsColor: "#14151a",
      },
      hairColor: "#231715",
      hairStyle: "parted",
      accessory: "glasses-thin",
      label: "Bố cô dâu",
    },
    boChuRe: {
      charType: "ong",
      preset: "boChuRe",
      outfit: {
        id: "parent_bo_chu_re",
        side: "trai",
        label: "Vest xanh navy cà vạt vàng đồng",
        c1: "#1a2b4c",
        c1d: "#0f1b33",
        c2: "#ffffff",
        c3: "#c6933c",
        style: "vest",
        pattern: "solid",
        pantsColor: "#13203b",
      },
      hairColor: "#231715",
      hairStyle: "swept",
      accessory: "pocket-square",
      label: "Bố chú rể",
    },
    meCoDau: {
      charType: "ba",
      preset: "meCoDau",
      outfit: {
        id: "parent_me_co_dau",
        side: "gai",
        label: "Áo dài gấm đỏ rượu vang",
        c1: "#7d1527",
        c1d: "#540c19",
        c2: "#fbf2e6",
        c3: "#edd08c",
        style: "aodai",
        pattern: "brocade",
        pantsColor: "#fbf2e6",
      },
      hairColor: "#231715",
      hairStyle: "high-bun",
      accessory: "pearl-necklace",
      label: "Mẹ cô dâu",
    },
    meChuRe: {
      charType: "ba",
      preset: "meChuRe",
      outfit: {
        id: "parent_me_chu_re",
        side: "trai",
        label: "Áo dài gấm xanh lục bảo",
        c1: "#135946",
        c1d: "#0b3b2e",
        c2: "#f6f2e6",
        c3: "#f0cf82",
        style: "aodai",
        pattern: "brocade",
        pantsColor: "#f6f2e6",
      },
      hairColor: "#231715",
      hairStyle: "wavy-shoulder",
      accessory: "earrings-gold",
      label: "Mẹ chú rể",
    },
  };

  function parentPreset(role) {
    const p = PARENT_PRESETS[role] || PARENT_PRESETS.boCoDau;
    return Object.assign({}, p, { outfit: Object.assign({}, p.outfit) });
  }

  /* =========================================================
     MẶC ĐỊNH TÓC & PHỤ KIỆN CHO 6 NHÓM KHÁCH THEO PHE
     ========================================================= */
  const DEFAULT_LOOK_BY_SIDE = {
    gai: {
      nam: { hairStyle: "parted", accessory: "tie-striped", hairColor: "#3b241c" },
      nu: { hairStyle: "long-wavy", accessory: "hairpin-flower", hairColor: "#4f3023" },
      betrai: { hairStyle: "spiky", accessory: "bowtie-color", hairColor: "#33211a" },
      begai: { hairStyle: "pigtails", accessory: "bow", hairColor: "#4a2c20" },
      ong: { hairStyle: "receding", accessory: "glasses-round", hairColor: "#dad6d0" },
      ba: { hairStyle: "bun-low", accessory: "scarf", hairColor: "#d6d2cc" },
    },
    trai: {
      nam: { hairStyle: "undercut", accessory: "glasses-square", hairColor: "#2f221e" },
      nu: { hairStyle: "bob", accessory: "headband", hairColor: "#422a22" },
      betrai: { hairStyle: "bowl", accessory: "glasses-round", hairColor: "#36251f" },
      begai: { hairStyle: "braid", accessory: "headband", hairColor: "#3f2820" },
      ong: { hairStyle: "short", accessory: "pocket-square", hairColor: "#b8b4ae" },
      ba: { hairStyle: "pixie", accessory: "glasses-round", hairColor: "#c4c0ba" },
    },
  };

  /* =========================================================
     HỒ SƠ KHÁCH NGỒI SẴN TẤT ĐỊNH (8 BÀN x 12 GHẾ = 96 TỔ HỢP DUY NHẤT)
     ========================================================= */
  const VALID_TYPES = ["nam", "nu", "betrai", "begai", "ong", "ba"];
  const SEAT_TYPE_PATTERN = ["nu", "nam", "ba", "ong", "nu", "nam", "begai", "nam", "nu", "betrai", "ba", "ong"];
  const GUEST_SKINS = ["#f7d5b9", "#f2c8a7", "#e7b992", "#d9a67e", "#cf976b"];
  const GUEST_HAIR_COLORS = ["#3b241c", "#5c3a28", "#2d221e", "#6e4730", "#452d24", "#7a5136"];
  const ELDER_HAIR_COLORS = ["#dedad4", "#c7c3bc", "#b0aca6", "#9a9690"];

  const HAIR_POOLS = {
    nu: ["long-straight", "long-wavy", "ponytail", "bob", "braid", "bun-low", "half-up"],
    begai: ["pigtails", "braid", "bob", "ponytail", "half-up", "long-straight", "long-wavy"],
    ba: ["bun-low", "bun-high", "pixie", "bob", "half-up", "long-wavy", "braid"],
    nam: ["parted", "undercut", "curly", "short", "spiky", "swept", "center-part"],
    betrai: ["spiky", "bowl", "curly", "short", "parted", "swept", "center-part"],
    ong: ["receding", "short", "parted", "swept", "curly", "center-part", "undercut"],
  };

  const ACCESSORY_POOLS = {
    nu: ["bow", "headband", "hairpin-flower", "scarf", "glasses-round", "pearl", "brooch", "hat", "none"],
    begai: ["bow", "headband", "hairpin-flower", "glasses-round", "scarf", "hat", "pearl", "brooch", "none"],
    ba: ["scarf", "glasses-round", "brooch", "pearl", "hairpin-flower", "glasses-square", "hat", "headband", "none"],
    nam: ["tie-striped", "glasses-square", "pocket-square", "bowtie-color", "glasses-round", "scarf", "hat", "brooch", "none"],
    betrai: ["bowtie-color", "glasses-round", "hat", "scarf", "tie-striped", "glasses-square", "pocket-square", "brooch", "none"],
    ong: ["glasses-round", "scarf", "tie-striped", "pocket-square", "glasses-square", "bowtie-color", "hat", "brooch", "none"],
  };

  // 5 biến thể màu/kiểu mở rộng cho mỗi phe (kết hợp với 3 bộ chuẩn = 8 tổ hợp trang phục riêng/phe)
  const EXTRA_PALETTES = {
    gai: [
      { key: "hongdao", label: "hồng đào", c1: "#f093a8", c1d: "#c9677e", c2: "#fff5f7", c3: "#f7d486", pantsColor: "#f7e8ec", pattern: "flower" },
      { key: "camdat", label: "cam đất dịu", c1: "#d98062", c1d: "#ad5a3f", c2: "#fff4ed", c3: "#f5d79b", pantsColor: "#755240", pattern: "pleat" },
      { key: "vangmat", label: "vàng mật ong", c1: "#dea84f", c1d: "#b37e29", c2: "#fff9ec", c3: "#c95b45", pantsColor: "#70593c", pattern: "lotus" },
      { key: "timca", label: "tím hoa cà", c1: "#c285a3", c1d: "#965c79", c2: "#fdf3f8", c3: "#f2d498", pantsColor: "#f2e4eb", pattern: "brocade" },
      { key: "hanhnhan", label: "hạnh nhân kem", c1: "#cfb18e", c1d: "#a38562", c2: "#fffaf2", c3: "#d47059", pantsColor: "#7a644c", pattern: "check" },
    ],
    trai: [
      { key: "ngoclam", label: "xanh ngọc lam", c1: "#4ba3b5", c1d: "#2f7b8c", c2: "#edf9fc", c3: "#cceef5", pantsColor: "#33545e", pattern: "wave" },
      { key: "reuxam", label: "xanh rêu xám", c1: "#6c9484", c1d: "#4b6e60", c2: "#eff8f4", c3: "#d3ebe0", pantsColor: "#3c544b", pattern: "solid" },
      { key: "xanhtim", label: "xanh tím nhã", c1: "#6e82c9", c1d: "#4c5fa3", c2: "#f0f3fc", c3: "#d4dcf7", pantsColor: "#3c476e", pattern: "lace" },
      { key: "xanhbien", label: "xanh biển dịu", c1: "#528ec4", c1d: "#356a9c", c2: "#edf6fd", c3: "#c8e3fa", pantsColor: "#324d66", pattern: "stripe" },
      { key: "bacsang", label: "xám bạc sáng", c1: "#8c9aa8", c1d: "#667482", c2: "#f5f8fb", c3: "#4d9c92", pantsColor: "#4f5b66", pattern: "check" },
    ],
  };

  function buildGuestOutfits(charType, side) {
    const base = getOutfits(charType, side);
    const extras = EXTRA_PALETTES[side] || EXTRA_PALETTES.gai;
    const styleCycle =
      charType === "nu"
        ? ["aodai", "dress", "dress_midi", "aodai", "dress"]
        : charType === "begai"
          ? ["dress", "aodai", "dress_midi", "dress", "aodai"]
          : charType === "ba"
            ? ["aodai", "aodai", "aodai", "aodai", "aodai"]
            : charType === "betrai"
              ? ["gile", "suspender", "vest", "gile", "aodai_m"]
              : charType === "ong"
                ? ["vest", "gile", "aodai_m", "vest", "gile"]
                : ["vest", "gile", "aodai_m", "vest", "gile"];

    const all = base.slice();
    for (let i = 0; i < extras.length; i++) {
      const p = extras[i];
      const st = styleCycle[i];
      const prefix = st === "aodai" || st === "aodai_m" ? "Áo dài" : st === "dress" || st === "dress_midi" ? "Váy" : st === "gile" ? "Sơ mi gile" : st === "suspender" ? "Sơ mi dây đeo" : "Vest";
      all.push({
        id: side + "_" + charType + "_ex_" + p.key,
        side: side,
        label: prefix + " " + p.label,
        c1: p.c1,
        c1d: p.c1d,
        c2: p.c2,
        c3: p.c3,
        style: st,
        pattern: p.pattern,
        pantsColor: p.pantsColor,
      });
    }
    return all;
  }

  function guestProfile(tableIndex, seatIndex, charType) {
    const t = ((Math.floor(Number(tableIndex) || 0) % 8) + 8) % 8;
    const s = ((Math.floor(Number(seatIndex) || 0) % 12) + 12) % 12;
    const side = t < 4 ? "gai" : "trai";
    const localSlot = (t % 4) * 12 + s; // 0..47 (duy nhất trong mỗi phe)

    const resolvedType = VALID_TYPES.indexOf(charType) >= 0 ? charType : SEAT_TYPE_PATTERN[(s + t * 5) % SEAT_TYPE_PATTERN.length];
    const isElder = resolvedType === "ong" || resolvedType === "ba";

    const outfits = buildGuestOutfits(resolvedType, side); // 8 bộ
    const hairStyles = HAIR_POOLS[resolvedType] || HAIR_POOLS.nu; // 7 kiểu
    const accessories = ACCESSORY_POOLS[resolvedType] || ACCESSORY_POOLS.nu; // 9 món

    // gcd(8, 7) = 1 -> 56 > 48: đảm bảo tuyệt đối KHÔNG trùng cặp (outfit, hairStyle) trên 48 ghế mỗi phe
    const outfit = Object.assign({}, outfits[(localSlot * 3) % outfits.length]);
    const hairStyle = hairStyles[(localSlot * 5) % hairStyles.length];
    const accessory = accessories[(localSlot * 4) % accessories.length];
    const skin = GUEST_SKINS[(localSlot * 2) % GUEST_SKINS.length];
    const hairColor = isElder
      ? ELDER_HAIR_COLORS[(t * 3 + s) % ELDER_HAIR_COLORS.length]
      : GUEST_HAIR_COLORS[(t * 5 + s * 3) % GUEST_HAIR_COLORS.length];

    return {
      charType: resolvedType,
      side: side,
      outfit: outfit,
      skin: skin,
      hairColor: hairColor,
      hairStyle: hairStyle,
      accessory: accessory,
    };
  }

  /* =========================================================
     PHỤ TRỢ VẼ TÓC, TRANG PHỤC & PHỤ KIỆN CHO characterSVG
     ========================================================= */
  function accentColorForSide(side, outfit) {
    if (side === "trai") {
      return outfit && outfit.c3 && outfit.c3 !== "#141418" ? outfit.c3 : "#58b09c";
    }
    return outfit && outfit.c3 && outfit.c3 !== "#141418" ? outfit.c3 : "#e87860";
  }

  function renderBackHair(uid, hairStyle, preset, isFemale, side, accent) {
    if (preset === "bride") {
      return `
        <path d="M24 34 C12 64, 10 104, 16 126 Q50 134 84 126 C90 104, 88 64, 76 34 Z" fill="rgba(255,255,255,0.46)" stroke="rgba(255,255,255,0.82)" stroke-width="1.4" />
        <path d="M23 44 C18 68, 22 86, 30 96 C40 100, 60 100, 70 96 C78 86, 82 68, 77 44 Z" fill="url(#${uid}h)" />
        <circle cx="26" cy="82" r="7" fill="url(#${uid}h)" />
        <circle cx="74" cy="82" r="7" fill="url(#${uid}h)" />
      `;
    }
    if (preset === "meCoDau") {
      return `
        <circle cx="50" cy="19" r="11.5" fill="url(#${uid}h)" />
        <line x1="34" y1="18" x2="67" y2="21" stroke="#f0cf82" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="66" cy="21" r="3.4" fill="#fffaf4" stroke="#d8b566" stroke-width="0.9" />
        <circle cx="61.5" cy="17.5" r="2.3" fill="#fffaf4" stroke="#d8b566" stroke-width="0.8" />
        <circle cx="63.5" cy="24.5" r="2.1" fill="#fffaf4" stroke="#d8b566" stroke-width="0.8" />
        <ellipse cx="50" cy="52" rx="25" ry="20" fill="url(#${uid}h)" />
      `;
    }
    if (preset === "meChuRe") {
      return `
        <path d="M23 44 C17 62, 18 76, 25 84 C34 90, 66 90, 75 84 C82 76, 83 62, 77 44 Z" fill="url(#${uid}h)" />
        <circle cx="24" cy="76" r="6.8" fill="url(#${uid}h)" />
        <circle cx="76" cy="76" r="6.8" fill="url(#${uid}h)" />
        <circle cx="30" cy="82" r="5.5" fill="url(#${uid}h)" />
        <circle cx="70" cy="82" r="5.5" fill="url(#${uid}h)" />
      `;
    }
    if (preset === "groom" || preset === "boCoDau" || preset === "boChuRe") {
      return "";
    }

    switch (hairStyle) {
      case "pigtails": {
        const tieCol = side === "trai" ? "#5e9ad4" : "#e87860";
        return `
          <circle cx="22" cy="54" r="10.5" fill="url(#${uid}h)" />
          <circle cx="78" cy="54" r="10.5" fill="url(#${uid}h)" />
          <circle cx="28" cy="46" r="3.6" fill="${tieCol}" />
          <circle cx="72" cy="46" r="3.6" fill="${tieCol}" />
        `;
      }
      case "ponytail":
        return `
          <path d="M68 38 C82 40, 88 58, 82 82 C78 90, 71 92, 68 84 C73 68, 72 54, 66 44 Z" fill="url(#${uid}h)" />
          <circle cx="71" cy="41" r="3.6" fill="${accent}" />
          <ellipse cx="50" cy="51" rx="24.5" ry="20" fill="url(#${uid}h)" />
        `;
      case "braid":
        return `
          <ellipse cx="50" cy="51" rx="25" ry="21" fill="url(#${uid}h)" />
          <circle cx="26" cy="72" r="5.5" fill="url(#${uid}h)" />
          <circle cx="25" cy="81" r="5" fill="url(#${uid}h)" />
          <circle cx="27" cy="89" r="4.2" fill="url(#${uid}h)" />
          <circle cx="74" cy="72" r="5.5" fill="url(#${uid}h)" />
          <circle cx="75" cy="81" r="5" fill="url(#${uid}h)" />
          <circle cx="73" cy="89" r="4.2" fill="url(#${uid}h)" />
          <circle cx="27" cy="94" r="2.6" fill="${accent}" />
          <circle cx="73" cy="94" r="2.6" fill="${accent}" />
        `;
      case "bun-high":
      case "high-bun":
        return `
          <circle cx="50" cy="20" r="10.5" fill="url(#${uid}h)" />
          <path d="M40 24 Q50 28 60 24" stroke="${accent}" stroke-width="2.2" fill="none" stroke-linecap="round" />
          <ellipse cx="50" cy="52" rx="25" ry="20" fill="url(#${uid}h)" />
        `;
      case "bun-low":
        return `
          <circle cx="24" cy="64" r="7.5" fill="url(#${uid}h)" />
          <circle cx="76" cy="64" r="7.5" fill="url(#${uid}h)" />
          <ellipse cx="50" cy="52" rx="25.5" ry="21" fill="url(#${uid}h)" />
        `;
      case "bob":
        return `
          <path d="M23 44 C20 62, 24 74, 33 77 L67 77 C76 74, 80 62, 77 44 Z" fill="url(#${uid}h)" />
        `;
      case "pixie":
        return `
          <ellipse cx="50" cy="48" rx="25" ry="20" fill="url(#${uid}h)" />
        `;
      case "wavy-shoulder":
      case "long-wavy":
        return `
          <path d="M23 45 C17 66, 20 88, 28 98 C38 103, 62 103, 72 98 C80 88, 83 66, 77 45 Z" fill="url(#${uid}h)" />
          <circle cx="24" cy="78" r="6.5" fill="url(#${uid}h)" />
          <circle cx="76" cy="78" r="6.5" fill="url(#${uid}h)" />
        `;
      case "half-up":
        return `
          <path d="M24 46 C20 70, 23 92, 31 100 C40 104, 60 104, 69 100 C77 92, 80 70, 76 46 Z" fill="url(#${uid}h)" />
          <circle cx="50" cy="23" r="6.5" fill="url(#${uid}h)" />
        `;
      case "long-straight":
        return `
          <path d="M24 46 L21 102 Q50 108 79 102 L76 46 Z" fill="url(#${uid}h)" />
        `;
      default:
        return isFemale
          ? `<path d="M24 46 C20 70, 22 92, 30 100 C40 104, 60 104, 70 100 C78 92, 80 70, 76 46 Z" fill="url(#${uid}h)" />`
          : "";
    }
  }

  function renderFrontHair(uid, hairStyle, preset, hair, hairLight, isFemale) {
    if (preset === "bride") {
      return `
        <path d="M25 48 C25 22, 75 22, 75 48 C70 36, 58 31, 50 37 C42 31, 30 36, 25 48 Z" fill="url(#${uid}h)" />
        <path d="M27 42 C24 54, 26 62, 31 66" stroke="${hair}" stroke-width="3.4" fill="none" stroke-linecap="round" />
        <path d="M73 42 C76 54, 74 62, 69 66" stroke="${hair}" stroke-width="3.4" fill="none" stroke-linecap="round" />
        <path d="M36 31 Q50 26 64 31" stroke="${hairLight}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.65" />
      `;
    }
    if (preset === "groom") {
      return `
        <path d="M25 44 C24 22, 42 15, 60 19 C71 21, 76 31, 74 44 C68 33, 56 29, 44 33 C36 35, 30 38, 25 44 Z" fill="url(#${uid}h)" />
        <path d="M40 23 Q55 18 66 25" stroke="${hairLight}" stroke-width="2.6" fill="none" stroke-linecap="round" />
      `;
    }
    if (preset === "boCoDau") {
      return `
        <path d="M25.5 45 C25 24, 44 21, 56 22 C70 23, 75 32, 74.5 45 C68 35, 52 33, 39 36 C33 37, 29 40, 25.5 45 Z" fill="url(#${uid}h)" />
        <path d="M37 26 L39 35" stroke="#6c5a55" stroke-width="1.3" stroke-linecap="round" opacity="0.8" />
        <path d="M42 28 Q56 25 67 31" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6" />
      `;
    }
    if (preset === "boChuRe") {
      return `
        <path d="M26 44 C26 25, 36 20, 50 19.5 C64 20, 74 25, 74 44 C68 34, 60 30, 50 30.5 C40 30, 32 34, 26 44 Z" fill="url(#${uid}h)" />
        <path d="M35 28 Q50 22 65 28" stroke="${hairLight}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.65" />
        <path d="M39 24 Q50 20 61 24" stroke="${hairLight}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.5" />
      `;
    }
    if (preset === "meCoDau") {
      return `
        <path d="M25.5 46 C26 23, 74 23, 74.5 46 C69 34, 58 31, 50 35 C42 31, 31 34, 25.5 46 Z" fill="url(#${uid}h)" />
        <path d="M36 30 Q50 25 64 30" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6" />
      `;
    }
    if (preset === "meChuRe") {
      return `
        <path d="M25 47 C25 23, 75 23, 75 47 C68 35, 58 31, 46 36 C37 33, 30 37, 25 47 Z" fill="url(#${uid}h)" />
        <path d="M36 30 Q50 25 64 30" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6" />
        <!-- Hoa vàng cài tóc độc quyền Mẹ chú rể -->
        <g transform="translate(68 33)">
          <circle cx="0" cy="-4" r="3" fill="#f5cb5c" />
          <circle cx="3.8" cy="-1.2" r="3" fill="#f5cb5c" />
          <circle cx="2.3" cy="3.2" r="3" fill="#f5cb5c" />
          <circle cx="-2.3" cy="3.2" r="3" fill="#f5cb5c" />
          <circle cx="-3.8" cy="-1.2" r="3" fill="#f5cb5c" />
          <circle cx="0" cy="0" r="2.2" fill="#d4881c" />
        </g>
      `;
    }

    switch (hairStyle) {
      case "parted":
        return `
          <path d="M25.5 45 C25 23, 74 22, 74.5 45 C67 34, 52 32, 38 37 C33 34, 29 38, 25.5 45 Z" fill="url(#${uid}h)" />
          <path d="M38 26 L39 36" stroke="${hairLight}" stroke-width="1.3" opacity="0.7" />
        `;
      case "undercut":
        return `
          <path d="M26 42 C25 22, 38 18, 56 19 C69 20, 74 28, 74 42 C67 33, 56 30, 44 33 C36 35, 30 37, 26 42 Z" fill="url(#${uid}h)" />
          <path d="M38 25 Q52 21 64 26" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.65" />
        `;
      case "curly":
        return `
          <path d="M25 45 C24 24, 76 24, 75 45 C70 36, 63 36, 58 39 C53 34, 47 34, 42 39 C37 35, 30 36, 25 45 Z" fill="url(#${uid}h)" />
          <circle cx="33" cy="29" r="6" fill="url(#${uid}h)" />
          <circle cx="44" cy="25" r="6.5" fill="url(#${uid}h)" />
          <circle cx="56" cy="25" r="6.5" fill="url(#${uid}h)" />
          <circle cx="67" cy="29" r="6" fill="url(#${uid}h)" />
        `;
      case "spiky":
        return `
          <path d="M26 44 L29 28 L38 31 L44 20 L52 28 L60 19 L65 30 L73 27 L74 44 C66 35, 56 34, 50 37 C44 34, 34 35, 26 44 Z" fill="url(#${uid}h)" />
        `;
      case "bowl":
        return `
          <path d="M25 46 C25 22, 75 22, 75 46 C66 40, 34 40, 25 46 Z" fill="url(#${uid}h)" />
          <path d="M35 31 Q50 26 65 31" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6" />
        `;
      case "receding":
        return `
          <path d="M25.5 46 C25 32, 31 25, 39 27 C45 28, 55 28, 61 27 C69 25, 75 32, 74.5 46 C71 37, 65 34, 59 35 C54 32, 46 32, 41 35 C35 34, 29 37, 25.5 46 Z" fill="url(#${uid}h)" />
          <path d="M40 27 Q50 24 60 27" stroke="${hairLight}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.55" />
        `;
      case "swept":
        return `
          <path d="M26 44 C26 23, 38 20, 50 20 C62 20, 74 23, 74 44 C68 33, 58 30, 50 32 C42 30, 32 33, 26 44 Z" fill="url(#${uid}h)" />
          <path d="M36 27 Q50 23 64 27" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6" />
        `;
      case "center-part":
        return `
          <path d="M25 46 C25 23, 75 23, 75 46 C68 36, 56 32, 50 39 C44 32, 32 36, 25 46 Z" fill="url(#${uid}h)" />
        `;
      case "short":
        return `
          <path d="M26 43 C26 23, 74 23, 74 43 C66 34, 56 33, 50 35 C44 33, 34 34, 26 43 Z" fill="url(#${uid}h)" />
        `;
      case "bob":
      case "pixie":
        return `
          <path d="M25 47 C25 23, 75 23, 75 47 C68 37, 56 35, 47 39 C40 35, 31 38, 25 47 Z" fill="url(#${uid}h)" />
          <path d="M35 30 Q50 26 65 30" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6" />
        `;
      default:
        return isFemale
          ? `<path d="M25.5 46 C26 23, 74 23, 74.5 46 C67 36, 59 35, 52 41 C49 34, 42 35, 38 41 C33 36, 28 38, 25.5 46 Z" fill="url(#${uid}h)" />
             <path d="M36 31 Q50 26 64 31" stroke="${hairLight}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6" />`
          : `<path d="M26 44 C26 22, 74 22, 74 44 C66 34, 58 32, 48 37 C42 31, 33 34, 26 44 Z" fill="url(#${uid}h)" />`;
    }
  }

  function renderTorso(uid, preset, outfit, c1, c1d, c2, c3, accessory, side) {
    // 1. Cô dâu Hồng (độc quyền)
    if (preset === "bride") {
      return `
        <path d="M37 74 C40 70, 47 72, 50 75 C53 72, 60 70, 63 74 L65 92 L35 92 Z" fill="url(#${uid}o)" stroke="#e6dfd7" stroke-width="1" />
        <path d="M35 91 L65 91 L83 136 Q50 146 17 136 Z" fill="url(#${uid}o)" stroke="#e3dbd2" stroke-width="1.2" />
        <path d="M41 94 L32 138" stroke="#e4ddd5" stroke-width="1.2" opacity="0.85" />
        <path d="M50 94 L50 141" stroke="#e4ddd5" stroke-width="1.2" opacity="0.85" />
        <path d="M59 94 L68 138" stroke="#e4ddd5" stroke-width="1.2" opacity="0.85" />
        <path d="M36 92 Q50 96 64 92" stroke="#f0d7a0" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="M41 72 Q50 78 59 72" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="2 2.4" fill="none" />
      `;
    }

    // 2. Chú rể Hiệp (độc quyền)
    if (preset === "groom") {
      return `
        <path d="M29 74 C29 70, 71 70, 71 74 L72 122 L28 122 Z" fill="url(#${uid}o)" stroke="#2f313a" stroke-width="1" />
        <polygon points="41,72 59,72 50,99" fill="#ffffff" />
        <path d="M36 73 L47 98 L41 72 Z" fill="#32343e" />
        <path d="M64 73 L53 98 L59 72 Z" fill="#32343e" />
        <polygon points="44,75 50,78 44,81" fill="#121216" />
        <polygon points="56,75 50,78 56,81" fill="#121216" />
        <circle cx="50" cy="78" r="2.2" fill="#2c2d35" />
        <circle cx="50" cy="105" r="1.8" fill="#3a3c46" />
        <circle cx="50" cy="113" r="1.8" fill="#3a3c46" />
        <polygon points="57,89 65,89 63,85 59,86" fill="#ffffff" />
        <circle cx="40" cy="85" r="3.4" fill="#d92b3a" />
        <path d="M37 88 Q40 91 43 88" stroke="#48a868" stroke-width="1.6" fill="none" />
      `;
    }

    // 3. Bố cô dâu — Ông Lê Văn Ái (vest đen + sơ mi trắng + cà vạt đỏ đô, không nơ, không hoa đỏ)
    if (preset === "boCoDau") {
      return `
        <path d="M30 74 C30 70, 70 70, 70 74 L71 121 L29 121 Z" fill="url(#${uid}o)" stroke="#2c2e38" stroke-width="0.9" />
        <polygon points="41.5,72 58.5,72 50,98" fill="#ffffff" />
        <polygon points="48,74 52,74 52.3,94 50,99 47.7,94" fill="#8a1a24" />
        <line x1="48.2" y1="86" x2="51.8" y2="86" stroke="#d9dce3" stroke-width="1.2" />
        <path d="M36 73 L47 97 L41.5 72 Z" fill="#2b2d36" />
        <path d="M64 73 L53 97 L58.5 72 Z" fill="#2b2d36" />
        <circle cx="50" cy="106" r="1.7" fill="#3b3e4a" />
        <circle cx="50" cy="114" r="1.7" fill="#3b3e4a" />
      `;
    }

    // 4. Bố chú rể — Ông Vũ Đình Hướng (vest xanh navy đậm + cà vạt vàng đồng + khăn túi áo)
    if (preset === "boChuRe") {
      return `
        <path d="M30 74 C30 70, 70 70, 70 74 L71 121 L29 121 Z" fill="url(#${uid}o)" stroke="#294270" stroke-width="0.9" />
        <polygon points="41.5,72 58.5,72 50,98" fill="#ffffff" />
        <polygon points="48,74 52,74 52.4,94 50,99 47.6,94" fill="#c6933c" />
        <line x1="48.5" y1="81" x2="51.7" y2="79" stroke="#f5dfa6" stroke-width="1" opacity="0.8" />
        <line x1="48.4" y1="89" x2="51.8" y2="87" stroke="#f5dfa6" stroke-width="1" opacity="0.8" />
        <path d="M36 73 L47 97 L41.5 72 Z" fill="#253d6b" />
        <path d="M64 73 L53 97 L58.5 72 Z" fill="#253d6b" />
        <polygon points="56.5,89 65.5,89 63.5,84 59,85.5" fill="#f5dfa6" />
        <line x1="56.5" y1="89.5" x2="65.5" y2="89.5" stroke="#c6933c" stroke-width="1.2" />
        <circle cx="50" cy="106" r="1.7" fill="#c6933c" />
        <circle cx="50" cy="114" r="1.7" fill="#c6933c" />
      `;
    }

    // 5. Mẹ cô dâu — Bà Lương Thị Mùi (áo dài gấm đỏ rượu vang + chuỗi vòng ngọc trai)
    if (preset === "meCoDau") {
      return `
        <rect x="44" y="68" width="12" height="7" rx="3" fill="${c1}" stroke="#edd08c" stroke-width="1.3" />
        <path d="M34 74 C34 70, 66 70, 66 74 L72 132 C61 136, 39 136, 28 132 Z" fill="url(#${uid}o)" />
        <path d="M35 76 L31 131" stroke="#edd08c" stroke-width="1.2" opacity="0.65" />
        <path d="M65 76 L69 131" stroke="#edd08c" stroke-width="1.2" opacity="0.65" />
        <circle cx="50" cy="98" r="8.5" fill="none" stroke="#edd08c" stroke-width="1.4" opacity="0.88" />
        <circle cx="50" cy="98" r="4.2" fill="none" stroke="#edd08c" stroke-width="1.1" opacity="0.85" />
        <circle cx="50" cy="98" r="1.8" fill="#edd08c" />
        <circle cx="42" cy="114" r="2.2" fill="#edd08c" opacity="0.55" />
        <circle cx="58" cy="114" r="2.2" fill="#edd08c" opacity="0.55" />
        <!-- Chuỗi vòng ngọc trai nổi bật -->
        <path d="M39 75 Q50 85 61 75" stroke="#fffaf4" stroke-width="3.2" stroke-dasharray="0.5 3.6" stroke-linecap="round" fill="none" />
      `;
    }

    // 6. Mẹ chú rể — Bà Nguyễn Thị Nhiên (áo dài gấm xanh lục bảo đậm)
    if (preset === "meChuRe") {
      return `
        <rect x="44" y="68" width="12" height="7" rx="3" fill="${c1}" stroke="#f0cf82" stroke-width="1.3" />
        <path d="M34 74 C34 70, 66 70, 66 74 L72 132 C61 136, 39 136, 28 132 Z" fill="url(#${uid}o)" />
        <path d="M35 76 L31 131" stroke="#f0cf82" stroke-width="1.2" opacity="0.65" />
        <path d="M65 76 L69 131" stroke="#f0cf82" stroke-width="1.2" opacity="0.65" />
        <path d="M36 74 Q50 82 64 74" fill="none" stroke="#f0cf82" stroke-width="1.8" />
        <!-- Hoa văn gấm vàng xanh lục bảo -->
        <path d="M50 88 L56 96 L50 104 L44 96 Z" fill="none" stroke="#f0cf82" stroke-width="1.4" opacity="0.9" />
        <circle cx="50" cy="96" r="2.2" fill="#f0cf82" />
        <path d="M38 112 Q44 108 50 112 T62 112" stroke="#f0cf82" stroke-width="1.2" fill="none" opacity="0.7" />
      `;
    }

    // 7. Các trang phục khách mời đa dạng (aodai, dress, dress_midi, aodai_m, vest, gile, suspender)
    const style = (outfit && outfit.style) || "vest";
    const pattern = (outfit && outfit.pattern) || "solid";
    const tieAccent = accessory === "bowtie-color" ? (side === "trai" ? "#3578bd" : "#de6d56") : c3;

    if (style === "aodai") {
      let patMarkup = "";
      if (pattern === "lotus") {
        patMarkup = `
          <circle cx="50" cy="97" r="6.5" fill="none" stroke="${c3}" stroke-width="1.3" opacity="0.85" />
          <circle cx="50" cy="97" r="2.5" fill="${c3}" opacity="0.75" />
        `;
      } else if (pattern === "wave") {
        patMarkup = `
          <path d="M36 102 Q43 97 50 102 T64 102" stroke="${c3}" stroke-width="1.4" fill="none" opacity="0.85" />
          <path d="M34 114 Q42 109 50 114 T66 114" stroke="${c3}" stroke-width="1.3" fill="none" opacity="0.75" />
        `;
      } else if (pattern === "flower") {
        patMarkup = `
          <circle cx="44" cy="95" r="2.5" fill="${c3}" opacity="0.9" />
          <circle cx="56" cy="103" r="2.5" fill="${c3}" opacity="0.9" />
          <circle cx="46" cy="113" r="2.2" fill="${c2}" opacity="0.85" />
        `;
      } else {
        patMarkup = `
          <path d="M50 89 L57 97 L50 105 L43 97 Z" fill="none" stroke="${c3}" stroke-width="1.3" opacity="0.85" />
          <circle cx="50" cy="97" r="2.2" fill="${c3}" opacity="0.8" />
        `;
      }
      return `
        <rect x="44" y="68" width="12" height="7" rx="3" fill="${c1}" stroke="${c3}" stroke-width="1.2" />
        <path d="M34 74 C34 70, 66 70, 66 74 L72 132 C61 136, 39 136, 28 132 Z" fill="url(#${uid}o)" />
        <path d="M35 76 L31 131" stroke="${c3}" stroke-width="1.1" opacity="0.5" />
        <path d="M65 76 L69 131" stroke="${c3}" stroke-width="1.1" opacity="0.5" />
        <path d="M36 74 Q50 82 64 74" fill="none" stroke="${c3}" stroke-width="1.6" opacity="0.85" />
        ${patMarkup}
      `;
    }

    if (style === "dress") {
      let patMarkup = "";
      if (pattern === "dots") {
        patMarkup = `
          <circle cx="40" cy="106" r="2.2" fill="${c2}" opacity="0.8" />
          <circle cx="54" cy="112" r="2.2" fill="${c2}" opacity="0.8" />
          <circle cx="62" cy="104" r="2" fill="${c2}" opacity="0.8" />
          <circle cx="45" cy="121" r="2.2" fill="${c2}" opacity="0.8" />
        `;
      } else if (pattern === "lace") {
        patMarkup = `<path d="M27 122 Q38 117 50 122 T73 122" stroke="${c2}" stroke-width="1.8" fill="none" opacity="0.85" />`;
      } else {
        patMarkup = `
          <path d="M43 96 L36 129" stroke="${c1d}" stroke-width="1.2" opacity="0.45" />
          <path d="M57 96 L64 129" stroke="${c1d}" stroke-width="1.2" opacity="0.45" />
        `;
      }
      return `
        <path d="M36 73 L64 73 L77 128 Q50 137 23 128 Z" fill="url(#${uid}o)" />
        <path d="M37 93 Q50 97 63 93" stroke="${c3}" stroke-width="4.2" fill="none" stroke-linecap="round" />
        <path d="M40 74 Q50 81 60 74" stroke="${c2}" stroke-width="1.8" fill="none" opacity="0.85" />
        ${patMarkup}
      `;
    }

    if (style === "dress_midi") {
      return `
        <path d="M36 73 L64 73 L71 124 Q50 131 29 124 Z" fill="url(#${uid}o)" />
        <polygon points="43,73 57,73 50,84" fill="${c2}" opacity="0.9" />
        <path d="M37 92 Q50 95 63 92" stroke="${c3}" stroke-width="3.2" fill="none" stroke-linecap="round" />
        <circle cx="50" cy="93.5" r="3" fill="${c3}" />
        <path d="M47 95 L44 103" stroke="${c3}" stroke-width="1.8" stroke-linecap="round" />
        <path d="M53 95 L56 103" stroke="${c3}" stroke-width="1.8" stroke-linecap="round" />
      `;
    }

    if (style === "aodai_m") {
      return `
        <rect x="43.5" y="68" width="13" height="7" rx="3" fill="${c1}" stroke="${c3}" stroke-width="1.2" />
        <path d="M31 74 L69 74 L73 126 C60 130, 40 130, 27 126 Z" fill="url(#${uid}o)" />
        <path d="M50 85 L59 95 L50 105 L41 95 Z" fill="none" stroke="${c3}" stroke-width="1.6" />
        <circle cx="50" cy="95" r="3.2" fill="${c3}" opacity="0.8" />
        <line x1="33" y1="76" x2="30" y2="125" stroke="${c3}" stroke-width="1.1" opacity="0.45" />
        <line x1="67" y1="76" x2="70" y2="125" stroke="${c3}" stroke-width="1.1" opacity="0.45" />
      `;
    }

    if (style === "gile") {
      const neckwear =
        accessory === "bowtie-color"
          ? `<polygon points="45,75 50,78 45,81" fill="${tieAccent}" /><polygon points="55,75 50,78 55,81" fill="${tieAccent}" /><circle cx="50" cy="78" r="1.8" fill="${c2}" />`
          : `<polygon points="48.2,75 51.8,75 51.4,92 50,95 48.6,92" fill="${c3}" />`;
      return `
        <!-- Sơ mi bên trong -->
        <path d="M30 74 C30 70, 70 70, 70 74 L70 120 L30 120 Z" fill="${c2}" />
        <!-- Áo gile bên ngoài -->
        <path d="M35 73 L43 73 L50 93 L57 73 L65 73 L67 118 L33 118 Z" fill="url(#${uid}o)" stroke="${c1d}" stroke-width="1" />
        ${pattern === "check" ? `<line x1="39" y1="78" x2="39" y2="116" stroke="${c2}" stroke-width="0.9" opacity="0.35" /><line x1="61" y1="78" x2="61" y2="116" stroke="${c2}" stroke-width="0.9" opacity="0.35" />` : ""}
        ${neckwear}
        <circle cx="50" cy="100" r="1.7" fill="${c2}" />
        <circle cx="50" cy="107" r="1.7" fill="${c2}" />
        <circle cx="50" cy="114" r="1.7" fill="${c2}" />
      `;
    }

    if (style === "suspender") {
      return `
        <path d="M30 74 C30 70, 70 70, 70 74 L70 120 L30 120 Z" fill="${c2}" />
        <!-- Quần yếm thấp + dây đeo chữ Y -->
        <rect x="30" y="103" width="40" height="18" rx="3" fill="url(#${uid}o)" />
        <rect x="38" y="73" width="4.5" height="32" rx="2" fill="${c1}" />
        <rect x="57.5" y="73" width="4.5" height="32" rx="2" fill="${c1}" />
        <circle cx="40.2" cy="105" r="1.8" fill="${c3}" />
        <circle cx="59.8" cy="105" r="1.8" fill="${c3}" />
        <polygon points="45,75 50,78 45,81" fill="${tieAccent}" />
        <polygon points="55,75 50,78 55,81" fill="${tieAccent}" />
        <circle cx="50" cy="78" r="1.8" fill="${c1}" />
      `;
    }

    // Default: Guest Vest
    const isBow = accessory === "bowtie-color";
    const isStripedTie = accessory === "tie-striped";
    const neckPiece = isBow
      ? `<polygon points="44.5,75 50,78 44.5,81" fill="${tieAccent}" /><polygon points="55.5,75 50,78 55.5,81" fill="${tieAccent}" /><circle cx="50" cy="78" r="1.8" fill="${c2}" />`
      : `
        <polygon points="48,75 52,75 51.6,94 50,98 48.4,94" fill="${c3}" />
        ${
          isStripedTie
            ? `<line x1="48.4" y1="80" x2="51.6" y2="78" stroke="${c2}" stroke-width="1.2" />
               <line x1="48.4" y1="86" x2="51.6" y2="84" stroke="${c2}" stroke-width="1.2" />
               <line x1="48.4" y1="92" x2="51.6" y2="90" stroke="${c2}" stroke-width="1.2" />`
            : ""
        }
      `;
    return `
      <path d="M30 74 C30 70, 70 70, 70 74 L71 120 L29 120 Z" fill="url(#${uid}o)" />
      ${
        pattern === "stripe"
          ? `<line x1="36" y1="76" x2="36" y2="119" stroke="${c2}" stroke-width="0.9" opacity="0.22" />
             <line x1="64" y1="76" x2="64" y2="119" stroke="${c2}" stroke-width="0.9" opacity="0.22" />`
          : ""
      }
      <polygon points="42,72 58,72 50,96" fill="${c2}" />
      ${neckPiece}
      <path d="M36 74 L47 96 L42 73 Z" fill="${c1d}" opacity="0.85" />
      <path d="M64 74 L53 96 L58 73 Z" fill="${c1d}" opacity="0.85" />
      ${
        accessory === "pocket-square"
          ? `<polygon points="57,89 65,89 63,84 59,85.5" fill="${c3}" />`
          : `<rect x="57" y="86" width="7" height="2.4" rx="1" fill="${c2}" />`
      }
    `;
  }

  function renderAccessory(accessory, preset, side, outfit) {
    if (preset === "bride" || preset === "groom") return { faceAcc: "", headAcc: "", bodyAcc: "" };

    const accColor = side === "trai" ? "#4d9c92" : "#e87860";
    const accLight = side === "trai" ? "#c8ebe5" : "#ffd6cc";
    const goldColor = "#e8be66";

    if (preset === "boCoDau") {
      return {
        faceAcc: `
          <rect x="34.2" y="46.2" width="12.6" height="9.2" rx="3.2" fill="rgba(255,255,255,0.16)" stroke="#b89b5e" stroke-width="1.25" />
          <rect x="53.2" y="46.2" width="12.6" height="9.2" rx="3.2" fill="rgba(255,255,255,0.16)" stroke="#b89b5e" stroke-width="1.25" />
          <line x1="46.8" y1="50.5" x2="53.2" y2="50.5" stroke="#b89b5e" stroke-width="1.25" />
        `,
        headAcc: "",
        bodyAcc: "",
      };
    }
    if (preset === "boChuRe" || preset === "meCoDau" || preset === "meChuRe") {
      return { faceAcc: "", headAcc: "", bodyAcc: "" };
    }

    switch (accessory) {
      case "glasses-round":
        return {
          faceAcc: `
            <circle cx="40.5" cy="51" r="6" fill="rgba(255,255,255,0.18)" stroke="#c79a4b" stroke-width="1.35" />
            <circle cx="59.5" cy="51" r="6" fill="rgba(255,255,255,0.18)" stroke="#c79a4b" stroke-width="1.35" />
            <line x1="46.5" y1="51" x2="53.5" y2="51" stroke="#c79a4b" stroke-width="1.35" />
          `,
          headAcc: "",
          bodyAcc: "",
        };
      case "glasses-square":
        return {
          faceAcc: `
            <rect x="34.2" y="46.2" width="12.6" height="9.4" rx="2.4" fill="rgba(255,255,255,0.14)" stroke="#3e4756" stroke-width="1.5" />
            <rect x="53.2" y="46.2" width="12.6" height="9.4" rx="2.4" fill="rgba(255,255,255,0.14)" stroke="#3e4756" stroke-width="1.5" />
            <line x1="46.8" y1="50.5" x2="53.2" y2="50.5" stroke="#3e4756" stroke-width="1.5" />
          `,
          headAcc: "",
          bodyAcc: "",
        };
      case "glasses-thin":
        return {
          faceAcc: `
            <rect x="34.5" y="46.8" width="12" height="8.6" rx="3" fill="rgba(255,255,255,0.14)" stroke="#8b95a5" stroke-width="1.15" />
            <rect x="53.5" y="46.8" width="12" height="8.6" rx="3" fill="rgba(255,255,255,0.14)" stroke="#8b95a5" stroke-width="1.15" />
            <line x1="46.5" y1="50.8" x2="53.5" y2="50.8" stroke="#8b95a5" stroke-width="1.15" />
          `,
          headAcc: "",
          bodyAcc: "",
        };
      case "bow":
        return {
          faceAcc: "",
          headAcc: `
            <g transform="translate(65 29) rotate(14)">
              <polygon points="-7,-4 0,0 -7,4" fill="${accColor}" />
              <polygon points="7,-4 0,0 7,4" fill="${accColor}" />
              <circle cx="0" cy="0" r="2.2" fill="${accLight}" />
            </g>
          `,
          bodyAcc: "",
        };
      case "headband":
        return {
          faceAcc: "",
          headAcc: `
            <path d="M27 39 C31 23, 69 23, 73 39" fill="none" stroke="${accColor}" stroke-width="3.2" stroke-linecap="round" />
            <circle cx="62" cy="27" r="2.4" fill="${accLight}" />
          `,
          bodyAcc: "",
        };
      case "hairpin-flower": {
        const petal = side === "trai" ? "#8dc7e8" : "#f7a8b8";
        return {
          faceAcc: "",
          headAcc: `
            <g transform="translate(33 34)">
              <circle cx="0" cy="-2.8" r="2.3" fill="${petal}" />
              <circle cx="2.7" cy="0.5" r="2.3" fill="${petal}" />
              <circle cx="-2.7" cy="0.5" r="2.3" fill="${petal}" />
              <circle cx="0" cy="2.6" r="2.3" fill="${petal}" />
              <circle cx="0" cy="0" r="1.5" fill="#fff3b0" />
            </g>
          `,
          bodyAcc: "",
        };
      }
      case "hat": {
        const hatCol = outfit && outfit.c1 ? outfit.c1 : accColor;
        const hatDark = outfit && outfit.c1d ? outfit.c1d : accColor;
        return {
          faceAcc: "",
          headAcc: `
            <path d="M24 34 C26 19, 64 15, 76 31 C64 29, 36 31, 24 34 Z" fill="${hatCol}" stroke="${hatDark}" stroke-width="1.2" />
            <circle cx="52" cy="18" r="2.2" fill="${hatDark}" />
          `,
          bodyAcc: "",
        };
      }
      case "scarf":
        return {
          faceAcc: "",
          headAcc: "",
          bodyAcc: `
            <path d="M39 71 Q50 77 61 71 L63 76 Q50 82 37 76 Z" fill="${accColor}" />
            <path d="M55 76 L61 90 L55 91 L51 77 Z" fill="${accLight}" stroke="${accColor}" stroke-width="0.9" />
          `,
        };
      case "pearl":
        return {
          faceAcc: "",
          headAcc: "",
          bodyAcc: `
            <path d="M42 74 Q50 80 58 74" fill="none" stroke="${goldColor}" stroke-width="1.1" />
            <circle cx="50" cy="79" r="2.4" fill="#fffaf4" stroke="${goldColor}" stroke-width="0.8" />
          `,
        };
      case "brooch":
        return {
          faceAcc: "",
          headAcc: "",
          bodyAcc: `
            <circle cx="40.5" cy="84.5" r="2.8" fill="${accLight}" stroke="${goldColor}" stroke-width="1.1" />
            <circle cx="40.5" cy="84.5" r="1.2" fill="${accColor}" />
          `,
        };
      default:
        return { faceAcc: "", headAcc: "", bodyAcc: "" };
    }
  }

  /**
   * Nhân vật Chibi minh họa toàn thân / ngồi (viewBox 0 0 100 154 | seated 0 14 100 105)
   */
  function characterSVG(opts) {
    const o = opts || {};
    const uid = "ch" + ++uidCounter;
    const preset = o.preset || o.special || null;
    const isBride = preset === "bride";
    const isGroom = preset === "groom";
    const isParentPreset =
      preset === "boCoDau" || preset === "boChuRe" || preset === "meCoDau" || preset === "meChuRe";

    const pData = isParentPreset ? PARENT_PRESETS[preset] : null;
    const type = pData ? pData.charType : isBride ? "nu" : isGroom ? "nam" : o.charType || "nu";
    const group = getGroup(type);
    const isFemale = group === "female";
    const isKid = type === "betrai" || type === "begai";
    const isElder = type === "ong" || type === "ba";

    const inferredSide = normalizeSide(o.side || (o.outfit && o.outfit.side) || (pData && pData.outfit.side));
    const sideOutfits = getOutfits(type, inferredSide);
    const outfit = pData
      ? pData.outfit
      : typeof o.outfit === "object" && o.outfit
        ? o.outfit
        : sideOutfits[0];

    const skin = o.skin || "#f9dbc1";
    const skinShade = SKIN_SHADES[skin] || "#e5bc9c";

    const defaultLook = (DEFAULT_LOOK_BY_SIDE[inferredSide] || DEFAULT_LOOK_BY_SIDE.gai)[type] || {
      hairStyle: isFemale ? "long-wavy" : "parted",
      accessory: "none",
      hairColor: "#3b241c",
    };

    const hairStyle = pData ? pData.hairStyle : o.hairStyle || defaultLook.hairStyle;
    const accessory = pData ? pData.accessory : o.accessory !== undefined ? o.accessory : defaultLook.accessory;

    let hair;
    if (isBride) {
      hair = "#4c2b21";
    } else if (isGroom) {
      hair = "#1f1412";
    } else if (isParentPreset) {
      hair = "#231715";
    } else if (isElder) {
      // Khách Ông/Bà luôn tóc bạc hoặc muối tiêu (không bao giờ tóc đen)
      hair = o.hairColor && !isDarkHex(o.hairColor) ? o.hairColor : defaultLook.hairColor;
    } else {
      hair = o.hairColor || defaultLook.hairColor;
    }

    const hairLight =
      o.hairLight ||
      (isBride
        ? "#7c4c3c"
        : isGroom
          ? "#48332d"
          : isParentPreset
            ? "#4b3b38"
            : isElder
              ? lightenHex(hair, 0.42)
              : lightenHex(hair, 0.28));

    const c1 = isBride ? "#ffffff" : isGroom ? "#1b1c22" : outfit.c1 || "#c7ae8e";
    const c1d = isBride ? "#e8e2da" : isGroom ? "#0b0b0e" : outfit.c1d || c1;
    const c2 = isBride || isGroom ? "#ffffff" : outfit.c2 || "#fffaf4";
    const c3 = isGroom ? "#141418" : outfit.c3 || "#f0cf88";

    const scaleY = isKid ? 0.85 : 1;
    const ty = isKid ? 20 : 0;

    const classes = ["av"];
    if (o.wave) classes.push("av--wave");
    if (o.walk) classes.push("av--walk");
    if (o.toast) classes.push("av--toast");
    if (o.clap) classes.push("av--clap");
    if (o.tipsy) classes.push("av--tipsy");
    if (o.facingLeft) classes.push("av--flip");

    const blinkDelay = typeof o.blinkDelay === "number" ? o.blinkDelay : (uidCounter % 7) * 0.65;
    const hasKhanDong = !preset && outfit.style === "aodai_m" && outfit.id === "aodai_blue";

    // Chân & giày
    const pantsColor = isBride
      ? "#f7f3ee"
      : isGroom
        ? "#14151a"
        : outfit.pantsColor || (outfit.style === "aodai" ? c2 : "#2e282b");
    const shoeColor = isBride ? "#ede5dc" : inferredSide === "trai" && !isParentPreset ? "#263240" : "#3a231e";
    const legs = o.seated
      ? ""
      : `
        <ellipse cx="50" cy="147" rx="22" ry="4.5" fill="rgba(16,4,6,0.34)" />
        <g class="av-leg-l">
          <rect x="37" y="112" width="10.5" height="29" rx="5.2" fill="${pantsColor}" />
          <path d="M35 139 C35 135, 48 135, 48 140 C48 144, 34 144, 35 139 Z" fill="${shoeColor}" />
        </g>
        <g class="av-leg-r">
          <rect x="52.5" y="112" width="10.5" height="29" rx="5.2" fill="${pantsColor}" />
          <path d="M52 140 C52 135, 65 135, 65 139 C66 144, 52 144, 52 140 Z" fill="${shoeColor}" />
        </g>
      `;

    const accent = accentColorForSide(inferredSide, outfit);
    const backHair = renderBackHair(uid, hairStyle, preset, isFemale, inferredSide, accent);
    const torso = renderTorso(uid, preset, outfit, c1, c1d, c2, c3, accessory, inferredSide);
    const accParts = renderAccessory(accessory, preset, inferredSide, outfit);

    // Bó hoa cưới độc quyền của Cô dâu Hồng
    const bouquet = isBride
      ? `<g transform="translate(50 105)">
           <circle cx="-6" cy="-2" r="6" fill="#f7b2be" />
           <circle cx="6" cy="-2" r="6" fill="#fff5eb" />
           <circle cx="0" cy="-6" r="6.5" fill="#e65c72" />
           <circle cx="0" cy="2" r="5" fill="#f5d48e" />
         </g>`
      : "";

    // Ly champagne (luôn có sẵn trong SVG để toggle .av--toast không giật DOM)
    const glass = `<g class="av-glass" transform="translate(79 36)">
         <path d="M-4.5 -10 L4.5 -10 L2.5 2 L-2.5 2 Z" fill="#ffe999" stroke="#fff8e1" stroke-width="1.2" />
         <line x1="0" y1="2" x2="0" y2="9" stroke="#fff8e1" stroke-width="1.4" />
         <line x1="-3.5" y1="9" x2="3.5" y2="9" stroke="#fff8e1" stroke-width="1.4" />
       </g>`;

    const isSleevelessStyle =
      isBride || (!isParentPreset && (outfit.style === "dress" || outfit.style === "dress_midi"));
    const isShirtArm = !preset && (outfit.style === "gile" || outfit.style === "suspender");
    const armStroke = isSleevelessStyle ? skin : isShirtArm ? c2 : c1;
    const puffSleeveL = isBride
      ? `<circle cx="34" cy="77" r="6" fill="#ffffff" stroke="#e3dbd2" stroke-width="1" />`
      : isSleevelessStyle
        ? `<circle cx="34" cy="77" r="5.4" fill="${c1}" />`
        : "";
    const puffSleeveR = isBride
      ? `<circle cx="66" cy="77" r="6" fill="#ffffff" stroke="#e3dbd2" stroke-width="1" />`
      : isSleevelessStyle
        ? `<circle cx="66" cy="77" r="5.4" fill="${c1}" />`
        : "";

    const leftArm = `
      <g class="av-arm-l">
        <path class="av-fan-trail" d="M12 68 Q18 92 26 112" stroke="#ffe799" stroke-width="4" stroke-linecap="round" fill="none" />
        <path class="av-fan-trail" d="M6 76 Q12 96 20 112" stroke="#ff85a2" stroke-width="2.5" stroke-linecap="round" fill="none" />
        ${puffSleeveL}
        <path d="M33 78 C24 86, 24 102, 29 110" stroke="${armStroke}" stroke-width="${isSleevelessStyle ? 7.5 : 9}" stroke-linecap="round" fill="none" />
        <circle cx="29" cy="111" r="4.6" fill="${skin}" />
      </g>
    `;

    const rightArmRaised = o.wave || o.toast || o.seated;
    const rightArm = rightArmRaised
      ? `
        <g class="av-arm-r av-wave-arm">
          <path class="av-fan-trail" d="M88 42 Q94 64 82 84" stroke="#ffe799" stroke-width="4" stroke-linecap="round" fill="none" />
          <path class="av-fan-trail" d="M94 50 Q98 68 88 84" stroke="#ff85a2" stroke-width="2.5" stroke-linecap="round" fill="none" />
          ${puffSleeveR}
          <path d="M67 78 C77 70, 82 58, 80 46" stroke="${armStroke}" stroke-width="${isSleevelessStyle ? 7.5 : 9}" stroke-linecap="round" fill="none" />
          <circle cx="80" cy="44" r="4.8" fill="${skin}" />
          ${glass}
        </g>
      `
      : `
        <g class="av-arm-r">
          <path class="av-fan-trail" d="M88 68 Q82 92 74 112" stroke="#ffe799" stroke-width="4" stroke-linecap="round" fill="none" />
          <path class="av-fan-trail" d="M94 76 Q88 96 80 112" stroke="#ff85a2" stroke-width="2.5" stroke-linecap="round" fill="none" />
          ${puffSleeveR}
          <path d="M67 78 C76 86, 76 102, 71 110" stroke="${armStroke}" stroke-width="${isSleevelessStyle ? 7.5 : 9}" stroke-linecap="round" fill="none" />
          <circle cx="71" cy="111" r="4.6" fill="${skin}" />
        </g>
      `;

    const headdress = isBride
      ? `
        <path d="M33 28 L39 18 L45 25 L50 15 L55 25 L61 18 L67 28 Z" fill="#f5dca4" stroke="#cfa052" stroke-width="1.3" stroke-linejoin="round" />
        <circle cx="39" cy="17.5" r="2" fill="#ffffff" />
        <circle cx="50" cy="14.5" r="2.6" fill="#ffffff" />
        <circle cx="61" cy="17.5" r="2" fill="#ffffff" />
      `
      : hasKhanDong
        ? `
          <path d="M25 34 Q50 18 75 34 L73 41 Q50 27 27 41 Z" fill="${c1}" stroke="${c3}" stroke-width="2" />
          <circle cx="50" cy="30" r="3.8" fill="${c3}" />
        `
        : accParts.headAcc;

    // Hoa tai riêng cho Cô dâu (ngọc trai) và Mẹ chú rể (vàng)
    const earrings = isBride
      ? `<circle cx="26.5" cy="56" r="2.6" fill="#ffffff" stroke="#e8c684" stroke-width="0.9" />
         <circle cx="73.5" cy="56" r="2.6" fill="#ffffff" stroke="#e8c684" stroke-width="0.9" />`
      : preset === "meChuRe"
        ? `<circle cx="26.5" cy="55.5" r="2.5" fill="#f5cb5c" stroke="#c88d1e" stroke-width="0.9" />
           <circle cx="73.5" cy="55.5" r="2.5" fill="#f5cb5c" stroke="#c88d1e" stroke-width="0.9" />`
        : "";

    // Ria mép: Bố chú rể có ria mép nhẹ màu đen; Ông khách cao tuổi có ria bạc/muối tiêu
    const mustache =
      preset === "boChuRe"
        ? `<path d="M43 58.6 Q46.5 56.6 50 58.3 Q53.5 56.6 57 58.6" stroke="#231715" stroke-width="1.9" fill="none" stroke-linecap="round" />`
        : !isParentPreset && type === "ong"
          ? `<path d="M41.5 58.8 Q45.8 56.5 50 58.8 Q54.2 56.5 58.5 58.8" stroke="${hair}" stroke-width="2.3" fill="none" stroke-linecap="round" />`
          : "";

    const frontHair = renderFrontHair(uid, hairStyle, preset, hair, hairLight, isFemale);

    const eyebrows = isGroom
      ? `<path d="M34.5 43.5 L45.5 42.5" stroke="#1f1412" stroke-width="2.2" fill="none" stroke-linecap="round" />
         <path d="M54.5 42.5 L65.5 43.5" stroke="#1f1412" stroke-width="2.2" fill="none" stroke-linecap="round" />`
      : preset === "boCoDau" || preset === "boChuRe"
        ? `<path d="M35 43.5 Q40.5 41.8 45.5 43.2" stroke="#231715" stroke-width="1.9" fill="none" stroke-linecap="round" />
           <path d="M54.5 43.2 Q59.5 41.8 65 43.5" stroke="#231715" stroke-width="1.9" fill="none" stroke-linecap="round" />`
        : `<path d="M36 44 Q41 42 45 44" stroke="${hair}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.72" />
           <path d="M55 44 Q59 42 64 44" stroke="${hair}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.72" />`;

    const eyesMarkup = isBride
      ? `<path d="M35.5 49 Q37 46 40.5 46.8" stroke="#2c1712" stroke-width="1.6" fill="none" stroke-linecap="round" />
         <path d="M64.5 49 Q63 46 59.5 46.8" stroke="#2c1712" stroke-width="1.6" fill="none" stroke-linecap="round" />
         <ellipse cx="40.5" cy="51.2" rx="3.7" ry="4.4" fill="#2c1712" />
         <ellipse cx="59.5" cy="51.2" rx="3.7" ry="4.4" fill="#2c1712" />
         <circle cx="42" cy="49.4" r="1.6" fill="#ffffff" />
         <circle cx="61" cy="49.4" r="1.6" fill="#ffffff" />
         <circle cx="39.4" cy="53" r="0.9" fill="#ffe6ec" />
         <circle cx="58.4" cy="53" r="0.9" fill="#ffe6ec" />`
      : isGroom
        ? `<ellipse cx="40.2" cy="50.8" rx="3.6" ry="3.3" fill="#1d120f" />
           <ellipse cx="59.8" cy="50.8" rx="3.6" ry="3.3" fill="#1d120f" />
           <circle cx="41.4" cy="49.8" r="1.3" fill="#ffffff" />
           <circle cx="61" cy="49.8" r="1.3" fill="#ffffff" />`
        : `<ellipse cx="40.5" cy="51" rx="3.4" ry="4.1" fill="#231410" />
           <ellipse cx="59.5" cy="51" rx="3.4" ry="4.1" fill="#231410" />
           <circle cx="41.7" cy="49.5" r="1.4" fill="#ffffff" />
           <circle cx="60.7" cy="49.5" r="1.4" fill="#ffffff" />
           <circle cx="39.5" cy="52.5" r="0.7" fill="#ffffff" opacity="0.8" />
           <circle cx="58.5" cy="52.5" r="0.7" fill="#ffffff" opacity="0.8" />`;

    const mouthMarkup = isBride
      ? `<path d="M44.5 60 Q50 65.5 55.5 60 Q50 62 44.5 60 Z" fill="#e84c6c" stroke="#c73253" stroke-width="0.9" />`
      : isGroom
        ? `<path d="M43.5 59.2 Q50 66 56.5 59.2 Z" fill="#ffffff" stroke="#8f2d2b" stroke-width="1.5" stroke-linejoin="round" />`
        : preset === "meCoDau" || preset === "meChuRe"
          ? `<path d="M45 60.5 Q50 64.5 55 60.5" stroke="#b8384a" stroke-width="2" fill="none" stroke-linecap="round" />`
          : `<path d="M45 60.5 Q50 64.5 55 60.5" stroke="#9e3230" stroke-width="2" fill="none" stroke-linecap="round" />`;

    const face = o.back
      ? `
        <circle cx="50" cy="48" r="23.5" fill="url(#${uid}h)" />
        ${headdress}
      `
      : `
        <circle cx="26.5" cy="50" r="4.5" fill="${skinShade}" />
        <circle cx="73.5" cy="50" r="4.5" fill="${skinShade}" />
        ${earrings}
        <rect x="45.5" y="65" width="9" height="8" rx="4" fill="${skinShade}" />
        <path d="M26.5 46 C26.5 29, 73.5 29, 73.5 46 C73.5 63, 62 70.5, 50 70.5 C38 70.5, 26.5 63, 26.5 46 Z" fill="url(#${uid}s)" />
        ${frontHair}
        ${eyebrows}
        <g class="av-eyes" style="animation-delay:${blinkDelay.toFixed(2)}s">
          ${eyesMarkup}
        </g>
        ${accParts.faceAcc}
        ${mustache}
        <ellipse class="av-blush" cx="34" cy="56.5" rx="4.8" ry="2.6" fill="${isBride ? "#ff7b93" : "#f28482"}" opacity="${isBride ? 0.56 : 0.44}" />
        <ellipse class="av-blush" cx="66" cy="56.5" rx="4.8" ry="2.6" fill="${isBride ? "#ff7b93" : "#f28482"}" opacity="${isBride ? 0.56 : 0.44}" />
        ${mouthMarkup}
        ${headdress}
      `;

    const vb = o.seated ? "0 14 100 105" : "0 0 100 154";
    return `
      <svg class="${classes.join(" ")}" viewBox="${vb}" aria-hidden="true">
        <defs>
          <radialGradient id="${uid}s" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stop-color="${skin}" />
            <stop offset="100%" stop-color="${skinShade}" />
          </radialGradient>
          <linearGradient id="${uid}o" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}" />
            <stop offset="100%" stop-color="${c1d}" />
          </linearGradient>
          <linearGradient id="${uid}h" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${hairLight}" />
            <stop offset="45%" stop-color="${hair}" />
            <stop offset="100%" stop-color="${hair}" />
          </linearGradient>
        </defs>
        <g transform="translate(0 ${ty}) scale(1 ${scaleY})">
          ${legs}
          <g class="av-body">
            ${backHair}
            ${leftArm}
            ${rightArm}
            ${torso}
            ${accParts.bodyAcc}
            ${bouquet}
            ${face}
          </g>
        </g>
      </svg>
    `;
  }

  /**
   * Stage 1: Cổng hoa (1200×800 full-screen illustrated SVG)
   */
  function congHoaBG(cfg) {
    const uid = "bg" + ++uidCounter;
    const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const venue = (cfg && cfg.onlineParty && cfg.onlineParty.venueName) || "Tư gia nhà trai";
    const bulbs = [];
    for (let i = 0; i < 15; i++) {
      const x = 40 + i * 80;
      const y1 = 42 + Math.sin(i * 0.45) * 18;
      const y2 = 86 + Math.cos(i * 0.42) * 16;
      bulbs.push(`<circle cx="${x}" cy="${y1}" r="4.5" fill="#ffe7a6" opacity="0.92" />`);
      bulbs.push(`<circle cx="${x}" cy="${y2}" r="3.8" fill="#ffd982" opacity="0.8" />`);
    }

    return `
      <svg class="world-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="${uid}-cSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1b070b"/>
            <stop offset="55%" stop-color="#4b1017"/>
            <stop offset="100%" stop-color="#691720"/>
          </linearGradient>
          <linearGradient id="${uid}-cPlaza" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3c1518"/>
            <stop offset="100%" stop-color="#220a0d"/>
          </linearGradient>
          <linearGradient id="${uid}-cCarpet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7c1116"/>
            <stop offset="100%" stop-color="#b51f26"/>
          </linearGradient>
          <radialGradient id="${uid}-cGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffdfa0" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#ffdfa0" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <rect width="1200" height="500" fill="url(#${uid}-cSky)"/>
        <path d="M0 36 Q300 90 600 40 T1200 44" stroke="#ecca84" stroke-width="1.5" fill="none" opacity="0.5"/>
        <path d="M0 84 Q300 120 600 80 T1200 92" stroke="#ecca84" stroke-width="1.2" fill="none" opacity="0.4"/>
        ${bulbs.join("")}

        <rect x="60" y="135" width="1080" height="360" rx="8" fill="#3a0d12" stroke="#7d252b" stroke-width="2"/>
        <rect x="60" y="135" width="1080" height="18" fill="#8b5d27"/>
        ${[130, 265, 855, 990]
          .map(
            (x) => `
            <path d="M${x} 420 L${x} 275 A40 40 0 0 1 ${x + 80} 275 L${x + 80} 420 Z" fill="#f9d89c" opacity="0.22" stroke="#cfa052" stroke-width="2"/>
            <line x1="${x + 40}" y1="235" x2="${x + 40}" y2="420" stroke="#cfa052" stroke-width="1.2" opacity="0.5"/>
            <line x1="${x}" y1="330" x2="${x + 80}" y2="330" stroke="#cfa052" stroke-width="1.2" opacity="0.5"/>
          `
          )
          .join("")}

        <rect x="105" y="175" width="255" height="58" rx="10" fill="#5e1116" stroke="#ecca84" stroke-width="1.8"/>
        <text x="232" y="198" text-anchor="middle" fill="#ecca84" font-size="11" letter-spacing="2" font-family="Be Vietnam Pro,sans-serif">ĐỊA ĐIỂM TỔ CHỨC</text>
        <text x="232" y="220" text-anchor="middle" fill="#fffaf4" font-size="13.5" font-weight="600" font-family="Noto Serif Display,Georgia,serif">${esc(venue)}</text>

        <circle cx="965" cy="204" r="34" fill="#6b1116" stroke="#ecca84" stroke-width="2.5"/>
        <circle cx="965" cy="204" r="28" fill="none" stroke="#ecca84" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="965" y="214" text-anchor="middle" fill="#f3d79d" font-size="28" font-family="serif">囍</text>

        <rect y="490" width="1200" height="310" fill="url(#${uid}-cPlaza)"/>
        <line x1="0" y1="540" x2="1200" y2="540" stroke="rgba(236,202,132,0.12)"/>
        <line x1="0" y1="610" x2="1200" y2="610" stroke="rgba(236,202,132,0.12)"/>
        <line x1="0" y1="700" x2="1200" y2="700" stroke="rgba(236,202,132,0.12)"/>

        <polygon points="485,495 715,495 835,800 365,800" fill="url(#${uid}-cCarpet)"/>
        <line x1="495" y1="495" x2="385" y2="800" stroke="#ecca84" stroke-width="3" opacity="0.8"/>
        <line x1="705" y1="495" x2="815" y2="800" stroke="#ecca84" stroke-width="3" opacity="0.8"/>

        <path d="M460 500 L460 320 A140 130 0 0 1 740 320 L740 500 Z" fill="#f9d494" opacity="0.22"/>
        <path d="M420 505 L420 300 A180 155 0 0 1 780 300 L780 505" fill="none" stroke="#ecca84" stroke-width="24"/>
        <path d="M420 505 L420 300 A180 155 0 0 1 780 300 L780 505" fill="none" stroke="#8e151a" stroke-width="14"/>
        ${[
          [420, 440, "#f5c2c7"], [425, 360, "#fff2e6"], [442, 280, "#e88b97"], [485, 215, "#ffe4c4"],
          [545, 175, "#f4a9b2"], [655, 175, "#f4a9b2"], [715, 215, "#ffe4c4"], [758, 280, "#e88b97"],
          [775, 360, "#fff2e6"], [780, 440, "#f5c2c7"],
        ]
          .map(([x, y, col]) => `<circle cx="${x}" cy="${y}" r="22" fill="${col}" opacity="0.92"/><circle cx="${x + 12}" cy="${y - 8}" r="14" fill="#d44d5c" opacity="0.72"/>`)
          .join("")}

        <rect x="425" y="138" width="350" height="72" rx="14" fill="#7c1217" stroke="#f0d18d" stroke-width="2.5"/>
        <text x="600" y="164" text-anchor="middle" fill="#f3d79d" font-size="14" font-family="serif">囍  TRÂN TRỌNG KÍNH MỜI  囍</text>
        <text x="600" y="195" text-anchor="middle" fill="#fffaf4" font-size="24" font-family="Noto Serif Display,Georgia,serif">${esc(couple)}</text>

        ${[360, 840]
          .map(
            (x) => `
            <circle cx="${x}" cy="390" r="60" fill="url(#${uid}-cGlow)"/>
            <line x1="${x}" y1="305" x2="${x}" y2="352" stroke="#ecca84" stroke-width="2"/>
            <ellipse cx="${x}" cy="390" rx="28" ry="34" fill="#c32026" stroke="#f0d18d" stroke-width="2"/>
            <text x="${x}" y="399" text-anchor="middle" fill="#f6de9f" font-size="22" font-family="serif">囍</text>
            <line x1="${x}" y1="424" x2="${x}" y2="452" stroke="#ecca84" stroke-width="3"/>
          `
          )
          .join("")}

        <g transform="translate(970 445)">
          <line x1="25" y1="150" x2="65" y2="10" stroke="#c89a4d" stroke-width="6" stroke-linecap="round"/>
          <line x1="125" y1="150" x2="85" y2="10" stroke="#c89a4d" stroke-width="6" stroke-linecap="round"/>
          <rect x="12" y="18" width="126" height="106" rx="8" fill="#fbf3ec" stroke="#cfa052" stroke-width="3"/>
          <text x="75" y="44" text-anchor="middle" fill="#9b1a1e" font-size="11" letter-spacing="1.5" font-weight="600">CHÀO MỪNG</text>
          <text x="75" y="72" text-anchor="middle" fill="#24110d" font-size="14.5" font-family="Noto Serif Display,Georgia,serif">${esc(cfg.couple.bride.name)}</text>
          <text x="75" y="88" text-anchor="middle" fill="#9b1a1e" font-size="11">&amp;</text>
          <text x="75" y="104" text-anchor="middle" fill="#24110d" font-size="14.5" font-family="Noto Serif Display,Georgia,serif">${esc(cfg.couple.groom.name)}</text>
          <text x="75" y="118" text-anchor="middle" fill="#866223" font-size="10">${esc(cfg.couple.dateDisplay)}</text>
        </g>
      </svg>
    `;
  }

  /**
   * Stage 2: Sảnh ngoài (1200×800 warm ivory foyer)
   */
  function sanhNgoaiBG(cfg) {
    const uid = "bg" + ++uidCounter;
    return `
      <svg class="world-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="${uid}-fWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7eadb"/>
            <stop offset="100%" stop-color="#e9d2ba"/>
          </linearGradient>
          <linearGradient id="${uid}-fFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e3cbb2"/>
            <stop offset="100%" stop-color="#cfb091"/>
          </linearGradient>
        </defs>

        <rect width="1200" height="510" fill="url(#${uid}-fWall)"/>
        <rect y="365" width="1200" height="145" fill="#e2c6aa" stroke="#cfa983" stroke-width="2"/>
        ${[40, 220, 820, 1000].map((x) => `<rect x="${x}" y="385" width="150" height="105" rx="6" fill="none" stroke="#c89e73" stroke-width="2"/>`).join("")}

        ${[300, 900]
          .map(
            (x) => `
            <line x1="${x}" y1="0" x2="${x}" y2="48" stroke="#c29345" stroke-width="3"/>
            <path d="M${x - 76} 48 Q${x} 105 ${x + 76} 48 Z" fill="#fff6df" opacity="0.7" stroke="#d4a657" stroke-width="2.5"/>
            <circle cx="${x}" cy="76" r="10" fill="#ffe7a6"/>
          `
          )
          .join("")}

        <rect y="510" width="1200" height="290" fill="url(#${uid}-fFloor)"/>
        <polygon points="500,510 700,510 790,800 410,800" fill="#9b1a1e"/>
        <line x1="510" y1="510" x2="430" y2="800" stroke="#ecca84" stroke-width="3"/>
        <line x1="690" y1="510" x2="770" y2="800" stroke="#ecca84" stroke-width="3"/>

        <g transform="translate(80 155)">
          <rect width="290" height="335" rx="14" fill="#fffaf4" stroke="#cfa052" stroke-width="5"/>
          <rect x="16" y="16" width="258" height="303" rx="8" fill="#8f181d"/>
          <rect x="26" y="26" width="238" height="283" rx="6" fill="none" stroke="#ecca84" stroke-width="1.5"/>
          <text x="145" y="88" text-anchor="middle" fill="#f3d79d" font-size="30" font-family="serif">囍</text>
          <text x="145" y="140" text-anchor="middle" fill="#fff8ef" font-size="26" font-family="Noto Serif Display,Georgia,serif">${esc(cfg.couple.bride.name)}</text>
          <text x="145" y="168" text-anchor="middle" fill="#f3d79d" font-size="16">&amp;</text>
          <text x="145" y="200" text-anchor="middle" fill="#fff8ef" font-size="26" font-family="Noto Serif Display,Georgia,serif">${esc(cfg.couple.groom.name)}</text>
          <text x="145" y="242" text-anchor="middle" fill="#f3d79d" font-size="13">${esc(cfg.couple.dateDisplay)}</text>
          <circle cx="28" cy="28" r="24" fill="#f4b7be" opacity="0.9"/>
          <circle cx="262" cy="28" r="24" fill="#f4b7be" opacity="0.9"/>
        </g>

        <g transform="translate(465 140)">
          <path d="M0 370 L0 135 A135 125 0 0 1 270 135 L270 370 Z" fill="#7c1217" stroke="#cfa052" stroke-width="8"/>
          <line x1="135" y1="12" x2="135" y2="370" stroke="#ecca84" stroke-width="3"/>
          <rect x="24" y="145" width="90" height="190" rx="8" fill="none" stroke="#ecca84" stroke-width="1.6" opacity="0.7"/>
          <rect x="156" y="145" width="90" height="190" rx="8" fill="none" stroke="#ecca84" stroke-width="1.6" opacity="0.7"/>
          <circle cx="118" cy="245" r="7" fill="#ecca84"/>
          <circle cx="152" cy="245" r="7" fill="#ecca84"/>
          <rect x="70" y="68" width="130" height="36" rx="18" fill="#520a0e" stroke="#ecca84" stroke-width="1.5"/>
          <text x="135" y="91" text-anchor="middle" fill="#f6de9f" font-size="14" font-weight="600">SẢNH TIỆC</text>
        </g>

        <g transform="translate(825 340)">
          <rect x="0" y="34" width="300" height="150" rx="10" fill="#9b1a1e" stroke="#ecca84" stroke-width="3"/>
          <path d="M0 60 Q75 95 150 60 T300 60" fill="none" stroke="#ecca84" stroke-width="2.5"/>
          <rect x="30" y="-26" width="96" height="68" rx="8" fill="#b81d24" stroke="#f0d18d" stroke-width="2.5"/>
          <rect x="52" y="-14" width="52" height="7" rx="3" fill="#3a080b"/>
          <text x="78" y="22" text-anchor="middle" fill="#f3d79d" font-size="22" font-family="serif">囍</text>
          <rect x="160" y="-8" width="112" height="46" rx="6" fill="#fffaf4" stroke="#cfa052" stroke-width="2"/>
          <line x1="216" y1="-8" x2="216" y2="38" stroke="#d9c3a8" stroke-width="2"/>
          <line x1="172" y1="8" x2="206" y2="8" stroke="#c8b39a" stroke-width="2"/>
          <line x1="172" y1="18" x2="206" y2="18" stroke="#c8b39a" stroke-width="2"/>
          <line x1="226" y1="8" x2="260" y2="8" stroke="#c8b39a" stroke-width="2"/>
          <line x1="226" y1="18" x2="255" y2="18" stroke="#c8b39a" stroke-width="2"/>
        </g>
      </svg>
    `;
  }

  /**
   * Stage 3: Bố mẹ đón khách (1200×800)
   */
  function boMeBG() {
    const uid = "bg" + ++uidCounter;
    return `
      <svg class="world-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="${uid}-dGlow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#fff4cf"/>
            <stop offset="45%" stop-color="#f3c879"/>
            <stop offset="100%" stop-color="#9e3d28"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="520" fill="#4f1015"/>
        <rect y="520" width="1200" height="280" fill="#320b0f"/>

        <path d="M350 525 L350 220 A250 185 0 0 1 850 220 L850 525 Z" fill="url(#${uid}-dGlow)" stroke="#ecca84" stroke-width="10"/>
        <polygon points="350,210 225,175 225,540 350,525" fill="#7c1217" stroke="#ecca84" stroke-width="4"/>
        <polygon points="850,210 975,175 975,540 850,525" fill="#7c1217" stroke="#ecca84" stroke-width="4"/>

        <circle cx="600" cy="72" r="36" fill="#8b141a" stroke="#f3d79d" stroke-width="3"/>
        <text x="600" y="84" text-anchor="middle" fill="#f3d79d" font-size="30" font-family="serif">囍</text>

        <polygon points="480,520 720,520 845,800 355,800" fill="#a81b21"/>
        <line x1="492" y1="520" x2="378" y2="800" stroke="#ecca84" stroke-width="3"/>
        <line x1="708" y1="520" x2="822" y2="800" stroke="#ecca84" stroke-width="3"/>

        ${[135, 1065]
          .map(
            (x) => `
            <rect x="${x - 26}" y="435" width="52" height="100" rx="6" fill="#f7eadb" stroke="#cfa052" stroke-width="3"/>
            <circle cx="${x}" cy="415" r="34" fill="#f4b7be"/>
            <circle cx="${x - 16}" cy="405" r="20" fill="#fff3e6"/>
            <circle cx="${x + 16}" cy="405" r="20" fill="#d94e5a"/>
          `
          )
          .join("")}
      </svg>
    `;
  }

  /**
   * Stage 4: Sảnh tiệc 2.5D Background (1600×1500)
   */
  function sanhTiecBG(cfg) {
    const uid = "bg" + ++uidCounter;
    const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const venue = (cfg && cfg.onlineParty && cfg.onlineParty.venueName) || "Tư gia nhà trai";
    const fairyStrands = [];
    for (let x = 220; x <= 1380; x += 64) {
      fairyStrands.push(`<line x1="${x}" y1="0" x2="${x}" y2="395" stroke="#f5d996" stroke-width="1" opacity="0.28"/>`);
      for (let y = 40; y <= 370; y += 58) {
        fairyStrands.push(`<circle cx="${x}" cy="${y}" r="2.6" fill="#ffeaa7" opacity="0.68"/>`);
      }
    }

    return `
      <svg class="world-bg" viewBox="0 0 1600 1500" preserveAspectRatio="xMidYMin slice">
        <defs>
          <linearGradient id="${uid}-gFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3e1216"/>
            <stop offset="50%" stop-color="#581a20"/>
            <stop offset="100%" stop-color="#3a1014"/>
          </linearGradient>
          <pattern id="${uid}-pCarpet" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M22 4 L38 22 L22 40 L6 22 Z" fill="none" stroke="#ecca84" stroke-width="0.9" opacity="0.14"/>
            <circle cx="22" cy="22" r="2" fill="#ecca84" opacity="0.14"/>
          </pattern>
          <linearGradient id="${uid}-gIvoryCurtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#efe0cc"/>
            <stop offset="50%" stop-color="#fff8ee"/>
            <stop offset="100%" stop-color="#e5d1b8"/>
          </linearGradient>
          <linearGradient id="${uid}-gRedCurtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#5d0c11"/>
            <stop offset="50%" stop-color="#8f171d"/>
            <stop offset="100%" stop-color="#5d0c11"/>
          </linearGradient>
          <linearGradient id="${uid}-gStageFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4e0f14"/>
            <stop offset="100%" stop-color="#2e070a"/>
          </linearGradient>
        </defs>

        <rect y="455" width="1600" height="1045" fill="url(#${uid}-gFloor)"/>
        <rect y="455" width="1600" height="1045" fill="url(#${uid}-pCarpet)"/>

        <rect width="1600" height="460" fill="url(#${uid}-gIvoryCurtain)"/>
        ${Array.from({ length: 34 }, (_, i) => `<line x1="${i * 48}" y1="0" x2="${i * 48}" y2="455" stroke="#d4bc9e" stroke-width="1.5" opacity="0.45"/>`).join("")}

        <rect x="330" y="0" width="940" height="430" fill="url(#${uid}-gRedCurtain)" stroke="#ecca84" stroke-width="3"/>
        ${fairyStrands.join("")}

        <path d="M0 0 L220 0 L150 230 L215 455 L0 455 Z" fill="#6b0f14"/>
        <path d="M1600 0 L1380 0 L1450 230 L1385 455 L1600 455 Z" fill="#6b0f14"/>
        <path d="M0 210 Q110 245 162 222" stroke="#ecca84" stroke-width="8" fill="none"/>
        <path d="M1600 210 Q1490 245 1438 222" stroke="#ecca84" stroke-width="8" fill="none"/>

        <rect x="130" y="385" width="1340" height="120" rx="14" fill="url(#${uid}-gStageFloor)" stroke="#ecca84" stroke-width="3"/>
        <rect x="130" y="490" width="1340" height="16" fill="#cfa052" opacity="0.7"/>

        <rect x="465" y="55" width="670" height="305" rx="16" fill="#4f0a0e" stroke="#ecca84" stroke-width="6"/>
        <rect x="480" y="70" width="640" height="275" rx="10" fill="#7c1218" stroke="rgba(236,202,132,0.45)" stroke-width="1.5"/>
        <text x="800" y="138" text-anchor="middle" fill="#f3d79d" font-size="38" font-family="serif">囍</text>
        <text x="800" y="178" text-anchor="middle" fill="#f5deb3" font-size="16" letter-spacing="4" font-family="Be Vietnam Pro,sans-serif">LỄ THÀNH HÔN</text>
        <text x="800" y="242" text-anchor="middle" fill="#fffaf4" font-size="48" font-family="Noto Serif Display,Georgia,serif">${esc(couple)}</text>
        <text x="800" y="286" text-anchor="middle" fill="#f3d79d" font-size="18" font-family="Be Vietnam Pro,sans-serif">${esc(cfg.couple.dateDisplay)}  ·  ${esc(venue)}</text>

        <g transform="translate(260 325)">
          <rect x="10" y="96" width="84" height="12" rx="4" fill="#ecca84"/>
          ${[0, 1, 2, 3].map((i) => `<rect x="${16 + i * 19}" y="74" width="14" height="22" rx="3" fill="#fff5d6" stroke="#ecca84" stroke-width="1.4"/>`).join("")}
          ${[0, 1, 2].map((i) => `<rect x="${26 + i * 19}" y="52" width="14" height="22" rx="3" fill="#fff5d6" stroke="#ecca84" stroke-width="1.4"/>`).join("")}
          ${[0, 1].map((i) => `<rect x="${36 + i * 19}" y="30" width="14" height="22" rx="3" fill="#fff5d6" stroke="#ecca84" stroke-width="1.4"/>`).join("")}
          <rect x="46" y="8" width="14" height="22" rx="3" fill="#ffe79c" stroke="#ecca84" stroke-width="1.4"/>
        </g>

        <g transform="translate(1200 315)">
          <rect x="8" y="86" width="88" height="32" rx="6" fill="#fff8ef" stroke="#f0b6be" stroke-width="2"/>
          <rect x="20" y="58" width="64" height="28" rx="6" fill="#fff8ef" stroke="#f0b6be" stroke-width="2"/>
          <rect x="34" y="34" width="36" height="24" rx="5" fill="#fff8ef" stroke="#f0b6be" stroke-width="2"/>
          <circle cx="52" cy="24" r="7" fill="#c8312a"/>
        </g>
        <g transform="translate(1335 352)">
          <polygon points="0,0 76,0 66,86 10,86" fill="#9b1a1e" stroke="#ecca84" stroke-width="2.5"/>
          <circle cx="38" cy="40" r="16" fill="none" stroke="#ecca84" stroke-width="1.6"/>
          <text x="38" y="46" text-anchor="middle" fill="#f3d79d" font-size="16" font-family="serif">囍</text>
        </g>

        <rect x="712" y="505" width="176" height="995" fill="#9b1a1e"/>
        <line x1="724" y1="505" x2="724" y2="1500" stroke="#ecca84" stroke-width="3" opacity="0.85"/>
        <line x1="876" y1="505" x2="876" y2="1500" stroke="#ecca84" stroke-width="3" opacity="0.85"/>

        ${[680, 920]
          .reduce(function (acc, x) {
            [620, 880, 1140].forEach(function (y) {
              acc.push(`
                <line x1="${x}" y1="${y}" x2="${x}" y2="${y + 72}" stroke="#ecca84" stroke-width="4"/>
                <ellipse cx="${x}" cy="${y + 74}" rx="16" ry="5" fill="#cfa052"/>
                <circle cx="${x}" cy="${y - 6}" r="18" fill="#f4b7be"/>
                <circle cx="${x - 10}" cy="${y - 12}" r="11" fill="#fff5eb"/>
                <circle cx="${x + 10}" cy="${y - 10}" r="10" fill="#d94e5a"/>
              `);
            });
            return acc;
          }, [])
          .join("")}

        <rect x="190" y="545" width="380" height="36" rx="18" fill="rgba(27,7,9,0.55)" stroke="rgba(236,202,132,0.4)"/>
        <text x="380" y="569" text-anchor="middle" fill="#f3d79d" font-size="14" letter-spacing="3" font-weight="600">KHU VỰC NHÀ GÁI</text>

        <rect x="1030" y="545" width="380" height="36" rx="18" fill="rgba(27,7,9,0.55)" stroke="rgba(236,202,132,0.4)"/>
        <text x="1220" y="569" text-anchor="middle" fill="#f3d79d" font-size="14" letter-spacing="3" font-weight="600">KHU VỰC NHÀ TRAI</text>
      </svg>
    `;
  }

  function tableSVG(isHeadTable) {
    const tid = "tb" + ++uidCounter;
    return `
      <svg class="ha-table" viewBox="-170 -120 340 240" aria-hidden="true">
        <defs>
          <linearGradient id="${tid}Skirt" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#a87c33"/>
            <stop offset="30%" stop-color="#e9c880"/>
            <stop offset="55%" stop-color="#c99b49"/>
            <stop offset="80%" stop-color="#efd18c"/>
            <stop offset="100%" stop-color="#9e722b"/>
          </linearGradient>
          <radialGradient id="${tid}Cloth" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#fffaf0"/>
            <stop offset="100%" stop-color="#eadbc3"/>
          </radialGradient>
        </defs>

        <ellipse cx="0" cy="48" rx="126" ry="52" fill="rgba(12,2,4,0.48)"/>
        <path d="M-114 0 L-114 40 A114 54 0 0 0 114 40 L114 0 Z" fill="url(#${tid}Skirt)" stroke="#8c6221" stroke-width="1.5"/>
        ${[-84, -56, -28, 0, 28, 56, 84].map((x) => `<line x1="${x}" y1="16" x2="${x}" y2="52" stroke="rgba(110,68,16,0.35)" stroke-width="2"/>`).join("")}

        ${isHeadTable ? `<polygon points="-104,6 0,68 104,6 0,-46" fill="#a81d22" stroke="#ecca84" stroke-width="1.8" opacity="0.95"/>` : ""}
        <ellipse cx="0" cy="0" rx="114" ry="54" fill="${isHeadTable ? "#b52026" : `url(#${tid}Cloth)`}" stroke="#ecca84" stroke-width="2.5"/>
        <g class="ha-lazy-susan">
          <ellipse cx="0" cy="-2" rx="70" ry="33" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>

          <g>
            <ellipse cx="-34" cy="-12" rx="17" ry="10" fill="#fffdf8" stroke="#d9c6a9"/>
            <ellipse cx="-34" cy="-13" rx="11" ry="6" fill="#e8b84b"/>
            <ellipse cx="34" cy="-12" rx="17" ry="10" fill="#fffdf8" stroke="#d9c6a9"/>
            <ellipse cx="34" cy="-13" rx="11" ry="6" fill="#e66745"/>
            <ellipse cx="-30" cy="14" rx="16" ry="9" fill="#fffdf8" stroke="#d9c6a9"/>
            <rect x="-39" y="10" width="18" height="7" rx="3" fill="#c97d32"/>
            <ellipse cx="30" cy="14" rx="16" ry="9" fill="#fffdf8" stroke="#d9c6a9"/>
            <ellipse cx="30" cy="13" rx="10" ry="5.5" fill="#8f3b2b"/>
          </g>

          <rect x="-56" y="-8" width="6" height="16" rx="2" fill="#2c5e3b"/>
          <rect x="52" y="-6" width="6" height="15" rx="2" fill="#9b1a1e"/>

          <circle cx="0" cy="-4" r="14" fill="#f3a6b0" stroke="#fff2e6" stroke-width="1.5"/>
          <circle cx="-6" cy="-7" r="6" fill="#fff8ef"/>
          <circle cx="6" cy="-5" r="5.5" fill="#d43f4d"/>
          <circle cx="0" cy="2" r="5" fill="#f5d48e"/>
        </g>

        ${Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return `<ellipse cx="${(Math.cos(a) * 92).toFixed(1)}" cy="${(Math.sin(a) * 42).toFixed(1)}" rx="10" ry="5.5" fill="#fffdf9" stroke="#d4c0a3" stroke-width="1"/>`;
        }).join("")}
      </svg>
    `;
  }

  function chairSVG() {
    return `
      <svg class="ha-chair" viewBox="0 0 36 40" aria-hidden="true">
        <rect x="4" y="4" width="28" height="30" rx="8" fill="#fbf3ec" stroke="#d8c3aa" stroke-width="1.5"/>
        <rect x="5" y="14" width="26" height="6" rx="2" fill="#b81d24"/>
        <circle cx="18" cy="17" r="4.5" fill="#9b1a1e" stroke="#ecca84" stroke-width="1"/>
        <polygon points="15,20 12,28 17,24" fill="#b81d24"/>
        <polygon points="21,20 24,28 19,24" fill="#b81d24"/>
      </svg>
    `;
  }

  return {
    getOutfits: getOutfits,
    characterSVG: characterSVG,
    parentPreset: parentPreset,
    guestProfile: guestProfile,
    congHoaBG: congHoaBG,
    sanhNgoaiBG: sanhNgoaiBG,
    boMeBG: boMeBG,
    sanhTiecBG: sanhTiecBG,
    tableSVG: tableSVG,
    chairSVG: chairSVG,
  };
})();
