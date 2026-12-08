/**
 * Đồ họa SVG cho Tiệc Cưới Online — Phiên bản Chibi minh họa cao cấp
 * - Nhân vật có đổ bóng gradient da/tóc/áo, mắt long lanh tự nháy mắt,
 *   tóc & phụ kiện riêng cho 6 độ tuổi, mấn cưới & hoa cưới cho cô dâu,
 *   khớp tay/chân động cho hoạt ảnh đi bộ, vẫy tay, cụng ly & vỗ tay.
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

  const OUTFITS_BY_GROUP = {
    female: [
      { id: "aodai_red", label: "Áo dài đỏ", c1: "#c8282c", c1d: "#8c1519", c2: "#fbf3ec", c3: "#f0cf88", style: "aodai" },
      { id: "aodai_pink", label: "Áo dài hồng", c1: "#de6e85", c1d: "#ad465d", c2: "#fff5f7", c3: "#f5dca4", style: "aodai" },
      { id: "dress_jade", label: "Váy xanh ngọc", c1: "#2a7f78", c1d: "#1a5752", c2: "#eaf8f5", c3: "#f0cf88", style: "dress" },
    ],
    male: [
      { id: "vest_navy", label: "Vest xanh than", c1: "#273757", c1d: "#18233a", c2: "#faf6f0", c3: "#c8282c", style: "vest" },
      { id: "aodai_blue", label: "Áo dài khăn đóng", c1: "#285894", c1d: "#183966", c2: "#fbf3ec", c3: "#f0cf88", style: "aodai_m" },
      { id: "vest_beige", label: "Vest kem be", c1: "#9e8367", c1d: "#735d46", c2: "#fffaf4", c3: "#8f2d2b", style: "vest" },
    ],
  };

  function getGroup(charType) {
    return charType === "nu" || charType === "begai" || charType === "ba" ? "female" : "male";
  }

  function getOutfits(charType) {
    return OUTFITS_BY_GROUP[getGroup(charType)];
  }

  /**
   * Nhân vật Chibi minh họa toàn thân (viewBox 0 0 100 154)
   * options: { charType, outfit, skin, wave, walk, toast, clap, back, seated, facingLeft, special, blinkDelay }
   */
  function characterSVG(opts = {}) {
    const uid = `ch${++uidCounter}`;
    const type = opts.charType || "nu";
    const group = getGroup(type);
    const outfits = getOutfits(type);
    const outfit = typeof opts.outfit === "object" && opts.outfit ? opts.outfit : outfits[0];
    const skin = opts.skin || "#f9dbc1";
    const skinShade = skin === "#cf976b" ? "#b37c52" : skin === "#e7b992" ? "#ce9d74" : "#e5bc9c";

    const isFemale = group === "female";
    const isKid = type === "betrai" || type === "begai";
    const isElder = type === "ong" || type === "ba";
    const isBride = opts.special === "bride";
    const isGroom = opts.special === "groom";

    const c1 = isBride ? "#ffffff" : isGroom ? "#1b1c22" : outfit.c1;
    const c1d = isBride ? "#e8e2da" : isGroom ? "#0b0b0e" : outfit.c1d || outfit.c1;
    const c2 = isBride || isGroom ? "#ffffff" : outfit.c2;
    const c3 = isGroom ? "#141418" : "#f0cf88";

    const hair = opts.hairColor || (isElder ? "#d8d3cd" : isBride ? "#4c2b21" : isGroom ? "#1f1412" : "#2d1b15");
    const hairLight = opts.hairLight || (opts.hairColor ? "#4a3832" : isElder ? "#f1ede8" : isBride ? "#7c4c3c" : isGroom ? "#48332d" : "#56382d");
    const scaleY = isKid ? 0.85 : 1;
    const ty = isKid ? 20 : 0;

    const classes = ["av"];
    if (opts.wave) classes.push("av--wave");
    if (opts.walk) classes.push("av--walk");
    if (opts.toast) classes.push("av--toast");
    if (opts.clap) classes.push("av--clap");
    if (opts.tipsy) classes.push("av--tipsy");
    if (opts.facingLeft) classes.push("av--flip");

    const blinkDelay = typeof opts.blinkDelay === "number" ? opts.blinkDelay : (uidCounter % 7) * 0.65;
    const hasKhanDong = !isGroom && outfit.style === "aodai_m";

    // Ground shadow + articulated legs
    const pantsColor = isBride ? "#f7f3ee" : isGroom ? "#14151a" : outfit.style === "aodai" ? c2 : "#282224";
    const legs = opts.seated
      ? ""
      : `
        <ellipse cx="50" cy="147" rx="22" ry="4.5" fill="rgba(16,4,6,0.34)" />
        <g class="av-leg-l">
          <rect x="37" y="112" width="10.5" height="29" rx="5.2" fill="${pantsColor}" />
          <path d="M35 139 C35 135, 48 135, 48 140 C48 144, 34 144, 35 139 Z" fill="#2b1916" />
        </g>
        <g class="av-leg-r">
          <rect x="52.5" y="112" width="10.5" height="29" rx="5.2" fill="${pantsColor}" />
          <path d="M52 140 C52 135, 65 135, 65 139 C66 144, 52 144, 52 140 Z" fill="#2b1916" />
        </g>
      `;

    // Back hair + Bridal white veil layer
    let backHair = "";
    const bridalVeil = isBride
      ? `<path d="M24 34 C12 64, 10 104, 16 126 Q50 134 84 126 C90 104, 88 64, 76 34 Z" fill="rgba(255,255,255,0.44)" stroke="rgba(255,255,255,0.78)" stroke-width="1.4" />`
      : "";
    if (type === "begai") {
      backHair = `
        <circle cx="24" cy="54" r="10.5" fill="url(#${uid}h)" />
        <circle cx="76" cy="54" r="10.5" fill="url(#${uid}h)" />
        <circle cx="29" cy="46" r="4" fill="#d93842" />
        <circle cx="71" cy="46" r="4" fill="#d93842" />
      `;
    } else if (type === "ba") {
      backHair = `
        <circle cx="50" cy="21" r="11" fill="url(#${uid}h)" />
        <line x1="36" y1="20" x2="66" y2="23" stroke="#f0cf88" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="67" cy="23" r="3" fill="#c8282c" />
        <ellipse cx="50" cy="52" rx="26" ry="22" fill="url(#${uid}h)" />
      `;
    } else if (isBride) {
      backHair = `
        ${bridalVeil}
        <!-- Tóc cô dâu nâu hạt dẻ uốn lọn mềm hai bên vai -->
        <path d="M23 44 C18 68, 22 86, 30 96 C40 100, 60 100, 70 96 C78 86, 82 68, 77 44 Z" fill="url(#${uid}h)" />
        <circle cx="26" cy="82" r="7" fill="url(#${uid}h)" />
        <circle cx="74" cy="82" r="7" fill="url(#${uid}h)" />
      `;
    } else if (isFemale) {
      backHair = `
        <path d="M24 46 C20 72, 22 96, 30 105 C40 109, 60 109, 70 105 C78 96, 80 72, 76 46 Z" fill="url(#${uid}h)" />
      `;
    }

    // Torso / Outfit with folds, shading & bridal/groom luxury attire
    let torso = "";
    if (isBride) {
      // Váy cưới trắng bồng bềnh công chúa + dây ngọc trai + nơ eo
      torso = `
        <path d="M37 74 C40 70, 47 72, 50 75 C53 72, 60 70, 63 74 L65 92 L35 92 Z" fill="url(#${uid}o)" stroke="#e6dfd7" stroke-width="1" />
        <path d="M35 91 L65 91 L83 136 Q50 146 17 136 Z" fill="url(#${uid}o)" stroke="#e3dbd2" stroke-width="1.2" />
        <path d="M41 94 L32 138" stroke="#e4ddd5" stroke-width="1.2" opacity="0.85" />
        <path d="M50 94 L50 141" stroke="#e4ddd5" stroke-width="1.2" opacity="0.85" />
        <path d="M59 94 L68 138" stroke="#e4ddd5" stroke-width="1.2" opacity="0.85" />
        <path d="M36 92 Q50 96 64 92" stroke="#f0d7a0" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="M41 72 Q50 78 59 72" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="2 2.4" fill="none" />
      `;
    } else if (isGroom) {
      // Vest đen Tuxedo + sơ mi trắng + nơ đen + hoa hồng cài ve áo
      torso = `
        <path d="M29 74 C29 70, 71 70, 71 74 L72 122 L28 122 Z" fill="url(#${uid}o)" stroke="#2f313a" stroke-width="1" />
        <polygon points="41,72 59,72 50,99" fill="#ffffff" />
        <!-- Ve áo tuxedo lụa bóng -->
        <path d="M36 73 L47 98 L41 72 Z" fill="#32343e" />
        <path d="M64 73 L53 98 L59 72 Z" fill="#32343e" />
        <!-- Nơ đen cổ áo -->
        <polygon points="44,75 50,78 44,81" fill="#121216" />
        <polygon points="56,75 50,78 56,81" fill="#121216" />
        <circle cx="50" cy="78" r="2.2" fill="#2c2d35" />
        <!-- Cúc áo & khăn túi trắng -->
        <circle cx="50" cy="105" r="1.8" fill="#3a3c46" />
        <circle cx="50" cy="113" r="1.8" fill="#3a3c46" />
        <polygon points="57,89 65,89 63,85 59,86" fill="#ffffff" />
        <!-- Hoa hồng đỏ cài ve áo chú rể -->
        <circle cx="40" cy="85" r="3.4" fill="#d92b3a" />
        <path d="M37 88 Q40 91 43 88" stroke="#48a868" stroke-width="1.6" fill="none" />
      `;
    } else if (outfit.style === "aodai") {
      torso = `
        <!-- Cổ trụ áo dài -->
        <rect x="44" y="68" width="12" height="7" rx="3" fill="${c1}" stroke="${c3}" stroke-width="1.2" />
        <!-- Thân & tà áo dài mềm -->
        <path d="M34 74 C34 70, 66 70, 66 74 L72 132 C61 136, 39 136, 28 132 Z" fill="url(#${uid}o)" />
        <path d="M35 76 L31 131" stroke="${c3}" stroke-width="1.2" opacity="0.55" />
        <path d="M65 76 L69 131" stroke="${c3}" stroke-width="1.2" opacity="0.55" />
        <path d="M36 74 Q50 83 64 74" fill="none" stroke="${c3}" stroke-width="1.8" opacity="0.9" />
        <!-- Hoa văn truyền thống -->
        <circle cx="50" cy="96" r="7.5" fill="none" stroke="${c3}" stroke-width="1.4" opacity="0.88" />
        <circle cx="50" cy="96" r="3" fill="${c3}" opacity="0.7" />
        ${type === "ba" ? `<path d="M41 75 Q50 81 59 75" stroke="#fffaf4" stroke-width="2.4" stroke-dasharray="2.5 2.5" fill="none" />` : ""}
      `;
    } else if (outfit.style === "dress") {
      torso = `
        <path d="M36 73 L64 73 L77 128 Q50 137 23 128 Z" fill="url(#${uid}o)" />
        <path d="M37 93 Q50 97 63 93" stroke="${c3}" stroke-width="4.5" fill="none" stroke-linecap="round" />
        <path d="M40 74 Q50 81 60 74" stroke="#fffaf4" stroke-width="2" stroke-dasharray="2 2.4" fill="none" />
      `;
    } else if (outfit.style === "aodai_m") {
      torso = `
        <rect x="43.5" y="68" width="13" height="7" rx="3" fill="${c1}" stroke="${c3}" stroke-width="1.2" />
        <path d="M31 74 L69 74 L73 126 C60 130, 40 130, 27 126 Z" fill="url(#${uid}o)" />
        <circle cx="50" cy="95" r="9.5" fill="none" stroke="${c3}" stroke-width="1.8" />
        <text x="50" y="99" text-anchor="middle" fill="${c3}" font-size="10.5" font-family="serif">囍</text>
      `;
    } else {
      // Guest Vest
      torso = `
        <path d="M30 74 C30 70, 70 70, 70 74 L71 120 L29 120 Z" fill="url(#${uid}o)" />
        <polygon points="42,72 58,72 50,96" fill="${c2}" />
        <polygon points="48,75 52,75 51.6,94 50,98 48.4,94" fill="${c3}" />
        <path d="M36 74 L47 96 L42 73 Z" fill="${c1d}" opacity="0.85" />
        <path d="M64 74 L53 96 L58 73 Z" fill="${c1d}" opacity="0.85" />
        <rect x="57" y="86" width="7" height="2.4" rx="1" fill="${c2}" />
      `;
    }

    // Bride's Bouquet
    const bouquet = isBride
      ? `<g transform="translate(50 105)">
           <circle cx="-6" cy="-2" r="6" fill="#f7b2be" />
           <circle cx="6" cy="-2" r="6" fill="#fff5eb" />
           <circle cx="0" cy="-6" r="6.5" fill="#e65c72" />
           <circle cx="0" cy="2" r="5" fill="#f5d48e" />
         </g>`
      : "";

    // Champagne glass (luôn sẵn trong SVG, chỉ hiện khi có class .av--toast -> không cần vẽ lại DOM!)
    const glass = `<g class="av-glass" transform="translate(79 36)">
         <path d="M-4.5 -10 L4.5 -10 L2.5 2 L-2.5 2 Z" fill="#ffe999" stroke="#fff8e1" stroke-width="1.2" />
         <line x1="0" y1="2" x2="0" y2="9" stroke="#fff8e1" stroke-width="1.4" />
         <line x1="-3.5" y1="9" x2="3.5" y2="9" stroke="#fff8e1" stroke-width="1.4" />
       </g>`;

    // Articulated arms (bride has white puff shoulder + skin arm; includes hidden Múa Quạt fan-trail arcs)
    const armStroke = isBride ? skin : c1;
    const leftArm = `
      <g class="av-arm-l">
        <path class="av-fan-trail" d="M12 68 Q18 92 26 112" stroke="#ffe799" stroke-width="4" stroke-linecap="round" fill="none" />
        <path class="av-fan-trail" d="M6 76 Q12 96 20 112" stroke="#ff85a2" stroke-width="2.5" stroke-linecap="round" fill="none" />
        ${isBride ? `<circle cx="34" cy="77" r="6" fill="#ffffff" stroke="#e3dbd2" stroke-width="1" />` : ""}
        <path d="M33 78 C24 86, 24 102, 29 110" stroke="${armStroke}" stroke-width="${isBride ? 7.5 : 9}" stroke-linecap="round" fill="none" />
        <circle cx="29" cy="111" r="4.6" fill="${skin}" />
      </g>
    `;

    const rightArmRaised = opts.wave || opts.toast || opts.seated;
    const rightArm = rightArmRaised
      ? `
        <g class="av-arm-r av-wave-arm">
          <path class="av-fan-trail" d="M88 42 Q94 64 82 84" stroke="#ffe799" stroke-width="4" stroke-linecap="round" fill="none" />
          <path class="av-fan-trail" d="M94 50 Q98 68 88 84" stroke="#ff85a2" stroke-width="2.5" stroke-linecap="round" fill="none" />
          ${isBride ? `<circle cx="66" cy="77" r="6" fill="#ffffff" stroke="#e3dbd2" stroke-width="1" />` : ""}
          <path d="M67 78 C77 70, 82 58, 80 46" stroke="${armStroke}" stroke-width="${isBride ? 7.5 : 9}" stroke-linecap="round" fill="none" />
          <circle cx="80" cy="44" r="4.8" fill="${skin}" />
          ${glass}
        </g>
      `
      : `
        <g class="av-arm-r">
          <path class="av-fan-trail" d="M88 68 Q82 92 74 112" stroke="#ffe799" stroke-width="4" stroke-linecap="round" fill="none" />
          <path class="av-fan-trail" d="M94 76 Q88 96 80 112" stroke="#ff85a2" stroke-width="2.5" stroke-linecap="round" fill="none" />
          ${isBride ? `<circle cx="66" cy="77" r="6" fill="#ffffff" stroke="#e3dbd2" stroke-width="1" />` : ""}
          <path d="M67 78 C76 86, 76 102, 71 110" stroke="${armStroke}" stroke-width="${isBride ? 7.5 : 9}" stroke-linecap="round" fill="none" />
          <circle cx="71" cy="111" r="4.6" fill="${skin}" />
        </g>
      `;

    // Head, Face, Glossy Blinking Eyes, Hair Bangs, Bridal Tiara
    const headdress = isBride
      ? `
        <!-- Vương miện ngọc trai cô dâu -->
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
        : "";

    const face = opts.back
      ? `
        <circle cx="50" cy="48" r="23.5" fill="url(#${uid}h)" />
        ${headdress}
      `
      : `
        <!-- Ears (+ Pearl drop earrings for Bride) -->
        <circle cx="26.5" cy="50" r="4.5" fill="${skinShade}" />
        <circle cx="73.5" cy="50" r="4.5" fill="${skinShade}" />
        ${
          isBride
            ? `<circle cx="26.5" cy="56" r="2.6" fill="#ffffff" stroke="#e8c684" stroke-width="0.9" />
               <circle cx="73.5" cy="56" r="2.6" fill="#ffffff" stroke="#e8c684" stroke-width="0.9" />`
            : ""
        }
        <!-- Neck -->
        <rect x="45.5" y="65" width="9" height="8" rx="4" fill="${skinShade}" />
        <!-- Soft Chibi Head -->
        <path d="M26.5 46 C26.5 29, 73.5 29, 73.5 46 C73.5 63, 62 70.5, 50 70.5 C38 70.5, 26.5 63, 26.5 46 Z" fill="url(#${uid}s)" />

        <!-- Front Hair Bangs (Exclusive hairstyles for Bride & Groom!) -->
        ${
          isBride
            ? `<!-- Mái bay rẽ ngôi giữa thanh lịch cho cô dâu -->
               <path d="M25 48 C25 22, 75 22, 75 48 C70 36, 58 31, 50 37 C42 31, 30 36, 25 48 Z" fill="url(#${uid}h)" />
               <path d="M27 42 C24 54, 26 62, 31 66" stroke="${hair}" stroke-width="3.4" fill="none" stroke-linecap="round" />
               <path d="M73 42 C76 54, 74 62, 69 66" stroke="${hair}" stroke-width="3.4" fill="none" stroke-linecap="round" />`
            : isGroom
              ? `<!-- Tóc chú rể vuốt mái undercut bảnh bao -->
                 <path d="M25 44 C24 22, 42 15, 60 19 C71 21, 76 31, 74 44 C68 33, 56 29, 44 33 C36 35, 30 38, 25 44 Z" fill="url(#${uid}h)" />
                 <path d="M40 23 Q55 18 66 25" stroke="${hairLight}" stroke-width="2.6" fill="none" stroke-linecap="round" />`
              : isFemale
                ? `<path d="M25.5 46 C26 23, 74 23, 74.5 46 C67 36, 59 35, 52 41 C49 34, 42 35, 38 41 C33 36, 28 38, 25.5 46 Z" fill="url(#${uid}h)" />`
                : `<path d="M26 44 C26 22, 74 22, 74 44 C66 34, 58 32, 48 37 C42 31, 33 34, 26 44 Z" fill="url(#${uid}h)" />`
        }
        ${type === "betrai" ? `<path d="M48 24 Q53 16 58 22" stroke="${hair}" stroke-width="3" fill="none" stroke-linecap="round" />` : ""}
        ${!isGroom ? `<path d="M36 31 Q50 26 64 31" stroke="${hairLight}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.65" />` : ""}

        <!-- Eyebrows -->
        ${
          isGroom
            ? `<path d="M34.5 43.5 L45.5 42.5" stroke="#1f1412" stroke-width="2.2" fill="none" stroke-linecap="round" />
               <path d="M54.5 42.5 L65.5 43.5" stroke="#1f1412" stroke-width="2.2" fill="none" stroke-linecap="round" />`
            : `<path d="M36 44 Q41 42 45 44" stroke="${hair}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7" />
               <path d="M55 44 Q59 42 64 44" stroke="${hair}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7" />`
        }

        <!-- Glossy Blinking Eyes (Bride has curved eyelashes & sparkle; Groom has charming almond eyes) -->
        <g class="av-eyes" style="animation-delay:${blinkDelay.toFixed(2)}s">
          ${
            isBride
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
                   <circle cx="58.5" cy="52.5" r="0.7" fill="#ffffff" opacity="0.8" />`
          }
        </g>

        <!-- Elder Glasses & Mustache -->
        ${
          type === "ong"
            ? `<circle cx="40.5" cy="51" r="6.2" fill="rgba(255,255,255,0.18)" stroke="#cfa052" stroke-width="1.4" />
               <circle cx="59.5" cy="51" r="6.2" fill="rgba(255,255,255,0.18)" stroke="#cfa052" stroke-width="1.4" />
               <line x1="46.7" y1="51" x2="53.3" y2="51" stroke="#cfa052" stroke-width="1.4" />
               ${opts.hairColor ? "" : `<path d="M41 59 Q45.5 56.5 50 59 Q54.5 56.5 59 59" stroke="#d9d4ce" stroke-width="2.4" fill="none" stroke-linecap="round" />`}`
            : ""
        }

        <!-- Rosy Blush -->
        <ellipse class="av-blush" cx="34" cy="56.5" rx="4.8" ry="2.6" fill="${isBride ? "#ff7b93" : "#f28482"}" opacity="${isBride ? 0.56 : 0.46}" />
        <ellipse class="av-blush" cx="66" cy="56.5" rx="4.8" ry="2.6" fill="${isBride ? "#ff7b93" : "#f28482"}" opacity="${isBride ? 0.56 : 0.46}" />

        <!-- Warm Smile (Bride: rose-pink bridal lips; Groom: bright joyful smile) -->
        ${
          isBride
            ? `<path d="M44.5 60 Q50 65.5 55.5 60 Q50 62 44.5 60 Z" fill="#e84c6c" stroke="#c73253" stroke-width="0.9" />`
            : isGroom
              ? `<path d="M43.5 59.2 Q50 66 56.5 59.2 Z" fill="#ffffff" stroke="#8f2d2b" stroke-width="1.5" stroke-linejoin="round" />`
              : `<path d="M45 60 Q50 64.5 55 60" stroke="#9e3230" stroke-width="2" fill="none" stroke-linecap="round" />`
        }

        ${headdress}
      `;

    const vb = opts.seated ? "0 14 100 105" : "0 0 100 154";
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
    const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const venue = cfg.onlineParty?.venueName || "Tư gia nhà trai";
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
          <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1b070b"/>
            <stop offset="55%" stop-color="#4b1017"/>
            <stop offset="100%" stop-color="#691720"/>
          </linearGradient>
          <linearGradient id="cPlaza" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3c1518"/>
            <stop offset="100%" stop-color="#220a0d"/>
          </linearGradient>
          <linearGradient id="cCarpet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7c1116"/>
            <stop offset="100%" stop-color="#b51f26"/>
          </linearGradient>
          <radialGradient id="cGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffdfa0" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#ffdfa0" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <rect width="1200" height="500" fill="url(#cSky)"/>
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

        <rect y="490" width="1200" height="310" fill="url(#cPlaza)"/>
        <line x1="0" y1="540" x2="1200" y2="540" stroke="rgba(236,202,132,0.12)"/>
        <line x1="0" y1="610" x2="1200" y2="610" stroke="rgba(236,202,132,0.12)"/>
        <line x1="0" y1="700" x2="1200" y2="700" stroke="rgba(236,202,132,0.12)"/>

        <polygon points="485,495 715,495 835,800 365,800" fill="url(#cCarpet)"/>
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
            <circle cx="${x}" cy="390" r="60" fill="url(#cGlow)"/>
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
    return `
      <svg class="world-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="fWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7eadb"/>
            <stop offset="100%" stop-color="#e9d2ba"/>
          </linearGradient>
          <linearGradient id="fFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e3cbb2"/>
            <stop offset="100%" stop-color="#cfb091"/>
          </linearGradient>
        </defs>

        <rect width="1200" height="510" fill="url(#fWall)"/>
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

        <rect y="510" width="1200" height="290" fill="url(#fFloor)"/>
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
    return `
      <svg class="world-bg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="dGlow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#fff4cf"/>
            <stop offset="45%" stop-color="#f3c879"/>
            <stop offset="100%" stop-color="#9e3d28"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="520" fill="#4f1015"/>
        <rect y="520" width="1200" height="280" fill="#320b0f"/>

        <path d="M350 525 L350 220 A250 185 0 0 1 850 220 L850 525 Z" fill="url(#dGlow)" stroke="#ecca84" stroke-width="10"/>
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
    const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const venue = cfg.onlineParty?.venueName || "Tư gia nhà trai";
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
          <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3e1216"/>
            <stop offset="50%" stop-color="#581a20"/>
            <stop offset="100%" stop-color="#3a1014"/>
          </linearGradient>
          <pattern id="pCarpet" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M22 4 L38 22 L22 40 L6 22 Z" fill="none" stroke="#ecca84" stroke-width="0.9" opacity="0.14"/>
            <circle cx="22" cy="22" r="2" fill="#ecca84" opacity="0.14"/>
          </pattern>
          <linearGradient id="gIvoryCurtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#efe0cc"/>
            <stop offset="50%" stop-color="#fff8ee"/>
            <stop offset="100%" stop-color="#e5d1b8"/>
          </linearGradient>
          <linearGradient id="gRedCurtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#5d0c11"/>
            <stop offset="50%" stop-color="#8f171d"/>
            <stop offset="100%" stop-color="#5d0c11"/>
          </linearGradient>
          <linearGradient id="gStageFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4e0f14"/>
            <stop offset="100%" stop-color="#2e070a"/>
          </linearGradient>
        </defs>

        <rect y="455" width="1600" height="1045" fill="url(#gFloor)"/>
        <rect y="455" width="1600" height="1045" fill="url(#pCarpet)"/>

        <rect width="1600" height="460" fill="url(#gIvoryCurtain)"/>
        ${Array.from({ length: 34 }, (_, i) => `<line x1="${i * 48}" y1="0" x2="${i * 48}" y2="455" stroke="#d4bc9e" stroke-width="1.5" opacity="0.45"/>`).join("")}

        <rect x="330" y="0" width="940" height="430" fill="url(#gRedCurtain)" stroke="#ecca84" stroke-width="3"/>
        ${fairyStrands.join("")}

        <path d="M0 0 L220 0 L150 230 L215 455 L0 455 Z" fill="#6b0f14"/>
        <path d="M1600 0 L1380 0 L1450 230 L1385 455 L1600 455 Z" fill="#6b0f14"/>
        <path d="M0 210 Q110 245 162 222" stroke="#ecca84" stroke-width="8" fill="none"/>
        <path d="M1600 210 Q1490 245 1438 222" stroke="#ecca84" stroke-width="8" fill="none"/>

        <rect x="130" y="385" width="1340" height="120" rx="14" fill="url(#gStageFloor)" stroke="#ecca84" stroke-width="3"/>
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
          .flatMap((x) =>
            [620, 880, 1140].map(
              (y) => `
              <line x1="${x}" y1="${y}" x2="${x}" y2="${y + 72}" stroke="#ecca84" stroke-width="4"/>
              <ellipse cx="${x}" cy="${y + 74}" rx="16" ry="5" fill="#cfa052"/>
              <circle cx="${x}" cy="${y - 6}" r="18" fill="#f4b7be"/>
              <circle cx="${x - 10}" cy="${y - 12}" r="11" fill="#fff5eb"/>
              <circle cx="${x + 10}" cy="${y - 10}" r="10" fill="#d94e5a"/>
            `
            )
          )
          .join("")}

        <rect x="190" y="545" width="380" height="36" rx="18" fill="rgba(27,7,9,0.55)" stroke="rgba(236,202,132,0.4)"/>
        <text x="380" y="569" text-anchor="middle" fill="#f3d79d" font-size="14" letter-spacing="3" font-weight="600">KHU VỰC NHÀ GÁI</text>

        <rect x="1030" y="545" width="380" height="36" rx="18" fill="rgba(27,7,9,0.55)" stroke="rgba(236,202,132,0.4)"/>
        <text x="1220" y="569" text-anchor="middle" fill="#f3d79d" font-size="14" letter-spacing="3" font-weight="600">KHU VỰC NHÀ TRAI</text>
      </svg>
    `;
  }

  function tableSVG(isHeadTable) {
    return `
      <svg class="ha-table" viewBox="-170 -120 340 240" aria-hidden="true">
        <defs>
          <linearGradient id="tSkirt" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#a87c33"/>
            <stop offset="30%" stop-color="#e9c880"/>
            <stop offset="55%" stop-color="#c99b49"/>
            <stop offset="80%" stop-color="#efd18c"/>
            <stop offset="100%" stop-color="#9e722b"/>
          </linearGradient>
          <radialGradient id="tCloth" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#fffaf0"/>
            <stop offset="100%" stop-color="#eadbc3"/>
          </radialGradient>
        </defs>

        <ellipse cx="0" cy="48" rx="126" ry="52" fill="rgba(12,2,4,0.48)"/>
        <path d="M-114 0 L-114 40 A114 54 0 0 0 114 40 L114 0 Z" fill="url(#tSkirt)" stroke="#8c6221" stroke-width="1.5"/>
        ${[-84, -56, -28, 0, 28, 56, 84].map((x) => `<line x1="${x}" y1="16" x2="${x}" y2="52" stroke="rgba(110,68,16,0.35)" stroke-width="2"/>`).join("")}

        ${isHeadTable ? `<polygon points="-104,6 0,68 104,6 0,-46" fill="#a81d22" stroke="#ecca84" stroke-width="1.8" opacity="0.95"/>` : ""}
        <ellipse cx="0" cy="0" rx="114" ry="54" fill="${isHeadTable ? "#b52026" : "url(#tCloth)"}" stroke="#ecca84" stroke-width="2.5"/>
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
    getOutfits,
    characterSVG,
    congHoaBG,
    sanhNgoaiBG,
    boMeBG,
    sanhTiecBG,
    tableSVG,
    chairSVG,
  };
})();
