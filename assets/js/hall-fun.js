/**
 * COMBO 6 TRÒ VUI NHỘN CHO TIỆC CƯỚI ONLINE
 * 1. 1-2-3 DZÔ! cả bàn + say nhẹ ửng má
 * 2. Xoay mâm cỗ & gắp đồ ăn
 * 3. Cô dâu tung hoa cưới + pháo giấy
 * 4. Quẩy nhạc tiệc (đèn sân khấu + cả sảnh nhún nhảy)
 * 5. Cầm mic bục 囍 hát góp vui / chúc phúc
 * 6. Rút quẻ đi ăn cưới hài hước
 */
window.WeddingHallFun = (function () {
  const DISHES = [
    { name: "Đùi gà luộc lá chanh 🍗", myLine: "Nhanh tay gắp ngay cái đùi gà lá chanh trước khi hết! 🍗", npcLine: "Ăn từ từ thôi kẻo nghẹn nha, để phần tui cái cánh! 😄" },
    { name: "Tôm sú hấp bia 🦐", myLine: "Có cao thủ nào bóc hộ mình con tôm sú không? 🦐", npcLine: "Đưa đây tui bóc cho 2 con luôn, khách quý mà! 😂" },
    { name: "Nem rán Hà Nội 🥟", myLine: "Nem rán giòn rụm, chấm nước mắm chua ngọt hết sẩy! 🥟", npcLine: "Chuẩn vị Hà Nội luôn, gắp thêm miếng nữa đi!" },
    { name: "Bò lúc lắc 🥩", myLine: "Miếng bò lúc lắc mềm tan luôn cả bàn ơi! 🥩", npcLine: "Hợp mồi quá, làm thêm ngụm bia đi nào! 🍻" },
    { name: "Xôi gấc đỏ 🍚", myLine: "Ăn miếng xôi gấc lấy hên cả năm đỏ rực! 🍚", npcLine: "Ăn xôi lấy vía sắp lấy chồng/vợ đó nha! ✨" },
  ];

  const MIC_LINES = [
    "🎶 Em ơi có bao nhiêu, 60 năm cuộc đời… Chúc hai bạn trăm năm hạnh phúc!",
    "🎤 Kính thưa hai họ! Chúc cô dâu chú rể sớm sinh quý tử, tiền vô như nước sông Đà!",
    "🎶 Yêu là cưới, cưới là phải quẩy hết mình cả sảnh ơi! 💃",
    "🎤 Đề nghị cả 8 bàn nâng ly 100%, ai không uống tối nay phạt hát 3 bài!",
  ];

  const FORTUNES = [
    { title: "Quẻ Thực Thần 🦐", badge: "ĐẠI CÁT", text: "Đi ăn cưới gặp đúng mâm toàn cao thủ bóc tôm hộ, ăn no nê mà không dính tay!" },
    { title: "Quẻ Thoát Ế 💘", badge: "HỒNG LOAN", text: "Hôm nay ăn cưới về, trong vòng 3 tháng tới sẽ gặp ngay định mệnh đời mình!" },
    { title: "Quẻ Đại Gia 💰", badge: "TÀI LỘC", text: "Năm nay đi phong bì bao nhiêu, sang năm tiền thưởng & lộc lá về gấp 10 lần!" },
    { title: "Quẻ Báo Hỷ 💍", badge: "TIN VUI", text: "Cẩn thận nhé! Bó hoa cưới đang nhắm thẳng vào bạn — chuẩn bị in thiệp hồng đi là vừa!" },
    { title: "Quẻ Đô Bất Tử 🍻", badge: "CHIẾN THẦN", text: "Cụng 10 bàn vẫn tỉnh táo, mặt không đổi sắc, xứng danh trụ cột mâm tiệc!" },
    { title: "Quẻ Hoa Khôi Bàn Tiệc ✨", badge: "TỎA SÁNG", text: "Lên hình ảnh cưới góc nào cũng đẹp, chụp 10 tấm ăn ảnh cả 10!" },
    { title: "Quẻ Nhân Phẩm 🎁", badge: "MAY MẮN", text: "Ngồi đúng bàn toàn người vui tính, cười suốt từ món khai vị tới tráng miệng!" },
    { title: "Quẻ Đắt Show 📅", badge: "RỘN RÀNG", text: "Tháng tới nhận thêm 3 tấm thiệp hồng nữa — nhớ chuẩn bị đồ đẹp từ bây giờ!" },
  ];

  const DRUNK_TEASES = [
    "Ủa má đỏ rồi kìa! Hôm nay không say không về nha 🥴",
    "Cụng thêm ly nữa là ngủ quên dưới gầm bàn đó bạn ơi 😂",
    "Đô mạnh quá trời, uống hết ly này mới cho đứng dậy nha! 🍻",
  ];

  let sfxCtx = null;

  function getAudioCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!sfxCtx) sfxCtx = new AC();
    if (sfxCtx.state === "suspended") sfxCtx.resume();
    return sfxCtx;
  }

  function playSound(kind, enabled) {
    if (!enabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (kind === "fanfare") {
        // Nhạc ăn mừng tung hoa / quẩy
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + i * 0.09);
          gain.gain.setValueAtTime(0.001, now + i * 0.09);
          gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.09 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.35);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + i * 0.09);
          osc.stop(now + i * 0.09 + 0.38);
        });
      } else if (kind === "count") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, now);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (kind === "dzo") {
        // Liên hoàn cụng ly
        [0, 0.07, 0.14].forEach((delay) => {
          [1567, 2093, 2637].forEach((freq, j) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + delay);
            gain.gain.setValueAtTime(0.001, now + delay);
            gain.gain.exponentialRampToValueAtTime(0.07 / (j + 1), now + delay + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.45);
            osc.connect(gain).connect(ctx.destination);
            osc.start(now + delay);
            osc.stop(now + delay + 0.48);
          });
        });
      } else if (kind === "bouquet_throw") {
        // 1. Tiếng vút bay lên (airy whoosh) + Đàn Harp lấp lánh chạy nốt lên cao (C5 -> C7)
        const len = Math.floor(ctx.sampleRate * 0.42);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const env = Math.sin((i / len) * Math.PI);
          data[i] = (Math.random() * 2 - 1) * env * 0.35;
        }
        const noise = ctx.createBufferSource();
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(520, now);
        bp.frequency.exponentialRampToValueAtTime(2400, now + 0.4);
        const nGain = ctx.createGain();
        nGain.gain.value = 0.22;
        noise.buffer = buf;
        noise.connect(bp).connect(nGain).connect(ctx.destination);
        noise.start(now);

        // Chuỗi hợp âm đàn Harp lãng mạn lấp lánh
        const harpNotes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98, 2093.0];
        harpNotes.forEach((freq, i) => {
          const t = now + i * 0.085;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.exponentialRampToValueAtTime(0.14, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
          osc.connect(gain).connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.58);
        });
      } else if (kind === "bouquet_catch") {
        // 2. Tiếng nổ pháo giấy POP + Kèn chúc mừng đám cưới + Chuông lấp lánh + Vỗ tay reo hò
        const popOsc = ctx.createOscillator();
        const popGain = ctx.createGain();
        popOsc.type = "triangle";
        popOsc.frequency.setValueAtTime(220, now);
        popOsc.frequency.exponentialRampToValueAtTime(55, now + 0.14);
        popGain.gain.setValueAtTime(0.28, now);
        popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        popOsc.connect(popGain).connect(ctx.destination);
        trackCatchSound(popOsc);
        popOsc.start(now);
        popOsc.stop(now + 0.18);

        // Khúc kèn chúc mừng (Ta-da-da-DAAA!)
        const fanfare = [
          { f: 523.25, t: 0.05, d: 0.14 },
          { f: 659.25, t: 0.18, d: 0.14 },
          { f: 783.99, t: 0.31, d: 0.14 },
          { f: 1046.5, t: 0.45, d: 0.72 },
          { f: 1318.51, t: 0.45, d: 0.72 },
          { f: 1567.98, t: 0.45, d: 0.72 },
        ];
        fanfare.forEach((n) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(n.f, now + n.t);
          gain.gain.setValueAtTime(0.001, now + n.t);
          gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
          osc.connect(gain).connect(ctx.destination);
          trackCatchSound(osc);
          osc.start(now + n.t);
          osc.stop(now + n.t + n.d + 0.05);
        });

        // Vỗ tay rào rào ngắn
        [0.12, 0.24, 0.36, 0.5, 0.64].forEach((offset) => {
          const len = Math.floor(ctx.sampleRate * 0.075);
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
          const src = ctx.createBufferSource();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          filter.type = "bandpass";
          filter.frequency.value = 1250;
          gain.gain.value = 0.12;
          src.buffer = buf;
          src.connect(filter).connect(gain).connect(ctx.destination);
          trackCatchSound(src);
          src.start(now + offset);
        });
      } else if (kind === "cheer") {
        // Tiếng vỗ tay reo hò rộn ràng khi hô UỐNG 100%!
        [0.08, 0.2, 0.32, 0.44, 0.56].forEach((offset) => {
          const len = Math.floor(ctx.sampleRate * 0.07);
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
          const src = ctx.createBufferSource();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          filter.type = "bandpass";
          filter.frequency.value = 1300;
          gain.gain.value = 0.13;
          src.buffer = buf;
          src.connect(filter).connect(gain).connect(ctx.destination);
          src.start(now + offset);
        });
      } else if (kind === "spin") {
        [320, 440, 560, 680].forEach((f, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, now + i * 0.055);
          gain.gain.setValueAtTime(0.06, now + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.1);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.12);
        });
      }
    } catch {
      // ignore audio blocks
    }
  }

  const effectTimers = new Set();
  const effectNodes = new Set();
  const catchSources = new Set();
  let activeEffect = false;
  let bannerTimer;

  function scheduleEffect(callback, delay) {
    const timer = setTimeout(() => {
      effectTimers.delete(timer);
      callback();
    }, delay);
    effectTimers.add(timer);
    return timer;
  }

  function removeEffectNode(node) {
    effectNodes.delete(node);
    node.remove();
  }

  function mountEffectNode(node, duration) {
    document.body.appendChild(node);
    effectNodes.add(node);
    return scheduleEffect(() => removeEffectNode(node), duration);
  }

  function trackCatchSound(source) {
    catchSources.add(source);
    source.addEventListener("ended", () => catchSources.delete(source), { once: true });
  }

  function cancelEffects() {
    effectTimers.forEach((timer) => clearTimeout(timer));
    effectTimers.clear();
    effectNodes.forEach((node) => node.remove());
    effectNodes.clear();
    activeEffect = false;
    if (dzoAudio) {
      try {
        dzoAudio.pause();
        dzoAudio.currentTime = 0;
      } catch {
        // Metadata may still be loading.
      }
    }
    // Tiếng bắt hoa dùng Web Audio.
    catchSources.forEach((source) => source.stop());
    catchSources.clear();
  }

  function burstConfetti(count = 28) {
    const colors = ["#f3d79d", "#e85d75", "#ffdd57", "#fffaf0", "#d92b3a", "#66d9a3"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.left = `${12 + Math.random() * 76}vw`;
      el.style.top = `${-4 + Math.random() * 14}vh`;
      el.style.background = colors[i % colors.length];
      el.style.animationDuration = `${1.4 + Math.random() * 1.2}s`;
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      mountEffectNode(el, 2700);
    }
  }

  function showCenterBanner(text, duration = 900) {
    const existing = document.getElementById("hall-center-banner");
    clearTimeout(bannerTimer);
    effectTimers.delete(bannerTimer);
    if (existing) removeEffectNode(existing);
    const el = document.createElement("div");
    el.id = "hall-center-banner";
    el.className = "hall-banner-pop";
    el.textContent = text;
    bannerTimer = mountEffectNode(el, duration);
  }

  let dzoAudio = null;

  function getDzoAudio() {
    if (!dzoAudio) {
      dzoAudio = new Audio("./assets/audio/123-zo.mp3?v=22");
      dzoAudio.preload = "auto";
      dzoAudio.volume = 1.0;
      dzoAudio.setAttribute("playsinline", "");
    }
    return dzoAudio;
  }
  // Tải sẵn file tiếng hô đồng thanh "Anh em ơi! 1-2-3 Zô! 2-3 Zô! 2-3 Uống!" để phát 0ms trên iPhone & Android
  getDzoAudio();

  function runDzoSequence(soundOn, onFinish) {
    if (activeEffect) return;
    activeEffect = true;

    let voicePlaying = false;
    if (soundOn) {
      window.WeddingMusic?.duckBriefly?.(7600);
      try {
        const a = getDzoAudio();
        a.pause();
        a.currentTime = 0;
        a.volume = 1.0;
        const p = a.play();
        voicePlaying = true;
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            voicePlaying = false;
          });
        }
      } catch {
        voicePlaying = false;
      }
    }

    // Đồng bộ khớp chuẩn từng nhịp hô đồng thanh 7.0s trong assets/audio/123-zo.mp3
    const timeline = [
      { at: 80, label: "📣 ANH EM ƠIII!!", dur: 1120, kind: "call" },
      { at: 1250, label: "🙌 ƠIIII!!!", dur: 1100, kind: "call" },
      { at: 2500, label: "1…", dur: 380, kind: "count" },
      { at: 2900, label: "2…", dur: 380, kind: "count" },
      { at: 3300, label: "3…", dur: 420, kind: "count" },
      { at: 3750, label: "DZÔ!!! 🍻", dur: 740, kind: "dzo_first" },
      { at: 4550, label: "2… 3…", dur: 640, kind: "count" },
      { at: 5250, label: "DZÔ!!! 🍻", dur: 620, kind: "dzo_mid" },
      { at: 5900, label: "2… 3…", dur: 540, kind: "count" },
      { at: 6500, label: "UỐNG 100%!!! 🥂", dur: 1500, kind: "dzo_final" },
    ];

    timeline.forEach((step) => {
      scheduleEffect(() => {
        showCenterBanner(step.label, step.dur);
        if (step.kind === "count") {
          if (!voicePlaying) playSound("count", soundOn);
        } else if (step.kind === "dzo_first") {
          playSound("dzo", soundOn);
          burstConfetti(22);
          onFinish?.();
        } else if (step.kind === "dzo_mid") {
          playSound("dzo", soundOn);
          burstConfetti(18);
        } else if (step.kind === "dzo_final") {
          playSound("dzo", soundOn);
          playSound("cheer", soundOn);
          burstConfetti(32);
        }
      }, step.at);
    });
    const last = timeline[timeline.length - 1];
    scheduleEffect(() => { activeEffect = false; }, last.at + last.dur);
  }

  function runBouquetToss(playerName, tables, isSoundOn, onCatch, isCurrent) {
    if (activeEffect) return;
    activeEffect = true;
    // Hạ nhẹ nhạc nền ~2.5s để tiếng đàn harp + pháo giấy + kèn ăn mừng tung hoa nổi bật rõ ràng
    window.WeddingMusic?.duckBriefly?.(2600);
    playSound("bouquet_throw", isSoundOn());

    // Flying bouquet overlay
    const bq = document.createElement("div");
    bq.className = "flying-bouquet";
    bq.textContent = "💐";
    mountEffectNode(bq, 1050);

    scheduleEffect(() => {
      if (!isCurrent()) return;
      playSound("bouquet_catch", isSoundOn());
      burstConfetti(42);

      const userWins = Math.random() < 0.7;
      let winner = playerName || "Bạn";
      let msg = "";
      if (userWins) {
        msg = `💐 Chúc mừng ${winner}! Bạn vừa bắt gọn bó hoa cưới — chuẩn bị in thiệp hồng tiếp theo đi là vừa 💍`;
      } else {
        const allNpcs = (tables || []).flatMap((t) => t.guests || []);
        winner = allNpcs[Math.floor(Math.random() * allNpcs.length)] || "Một vị khách may mắn";
        msg = `💐 ${winner} vừa nhảy lên bắt gọn bó hoa cưới! Cả sảnh vỗ tay rần rần chúc mừng 👏`;
      }
      showCenterBanner(`💐 ${winner} bắt được hoa cưới!`, 2400);
      window.showToast?.(msg);
      onCatch?.({ winner, userWins, msg });
    }, 1050);
    scheduleEffect(() => { activeEffect = false; }, 3450);
  }

  function pickDish() {
    return DISHES[Math.floor(Math.random() * DISHES.length)];
  }

  function pickMicLine() {
    return MIC_LINES[Math.floor(Math.random() * MIC_LINES.length)];
  }

  function pickDrunkTease() {
    return DRUNK_TEASES[Math.floor(Math.random() * DRUNK_TEASES.length)];
  }

  function openFortuneModal(playerName, soundOn, onShareToChat, { canShare = true } = {}) {
    const modal = document.getElementById("modal-fortune");
    const body = document.getElementById("fortune-body");
    if (!modal || !body) return;

    function renderPickers() {
      body.innerHTML = `
        <p style="margin:0 0 16px; color:var(--ink-muted); text-align:center; font-size:14px">
          Chọn 1 trong 3 phong bao đỏ bên dưới để rút <strong>Quẻ đi ăn cưới</strong> may mắn nhé!
        </p>
        <div class="fortune-envelopes">
          ${[1, 2, 3]
            .map(
              (n) => `
              <button type="button" class="fortune-env" data-draw-fortune="${n}">
                <span class="fortune-env__xi">囍</span>
                <span class="fortune-env__lbl">Quẻ số ${n}</span>
              </button>
            `
            )
            .join("")}
        </div>
      `;
      body.querySelectorAll("[data-draw-fortune]").forEach((btn) => {
        btn.addEventListener("click", () => {
          playSound("fanfare", soundOn);
          burstConfetti(18);
          const f = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
          body.innerHTML = `
            <div class="fortune-result">
              <span class="fortune-badge">${f.badge}</span>
              <h4>${f.title}</h4>
              <p>${f.text}</p>
              <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:16px">
                ${canShare ? '<button type="button" class="btn btn-primary" id="btn-fortune-share">Khoe vào chat bàn</button>' : ""}
                <button type="button" class="btn btn-outline" id="btn-fortune-again">Rút quẻ khác</button>
              </div>
            </div>
          `;
          body.querySelector("#btn-fortune-again").addEventListener("click", renderPickers);
          body.querySelector("#btn-fortune-share")?.addEventListener("click", (event) => {
            const button = event.currentTarget;
            if (button.disabled) return;
            button.disabled = true;
            const shared = onShareToChat?.(`🧧 Mình vừa rút được "${f.title}": ${f.text}`);
            modal.classList.remove("is-open");
            if (shared) window.showToast?.("Đã khoe quẻ vui của bạn!");
          });
        });
      });
    }

    renderPickers();
    modal.classList.add("is-open");
  }

  return {
    playSound,
    burstConfetti,
    showCenterBanner,
    cancelEffects,
    runDzoSequence,
    runBouquetToss,
    pickDish,
    pickMicLine,
    pickDrunkTease,
    openFortuneModal,
  };
})();
