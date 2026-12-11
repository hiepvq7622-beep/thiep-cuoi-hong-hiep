/**
 * TIỆC CƯỚI ONLINE (#tiec-cuoi)
 * Luồng đầy đủ sát bản gốc:
 * pick (chọn nhân vật chibi toàn thân) -> cong (Cổng hoa) -> sanh_ngoai (Sảnh ngoài + 4 điểm chạm)
 * -> bo_me (Bố mẹ đón khách) -> sanh (Sảnh tiệc 2.5D 1600×1500, 8 bàn 10 ghế) -> bye (Ra về)
 */
window.WeddingHall = (function () {
  const Art = window.WeddingHallArt;
  const Fun = window.WeddingHallFun;
  const Extras = window.WeddingHallExtras;
  const Mic = window.WeddingHallMic;

  const CHAMPAGNE_TOAST_LINE = "Cảm ơn cả nhà đã nâng ly chúc phúc cho hai đứa! 🥂❤️";

  const CHAR_TYPES = [
    { id: "nam", label: "Nam", sub: "Người lớn" },
    { id: "nu", label: "Nữ", sub: "Người lớn" },
    { id: "betrai", label: "Bé trai", sub: "Trẻ em" },
    { id: "begai", label: "Bé gái", sub: "Trẻ em" },
    { id: "ong", label: "Ông", sub: "Người cao tuổi" },
    { id: "ba", label: "Bà", sub: "Người cao tuổi" },
  ];

  const SKINS = ["#f7d5b9", "#e7b992", "#cf976b"];

  const RELATIONS = [
    "Ông", "Bà", "Bác", "Chú", "Cô", "Dì", "Cậu", "Mợ",
    "Thím", "Anh họ", "Chị họ", "Em họ", "Bạn thân", "Bạn học", "Đồng nghiệp", "Hàng xóm",
  ];

  const TABLE_POSITIONS = {
    1: { x: 225, y: 760 },
    2: { x: 540, y: 760 },
    3: { x: 225, y: 1110 },
    4: { x: 540, y: 1110 },
    5: { x: 1060, y: 760 },
    6: { x: 1375, y: 760 },
    7: { x: 1060, y: 1110 },
    8: { x: 1375, y: 1110 },
  };

  // 10 chỗ ngồi xếp bầu dục quanh bàn (5 ghế sau, 5 ghế trước)
  const SEAT_OFFSETS = [
    { dx: -124, dy: -66, back: true },
    { dx: -62, dy: -88, back: true },
    { dx: 0, dy: -94, back: true },
    { dx: 62, dy: -88, back: true },
    { dx: 124, dy: -66, back: true },
    { dx: 146, dy: 8, back: false },
    { dx: 84, dy: 58, back: false },
    { dx: 0, dy: 74, back: false },
    { dx: -84, dy: 58, back: false },
    { dx: -146, dy: 8, back: false },
  ];

  const NPC_REPLIES = [
    "Chuẩn luôn! Hai đứa đẹp đôi ghê ❤️",
    "Dzô dzô! Trăm phần trăm nào! 🥂",
    "Cạn ly chúc cô dâu chú rể trăm năm hạnh phúc!",
    "Ngồi bàn này vui quá, lát ra sân khấu chụp ảnh nhé 📸",
    "Tiệc hôm nay ấm cúng và sang thật sự 👏",
  ];

  const AMBIENT_LINES = [
    "Cô dâu xinh quá trời! ✨",
    "Chú rể cười tươi ghê 😄",
    "Tiệc hôm nay ấm cúng thật ❤️",
    "Lát ra sân khấu chụp ảnh nha 📸",
    "Nâng ly chúc hai bạn nào 🥂",
    "Nhạc hay quá đi mất 🎵",
  ];

  const WALK_BOUNDS = {
    cong: { minX: 160, maxX: 1040, minY: 530, maxY: 775, startX: 600, startY: 735 },
    sanh_ngoai: { minX: 140, maxX: 1060, minY: 545, maxY: 775, startX: 600, startY: 745 },
    bo_me: { minX: 240, maxX: 960, minY: 555, maxY: 775, startX: 600, startY: 755 },
    sanh: { minX: 160, maxX: 1440, minY: 550, maxY: 1440, startX: 800, startY: 940 },
  };

  let cfg = null;
  let opts = {};
  let root = null;
  let resizeBound = false;
  let walkTimer = null;
  let poseTimer = null;
  let tableToastTimer = null;
  let champagneToastTimer = null;
  let champagneSparkleTimer = null;
  let gateTimer = null;
  let seatSession = 0;
  let stageRun = 0;
  let stageTimer = null;
  let stageModalOpen = false;
  let zoomRun = 0;
  let viewportFrame = null;
  let viewportBaseline = 0;
  const spinningTables = new Map();
  let partyTimer = null;
  let ambientTimer = null;
  let sfxCtx = null;

  let state = {
    step: "pick", // pick | cong | sanh_ngoai | bo_me | sanh | bye
    name: "",
    charType: "nu",
    outfitIdx: 0,
    skin: SKINS[0],
    side: "bride",
    mobileTabSide: "bride",
    relation: "Bạn thân",
    walking: false,
    facingLeft: false,
    playerPos: { x: 600, y: 735 },
    actionPose: null, // null | 'toast' | 'clap'
    allTableToast: false,
    drinkCount: 0,
    partyMode: false,
    champagneToast: false,
    stageBubble: "",
    coupleBubble: "",
    quizBadge: "",
    soundOn: true,
    seatedTableId: null,
    seatedSeatIdx: null,
    zoomed: false,
    hideNames: false,
    messages: [],
    bubbles: {}, // `${tableId}-${seatIdx}` -> text
  };

  function playSfx(kind) {
    if (!state.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!sfxCtx) sfxCtx = new AC();
      if (sfxCtx.state === "suspended") sfxCtx.resume();
      const now = sfxCtx.currentTime;

      if (kind === "clink") {
        // Tiếng cụng ly thủy tinh trong trẻo
        [1567.98, 2093.0, 2637.02].forEach((freq, idx) => {
          const osc = sfxCtx.createOscillator();
          const gain = sfxCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.015);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.08 / (idx + 1), now + 0.01 + idx * 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          osc.connect(gain).connect(sfxCtx.destination);
          osc.start(now + idx * 0.015);
          osc.stop(now + 0.6);
        });
      } else if (kind === "clap") {
        // 3 tiếng vỗ tay nhẹ
        [0, 0.14, 0.28].forEach((offset) => {
          const len = Math.floor(sfxCtx.sampleRate * 0.07);
          const buf = sfxCtx.createBuffer(1, len, sfxCtx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
          const src = sfxCtx.createBufferSource();
          const filter = sfxCtx.createBiquadFilter();
          const gain = sfxCtx.createGain();
          filter.type = "bandpass";
          filter.frequency.value = 1150;
          gain.gain.value = 0.12;
          src.buffer = buf;
          src.connect(filter).connect(gain).connect(sfxCtx.destination);
          src.start(now + offset);
        });
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn audio
    }
  }

  function currentSeat() {
    const { step, seatedTableId } = state;
    const session = seatSession;
    return () => !root.hidden && state.step === step &&
      state.seatedTableId === seatedTableId && seatSession === session;
  }

  function clearSeatEffects(cancelEffects = true) {
    seatSession++;
    clearTimeout(poseTimer);
    clearTimeout(tableToastTimer);
    clearTimeout(champagneToastTimer);
    champagneToastTimer = null;
    clearTimeout(champagneSparkleTimer);
    champagneSparkleTimer = null;
    root?.querySelector(".champagne-sparkle")?.remove();
    if (state.coupleBubble === CHAMPAGNE_TOAST_LINE) state.coupleBubble = "";
    state.actionPose = null;
    state.allTableToast = false;
    state.champagneToast = false;
    state.bubbles = {};
    if (cancelEffects) Fun?.cancelEffects?.();
  }

  function closeStageModal() {
    Fun?.closeCeremonyModals?.();
    Mic?.closeMicModal?.();
  }

  const fallbackWishes = [
    { name: "Gia đình", message: "Chúc Hồng & Hiệp trăm năm hạnh phúc, sắt son trọn đời." },
    { name: "Hai họ", message: "Chúc Hồng & Hiệp xây dựng mái ấm an vui, đầy ắp tiếng cười." },
    { name: "Bạn bè", message: "Chúc Hồng & Hiệp luôn đồng lòng và yêu thương nhau qua từng năm tháng." },
  ];
  let wishLed;
  let cleanupWishLed;

  function mountWishLed() {
    const slot = root.querySelector("[data-wish-led-slot]");
    if (!slot) return;
    if (wishLed) {
      slot.append(wishLed);
      return cleanupWishLed;
    }

    wishLed = document.createElement("span");
    slot.append(wishLed);
    let wishFade;
    let wishes = [];
    let index = 0;
    const showWish = () => {
      const { name, message } = wishes[index];
      const characters = Array.from(`💌 ${name}: ${message}`.replace(/\s+/g, " "));
      wishLed.textContent = characters.length > 90 ? characters.slice(0, 89).join("") + "…" : characters.join("");
      wishLed.classList.remove("is-fading");
    };
    const updateWishes = (entries) => {
      const current = wishes[index];
      wishes = entries.length ? entries : fallbackWishes;
      index = wishes.findIndex(({ name, message }) => name === current?.name && message === current?.message);
      if (index >= 0) return;
      clearTimeout(wishFade);
      index = 0;
      showWish();
    };

    const source = window.WeddingWishes;
    updateWishes(source?.list() || []);
    const unsubscribeWishes = source?.subscribe(updateWishes);
    const wishInterval = setInterval(() => {
      if (wishes.length < 2) return;
      const advance = () => {
        index = (index + 1) % wishes.length;
        showWish();
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        advance();
      } else {
        wishLed.classList.add("is-fading");
        wishFade = setTimeout(advance, 180);
      }
    }, 5500);

    return () => {
      clearInterval(wishInterval);
      clearTimeout(wishFade);
      unsubscribeWishes?.();
      wishLed.remove();
      wishLed = null;
    };
  }

  function leaveScene() {
    cleanupWishLed?.();
    cleanupWishLed = null;
    Fun?.stopFireworks?.();
    clearSeatEffects();
    clearTimeout(walkTimer);
    state.walking = false;
    clearTimeout(gateTimer);
    gateTimer = null;
    clearTimeout(stageTimer);
    stageTimer = null;
    stageRun++;
    zoomRun++;
    state.stageBubble = "";
    state.coupleBubble = "";
    spinningTables.forEach((timer) => clearTimeout(timer));
    spinningTables.clear();
    if (state.partyMode) setPartyMode(false);
    closeStageModal();
    Extras?.closePhotoBooth?.();
    Extras?.closeQuizModal?.();
    document.getElementById("modal-fortune")?.classList.remove("is-open");
  }

  function changeScene(step) {
    if (state.step === step) return;
    leaveScene();
    state.step = step;
    resetPlayerPosForStep(step);
    render();
  }

  function finishStageRun(duration) {
    clearTimeout(stageTimer);
    const run = ++stageRun;
    stageTimer = setTimeout(() => {
      if (run !== stageRun) return;
      stageTimer = null;
      state.stageBubble = "";
      if (state.coupleBubble !== CHAMPAGNE_TOAST_LINE) state.coupleBubble = "";
      updateStageBubblesDOM();
      syncAvatarActionDOM();
    }, duration);
  }

  function bindMobileWalking() {
    const actor = root.querySelector("[data-mobile-walker]");
    if (!actor) return;
    const floor = root.querySelector(".m-carpet, .m-tables-stack");
    const scene = actor.closest(".m-scene") || floor;
    scene.addEventListener("click", move);

    function move(event) {
      const target = event.target;
      if (target.closest("button, a, input, .htbl, .m-stage, .m-arch-head, .m-actor")) return;
      if (state.step === "cong" && !target.matches(".m-carpet, .m-scene--cong, .m-cast-row")) return;
      const rect = floor.getBoundingClientRect();
      const current = actor.getBoundingClientRect();
      const matrix = new DOMMatrixReadOnly(getComputedStyle(actor).transform);
      const baseX = current.left - matrix.m41 + current.width / 2;
      const baseY = current.bottom - matrix.m42;
      const x = Math.max(rect.left + current.width / 2, Math.min(rect.right - current.width / 2, event.clientX));
      const y = Math.max(rect.top + current.height, Math.min(rect.bottom, event.clientY));
      actor.style.transform = "translate(" + (x - baseX) + "px, " + (y - baseY) + "px)";
    }
  }

  function updateViewport() {
    if (viewportFrame !== null) return;
    viewportFrame = requestAnimationFrame(() => {
      viewportFrame = null;
      const viewport = window.visualViewport;
      if (root.hidden || !viewport) return;
      const input = root.querySelector("#tchat-input");
      const editing = !!input && input === document.activeElement;
      if (!editing) viewportBaseline = window.innerHeight;
      const keyboard = editing ? Math.max(0, viewportBaseline - viewport.height - viewport.offsetTop) : 0;
      root.style.setProperty("--hall-vvh", viewport.height + "px");
      root.style.setProperty("--hall-kb", keyboard + "px");
      if (editing && (input.getBoundingClientRect().bottom > viewport.offsetTop + viewport.height ||
        input.getBoundingClientRect().top < viewport.offsetTop)) {
        input.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function resetPlayerPosForStep(step) {
    const b = WALK_BOUNDS[step];
    if (b) {
      state.playerPos = { x: b.startX, y: b.startY };
      state.facingLeft = false;
      state.walking = false;
    }
  }

  function walkPlayerTo(x, y) {
    const b = WALK_BOUNDS[state.step];
    if (!b || (state.step === "sanh" && state.seatedTableId)) return;

    const tx = Math.max(b.minX, Math.min(b.maxX, Math.round(x)));
    const ty = Math.max(b.minY, Math.min(b.maxY, Math.round(y)));
    const dist = Math.hypot(tx - state.playerPos.x, ty - state.playerPos.y);
    if (dist < 10) return;

    const duration = Math.min(1300, Math.max(380, Math.round(dist * 2.1)));
    state.facingLeft = tx < state.playerPos.x;
    state.playerPos = { x: tx, y: ty };
    state.walking = true;

    const actor = root?.querySelector("#hall-player-actor");
    const layer = root?.querySelector(".world-layer");
    if (layer) {
      const rip = document.createElement("div");
      rip.className = "walk-ripple";
      rip.style.left = `${tx}px`;
      rip.style.top = `${ty}px`;
      layer.appendChild(rip);
      setTimeout(() => rip.remove(), 680);
    }

    if (actor) {
      actor.style.transition = `left ${duration}ms linear, top ${duration}ms linear`;
      actor.style.left = `${tx}px`;
      actor.style.top = `${ty}px`;
      const svg = actor.querySelector("svg.av");
      if (svg) {
        svg.classList.remove("av--wave");
        svg.classList.add("av--walk");
        svg.classList.toggle("av--flip", state.facingLeft);
      }
    }

    clearTimeout(walkTimer);
    walkTimer = setTimeout(() => {
      state.walking = false;
      const a = root?.querySelector("#hall-player-actor svg.av");
      if (a) {
        a.classList.remove("av--walk");
        a.classList.add("av--wave");
      }
    }, duration + 30);
  }

  function startAmbientLoop() {
    clearInterval(ambientTimer);
    ambientTimer = setInterval(() => {
      if (!root || root.hidden || state.step !== "sanh") return;
      const tables = cfg.onlineParty?.tables || [];
      if (!tables.length) return;
      const tbl = tables[Math.floor(Math.random() * tables.length)];
      if (!tbl.guests.length) return;
      const seatIdx = Math.floor(Math.random() * tbl.guests.length);
      const line = AMBIENT_LINES[Math.floor(Math.random() * AMBIENT_LINES.length)];
      showBubble(tbl.id, seatIdx, line);
    }, 9000);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initials(name) {
    const clean = String(name || "?").replace(/^[^\p{L}\p{N}]+/u, "").replace(/\s*\([^)]*\)\s*/g, "").trim();
    const parts = (clean || "?").split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function playerSide() {
    return state.side === "groom" ? "trai" : "gai";
  }

  function currentOutfit() {
    const list = Art.getOutfits(state.charType, playerSide());
    return list[state.outfitIdx % list.length];
  }

  function relationLabel() {
    const sideText = state.side === "bride" ? "cô dâu" : "chú rể";
    return `${state.relation} ${sideText}`;
  }

  function totalGuests() {
    const tables = cfg.onlineParty?.tables || [];
    const npcCount = tables.reduce((s, t) => s + t.guests.length, 0);
    return npcCount + 12 + (state.step === "pick" ? 0 : 1);
  }

  function spawnFloatingEmoji(emoji) {
    const available = 20 - document.querySelectorAll(".float-emoji").length;
    for (let i = 0; i < Math.min(5, available); i++) {
      const el = document.createElement("div");
      el.className = "float-emoji";
      el.textContent = emoji;
      el.style.left = `${24 + Math.random() * 48}vw`;
      el.style.bottom = `${16 + Math.random() * 18}vh`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1450);
    }
  }

  function showBubble(tableId, seatIdx, text) {
    const key = `${tableId}-${seatIdx}`;
    const bubbles = state.bubbles;
    const bubble = { text };
    bubbles[key] = bubble;
    // Cập nhật trực tiếp vào đúng slot bong bóng trên DOM (KHÔNG render lại cả .world -> hết 100% co giật!)
    const slot = root?.querySelector(`[data-bub-slot="${key}"]`);
    if (slot) {
      slot.innerHTML = `<div class="speech-bub seat-bub">${esc(text)}</div>`;
    }
    setTimeout(() => {
      if (state.bubbles === bubbles && bubbles[key] === bubble) {
        delete state.bubbles[key];
        const s = root?.querySelector(`[data-bub-slot="${key}"]`);
        if (s) s.innerHTML = "";
      }
    }, 3600);
  }

  function pushChatMessage(msg) {
    state.messages.push(msg);
    const log = root?.querySelector("#tchat-log");
    if (!log) return;
    const div = document.createElement("div");
    div.className = `tmsg ${msg.isMe ? "is-me" : ""}`;
    div.innerHTML = `
      <div class="tmsg__av">${esc(initials(msg.author))}</div>
      <div class="tmsg__body">
        <div class="tmsg__top">
          <span class="tmsg__name">${esc(msg.author)}</span>
          ${!msg.isMe ? `<button type="button" class="tmsg__reply" data-reply-to="${esc(msg.author)}">Trả lời</button>` : ""}
        </div>
        <div>${esc(msg.text)}</div>
      </div>
    `;
    div.querySelector("[data-reply-to]")?.addEventListener("click", (e) => {
      const input = root.querySelector("#tchat-input");
      if (!input) return;
      input.value = `@${e.currentTarget.dataset.replyTo} `;
      input.focus();
    });
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function updateStageBubblesDOM() {
    const cb = root?.querySelector("#hall-couple-bub");
    if (cb) {
      cb.innerHTML = state.coupleBubble ? `<div class="speech-bub">${esc(state.coupleBubble)}</div>` : "";
    }
    const sb = root?.querySelector("#hall-stage-bub");
    if (sb) {
      sb.innerHTML = state.stageBubble ? `<div class="speech-bub">${esc(state.stageBubble)}</div>` : "";
    }
  }

  function syncAvatarActionDOM() {
    if (!root || !state.seatedTableId) return;
    const tblEl = root.querySelector(`[data-table-id="${state.seatedTableId}"]`);
    if (!tblEl) return;
    tblEl.querySelectorAll(".seat-av:not(.seat-av--me) svg.av").forEach((svg) => {
      svg.classList.toggle("av--toast", state.allTableToast || state.champagneToast);
    });
    const mySvg = tblEl.querySelector(".seat-av--me svg.av");
    if (mySvg) {
      const isToast = state.actionPose === "toast" || state.allTableToast || state.champagneToast;
      const isClap = !isToast && state.actionPose === "clap";
      mySvg.classList.toggle("av--toast", isToast);
      mySvg.classList.toggle("av--clap", isClap);
      mySvg.classList.toggle("av--tipsy", state.drinkCount >= 3);
      mySvg.classList.toggle("av--wave", !isToast && !isClap);
    }
    const dzoBtn = root.querySelector("[data-dzo-all]");
    if (dzoBtn) {
      dzoBtn.textContent = `🍻 Hô 1-2-3 DZÔ! cả bàn ${state.drinkCount >= 3 ? "(Đang say 🥴)" : ""}`;
    }
    const myNameEl = tblEl.querySelector("[data-my-seat-name]");
    if (myNameEl) {
      myNameEl.textContent = `${state.name || "Bạn"}${state.drinkCount >= 3 ? " 🥴" : ""}`;
    }
  }

  function setPartyMode(on) {
    state.partyMode = !!on;
    clearTimeout(partyTimer);
    const hallEl = root?.querySelector(".hall");
    if (hallEl) hallEl.classList.toggle("is-party-mode", state.partyMode);
    const btn = root?.querySelector("[data-toggle-party]");
    if (btn) {
      btn.classList.toggle("is-party-on", state.partyMode);
      btn.textContent = `🕺 ${state.partyMode ? "Dừng quẩy" : "Quẩy"}`;
    }

    if (state.partyMode) {
      window.WeddingMusic?.startPartyMode();
      Fun?.burstConfetti(32);
      Fun?.showCenterBanner("🕺 MÚA QUẠT 999 ĐÓA HOA HỒNG — QUẨY THÔI! 💃", 2000);
      (cfg.onlineParty?.tables || []).forEach((t, i) => {
        if (t.guests.length) {
          showBubble(t.id, 0, i % 2 === 0 ? "Múa quạt căng đét! 🕺💨" : "Quẩy cháy quá trời! 🔥");
        }
      });
      partyTimer = setTimeout(() => {
        setPartyMode(false);
      }, 30000);
    } else {
      window.WeddingMusic?.stopPartyMode();
    }
  }

  /* =========================================================
     MODALS: THỰC ĐƠN, CHỤP ẢNH KỶ NIỆM, KÝ SỔ LƯU BÚT NHANH
     ========================================================= */
  function openMenuModal() {
    const modal = document.getElementById("modal-menu");
    const list = document.getElementById("menu-list");
    list.innerHTML = (cfg.onlineParty?.menu || [])
      .map(
        (m, i) => `
        <div class="menu-item">
          <div class="menu-text">
            <strong class="menu-name">${i + 1}. ${esc(m.name)}</strong>
          </div>
          <span class="menu-course">${esc(m.course)}</span>
        </div>
      `
      )
      .join("");
    modal.classList.add("is-open");
  }

  function openPhotoBoothModal() {
    Extras?.openPhotoBooth(
      cfg,
      {
        name: state.name,
        charType: state.charType,
        side: playerSide(),
        outfit: currentOutfit(),
        skin: state.skin,
        quizBadge: state.quizBadge,
      },
      relationLabel()
    );
  }

  function openQuickWishModal() {
    const modal = document.getElementById("modal-quick-wish");
    const nameEl = document.getElementById("qw-name");
    const msgEl = document.getElementById("qw-msg");
    const form = document.getElementById("qw-form");
    if (!modal || !form) return;

    nameEl.value = state.name || "";
    msgEl.value = "";
    modal.classList.add("is-open");

    const submit = form.querySelector('[type="submit"]');
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (submit.disabled) return;
      const name = nameEl.value.trim() || "Khách mời";
      const message = msgEl.value.trim();
      if (!message) return;
      submit.disabled = true;
      try {
        const saved = await opts.onSubmitWish?.({
          name,
          relation: relationLabel(),
          message,
          hasGift: false,
        });
        if (saved && msgEl.value.trim() === message) modal.classList.remove("is-open");
      } finally {
        submit.disabled = false;
      }
    };
  }

  /* =========================================================
     STEP 0: CHARACTER CUSTOMIZER (.hall-pick)
     ========================================================= */
  function updatePickAppearance() {
    const side = playerSide();
    const outfits = Art.getOutfits(state.charType, side);
    const preview = root.querySelector("#pick-preview-av");
    preview.innerHTML = Art.characterSVG({
      charType: state.charType,
      side,
      outfit: currentOutfit(),
      skin: state.skin,
      wave: true,
    });

    root.querySelectorAll("[data-pick-type]").forEach((button) => {
      const charType = button.dataset.pickType;
      button.classList.toggle("is-active", charType === state.charType);
      button.querySelector(".pt-av").innerHTML = Art.characterSVG({ charType, side, skin: state.skin });
    });
    root.querySelectorAll("[data-pick-outfit]").forEach((button) => {
      const index = Number(button.dataset.pickOutfit);
      const outfit = outfits[index];
      button.classList.toggle("is-active", index === state.outfitIdx);
      button.querySelector(".po-av").innerHTML = Art.characterSVG({
        charType: state.charType,
        side,
        outfit,
        skin: state.skin,
      });
      button.querySelector(".po-lbl").textContent = outfit.label;
    });
    root.querySelectorAll("[data-pick-side]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.pickSide === state.side);
    });
    root.querySelector("#pick-relation-label").textContent =
      "Bạn là gì của " + (state.side === "bride" ? "cô dâu" : "chú rể") + "?";
  }

  function renderPick() {
    const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const outfits = Art.getOutfits(state.charType, playerSide());

    return `
      <div class="hall-lacquer">
        <div class="hall-pick__in">
          <div class="hall-pick__bar">
            <button type="button" class="hall-back-circle" data-hall-close aria-label="Quay lại thiệp cưới">&#8249;</button>
            <span class="hall-count">👥 ${totalGuests()} khách đang trong tiệc</span>
          </div>

          <div class="hall-pick__grid">
            <div class="hall-pick__stage">
              <div class="hall-pick__spot">
                <div class="hall-pick__av" id="pick-preview-av">
                  ${Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: currentOutfit(), skin: state.skin, wave: true })}
                </div>
                <div class="hall-pick__nametag" id="pick-preview-name">${esc(state.name || "Khách mời")}</div>
              </div>
              <p class="hall-pick__hint">Nhân vật này sẽ thay bạn đi qua cổng hoa, chào bố mẹ hai bên, ngồi cùng bàn và trò chuyện với mọi người.</p>
            </div>

            <div class="hall-pick__form">
              <h2 class="hall-pick__title">Vào tiệc cưới của ${esc(couple)}</h2>

              <div class="pfield">
                <label class="pfield__label" for="pick-name-in">Tên hiển thị</label>
                <input id="pick-name-in" class="pfield__input" type="text" maxlength="40" value="${esc(state.name)}" placeholder="Nhập tên của bạn..." />
              </div>

              <div class="pfield">
                <span class="pfield__label">Bạn là</span>
                <div class="pick-types">
                  ${CHAR_TYPES.map((t) => {
                    const previewOutfit = Art.getOutfits(t.id, playerSide())[0];
                    return `
                      <button type="button" class="pick-type-btn ${state.charType === t.id ? "is-active" : ""}" data-pick-type="${t.id}">
                        <span class="pt-av">${Art.characterSVG({ charType: t.id, side: playerSide(), outfit: previewOutfit, skin: state.skin })}</span>
                        <span class="pt-lbl">${t.label}</span>
                        <span class="pt-sub">${t.sub}</span>
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>

              <div class="pfield">
                <span class="pfield__label">Trang phục</span>
                <div class="pick-outfits">
                  ${outfits
                    .map(
                      (o, idx) => `
                      <button type="button" class="pick-outfit-btn ${state.outfitIdx % outfits.length === idx ? "is-active" : ""}" data-pick-outfit="${idx}">
                        <span class="po-av">${Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: o, skin: state.skin })}</span>
                        <span class="po-lbl">${esc(o.label)}</span>
                      </button>
                    `
                    )
                    .join("")}
                </div>
              </div>

              <div class="pfield pick-row-2">
                <div>
                  <span class="pfield__label">Màu da</span>
                  <div class="pick-skins">
                    ${SKINS.map(
                      (sk) => `<button type="button" class="skin-btn ${state.skin === sk ? "is-active" : ""}" style="background:${sk}" data-pick-skin="${sk}" aria-label="Chọn màu da"></button>`
                    ).join("")}
                  </div>
                </div>
                <div>
                  <span class="pfield__label">Bạn là khách bên</span>
                  <div class="pick-sides">
                    <button type="button" class="side-btn ${state.side === "bride" ? "is-active" : ""}" data-pick-side="bride">Nhà gái</button>
                    <button type="button" class="side-btn ${state.side === "groom" ? "is-active" : ""}" data-pick-side="groom">Nhà trai</button>
                  </div>
                </div>
              </div>

              <div class="pfield">
                <span class="pfield__label" id="pick-relation-label">Bạn là gì của ${state.side === "bride" ? "cô dâu" : "chú rể"}?</span>
                <div class="pick-rels">
                  ${RELATIONS.map(
                    (r) => `<button type="button" class="rel-chip ${state.relation === r ? "is-active" : ""}" data-pick-rel="${esc(r)}">${esc(r)}</button>`
                  ).join("")}
                </div>
              </div>

              <button type="button" class="hall-gold-cta" style="width:100%" data-hall-enter>
                Vào tiệc cưới →
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     TOP BAR & STAGES 1–4
     ========================================================= */
  function renderTopBar() {
    const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const steps = [
      { id: "cong", label: "Cổng hoa" },
      { id: "sanh_ngoai", label: "Sảnh ngoài" },
      { id: "bo_me", label: "Bố mẹ đón khách" },
      { id: "sanh", label: "Sảnh tiệc" },
    ];
    const idxNow = steps.findIndex((s) => s.id === state.step);

    return `
      <header class="hall-top">
        <div class="hall-top__left">
          <button type="button" class="hall-back-circle" style="width:34px;height:34px;font-size:18px" data-hall-close title="Về trang cưới" aria-label="Về trang cưới">&#8249;</button>
          <div class="hall-top__brand">
            <div class="hall-top__title">${esc(couple)}</div>
            <div class="hall-steps">
              ${steps
                .map((s, i) => {
                  const done = i < idxNow;
                  const active = i === idxNow;
                  return `<button type="button" class="hall-step ${active ? "is-active" : done ? "is-done" : ""}" data-hall-step="${s.id}">${done ? "✓ " : ""}${s.label}</button>`;
                })
                .join("")}
            </div>
          </div>
        </div>

        <div class="hall-top__util">
          <button type="button" class="hall-pill-btn" data-toggle-sfx title="Bật/tắt âm thanh hiệu ứng">${state.soundOn ? "🔊" : "🔇"}</button>
          <button type="button" class="hall-pill-btn hall-pill-btn--gold" data-hall-bye>Ra về</button>
          <span class="hall-count">👥 ${totalGuests()}</span>
        </div>

        ${
          state.step === "sanh"
            ? `
              <div class="hall-top__party">
                <button type="button" class="hall-pill-btn ${state.partyMode ? "is-party-on" : ""}" data-toggle-party>🕺 ${state.partyMode ? "Đang quẩy" : "Quẩy"}</button>
                <button type="button" class="hall-pill-btn" data-toss-bouquet>💐 Tung hoa</button>
                <button type="button" class="hall-pill-btn" data-fireworks aria-pressed="false">🎆 Pháo hoa</button>
                <button type="button" class="hall-pill-btn" data-hall-zoom>${state.zoomed ? "Toàn cảnh" : "Lại gần"}</button>
              </div>
            `
            : ""
        }
      </header>
    `;
  }

  function renderCongHoaLayer() {
    const { bride, groom } = cfg.couple;
    return `
      <div class="w-actor" style="left:310px; top:668px; width:98px; height:148px">
        <div class="speech-bub">Chào mừng bạn đến dự tiệc! 🥂</div>
        ${Art.characterSVG({ preset: "groom", skin: SKINS[1], wave: true })}
        <span class="w-actor__tag">${esc(groom.name)}<span class="w-actor__sub">Chú rể</span></span>
      </div>
      <div class="w-actor" style="left:795px; top:668px; width:98px; height:148px">
        <div class="speech-bub">Cảm ơn bạn đã đến! ❤️</div>
        ${Art.characterSVG({ preset: "bride", skin: SKINS[0], wave: true })}
        <span class="w-actor__tag">${esc(bride.name)}<span class="w-actor__sub">Cô dâu</span></span>
      </div>

      <div id="hall-player-actor" class="w-actor ${state.walking ? "is-walking" : ""}" style="left:${state.playerPos.x}px; top:${state.playerPos.y}px; width:108px; height:162px; z-index:8">
        <div class="w-actor__ring"></div>
        ${Art.characterSVG({
          charType: state.charType,
          side: playerSide(),
          outfit: currentOutfit(),
          skin: state.skin,
          wave: !state.walking,
          walk: state.walking,
          facingLeft: state.facingLeft,
        })}
        <span class="w-actor__tag">${esc(state.name || "Bạn")}</span>
      </div>
    `;
  }

  function renderSanhNgoaiLayer() {
    const { bride, groom } = cfg.couple;
    return `
      <div class="w-actor" style="left:405px; top:675px; width:96px; height:144px">
        <div class="speech-bub">Mời bạn chụp tấm ảnh kỷ niệm nhé! 📸</div>
        ${Art.characterSVG({ preset: "bride", skin: SKINS[0], wave: true })}
        <span class="w-actor__tag">${esc(bride.name)}<span class="w-actor__sub">Cô dâu</span></span>
      </div>
      <div class="w-actor" style="left:805px; top:675px; width:96px; height:144px">
        <div class="speech-bub">Nhớ ký lưu bút &amp; rút quẻ vui nha! ✍️</div>
        ${Art.characterSVG({ preset: "groom", skin: SKINS[1], wave: true })}
        <span class="w-actor__tag">${esc(groom.name)}<span class="w-actor__sub">Chú rể</span></span>
      </div>

      <div id="hall-player-actor" class="w-actor" style="left:${state.playerPos.x}px; top:${state.playerPos.y}px; width:108px; height:162px; z-index:8">
        <div class="w-actor__ring"></div>
        ${Art.characterSVG({
          charType: state.charType,
          side: playerSide(),
          outfit: currentOutfit(),
          skin: state.skin,
          wave: !state.walking,
          walk: state.walking,
          facingLeft: state.facingLeft,
        })}
        <span class="w-actor__tag">${esc(state.name || "Bạn")}</span>
      </div>

      <!-- 6 Interactive Hotspots -->
      <button type="button" class="hot" style="left:207px; top:557px" data-hall-photobooth>
        <span class="hot__ico">📷</span>Chụp ảnh cùng cô dâu chú rể
      </button>
      <button type="button" class="hot" style="left:207px; top:620px" data-open-fortune>
        <span class="hot__ico">🧧</span>Rút quẻ đi ăn cưới
      </button>
      <button type="button" class="hot" style="left:600px; top:395px" data-hall-step="bo_me">
        <span class="hot__ico">🚪</span>Vào cửa sảnh tiệc
      </button>
      <button type="button" class="hot" style="left:900px; top:330px" data-hall-gift>
        <span class="hot__ico">🎁</span>Mừng cưới
      </button>
      <button type="button" class="hot" style="left:1045px; top:405px" data-hall-quickwish>
        <span class="hot__ico">✍️</span>Ký sổ lưu bút
      </button>
      <button type="button" class="hot" style="left:1010px; top:557px" data-open-quiz>
        <span class="hot__ico">🎯</span>Đố vui hiểu cặp đôi
      </button>
    `;
  }

  function renderBoMeLayer() {
    const { bride, groom } = cfg.couple;
    const parents = [
      { x: 220, y: 635, preset: "boCoDau", name: bride.father, role: "Bố cô dâu", msg: `Cảm ơn ${state.name || "cháu"} đã đến!` },
      { x: 455, y: 580, preset: "meCoDau", name: bride.mother, role: "Mẹ cô dâu", msg: "Vào sảnh chọn bàn ngồi nhé!" },
      { x: 745, y: 580, preset: "meChuRe", name: groom.mother, role: "Mẹ chú rể", msg: "Rất vui được đón tiếp cháu!" },
      { x: 980, y: 635, preset: "boChuRe", name: groom.father, role: "Bố chú rể", msg: "Chúc cháu dự tiệc vui vẻ!" },
    ];

    return `
      ${parents
        .map(
          (p) => `
          <div class="w-actor" style="left:${p.x}px; top:${p.y}px; width:96px; height:144px">
            <div class="speech-bub">${esc(p.msg)}</div>
            ${Art.characterSVG({ ...Art.parentPreset(p.preset), skin: SKINS[0], wave: true })}
            <span class="w-actor__tag">${esc(p.name)}<span class="w-actor__sub">${esc(p.role)}</span></span>
          </div>
        `
        )
        .join("")}

      <div id="hall-player-actor" class="w-actor" style="left:${state.playerPos.x}px; top:${state.playerPos.y}px; width:106px; height:158px; z-index:8">
        <div class="w-actor__ring"></div>
        ${Art.characterSVG({
          charType: state.charType,
          side: playerSide(),
          outfit: currentOutfit(),
          skin: state.skin,
          wave: !state.walking,
          walk: state.walking,
          facingLeft: state.facingLeft,
        })}
        <span class="w-actor__tag">${esc(state.name || "Bạn")}</span>
      </div>
    `;
  }

  function renderTableHTML(tbl) {
    const pos = TABLE_POSITIONS[tbl.id] || { x: 400, y: 800 };
    const isMyTable = state.seatedTableId === tbl.id;
    const isHeadTable = tbl.id === 1 || tbl.id === 5;

    const seatsHTML = SEAT_OFFSETS.map((so, i) => {
      const left = 150 + so.dx;
      const top = 85 + so.dy;
      const depthClass = so.back ? "seat-wrap--back" : "seat-wrap--front";
      const edgeClass = so.dx === -146 ? "seat-wrap--edge-left" : so.dx === 146 ? "seat-wrap--edge-right" : "";
      const bub = state.bubbles[`${tbl.id}-${i}`];
      const bubHTML = `<div class="seat-bub-slot" data-bub-slot="${tbl.id}-${i}">${bub ? `<div class="speech-bub seat-bub">${esc(bub.text)}</div>` : ""}</div>`;

      if (i < tbl.guests.length) {
        const gName = tbl.guests[i];
        return `
          <div class="seat-wrap ${depthClass} ${edgeClass}" style="left:${left}px; top:${top}px">
            ${bubHTML}
            <div class="seat-av">
              ${Art.characterSVG({
                ...Art.guestProfile(tbl.id - 1, i),
                seated: true,
                toast: isMyTable && (state.allTableToast || state.champagneToast),
              })}
            </div>
            <span class="seat-name">${esc(gName)}</span>
          </div>
        `;
      }

      if (isMyTable && state.seatedSeatIdx === i) {
        return `
          <div class="seat-wrap ${depthClass} ${edgeClass}" style="left:${left}px; top:${top}px">
            ${bubHTML}
            <div class="seat-av seat-av--me">
              ${Art.characterSVG({
                charType: state.charType,
                side: playerSide(),
                outfit: currentOutfit(),
                skin: state.skin,
                seated: true,
                toast: state.actionPose === "toast" || state.allTableToast || state.champagneToast,
                clap: state.actionPose === "clap" && !state.allTableToast && !state.champagneToast,
                tipsy: state.drinkCount >= 3,
                wave: !state.actionPose && !state.allTableToast && !state.champagneToast,
              })}
            </div>
            <span class="seat-name" data-my-seat-name style="background:#1c5f41;color:#fff">${esc(state.name || "Bạn")}${state.drinkCount >= 3 ? " 🥴" : ""}</span>
            ${state.quizBadge ? `<span class="vip-badge-mini">${esc(state.quizBadge)}</span>` : ""}
          </div>
        `;
      }

      const isMineSide = tbl.side === state.side;
      return `
        <div class="seat-wrap ${depthClass} ${edgeClass}" style="left:${left}px; top:${top}px">
          ${so.back ? Art.chairSVG() : ""}
          <button type="button" class="seat-plus ${isMineSide ? "seat-plus--mine" : ""}" style="${so.back ? "margin-top:-28px" : ""}" data-sit-table="${tbl.id}" data-sit-seat="${i}" title="Ngồi ghế trống tại ${esc(tbl.name)}">+</button>
        </div>
      `;
    }).join("");

    const isSpinning = spinningTables.has(tbl.id);
    return `
      <div class="htbl ${isMyTable ? "is-seated" : ""} ${isSpinning ? "is-spinning" : ""}" data-table-id="${tbl.id}" style="left:${pos.x}px; top:${pos.y}px">
        ${Art.tableSVG(isHeadTable)}
        <button type="button" class="table-spin-hit" data-spin-table="${tbl.id}" title="Xoay mâm cỗ gắp đồ ăn tại ${esc(tbl.name)}"></button>
        ${seatsHTML}
        <div class="htbl__name">
          <strong>${esc(tbl.name)}</strong>
          <span>${esc(tbl.label)}</span>
        </div>
      </div>
    `;
  }

  function renderSanhTiecLayer() {
    const { bride, groom } = cfg.couple;
    const tables = cfg.onlineParty?.tables || [];

    return `
      <!-- Couple on Stage + Stage Interactive Hotspots -->
      <div class="hall-wish-led hall-wish-led--world" data-wish-led-slot></div>
      <div id="hall-couple-bub" style="position:absolute; left:800px; top:332px; transform:translateX(-50%); z-index:35; pointer-events:none">
        ${state.coupleBubble ? `<div class="speech-bub">${esc(state.coupleBubble)}</div>` : ""}
      </div>
      <div class="w-actor" style="left:752px; top:480px; width:82px; height:124px; z-index:6">
        ${Art.characterSVG({ preset: "bride", skin: SKINS[0], wave: true })}
        <span class="w-actor__tag">${esc(bride.name)}</span>
      </div>
      <div class="w-actor" style="left:848px; top:480px; width:82px; height:124px; z-index:6">
        ${Art.characterSVG({ preset: "groom", skin: SKINS[1], wave: true })}
        <span class="w-actor__tag">${esc(groom.name)}</span>
      </div>

      <button type="button" class="hot" style="left:310px; top:295px" data-pour-champagne>
        <span class="hot__ico">🥂</span>Rót tháp Champagne
      </button>
      <button type="button" class="hot" style="left:1255px; top:285px" data-cut-cake>
        <span class="hot__ico">🎂</span>Cắt bánh cưới
      </button>
      <button type="button" class="hot" style="left:1372px; top:445px" data-grab-mic>
        <span class="hot__ico">🎤</span>Cầm mic
      </button>
      <div id="hall-stage-bub" style="position:absolute; left:1300px; top:220px; transform:translateX(-50%); z-index:35; pointer-events:none">
        ${state.stageBubble ? `<div class="speech-bub">${esc(state.stageBubble)}</div>` : ""}
      </div>

      <!-- 4 Parents near stage front -->
      <div class="w-actor w-actor--stage-parent" style="left:440px; top:492px; width:72px; height:108px; z-index:5">
        ${Art.characterSVG({ ...Art.parentPreset("boCoDau"), skin: SKINS[0] })}
        <span class="w-actor__tag">${esc(bride.father)}<span class="w-actor__sub">Bố cô dâu</span></span>
      </div>
      <div class="w-actor w-actor--stage-parent" style="left:605px; top:492px; width:72px; height:108px; z-index:5">
        ${Art.characterSVG({ ...Art.parentPreset("meCoDau"), skin: SKINS[0] })}
        <span class="w-actor__tag">${esc(bride.mother)}<span class="w-actor__sub">Mẹ cô dâu</span></span>
      </div>
      <div class="w-actor w-actor--stage-parent" style="left:995px; top:492px; width:72px; height:108px; z-index:5">
        ${Art.characterSVG({ ...Art.parentPreset("meChuRe"), skin: SKINS[0] })}
        <span class="w-actor__tag">${esc(groom.mother)}<span class="w-actor__sub">Mẹ chú rể</span></span>
      </div>
      <div class="w-actor w-actor--stage-parent" style="left:1160px; top:492px; width:72px; height:108px; z-index:5">
        ${Art.characterSVG({ ...Art.parentPreset("boChuRe"), skin: SKINS[0] })}
        <span class="w-actor__tag">${esc(groom.father)}<span class="w-actor__sub">Bố chú rể</span></span>
      </div>

      <!-- 8 Isometric 10-Seat Banquet Tables -->
      ${tables.map(renderTableHTML).join("")}

      <!-- Standing Player Character (can walk freely on floor before sitting!) -->
      ${
        !state.seatedTableId
          ? `
            <div id="hall-player-actor" class="w-actor" style="left:${state.playerPos.x}px; top:${state.playerPos.y}px; width:90px; height:136px; z-index:18">
              <div class="w-actor__ring"></div>
              ${Art.characterSVG({
                charType: state.charType,
                side: playerSide(),
                outfit: currentOutfit(),
                skin: state.skin,
                wave: !state.walking,
                walk: state.walking,
                facingLeft: state.facingLeft,
              })}
              <span class="w-actor__tag">${esc(state.name || "Bạn")}</span>
            </div>
          `
          : ""
      }

      <!-- Glowing Gift Box Hotspot on Red Carpet -->
      <button type="button" class="hot" style="left:800px; top:1355px" data-hall-gift>
        <span class="hot__ico">🎁</span>Hòm mừng cưới
      </button>
    `;
  }

  function renderDock() {
    if (state.step === "cong") {
      return `
        <div class="hall-dock">
          <p class="dock-prompt">Chạm vào bất kỳ chỗ nào trên thảm để bước đi tự do, hoặc đi thẳng qua cổng hoa nhé.</p>
          <div class="dock-btns">
            <button type="button" class="hall-gold-cta" data-walk-gate>› Đi qua cổng hoa</button>
          </div>
        </div>
      `;
    }
    if (state.step === "sanh_ngoai") {
      return `
        <div class="hall-dock">
          <p class="dock-prompt">Sảnh ngoài: chọn hoạt động bên dưới rồi vào cửa sảnh tiệc.</p>
          <div class="dock-quick-pills">
            <button type="button" class="hall-pill-btn" data-hall-photobooth>📷 Chụp ảnh</button>
            <button type="button" class="hall-pill-btn hall-fireworks-mobile" data-fireworks aria-pressed="false">🎆 Pháo hoa</button>
            <button type="button" class="hall-pill-btn" data-open-fortune>🧧 Rút quẻ</button>
            <button type="button" class="hall-pill-btn" data-hall-gift>🎁 Mừng cưới</button>
            <button type="button" class="hall-pill-btn" data-hall-quickwish>✍️ Lưu bút</button>
            <button type="button" class="hall-pill-btn" data-open-quiz>🎯 Đố vui</button>
          </div>
          <div class="dock-btns">
            <button type="button" class="hall-gold-cta" data-hall-step="bo_me">› Vào cửa sảnh tiệc</button>
          </div>
        </div>
      `;
    }
    if (state.step === "bo_me") {
      return `
        <div class="hall-dock">
          <p class="dock-prompt">Bố mẹ hai bên đang đứng đón khách ngay cửa sảnh tiệc.</p>
          <div class="dock-btns">
            <button type="button" class="hall-gold-cta" data-hall-step="sanh">› Vào sảnh tiệc</button>
          </div>
        </div>
      `;
    }

    // Stage 4: Sảnh tiệc dock
    const tables = cfg.onlineParty?.tables || [];
    const seatedTable = tables.find((t) => t.id === state.seatedTableId);
    const sideText = state.side === "bride" ? "nhà gái" : "nhà trai";

    if (!seatedTable) {
      return `
        <aside class="hall-dock">
          <p class="dock-prompt">Chạm sàn để dạo quanh sảnh, hoặc chọn ghế trống <strong>+</strong> để ngồi (ghế viền vàng là bên <strong>${sideText}</strong>).</p>
          <div class="dock-btns" style="width:100%">
            <button type="button" class="hall-gold-cta" style="width:min(100%, 280px)" data-sit-suggested>👥 Ngồi ghế gợi ý</button>
            <button type="button" class="hall-pill-btn" data-hall-menu>☰ Thực đơn</button>
          </div>
        </aside>
      `;
    }

    return `
      <aside class="hall-dock">
        <div class="tchat">
          <div class="tchat__head">
            <div>
              <div class="tchat__title">${esc(seatedTable.name)} · ${esc(seatedTable.label)}</div>
              <div class="tchat__sub">Đang ngồi: ${seatedTable.guests.length + 1}/10 khách</div>
            </div>
            <div class="tchat__tools">
              <button type="button" class="tchat__tool" data-spin-table="${seatedTable.id}" title="Xoay mâm cỗ gắp đồ ăn">🍗</button>
              <button type="button" class="tchat__tool" data-open-quiz title="Đố vui hiểu cặp đôi">🎯</button>
              <button type="button" class="tchat__tool" data-open-fortune title="Rút quẻ đi ăn cưới">🧧</button>
              <button type="button" class="tchat__tool" data-hall-menu title="Thực đơn">🍽️</button>
              <button type="button" class="tchat__tool" data-toggle-names title="${state.hideNames ? "Hiện tên" : "Ẩn tên"}">👁️</button>
              <button type="button" class="tchat__tool" data-leave-seat title="Rời bàn">↩</button>
            </div>
          </div>

          <div class="tchat__log" id="tchat-log">
            ${state.messages
              .map(
                (m) => `
                <div class="tmsg ${m.isMe ? "is-me" : ""}">
                  <div class="tmsg__av">${esc(initials(m.author))}</div>
                  <div class="tmsg__body">
                    <div class="tmsg__top">
                      <span class="tmsg__name">${esc(m.author)}</span>
                      ${!m.isMe ? `<button type="button" class="tmsg__reply" data-reply-to="${esc(m.author)}">Trả lời</button>` : ""}
                    </div>
                    <div>${esc(m.text)}</div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>

          <button type="button" class="hall-gold-cta" style="width:100%; padding:9px 14px; font-size:13.5px" data-dzo-all>
            🍻 Hô 1-2-3 DZÔ! cả bàn ${state.drinkCount >= 3 ? "(Đang say 🥴)" : ""}
          </button>

          <div class="tchat__acts">
            <button type="button" class="tact-btn" data-react="🥂|Chúc mừng hạnh phúc! 🥂">🥂 Cụng ly</button>
            <button type="button" class="tact-btn" data-react="👏|Vỗ tay chúc mừng! 👏">👏 Vỗ tay</button>
            <button type="button" class="tact-btn" data-react="❤️|Đẹp đôi quá! ❤️">❤️ Tim</button>
            <button type="button" class="tact-btn" data-hall-gift>🎁 Mừng</button>
          </div>

          <form class="tchat__in" id="tchat-form">
            <input id="tchat-input" type="text" placeholder="Nói gì đó với cả bàn..." autocomplete="off" />
            <button type="submit" class="hall-gold-cta" style="padding:8px 16px;font-size:13px">Gửi</button>
          </form>
        </div>
      </aside>
    `;
  }

  function renderBye() {
    const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    return `
      <div class="hall-lacquer">
        <div class="hall-bye">
          <div class="hall-bye__av">
            ${Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: currentOutfit(), skin: state.skin, wave: true })}
          </div>
          <h2>Cảm ơn ${esc(state.name || "bạn")} đã đến chung vui!</h2>
          <p>Hẹn gặp lại bạn trong ngày trọng đại của ${esc(couple)} (${esc(cfg.couple.dateDisplay)}). Chúc bạn thật nhiều niềm vui và hạnh phúc.</p>
          <div class="dock-btns">
            <button type="button" class="hall-gold-cta" data-hall-close>Về trang thiệp cưới</button>
            <button type="button" class="hall-pill-btn" data-hall-gift>🎁 Gửi quà mừng</button>
            <button type="button" class="hall-pill-btn" data-hall-step="sanh">Quay lại sảnh tiệc</button>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     RESPONSIVE WORLD SCALING & ZOOM ONTO SEATED TABLE
     ========================================================= */
  function fitWorld() {
    const vp = root?.querySelector(".hall-vp");
    const sizer = root?.querySelector(".hall-sizer");
    const world = root?.querySelector(".world");
    if (!vp || !sizer || !world) return;

    const isHall = state.step === "sanh";
    const worldW = isHall ? 1600 : 1200;
    const worldH = isHall ? 1500 : 800;

    if (window.innerWidth > 680) {
      const zoomed = isHall && state.zoomed;
      // Trim background in overview mode while keeping the original world coordinates.
      const cropTop = zoomed ? 0 : isHall ? 28 : 36;
      const cropBottom = zoomed ? 0 : isHall ? 96 : 12;
      const frameH = worldH - cropTop - cropBottom;
      const availW = Math.max(1, vp.offsetWidth - 16);
      const availH = Math.max(1, vp.offsetHeight - 16);
      const overviewScale = Math.min(availW / worldW, availH / frameH, 1.5);
      const scale = zoomed ? Math.min(2, Math.max(overviewScale * 1.75, availW / 920)) : overviewScale;

      vp.classList.toggle("is-zoomed", zoomed);
      sizer.style.width = `${worldW * scale}px`;
      sizer.style.height = `${frameH * scale}px`;
      world.style.width = `${worldW}px`;
      world.style.height = `${worldH}px`;
      world.style.transform = `translateY(${-cropTop * scale}px) scale(${scale})`;
      return scale;
    }

    const availW = Math.max(280, vp.clientWidth - 12);
    const availH = Math.max(220, vp.clientHeight - 12);
    const isMobile = vp.clientWidth < 680;

    // Luôn thu vừa khít 100% khung hình điện thoại & máy tính (không bị cắt 2 bên)
    let scale = Math.min(availW / worldW, availH / worldH);
    if (isHall && state.zoomed) {
      // Chỉ phóng to khi khách bấm "Lại gần" hoặc đã ngồi vào bàn
      scale = Math.max(scale * 1.75, availW / (isMobile ? 640 : 920));
    }

    sizer.style.width = `${Math.round(worldW * scale)}px`;
    sizer.style.height = `${Math.round(worldH * scale)}px`;
    world.style.width = `${worldW}px`;
    world.style.height = `${worldH}px`;
    world.style.transform = `scale(${scale})`;
    return scale;
  }

  function scrollToSeatedTable(smooth = true) {
    if (!state.seatedTableId || isPortraitMobile()) return;
    const vp = root?.querySelector(".hall-vp");
    const pos = TABLE_POSITIONS[state.seatedTableId];
    if (!vp || !pos) return;
    const scale = fitWorld();
    requestAnimationFrame(() => {
      vp.scrollTo({
        left: Math.max(0, pos.x * scale - vp.clientWidth / 2),
        top: Math.max(0, pos.y * scale - vp.clientHeight / 2),
        behavior: smooth ? "smooth" : "auto",
      });
    });
  }

  /* =========================================================
     INTERACTIONS: SEATING, NPC REPLIES, WALKING
     ========================================================= */
  function isPortraitMobile() {
    return window.innerWidth <= 680;
  }

  function renderMobileCongHoa() {
    const { bride, groom } = cfg.couple;
    const couple = `${bride.name} & ${groom.name}`;
    return `
      <div class="m-scene m-scene--cong">
        <div class="m-carpet"></div>
        <div class="m-arch-head">
          <div class="m-venue-pill">📍 ${esc(cfg.onlineParty?.venueName || "Xóm 4, Hải Hưng, Ninh Bình")}</div>
          <div class="m-arch-plaque">
            <div class="m-arch-kicker">囍 TRÂN TRỌNG KÍNH MỜI 囍</div>
            <div class="m-arch-names">${esc(couple)}</div>
            <div class="m-arch-date">${esc(cfg.couple.weekday)}, ${esc(cfg.couple.dateDisplay)}</div>
          </div>
        </div>

        <div class="m-cast-row">
          <div class="m-actor">
            <div class="m-actor__bub">Chào mừng bạn! 🥂</div>
            <div class="m-actor__av">${Art.characterSVG({ preset: "groom", skin: SKINS[1], wave: true })}</div>
            <span class="m-actor__tag">${esc(groom.name)}<span class="m-actor__sub">Chú rể</span></span>
          </div>
          <div class="m-actor" data-mobile-walker style="pointer-events:none;transition:transform 380ms linear">
            <div class="m-actor__av m-actor__av--me m-actor__av--player">${Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: currentOutfit(), skin: state.skin, wave: true })}</div>
            <span class="m-actor__tag">${esc(state.name || "Khách mời")}</span>
          </div>
          <div class="m-actor">
            <div class="m-actor__bub">Cảm ơn đã đến! ❤️</div>
            <div class="m-actor__av">${Art.characterSVG({ preset: "bride", skin: SKINS[0], wave: true })}</div>
            <span class="m-actor__tag">${esc(bride.name)}<span class="m-actor__sub">Cô dâu</span></span>
          </div>
        </div>
      </div>
    `;
  }

  function renderMobileSanhNgoai() {
    const { bride, groom } = cfg.couple;
    return `
      <div class="m-scene m-scene--foyer">
        <div class="m-carpet"></div>
        <div class="m-foyer-top">
          <div class="m-foyer-frame">
            <span>囍</span>
            <strong>${esc(bride.name)} &amp; ${esc(groom.name)}</strong>
            <span>${esc(cfg.couple.dateDisplay)}</span>
          </div>
          <div class="m-foyer-door">SẢNH TIỆC</div>
          <div class="m-foyer-desk">🎁 Mừng cưới<br/>✍️ Lưu bút</div>
        </div>

        <div class="m-cast-row">
          <div class="m-actor">
            <div class="m-actor__bub">Chụp ảnh nhé! 📸</div>
            <div class="m-actor__av">${Art.characterSVG({ preset: "bride", skin: SKINS[0], wave: true })}</div>
            <span class="m-actor__tag">${esc(bride.name)}<span class="m-actor__sub">Cô dâu</span></span>
          </div>
          <div class="m-actor">
            <div class="m-actor__av m-actor__av--me m-actor__av--player">${Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: currentOutfit(), skin: state.skin, wave: true })}</div>
            <span class="m-actor__tag">${esc(state.name || "Khách mời")}</span>
          </div>
          <div class="m-actor">
            <div class="m-actor__bub">Rút quẻ vui nha! 🧧</div>
            <div class="m-actor__av">${Art.characterSVG({ preset: "groom", skin: SKINS[1], wave: true })}</div>
            <span class="m-actor__tag">${esc(groom.name)}<span class="m-actor__sub">Chú rể</span></span>
          </div>
        </div>
      </div>
    `;
  }

  function renderMobileBoMe() {
    const { bride, groom } = cfg.couple;
    const parents = [
      { preset: "boCoDau", name: bride.father, role: "Bố cô dâu", msg: "Cảm ơn cháu đã đến!" },
      { preset: "meCoDau", name: bride.mother, role: "Mẹ cô dâu", msg: "Vào sảnh chọn bàn nhé!" },
      { preset: "meChuRe", name: groom.mother, role: "Mẹ chú rể", msg: "Rất vui đón tiếp cháu!" },
      { preset: "boChuRe", name: groom.father, role: "Bố chú rể", msg: "Chúc cháu dự tiệc vui!" },
    ];

    return `
      <div class="m-scene m-scene--parents">
        <div class="m-carpet"></div>
        <div class="m-parents-grid">
          ${parents
            .map(
              (p) => `
              <div class="m-actor">
                <div class="m-actor__bub">${esc(p.msg)}</div>
                <div class="m-actor__av" style="width:66px;height:96px">${Art.characterSVG({ ...Art.parentPreset(p.preset), skin: SKINS[0], wave: true })}</div>
                <span class="m-actor__tag">${esc(p.name)}<span class="m-actor__sub">${esc(p.role)}</span></span>
              </div>
            `
            )
            .join("")}
        </div>
        <div class="m-player-center">
          <div class="m-actor__av m-actor__av--player" style="width:64px;height:92px">${Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: currentOutfit(), skin: state.skin, wave: true })}</div>
          <span class="m-actor__tag">${esc(state.name || "Khách mời")}</span>
        </div>
      </div>
    `;
  }

  function renderMobileSanhTiec() {
    const { bride, groom } = cfg.couple;
    const couple = `${bride.name} & ${groom.name}`;
    const allTables = cfg.onlineParty?.tables || [];
    const activeTables = allTables.filter((t) => t.side === state.mobileTabSide);

    return `
      <div class="m-hall" style="position:relative">
        <div class="m-stage">
          <div class="m-stage-screen">
            <div style="font-size:11px;letter-spacing:0.18em;color:#f3d79d">囍 LỄ THÀNH HÔN 囍</div>
            <h3>${esc(couple)}</h3>
            <p>${esc(cfg.couple.dateDisplay)} · ${esc(cfg.onlineParty?.venueName || "")}</p>
            <div class="hall-wish-led" data-wish-led-slot></div>
          </div>

          <div id="hall-couple-bub" style="min-height:0">${state.coupleBubble ? `<div class="m-actor__bub" style="display:inline-block;margin-bottom:8px">${esc(state.coupleBubble)}</div>` : ""}</div>
          <div id="hall-stage-bub" style="min-height:0">${state.stageBubble ? `<div class="m-actor__bub" style="display:inline-block;margin-bottom:8px">${esc(state.stageBubble)}</div>` : ""}</div>

          <div class="m-stage-couple">
            <div class="m-actor">
              <div class="m-actor__av" style="width:62px;height:90px">${Art.characterSVG({ preset: "bride", skin: SKINS[0], wave: true })}</div>
              <span class="m-actor__tag">${esc(bride.name)}</span>
            </div>
            <div class="m-actor">
              <div class="m-actor__av" style="width:62px;height:90px">${Art.characterSVG({ preset: "groom", skin: SKINS[1], wave: true })}</div>
              <span class="m-actor__tag">${esc(groom.name)}</span>
            </div>
          </div>

          <div class="m-stage-parents">
            <div class="m-mini-parent">
              <div class="m-mini-parent__av">${Art.characterSVG({ ...Art.parentPreset("boCoDau"), skin: SKINS[0] })}</div>
              <div class="m-mini-parent__name">${esc(bride.father)}</div>
            </div>
            <div class="m-mini-parent">
              <div class="m-mini-parent__av">${Art.characterSVG({ ...Art.parentPreset("meCoDau"), skin: SKINS[0] })}</div>
              <div class="m-mini-parent__name">${esc(bride.mother)}</div>
            </div>
            <div class="m-mini-parent">
              <div class="m-mini-parent__av">${Art.characterSVG({ ...Art.parentPreset("meChuRe"), skin: SKINS[0] })}</div>
              <div class="m-mini-parent__name">${esc(groom.mother)}</div>
            </div>
            <div class="m-mini-parent">
              <div class="m-mini-parent__av">${Art.characterSVG({ ...Art.parentPreset("boChuRe"), skin: SKINS[0] })}</div>
              <div class="m-mini-parent__name">${esc(groom.father)}</div>
            </div>
          </div>

          <div class="m-stage-rituals">
            <button type="button" class="hall-pill-btn" data-pour-champagne>🥂 Rót Champagne</button>
            <button type="button" class="hall-pill-btn" data-cut-cake>🎂 Cắt bánh cưới</button>
            <button type="button" class="hall-pill-btn" data-grab-mic>🎤 Cầm mic</button>
          </div>
        </div>

        <div class="m-side-tabs">
          <button type="button" class="m-side-tab ${state.mobileTabSide === "bride" ? "is-active" : ""}" data-m-side="bride">🌸 Nhà gái (Bàn 1–4)</button>
          <button type="button" class="m-side-tab ${state.mobileTabSide === "groom" ? "is-active" : ""}" data-m-side="groom">💐 Nhà trai (Bàn 5–8)</button>
        </div>

        <div class="m-tables-stack" style="position:relative">
        ${state.seatedTableId ? "" : `
          <div class="m-actor" data-mobile-walker style="position:absolute;left:8px;top:0;z-index:8;pointer-events:none;transition:transform 380ms linear">
            <div class="m-actor__av m-actor__av--player" style="width:42px;height:60px">${Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: currentOutfit(), skin: state.skin, wave: true })}</div>
          </div>
        `}
          ${activeTables
            .map(
              (tbl) => `
              <div class="m-table-slot" id="m-table-${tbl.id}">
                ${renderTableHTML(tbl)}
              </div>
            `
            )
            .join("")}
        </div>

        <div style="text-align:center; padding: 6px 12px 10px">
          <button type="button" class="hall-gold-cta" style="width:min(100%, 260px)" data-hall-gift>🎁 Mở Hòm mừng cưới</button>
        </div>
      </div>
    `;
  }

  function sitAt(tableId, seatIdx) {
    const tbl = (cfg.onlineParty?.tables || []).find((t) => t.id === tableId);
    if (!tbl) return;
    clearSeatEffects(state.seatedTableId !== null);
    state.seatedTableId = tableId;
    state.seatedSeatIdx = seatIdx;
    state.mobileTabSide = tbl.side;
    state.zoomed = true;
    const greeter = tbl.guests[0] || "Bạn cùng bàn";
    state.messages = [
      {
        author: greeter,
        text: `Chào ${state.name || "bạn"}! Ngồi đi, cả bàn đang chờ cậu nâng ly đấy 🥂`,
        isMe: false,
      },
    ];
    render();
    showBubble(tableId, 0, `Chào ${state.name || "bạn"}! 👋`);
    if (isPortraitMobile()) {
      requestAnimationFrame(() => {
        document.getElementById(`m-table-${tableId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    } else {
      scrollToSeatedTable(false);
    }
  }

  function triggerNpcReply() {
    const tbl = (cfg.onlineParty?.tables || []).find((t) => t.id === state.seatedTableId);
    if (!tbl || !tbl.guests.length) return;
    const idx = Math.floor(Math.random() * tbl.guests.length);
    const npcName = tbl.guests[idx];
    const isCurrent = currentSeat();
    const reply = NPC_REPLIES[Math.floor(Math.random() * NPC_REPLIES.length)];
    setTimeout(() => {
      if (!isCurrent()) return;
      pushChatMessage({ author: npcName, text: reply, isMe: false });
      showBubble(tbl.id, idx, reply.slice(0, 28) + (reply.length > 28 ? "…" : ""));
    }, 650);
  }

  function bindEvents() {
    cleanupWishLed = mountWishLed();
    root.querySelectorAll("[data-fireworks]").forEach((button) => {
      button.addEventListener("click", () => {
        Fun?.launchFireworks?.(button.closest(".hall"), () => state.soundOn);
      });
    });
    root.querySelectorAll("[data-hall-close]").forEach((b) => b.addEventListener("click", close));
    root.querySelectorAll("[data-hall-menu]").forEach((b) => b.addEventListener("click", openMenuModal));
    root.querySelectorAll("[data-hall-photobooth]").forEach((b) => b.addEventListener("click", openPhotoBoothModal));
    root.querySelectorAll("[data-hall-quickwish]").forEach((b) => b.addEventListener("click", openQuickWishModal));
    root.querySelectorAll("[data-hall-gift]").forEach((b) =>
      b.addEventListener("click", () => opts.onOpenGift?.(state.side))
    );
    root.querySelectorAll("[data-hall-bye]").forEach((b) =>
      b.addEventListener("click", () => {
        changeScene("bye");
      })
    );
    root.querySelectorAll("[data-hall-step]").forEach((b) =>
      b.addEventListener("click", () => {
        changeScene(b.dataset.hallStep);
      })
    );

    root.querySelector("[data-toggle-sfx]")?.addEventListener("click", (e) => {
      state.soundOn = !state.soundOn;
      e.currentTarget.textContent = state.soundOn ? "🔊" : "🔇";
      window.showToast?.(state.soundOn ? "Đã bật âm thanh hiệu ứng" : "Đã tắt âm thanh hiệu ứng");
    });

    if (isPortraitMobile()) bindMobileWalking();

    const chatInput = root.querySelector("#tchat-input");
    chatInput?.addEventListener("focus", () => {
      chatInput.scrollIntoView({ block: "nearest" });
      updateViewport();
    });
    chatInput?.addEventListener("blur", updateViewport);

    // Click anywhere on the world floor to walk freely!
    const worldEl = root.querySelector(".world");
    if (worldEl && !(state.step === "sanh" && state.seatedTableId)) {
      worldEl.addEventListener("click", (e) => {
        if (e.target.closest("button, a, input")) return;
        const rect = worldEl.getBoundingClientRect();
        const isHall = state.step === "sanh";
        const worldW = isHall ? 1600 : 1200;
        const worldH = isHall ? 1500 : 800;
        const wx = ((e.clientX - rect.left) / rect.width) * worldW;
        const wy = ((e.clientY - rect.top) / rect.height) * worldH;
        const frame = worldEl.parentElement.getBoundingClientRect();
        const visibleBottom = ((frame.bottom - rect.top) / rect.height) * worldH;
        walkPlayerTo(wx, Math.min(wy, visibleBottom - 18));
      });
    }

    // Step 0 bindings
    const nameIn = root.querySelector("#pick-name-in");
    if (nameIn) {
      nameIn.addEventListener("input", () => {
        state.name = nameIn.value;
        const tag = root.querySelector("#pick-preview-name");
        if (tag) tag.textContent = state.name || "Khách mời";
      });
    }
    root.querySelectorAll("[data-pick-type]").forEach((b) =>
      b.addEventListener("click", () => {
        if (state.charType === b.dataset.pickType) return;
        state.charType = b.dataset.pickType;
        state.outfitIdx = 0;
        updatePickAppearance();
      })
    );
    root.querySelectorAll("[data-pick-outfit]").forEach((b) =>
      b.addEventListener("click", () => {
        state.outfitIdx = Number(b.dataset.pickOutfit);
        render();
      })
    );
    root.querySelectorAll("[data-pick-skin]").forEach((b) =>
      b.addEventListener("click", () => {
        state.skin = b.dataset.pickSkin;
        render();
      })
    );
    root.querySelectorAll("[data-pick-side]").forEach((b) =>
      b.addEventListener("click", () => {
        if (state.side === b.dataset.pickSide) return;
        state.side = b.dataset.pickSide;
        state.mobileTabSide = state.side;
        state.outfitIdx = 0;
        updatePickAppearance();
      })
    );
    root.querySelectorAll("[data-m-side]").forEach((b) =>
      b.addEventListener("click", () => {
        if (state.mobileTabSide !== b.dataset.mSide) closeStageModal();
        state.mobileTabSide = b.dataset.mSide;
        render();
      })
    );
    root.querySelectorAll("[data-pick-rel]").forEach((b) =>
      b.addEventListener("click", () => {
        state.relation = b.dataset.pickRel;
        render();
      })
    );
    root.querySelector("[data-hall-enter]")?.addEventListener("click", () => {
      state.name = (state.name || "").trim() || "Khách mời";
      changeScene("cong");
    });

    // Stage 1: Walk through Flower Gate animation
    root.querySelector("[data-walk-gate]")?.addEventListener("click", (e) => {
      if (gateTimer !== null) return;
      e.currentTarget.disabled = true;
      if (!isPortraitMobile()) walkPlayerTo(600, 535);
      gateTimer = setTimeout(() => changeScene("sanh_ngoai"), 650);
    });

    // Stage 4: Zoom, seating, chat, reactions (KHÔNG render lại cả DOM để tránh giật)
    root.querySelector("[data-hall-zoom]")?.addEventListener("click", (e) => {
      state.zoomed = !state.zoomed;
      e.currentTarget.textContent = state.zoomed ? "Toàn cảnh" : "Lại gần";
      const w = root?.querySelector(".world");
      if (w) {
        w.classList.add("is-zooming");
        const run = ++zoomRun;
        setTimeout(() => {
          if (run === zoomRun) w.classList.remove("is-zooming");
        }, 400);
      }
      fitWorld();
      if (state.zoomed && state.seatedTableId) scrollToSeatedTable(true);
    });

    root.querySelectorAll("[data-sit-table]").forEach((b) =>
      b.addEventListener("click", () => sitAt(Number(b.dataset.sitTable), Number(b.dataset.sitSeat)))
    );

    root.querySelector("[data-sit-suggested]")?.addEventListener("click", () => {
      const tables = cfg.onlineParty?.tables || [];
      const match = tables.find((t) => t.side === state.side && t.guests.length < 10) || tables[0];
      if (match) sitAt(match.id, match.guests.length);
    });

    root.querySelector("[data-leave-seat]")?.addEventListener("click", () => {
      clearSeatEffects();
      state.seatedTableId = null;
      state.seatedSeatIdx = null;
      state.zoomed = false;
      state.messages = [];
      render();
      window.showToast?.("Bạn đã rời bàn, ghế được nhường cho khách khác");
    });

    root.querySelector("[data-toggle-names]")?.addEventListener("click", () => {
      state.hideNames = !state.hideNames;
      root.classList.toggle("hide-names", state.hideNames);
    });

    root.querySelectorAll("[data-reply-to]").forEach((b) =>
      b.addEventListener("click", () => {
        const input = root.querySelector("#tchat-input");
        if (!input) return;
        input.value = `@${b.dataset.replyTo} `;
        input.focus();
      })
    );

    // 6 FUN FEATURES BINDINGS (cập nhật DOM trực tiếp -> 0 giật khung hình!)
    // 1. 1-2-3 DZÔ! cả bàn + say nhẹ ửng má
    root.querySelector("[data-dzo-all]")?.addEventListener("click", () => {
      if (!Fun || !state.seatedTableId) return;
      const tbl = (cfg.onlineParty?.tables || []).find((t) => t.id === state.seatedTableId);
      const isCurrent = currentSeat();
      Fun.runDzoSequence(state.soundOn, () => {
        if (!isCurrent()) return;
        state.drinkCount += 1;
        state.allTableToast = true;
        spawnFloatingEmoji("🍻");
        pushChatMessage({ author: state.name || "Bạn", text: "1-2-3 DZÔ!!! Trăm phần trăm cả bàn ơi! 🍻", isMe: true });
        syncAvatarActionDOM();
        if (tbl) {
          tbl.guests.forEach((_, idx) => {
            showBubble(tbl.id, idx, idx % 2 === 0 ? "DZÔ!! 🍻" : "100% nha! 🥂");
          });
        }
        showBubble(state.seatedTableId, state.seatedSeatIdx, state.drinkCount >= 3 ? "DZÔ! Má đỏ rồi 🥴" : "DZÔ!! 🍻");
        if (state.drinkCount >= 3 && tbl?.guests?.length) {
          setTimeout(() => {
            if (!isCurrent()) return;
            const teaser = tbl.guests[0];
            pushChatMessage({ author: teaser, text: Fun.pickDrunkTease(), isMe: false });
          }, 900);
        }
        clearTimeout(tableToastTimer);
        tableToastTimer = setTimeout(() => {
          state.allTableToast = false;
          syncAvatarActionDOM();
        }, 4500);
      });
    });

    // 2. Xoay mâm cỗ & gắp đồ ăn
    root.querySelectorAll("[data-spin-table]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const tid = Number(b.dataset.spinTable);
        if (spinningTables.has(tid)) return;
        const dish = Fun?.pickDish();
        if (!dish) return;
        Fun.playSound("spin", state.soundOn);
        const tblEl = root?.querySelector(`[data-table-id="${tid}"]`);
        if (tblEl) tblEl.classList.add("is-spinning");
        const spinTimer = setTimeout(() => {
          if (spinningTables.get(tid) !== spinTimer) return;
          spinningTables.delete(tid);
          root?.querySelector(`[data-table-id="${tid}"]`)?.classList.remove("is-spinning");
        }, 900);
        spinningTables.set(tid, spinTimer);

        if (state.seatedTableId === tid) {
          pushChatMessage({ author: state.name || "Bạn", text: dish.myLine, isMe: true });
          showBubble(tid, state.seatedSeatIdx, dish.name);
          const tbl = (cfg.onlineParty?.tables || []).find((t) => t.id === tid);
          if (tbl?.guests?.length) {
            const isCurrent = currentSeat();
            setTimeout(() => {
              if (!isCurrent()) return;
              pushChatMessage({ author: tbl.guests[Math.min(1, tbl.guests.length - 1)], text: dish.npcLine, isMe: false });
              showBubble(tid, Math.min(1, tbl.guests.length - 1), dish.npcLine.slice(0, 26) + "…");
            }, 700);
          }
        } else {
          window.showToast?.(`Mâm cỗ Bàn ${tid} vừa xoay tới món: ${dish.name}`);
        }
      })
    );

    // 3. Cô dâu tung hoa cưới
    root.querySelectorAll("[data-toss-bouquet]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const isCurrent = currentSeat();
        Fun?.runBouquetToss(state.name, cfg.onlineParty?.tables, state.soundOn, ({ msg }) => {
          if (state.seatedTableId) {
            pushChatMessage({ author: "MC Tiệc cưới", text: msg, isMe: false });
          }
        }, isCurrent);
      })
    );

    // 4. Quẩy nhạc tiệc ("Lên Nóc Nhà" + đèn sân khấu + cả sảnh nhún nhảy)
    root.querySelector("[data-toggle-party]")?.addEventListener("click", () => {
      setPartyMode(!state.partyMode);
    });

    const onStageModalClose = () => { stageModalOpen = false; };
    const ceremonyOptions = () => ({
      soundOn: state.soundOn,
      brideSkin: SKINS[0],
      groomSkin: SKINS[1],
      brideName: cfg.couple?.bride?.name || "Hồng",
      groomName: cfg.couple?.groom?.name || "Hiệp",
      onClose: onStageModalClose,
    });

    // 5. Cầm mic bục 囍 trên sân khấu
    root.querySelector("[data-grab-mic]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (stageModalOpen) return;
      const isCurrent = currentSeat();
      const pickLine = () => Fun?.pickMicLine?.() || "Chúc hai bạn trăm năm hạnh phúc! 🎶";
      const onShareLine = (line) => {
        if (!isCurrent()) return;
        playSfx("clap");
        Fun?.burstConfetti(22);
        state.stageBubble = line;
        updateStageBubblesDOM();
        Fun?.showCenterBanner(line, 2400);
        (cfg.onlineParty?.tables || []).forEach((t) => {
          if (t.guests.length) showBubble(t.id, 0, "Hay quá! 👏👏👏");
        });
        if (state.seatedTableId) {
          pushChatMessage({ author: `🎤 ${state.name || "Khách mời"} (Bục sân khấu)`, text: line, isMe: true });
        }
        finishStageRun(3600);
      };

      if (!Mic?.openMicModal) {
        onShareLine(pickLine());
        return;
      }
      stageModalOpen = true;
      Mic.openMicModal({
        charSVG: Art.characterSVG({ charType: state.charType, side: playerSide(), outfit: currentOutfit(), skin: state.skin }),
        playerName: state.name || "Khách mời",
        soundOn: state.soundOn,
        pickLine,
        onShareLine,
        onClose: onStageModalClose,
      });
    });

    // 6. Rút quẻ đi ăn cưới hài hước
    root.querySelectorAll("[data-open-fortune]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const isCurrent = currentSeat();
        Fun?.openFortuneModal(state.name, state.soundOn, (shareText) => {
          if (!isCurrent() || !state.seatedTableId) return false;
          pushChatMessage({ author: state.name || "Bạn", text: shareText, isMe: true });
          showBubble(state.seatedTableId, state.seatedSeatIdx, shareText.slice(0, 26) + "…");
          triggerNpcReply();
          return true;
        }, { canShare: state.step === "sanh" && !!state.seatedTableId });
      })
    );

    // 7. Đố vui 5 câu "Bạn hiểu Cô dâu & Chú rể đến đâu?"
    root.querySelectorAll("[data-open-quiz]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const isCurrent = currentSeat();
        Extras?.openQuizModal(cfg, state.name, state.soundOn, ({ badge, shareText }) => {
          if (!isCurrent()) return;
          state.quizBadge = badge;
          if (state.step === "sanh" && state.seatedTableId) {
            const name = root.querySelector("[data-my-seat-name]");
            if (name) {
              let label = name.parentElement.querySelector(".vip-badge-mini");
              if (!label) {
                label = document.createElement("span");
                label.className = "vip-badge-mini";
                name.after(label);
              }
              label.textContent = badge;
            }
            if (shareText) pushChatMessage({ author: state.name || "Bạn", text: shareText, isMe: true });
            showBubble(state.seatedTableId, state.seatedSeatIdx, badge);
            if (shareText) triggerNpcReply();
          }
        }, { canShare: state.step === "sanh" && !!state.seatedTableId });
      })
    );

    // 8. Nghi thức Rót Tháp Champagne trên sân khấu
    root.querySelector("[data-pour-champagne]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (stageModalOpen || !Fun?.openChampagneModal) return;
      const isCurrent = currentSeat();
      stageModalOpen = true;
      Fun.openChampagneModal({
        ...ceremonyOptions(),
        onComplete: () => {
          if (!isCurrent()) return;
          state.coupleBubble = CHAMPAGNE_TOAST_LINE;
          state.champagneToast = true;
          updateStageBubblesDOM();
          syncAvatarActionDOM();
          (cfg.onlineParty?.tables || []).forEach((t) => {
            if (t.guests.length) showBubble(t.id, 0, "Chúc mừng hai bạn! 🥂");
          });
          if (state.seatedTableId) {
            pushChatMessage({ author: "MC Tiệc cưới", text: "🥂 Cô dâu và Chú rể vừa rót tháp Champagne! Mời cả 8 bàn đồng loạt nâng ly!", isMe: false });
          }
          const layer = root.querySelector(".world-layer");
          if (layer) {
            clearTimeout(champagneSparkleTimer);
            layer.querySelector(".champagne-sparkle")?.remove();
            const sparkle = document.createElement("div");
            sparkle.className = "champagne-sparkle";
            sparkle.textContent = "✨🥂✨";
            layer.appendChild(sparkle);
            champagneSparkleTimer = setTimeout(() => {
              champagneSparkleTimer = null;
              sparkle.remove();
            }, 1700);
          }
          clearTimeout(champagneToastTimer);
          champagneToastTimer = setTimeout(() => {
            champagneToastTimer = null;
            state.champagneToast = false;
            if (state.coupleBubble === CHAMPAGNE_TOAST_LINE) state.coupleBubble = "";
            updateStageBubblesDOM();
            syncAvatarActionDOM();
          }, 6000);
        },
      });
    });

    // 9. Nghi thức Cắt Bánh Cưới 3 tầng trên sân khấu
    root.querySelector("[data-cut-cake]")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (stageModalOpen || !Fun?.openCakeModal) return;
      const isCurrent = currentSeat();
      stageModalOpen = true;
      Fun.openCakeModal({
        ...ceremonyOptions(),
        onComplete: () => {
          if (!isCurrent()) return;
          Fun.playSound("fanfare", state.soundOn);
          Fun.burstConfetti(32);
          spawnFloatingEmoji("❤️");
          Fun.showCenterBanner("🎂 NGHI THỨC CẮT BÁNH CƯỚI 🎂", 2000);
          state.coupleBubble = "Cùng cắt bánh ngọt mừng ngày chung đôi nha! 🎂❤️";
          updateStageBubblesDOM();
          (cfg.onlineParty?.tables || []).forEach((t, i) => {
            if (t.guests.length) showBubble(t.id, 0, i % 2 === 0 ? "Hôn đi! Hôn đi! 😘" : "Ngọt ngào quá trời! 🎂❤️");
          });
          if (state.seatedTableId) {
            pushChatMessage({ author: "MC Tiệc cưới", text: "🎂 Cô dâu và Chú rể vừa cắt bánh cưới 3 tầng! Cả hội trường hô to: Hôn đi! 😘", isMe: false });
          }
          finishStageRun(3400);
        },
      });
    });

    root.querySelectorAll("[data-react]").forEach((b) =>
      b.addEventListener("click", () => {
        const [emoji, msg] = b.dataset.react.split("|");
        spawnFloatingEmoji(emoji);
        if (emoji === "🥂") {
          state.drinkCount += 1;
          state.actionPose = "toast";
          playSfx("clink");
        } else if (emoji === "👏") {
          state.actionPose = "clap";
          playSfx("clap");
        } else {
          state.actionPose = null;
        }
        syncAvatarActionDOM();
        clearTimeout(poseTimer);
        poseTimer = setTimeout(() => {
          state.actionPose = null;
          syncAvatarActionDOM();
        }, 2800);

        pushChatMessage({ author: state.name || "Bạn", text: msg, isMe: true });
        showBubble(state.seatedTableId, state.seatedSeatIdx, msg);
        triggerNpcReply();
      })
    );

    const form = root.querySelector("#tchat-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = root.querySelector("#tchat-input");
        const text = (input.value || "").trim();
        if (!text) return;
        input.value = "";
        pushChatMessage({ author: state.name || "Bạn", text, isMe: true });
        showBubble(state.seatedTableId, state.seatedSeatIdx, text.slice(0, 28) + (text.length > 28 ? "…" : ""));
        triggerNpcReply();
      });
    }

    const log = root.querySelector("#tchat-log");
    if (log) log.scrollTop = log.scrollHeight;
  }

  function render() {
    if (!root) return;
    Fun?.stopFireworks?.();
    root.classList.toggle("hide-names", state.hideNames);

    if (state.step === "pick") {
      root.innerHTML = renderPick();
      bindEvents();
      return;
    }

    if (state.step === "bye") {
      root.innerHTML = renderBye();
      bindEvents();
      return;
    }

    if (isPortraitMobile()) {
      let mobileHTML = "";
      if (state.step === "cong") mobileHTML = renderMobileCongHoa();
      else if (state.step === "sanh_ngoai") mobileHTML = renderMobileSanhNgoai();
      else if (state.step === "bo_me") mobileHTML = renderMobileBoMe();
      else mobileHTML = renderMobileSanhTiec();

      root.innerHTML = `
        <div class="hall ${state.partyMode ? "is-party-mode" : ""}" data-scene="${state.step}">
          ${renderTopBar()}
          <div class="hall-vp">${mobileHTML}</div>
          ${renderDock()}
        </div>
      `;
      bindEvents();
      return;
    }

    let bgHTML = "";
    let layerHTML = "";
    if (state.step === "cong") {
      bgHTML = Art.congHoaBG(cfg);
      layerHTML = renderCongHoaLayer();
    } else if (state.step === "sanh_ngoai") {
      bgHTML = Art.sanhNgoaiBG(cfg);
      layerHTML = renderSanhNgoaiLayer();
    } else if (state.step === "bo_me") {
      bgHTML = Art.boMeBG();
      layerHTML = renderBoMeLayer();
    } else {
      bgHTML = Art.sanhTiecBG(cfg);
      layerHTML = renderSanhTiecLayer();
    }

    const walkable = !(state.step === "sanh" && state.seatedTableId);
    root.innerHTML = `
      <div class="hall ${state.partyMode ? "is-party-mode" : ""}" data-scene="${state.step}">
        ${renderTopBar()}
        <div class="hall-vp">
          <div class="hall-sizer">
            <div class="world ${state.seatedTableId ? "is-seated" : ""} ${walkable ? "is-walkable" : ""}">
              ${bgHTML}
              <div class="world-layer">${layerHTML}</div>
            </div>
          </div>
        </div>
        ${renderDock()}
      </div>
    `;

    bindEvents();
    fitWorld();
  }

  function open() {
    root.hidden = false;
    viewportBaseline = window.innerHeight;
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);
    updateViewport();
    document.body.classList.add("no-scroll");
    render();
    startAmbientLoop();
    if (!resizeBound) {
      resizeBound = true;
      let lastMobile = isPortraitMobile();
      let lastW = window.innerWidth;
      let lastH = window.innerHeight;
      window.addEventListener("resize", () => {
        if (root.hidden) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        // Chặn rung khung hình khi thanh địa chỉ Chrome/Safari ẩn hiện lúc cuộn
        const nowMobile = isPortraitMobile();
        if (nowMobile && lastMobile && Math.abs(w - lastW) < 4 && Math.abs(h - lastH) < 110) return;
        lastW = w;
        lastH = h;
        if (nowMobile !== lastMobile) {
          lastMobile = nowMobile;
          render();
        } else if (!nowMobile) {
          fitWorld();
        }
      });
    }
  }

  function close() {
    root.hidden = true;
    leaveScene();
    if (state.step === "bye") {
      state.step = "pick";
      state.seatedTableId = null;
      state.seatedSeatIdx = null;
      state.messages = [];
      state.zoomed = false;
      state.drinkCount = 0;
      state.quizBadge = "";
      state.mobileTabSide = state.side;
    }
    window.visualViewport?.removeEventListener("resize", updateViewport);
    window.visualViewport?.removeEventListener("scroll", updateViewport);
    if (viewportFrame !== null) cancelAnimationFrame(viewportFrame);
    viewportFrame = null;
    root.style.removeProperty("--hall-vvh");
    root.style.removeProperty("--hall-kb");
    document.body.classList.remove("no-scroll");
    clearInterval(ambientTimer);
  }

  function init(weddingConfig, options = {}) {
    cfg = weddingConfig;
    opts = options;
    root = document.getElementById("hall-root");
    if (options.defaultGuest) state.name = options.defaultGuest;
  }

  return { init, open, close };
})();
