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
    { name: "Sương mù bao phủ giang sơn", myLine: "Khai vị ngay bát Sương mù bao phủ giang sơn — súp cua gà xé nóng hổi ấm bụng quá! 🥣", npcLine: "Súp cua nóng hổi ngon quá! Ăn ấm bụng lấy sức còn cụng ly! 😄" },
    { name: "Thanh long cuộn ngọc giữa đầm sen", myLine: "Gắp miếng Thanh long cuộn ngọc giữa đầm sen, gỏi ngó sen tôm thịt giòn sần sật luôn! 🥗", npcLine: "Gỏi ngó sen giòn tan luôn! Xúc thêm miếng bánh phồng đi bạn! 😋" },
    { name: "Vũ nữ chân dài tắm lá chanh", myLine: "Nhanh tay gắp cái đùi Vũ nữ chân dài tắm lá chanh, gà ta luộc chuẩn vị luôn! 🍗", npcLine: "Chừa tui cái cánh gà nha! Gà ta chấm muối tiêu chanh đỉnh quá! 😄" },
    { name: "Rồng xanh vượt đại dương", myLine: "Giải ngấy bằng đĩa Rồng xanh vượt đại dương — rau muống xào tỏi thơm lừng cả bàn! 🥬", npcLine: "Rau xào tỏi thơm nức mũi! Ăn cỗ có đĩa rau xanh này mới đã! 😂" },
    { name: "Xích long say khướt tắm suối bia", myLine: "Có cao thủ nào bóc hộ mình chú Xích long say khướt tắm suối bia — tôm sú hấp bia không? 🦐", npcLine: "Đưa tui bóc tôm sú cho nè! Khách quý bàn này phải ưu tiên chứ! 😂" },
    { name: "Ngưu Ma Vương nhảy disco trên chảo lửa", myLine: "Gắp miếng Ngưu Ma Vương nhảy disco trên chảo lửa, bò lúc lắc mềm tan ăn kèm khoai chiên quá đã! 🥩", npcLine: "Bò lúc lắc quá đỉnh luôn! Hợp mồi rồi, nâng ly nào cả bàn ơi! 🍻" },
    { name: "Lý Ngư vọng nguyệt tắm hắc thủy", myLine: "Thử ngay món Lý Ngư vọng nguyệt tắm hắc thủy — cá chẽm hấp xì dầu thịt ngọt thơm lừng! 🐟", npcLine: "Cá chẽm hấp ngọt thịt quá! Gắp thêm miếng nữa kẻo lát hết nha! 😋" },
    { name: "Mặt trời đỏ rực phủ tuyết trắng", myLine: "Ăn miếng Mặt trời đỏ rực phủ tuyết trắng — xôi gấc đậu xanh dừa nạo lấy hên đỏ cả năm! 🍚", npcLine: "Ăn xôi gấc lấy vía hên đi! Biết đâu sắp tới lượt bạn lên xe hoa! ✨" },
    { name: "Hỏa diệm sơn đại chiến thủy cung", myLine: "Húp ngay bát Hỏa diệm sơn đại chiến thủy cung — lẩu Thái hải sản chua cay xì xụp quá đã! 🍲", npcLine: "Lẩu Thái chua cay ấm bụng! Làm thêm chén nữa cho trọn vị tiệc! 🔥" },
    { name: "Bách quả hội tụ & Bạch ngọc thanh tâm", myLine: "Chốt tiệc bằng Bách quả hội tụ & Bạch ngọc thanh tâm — trái cây mát lành với chè hạt sen ngọt thanh! 🍨", npcLine: "Chè hạt sen thanh mát quá! Ăn xong bát này là no căng bụng luôn! 😊" },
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

  let finishFireworks = null;

  function stopFireworks() {
    finishFireworks?.();
  }

  function launchFireworks(hostEl, soundEnabled = () => true) {
    if (finishFireworks) {
      stopFireworks();
      return;
    }
    if (!hostEl) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.className = "hall-fireworks";
    canvas.setAttribute("aria-hidden", "true");
    hostEl.append(canvas);
    const buttons = hostEl.querySelectorAll("[data-fireworks]");
    buttons.forEach((button) => button.setAttribute("aria-pressed", "true"));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["#ffd464", "#ff6464", "#ffa9c9", "#fff5dc"];
    const flight = 0.38;
    const lifetime = 1.35;
    const cues = reduced ? [0, 1.7] : [0, 0.64, 1.27, 1.94, 2.65, 3.45];
    const start = performance.now();
    const bursts = [];
    const voices = new Set();
    let cue = 0;
    let frame = 0;
    let audio;
    let volume;
    let noise;

    function trackVoice(source, ...nodes) {
      voices.add(source);
      source.onended = () => {
        voices.delete(source);
        source.disconnect();
        nodes.forEach((node) => node.disconnect());
      };
    }

    function playBurst() {
      if (!soundEnabled()) return;
      try {
        if (!audio) {
          audio = getAudioCtx();
          if (!audio) return;
          volume = audio.createGain();
          volume.connect(audio.destination);
          noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * 0.34), audio.sampleRate);
          const samples = noise.getChannelData(0);
          for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
        }
        const now = audio.currentTime;
        const popAt = now + flight;
        const whistle = audio.createOscillator();
        const rise = audio.createGain();
        whistle.frequency.setValueAtTime(260, now);
        whistle.frequency.exponentialRampToValueAtTime(950, popAt);
        rise.gain.setValueAtTime(0, now);
        rise.gain.linearRampToValueAtTime(0.025, now + 0.12);
        rise.gain.linearRampToValueAtTime(0, popAt);
        whistle.connect(rise).connect(volume);
        trackVoice(whistle, rise);
        whistle.start(now);
        whistle.stop(popAt);

        const pop = audio.createBufferSource();
        const lowpass = audio.createBiquadFilter();
        const decay = audio.createGain();
        pop.buffer = noise;
        lowpass.type = "lowpass";
        lowpass.frequency.value = 580;
        decay.gain.setValueAtTime(0.17, popAt);
        decay.gain.exponentialRampToValueAtTime(0.001, popAt + 0.33);
        pop.connect(lowpass).connect(decay).connect(volume);
        trackVoice(pop, lowpass, decay);
        pop.start(popAt);
      } catch {
        // The canvas can run if the browser blocks Web Audio.
      }
    }

    function addBurst(x, y, time) {
      if (bursts.length >= 8) return;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const sparks = Array.from({ length: reduced ? 16 : 64 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = (reduced ? 35 : 65) + Math.random() * (reduced ? 35 : 95);
        return { vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: 1 + Math.random() * 2 };
      });
      bursts.push({ x, y, time, color, sparks });
      playBurst();
    }

    function onPointer(event) {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const time = (performance.now() - start) / 1000;
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      addBurst(x, y, time);
    }

    function point(x, y, radius) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function draw(now) {
      const time = (now - start) / 1000;
      if (time >= 4.9 || !canvas.isConnected) {
        stopFireworks();
        return;
      }
      if (volume) volume.gain.value = soundEnabled() ? 1 : 0;
      while (cue < cues.length && time >= cues[cue]) {
        addBurst(0.18 + Math.random() * 0.64, 0.16 + Math.random() * 0.36, time);
        cue++;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelsWide = Math.round(width * dpr);
      const pixelsHigh = Math.round(height * dpr);
      if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
        canvas.width = pixelsWide;
        canvas.height = pixelsHigh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (let i = bursts.length - 1; i >= 0; i--) {
        const { x, y, time: launched, color, sparks } = bursts[i];
        const age = time - launched - flight;
        if (age >= lifetime - flight) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.fillStyle = color;
        ctx.globalAlpha = age < 0 ? 1 : 1 - age / (lifetime - flight);
        if (age < 0) {
          const rise = (1 - y) * (age / flight) ** 2;
          point(x * width, (y + rise) * height, 2);
          continue;
        }
        const gravity = 52 * age * age;
        sparks.forEach(({ vx, vy, size }) => {
          point(x * width + vx * age, y * height + vy * age + gravity, size);
        });
      }
      frame = requestAnimationFrame(draw);
    }

    finishFireworks = () => {
      finishFireworks = null;
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      canvas.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("pagehide", stopFireworks);
      canvas.remove();
      bursts.length = 0;
      volume?.disconnect();
      voices.forEach((source) => source.stop());
      voices.clear();
      buttons.forEach((button) => button.setAttribute("aria-pressed", "false"));
    };
    const deadline = setTimeout(stopFireworks, 4900);
    if (!reduced) canvas.addEventListener("pointerdown", onPointer);
    window.addEventListener("pagehide", stopFireworks);
    draw(start);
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
    dzoTimers = [];
    releaseDzoDuck?.();
    releaseDzoDuck = null;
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
    const available = 64 - document.querySelectorAll(".confetti-piece").length;
    for (let i = 0; i < Math.min(count, available); i++) {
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
  let dzoTimers = [];
  let releaseDzoDuck;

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
    dzoTimers.forEach((timer) => {
      clearTimeout(timer);
      effectTimers.delete(timer);
    });
    dzoTimers = [];

    releaseDzoDuck?.();
    releaseDzoDuck = null;
    dzoAudio?.pause();
    let voicePlaying = false;
    if (soundOn) {
      releaseDzoDuck = window.WeddingMusic?.duckBriefly?.(7600);
      try {
        const a = getDzoAudio();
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

    dzoTimers = timeline.map((step) =>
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
      }, step.at)
    );
  }

  function runBouquetToss(playerName, tables, soundOn, onCatch, isCurrent) {
    // Hạ nhẹ nhạc nền ~2.5s để tiếng đàn harp + pháo giấy + kèn ăn mừng tung hoa nổi bật rõ ràng
    window.WeddingMusic?.duckBriefly?.(2600);
    playSound("bouquet_throw", soundOn);

    // Flying bouquet overlay
    const bq = document.createElement("div");
    bq.className = "flying-bouquet";
    bq.textContent = "💐";
    mountEffectNode(bq, 1050);

    scheduleEffect(() => {
      if (!isCurrent()) return;
      playSound("bouquet_catch", soundOn);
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

  /* =========================================================
     CHẶNG 7: HỘP THOẠI CẬN CẢNH RÓT THÁP CHAMPAGNE & CẮT BÁNH CƯỚI
     ========================================================= */
  const cerTimers = new Set();
  const cerRafs = new Set();
  const cerAudioNodes = new Set();
  const cerSessions = { champagne: 0, cake: 0 };
  const cerMeta = { champagne: null, cake: null };
  let activeCeremony = null;
  let releaseCerDuck;

  function isCerReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function cerDelay(ms) {
    return isCerReducedMotion() ? Math.max(40, Math.round(ms * 0.22)) : ms;
  }

  function cerSchedule(kind, runId, callback, delay) {
    const timer = setTimeout(() => {
      cerTimers.delete(timer);
      if (cerSessions[kind] !== runId) return;
      callback();
    }, delay);
    cerTimers.add(timer);
    return timer;
  }

  function cerAnimate(kind, runId, durationMs, onFrame, onDone) {
    const dur = Math.max(16, cerDelay(durationMs));
    const start = performance.now();
    let rafId = 0;
    function step(now) {
      cerRafs.delete(rafId);
      if (cerSessions[kind] !== runId) return;
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      onFrame(eased, t);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
        cerRafs.add(rafId);
      } else if (typeof onDone === "function") {
        onDone();
      }
    }
    rafId = requestAnimationFrame(step);
    cerRafs.add(rafId);
    return rafId;
  }

  function trackCerAudio(node) {
    cerAudioNodes.add(node);
    const cleanup = () => {
      cerAudioNodes.delete(node);
      try {
        node.disconnect();
      } catch {
        // ignore disconnect errors
      }
    };
    if (typeof node.addEventListener === "function") {
      node.addEventListener("ended", cleanup, { once: true });
    } else {
      node.onended = cleanup;
    }
    return node;
  }

  function stopCerAudio() {
    cerAudioNodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // node may already have stopped
      }
      try {
        node.disconnect();
      } catch {
        // ignore disconnect errors
      }
    });
    cerAudioNodes.clear();
  }

  function clearCerAsync() {
    cerTimers.forEach((timer) => clearTimeout(timer));
    cerTimers.clear();
    cerRafs.forEach((id) => cancelAnimationFrame(id));
    cerRafs.clear();
    stopCerAudio();
    releaseCerDuck?.();
    releaseCerDuck = null;
  }

  function playCerSound(kind, enabled) {
    if (!enabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (kind === "champagne_pop") {
        // 1. Tiếng bật nút chai POP! (sine sweep nhanh + noise ngắn)
        const popOsc = ctx.createOscillator();
        const popGain = ctx.createGain();
        popOsc.type = "sine";
        popOsc.frequency.setValueAtTime(540, now);
        popOsc.frequency.exponentialRampToValueAtTime(88, now + 0.11);
        popGain.gain.setValueAtTime(0.001, now);
        popGain.gain.linearRampToValueAtTime(0.32, now + 0.008);
        popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        popOsc.connect(popGain).connect(ctx.destination);
        trackCerAudio(popOsc);
        popOsc.start(now);
        popOsc.stop(now + 0.14);

        const snapLen = Math.floor(ctx.sampleRate * 0.055);
        const snapBuf = ctx.createBuffer(1, snapLen, ctx.sampleRate);
        const snapData = snapBuf.getChannelData(0);
        for (let i = 0; i < snapLen; i++) {
          snapData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (snapLen * 0.25));
        }
        const snapSrc = ctx.createBufferSource();
        const snapBp = ctx.createBiquadFilter();
        const snapGain = ctx.createGain();
        snapBp.type = "bandpass";
        snapBp.frequency.value = 1450;
        snapBp.Q.value = 1.1;
        snapGain.gain.value = 0.26;
        snapSrc.buffer = snapBuf;
        snapSrc.connect(snapBp).connect(snapGain).connect(ctx.destination);
        trackCerAudio(snapSrc);
        snapSrc.start(now);

        // 2. Tiếng bọt ga sủi kéo dài ~1.5s (noise qua highpass + bandpass giảm dần)
        const fizzDur = 1.55;
        const fizzLen = Math.floor(ctx.sampleRate * fizzDur);
        const fizzBuf = ctx.createBuffer(1, fizzLen, ctx.sampleRate);
        const fizzData = fizzBuf.getChannelData(0);
        for (let i = 0; i < fizzLen; i++) {
          const p = i / fizzLen;
          const env = Math.pow(1 - p, 1.55);
          const sparkle = Math.random() < 0.03 ? 1.8 : 0.75;
          fizzData[i] = (Math.random() * 2 - 1) * env * sparkle * 0.45;
        }
        const fizzSrc = ctx.createBufferSource();
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 2600;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(5200, now + 0.06);
        bp.frequency.exponentialRampToValueAtTime(3400, now + 0.06 + fizzDur);
        bp.Q.value = 0.85;
        const fizzGain = ctx.createGain();
        fizzGain.gain.setValueAtTime(0.001, now + 0.05);
        fizzGain.gain.linearRampToValueAtTime(0.18, now + 0.14);
        fizzGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06 + fizzDur);
        fizzSrc.buffer = fizzBuf;
        fizzSrc.connect(hp).connect(bp).connect(fizzGain).connect(ctx.destination);
        trackCerAudio(fizzSrc);
        fizzSrc.start(now + 0.05);
      } else if (kind === "champagne_pour") {
        // Tiếng rượu rót êm và sủi bọt nhẹ ~2.4s
        const dur = 2.4;
        const len = Math.floor(ctx.sampleRate * dur);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const p = i / len;
          const fadeIn = Math.min(1, p * 8);
          const fadeOut = Math.min(1, (1 - p) * 5);
          const wobble = 0.7 + 0.3 * Math.sin(i * 0.0025);
          data[i] = (Math.random() * 2 - 1) * fadeIn * fadeOut * wobble * 0.32;
        }
        const src = ctx.createBufferSource();
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(1100, now);
        bp.frequency.linearRampToValueAtTime(1950, now + dur);
        bp.Q.value = 1.6;
        const gain = ctx.createGain();
        gain.gain.value = 0.13;
        src.buffer = buf;
        src.connect(bp).connect(gain).connect(ctx.destination);
        trackCerAudio(src);
        src.start(now);
      } else if (kind === "champagne_clink") {
        // Tiếng leng keng chạm ly pha lê + hợp âm chúc mừng ấm áp
        [0, 0.14].forEach((offset, k) => {
          [1760, 2349.32, 3135.96, 4186.01].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + offset);
            gain.gain.setValueAtTime(0.001, now + offset);
            gain.gain.exponentialRampToValueAtTime((k === 0 ? 0.08 : 0.06) / (idx + 1), now + offset + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.65);
            osc.connect(gain).connect(ctx.destination);
            trackCerAudio(osc);
            osc.start(now + offset);
            osc.stop(now + offset + 0.68);
          });
        });

        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const t = now + 0.24 + i * 0.07;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
          osc.connect(gain).connect(ctx.destination);
          trackCerAudio(osc);
          osc.start(t);
          osc.stop(t + 0.64);
        });
      } else if (kind === "cake_slice") {
        // Tiếng dao lướt nhẹ + chuỗi nốt lung linh lãng mạn
        const notes = [659.25, 783.99, 987.77, 1318.51];
        notes.forEach((freq, i) => {
          const t = now + i * 0.14;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.exponentialRampToValueAtTime(0.075, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
          osc.connect(gain).connect(ctx.destination);
          trackCerAudio(osc);
          osc.start(t);
          osc.stop(t + 0.48);
        });
      } else if (kind === "cake_celebrate") {
        // Tiếng chuông cưới lãng mạn (sine + triangle có envelope)
        const melody = [
          { f: 523.25, t: 0.0, d: 0.48 },
          { f: 659.25, t: 0.15, d: 0.48 },
          { f: 783.99, t: 0.3, d: 0.52 },
          { f: 1046.5, t: 0.46, d: 0.85 },
          { f: 987.77, t: 0.72, d: 0.45 },
          { f: 1046.5, t: 0.92, d: 0.95 },
        ];
        melody.forEach((n) => {
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          osc1.type = "sine";
          osc2.type = "triangle";
          osc1.frequency.setValueAtTime(n.f, now + n.t);
          osc2.frequency.setValueAtTime(n.f * 2, now + n.t);
          const overtoneGain = ctx.createGain();
          overtoneGain.gain.value = 0.22;
          gain.gain.setValueAtTime(0.001, now + n.t);
          gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
          osc1.connect(gain);
          osc2.connect(overtoneGain).connect(gain);
          gain.connect(ctx.destination);
          trackCerAudio(osc1);
          trackCerAudio(osc2);
          osc1.start(now + n.t);
          osc2.start(now + n.t);
          osc1.stop(now + n.t + n.d + 0.05);
          osc2.stop(now + n.t + n.d + 0.05);
        });

        // Tiếng vỗ tay chúc mừng (chuỗi burst noise ngẫu nhiên ~1.5s)
        let tCursor = 0.14;
        for (let c = 0; c < 18 && tCursor < 1.62; c++) {
          const clapDur = 0.055 + Math.random() * 0.035;
          const len = Math.floor(ctx.sampleRate * clapDur);
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.3));
          }
          const src = ctx.createBufferSource();
          const bp = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          bp.type = "bandpass";
          bp.frequency.value = 1050 + Math.random() * 620;
          bp.Q.value = 0.9;
          const swell = c < 4 ? 0.07 + c * 0.015 : c > 13 ? 0.11 * ((18 - c) / 5) : 0.11;
          gain.gain.value = swell * (0.78 + Math.random() * 0.4);
          src.buffer = buf;
          src.connect(bp).connect(gain).connect(ctx.destination);
          trackCerAudio(src);
          src.start(now + tCursor);
          tCursor += 0.065 + Math.random() * 0.045;
        }
      }
    } catch {
      // ignore audio blocks
    }
  }

  function renderCerCharacter(preset, skin) {
    const Art = window.WeddingHallArt;
    if (Art && typeof Art.characterSVG === "function") {
      return Art.characterSVG({
        preset,
        skin: skin || (preset === "bride" ? "#f7d5b9" : "#e7b992"),
        wave: true,
      });
    }
    return preset === "bride" ? "👰" : "🤵";
  }

  function spawnCerFx(modal, kind, runId, { count = 34, hearts = false } = {}) {
    const layer = modal?.querySelector(".cer-fx-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const colors = ["#f3d79d", "#e85d75", "#ffdd57", "#fffaf0", "#d92b3a", "#f5a9b8", "#cfa052"];
    const heartGlyphs = ["❤️", "💖", "💕", "✨"];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      const isHeart = hearts && i % 3 === 0;
      el.className = isHeart ? "cer-fx-heart" : "cer-fx-confetti";
      el.style.left = `${6 + Math.random() * 88}%`;
      if (isHeart) {
        el.textContent = heartGlyphs[i % heartGlyphs.length];
        el.style.bottom = `${10 + Math.random() * 25}%`;
        el.style.fontSize = `${16 + Math.round(Math.random() * 14)}px`;
        el.style.animationDelay = `${Math.random() * 0.55}s`;
        el.style.animationDuration = `${1.6 + Math.random() * 1.1}s`;
      } else {
        el.style.top = `${-6 + Math.random() * 16}%`;
        el.style.background = colors[i % colors.length];
        el.style.animationDelay = `${Math.random() * 0.35}s`;
        el.style.animationDuration = `${1.45 + Math.random() * 1.05}s`;
        el.style.setProperty("--cer-rot", `${Math.round(Math.random() * 360)}deg`);
        el.style.setProperty("--cer-drift", `${Math.round((Math.random() - 0.5) * 90)}px`);
      }
      layer.appendChild(el);
    }

    cerSchedule(kind, runId, closeCeremonyModals, 3300);
  }

  /* ---------------------------------------------------------
     SVG THÁP LY CHAMPAGNE 4 TẦNG (1-2-3-4 LY COUPE) + CHAI RƯỢU
     --------------------------------------------------------- */
  const CHAMPAGNE_TIERS = [
    { tier: 1, y: 92, xs: [170] },
    { tier: 2, y: 135, xs: [145, 195] },
    { tier: 3, y: 178, xs: [120, 170, 220] },
    { tier: 4, y: 221, xs: [95, 145, 195, 245] },
  ];

  function buildChampagneTowerSVG() {
    const clipDefs = [];
    const glassesMarkup = [];

    CHAMPAGNE_TIERS.forEach(({ tier, y, xs }) => {
      xs.forEach((cx, idx) => {
        const cid = `cer-cup-clip-${tier}-${idx}`;
        clipDefs.push(
          `<clipPath id="${cid}"><path d="M${cx - 20} ${y + 2} Q${cx - 20} ${y + 20} ${cx} ${y + 21} Q${cx + 20} ${y + 20} ${cx + 20} ${y + 2} Z" /></clipPath>`
        );
        glassesMarkup.push(`
          <g class="cer-cup" data-tier="${tier}">
            <!-- Bóng bên trong ly -->
            <path d="M${cx - 21} ${y + 1} Q${cx - 21} ${y + 21} ${cx} ${y + 22} Q${cx + 21} ${y + 21} ${cx + 21} ${y + 1} Z"
              fill="rgba(255,250,242,0.12)" />
            <!-- Mực rượu vàng & bọt khí cắt theo lòng ly -->
            <g clip-path="url(#${cid})">
              <rect class="cer-liquid" data-tier="${tier}" data-base-y="${y + 22}" data-max-h="19"
                x="${cx - 22}" y="${y + 22}" width="44" height="0" fill="url(#cer-gold-liq)" />
              <ellipse class="cer-foam" data-tier="${tier}" data-base-y="${y + 22}" data-max-h="19" cx="${cx}" cy="${y + 22}" rx="19" ry="2.6" fill="#fff9e2" opacity="0" />
              <g class="cer-cup-bubbles" data-tier="${tier}">
                <circle class="cer-bub cer-bub--1" cx="${cx - 7}" cy="${y + 16}" r="1.4" />
                <circle class="cer-bub cer-bub--2" cx="${cx + 2}" cy="${y + 18}" r="1.1" />
                <circle class="cer-bub cer-bub--3" cx="${cx + 8}" cy="${y + 15}" r="1.3" />
              </g>
            </g>
            <!-- Miệng ly, thành ly pha lê & chân ly -->
            <ellipse cx="${cx}" cy="${y + 1}" rx="21" ry="3.2" fill="rgba(255,255,255,0.12)" stroke="rgba(255,248,232,0.78)" stroke-width="1.2" />
            <path d="M${cx - 21} ${y + 1} Q${cx - 21} ${y + 21} ${cx} ${y + 22} Q${cx + 21} ${y + 21} ${cx + 21} ${y + 1}"
              fill="none" stroke="rgba(255,248,232,0.82)" stroke-width="1.35" />
            <path d="M${cx - 15} ${y + 5} Q${cx - 14} ${y + 14} ${cx - 8} ${y + 17}"
              fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.4" stroke-linecap="round" />
            <line x1="${cx}" y1="${y + 22}" x2="${cx}" y2="${y + 39}" stroke="rgba(255,248,232,0.78)" stroke-width="2" />
            <ellipse cx="${cx}" cy="${y + 40}" rx="12" ry="2.4" fill="rgba(255,248,232,0.28)" stroke="rgba(255,248,232,0.75)" stroke-width="1.1" />
          </g>
        `);
      });
    });

    return `
      <svg class="cer-tower-svg" viewBox="0 0 340 315" aria-label="Tháp ly Champagne 4 tầng">
        <defs>
          <linearGradient id="cer-gold-liq" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff4b8" />
            <stop offset="35%" stop-color="#f7cf63" />
            <stop offset="100%" stop-color="#d49222" />
          </linearGradient>
          <linearGradient id="cer-stream-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffbe0" />
            <stop offset="50%" stop-color="#f8d46c" />
            <stop offset="100%" stop-color="#e3a634" />
          </linearGradient>
          <linearGradient id="cer-bottle-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#143d24" />
            <stop offset="40%" stop-color="#22633a" />
            <stop offset="78%" stop-color="#174729" />
            <stop offset="100%" stop-color="#0d2917" />
          </linearGradient>
          <linearGradient id="cer-foil-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#b5832b" />
            <stop offset="45%" stop-color="#f7df96" />
            <stop offset="100%" stop-color="#a87624" />
          </linearGradient>
          <radialGradient id="cer-tower-glow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stop-color="#f9dc84" stop-opacity="0.46" />
            <stop offset="100%" stop-color="#f9dc84" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="cer-mist-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72" />
            <stop offset="60%" stop-color="#eef5ff" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </radialGradient>
          ${clipDefs.join("")}
        </defs>

        <!-- Ánh sáng vàng phía sau tháp -->
        <ellipse class="cer-tower-aura" cx="170" cy="185" rx="115" ry="96" fill="url(#cer-tower-glow)" />

        <!-- Bàn đặt tháp phủ khăn đỏ viền vàng đồng -->
        <g class="cer-pedestal">
          <ellipse cx="170" cy="268" rx="124" ry="15" fill="#7c1217" stroke="#ecca84" stroke-width="2" />
          <path d="M52 268 L62 300 Q170 314 278 300 L288 268 Q170 282 52 268 Z" fill="#5e0d11" stroke="#cfa052" stroke-width="1.4" />
          <path d="M62 276 Q170 290 278 276" fill="none" stroke="#f3d79d" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.75" />
          <ellipse cx="170" cy="266" rx="108" ry="10" fill="rgba(243,215,157,0.18)" />
        </g>

        <!-- Tháp 10 ly Coupe (4 tầng: 1-2-3-4) -->
        <g class="cer-glasses-group">
          ${glassesMarkup.join("")}
        </g>

        <!-- Dòng thác rượu tràn giữa các tầng -->
        <g class="cer-cascades">
          <g class="cer-cascade" data-cascade="1-2">
            <path class="cer-cascade-line" d="M150 96 Q145 112 145 137" />
            <path class="cer-cascade-line" d="M190 96 Q195 112 195 137" />
          </g>
          <g class="cer-cascade" data-cascade="2-3">
            <path class="cer-cascade-line" d="M125 139 Q120 156 120 180" />
            <path class="cer-cascade-line" d="M164 139 Q170 156 170 180" />
            <path class="cer-cascade-line" d="M176 139 Q170 156 170 180" />
            <path class="cer-cascade-line" d="M215 139 Q220 156 220 180" />
          </g>
          <g class="cer-cascade" data-cascade="3-4">
            <path class="cer-cascade-line" d="M100 182 Q95 198 95 223" />
            <path class="cer-cascade-line" d="M140 182 Q145 198 145 223" />
            <path class="cer-cascade-line" d="M150 182 Q145 198 145 223" />
            <path class="cer-cascade-line" d="M190 182 Q195 198 195 223" />
            <path class="cer-cascade-line" d="M200 182 Q195 198 195 223" />
            <path class="cer-cascade-line" d="M240 182 Q245 198 245 223" />
          </g>
        </g>

        <!-- Dòng rượu rót từ miệng chai xuống ly tầng 1 -->
        <g class="cer-pour-wrap">
          <path class="cer-pour-stream" d="M202 54 Q176 60 170 96" />
          <path class="cer-pour-shimmer" d="M202 54 Q176 60 170 96" />
          <circle class="cer-splash-dot cer-splash-dot--1" cx="166" cy="91" r="2.2" />
          <circle class="cer-splash-dot cer-splash-dot--2" cx="175" cy="89" r="1.9" />
          <circle class="cer-splash-dot cer-splash-dot--3" cx="170" cy="86" r="1.6" />
        </g>

        <!-- Chai Champagne & Nút bật bay + Bọt bắn -->
        <g class="cer-bottle-wrap">
          <g class="cer-bottle">
            <!-- Bọt bắn tung tóe khi khui nút -->
            <g class="cer-foam-burst">
              <circle class="cer-spray cer-spray--1" cx="0" cy="-54" r="5" />
              <circle class="cer-spray cer-spray--2" cx="-10" cy="-64" r="3.8" />
              <circle class="cer-spray cer-spray--3" cx="11" cy="-62" r="4.2" />
              <circle class="cer-spray cer-spray--4" cx="-18" cy="-52" r="3" />
              <circle class="cer-spray cer-spray--5" cx="18" cy="-50" r="3.2" />
              <circle class="cer-spray cer-spray--6" cx="0" cy="-76" r="3.4" />
              <path class="cer-spray-arc" d="M0 -50 Q-14 -72 -24 -64" />
              <path class="cer-spray-arc" d="M0 -50 Q14 -72 24 -64" />
              <path class="cer-spray-arc" d="M0 -50 L0 -82" />
            </g>
            <!-- Nút chai bật vọt lên -->
            <g class="cer-cork">
              <rect x="-5.5" y="-56" width="11" height="10" rx="2.5" fill="#d4a062" stroke="#8a5a26" stroke-width="1" />
              <ellipse cx="0" cy="-56" rx="6.5" ry="3.2" fill="#e5ba7d" stroke="#8a5a26" stroke-width="1" />
            </g>
            <!-- Thân chai Champagne xanh ngọc lục bảo + cổ giấy vàng -->
            <path d="M-14 38 L-14 2 C-14 -12 -7 -22 -6 -44 L6 -44 C7 -22 14 -12 14 2 L14 38 C14 42 -14 42 -14 38 Z"
              fill="url(#cer-bottle-body)" stroke="#0c2615" stroke-width="1.2" />
            <path d="M-6 -44 L6 -44 L7.5 -24 L-7.5 -24 Z" fill="url(#cer-foil-gold)" />
            <rect x="-6.8" y="-47" width="13.6" height="4.5" rx="1.6" fill="#f7df96" stroke="#a67422" stroke-width="0.8" />
            <!-- Nhãn chai -->
            <rect x="-11" y="-4" width="22" height="22" rx="3" fill="#fff7e6" stroke="#cfa052" stroke-width="1.2" />
            <text x="0" y="9" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8b141a" font-family="serif">囍</text>
            <line x1="-7" y1="13" x2="7" y2="13" stroke="#cfa052" stroke-width="1" />
            <!-- Ánh phản chiếu thân chai -->
            <path d="M-8 0 L-8 32" stroke="rgba(255,255,255,0.28)" stroke-width="2.6" stroke-linecap="round" />
          </g>
        </g>

        <!-- Làn khói đá khô trắng mờ bồng bềnh dưới chân tháp -->
        <g class="cer-mist-svg" aria-hidden="true">
          <ellipse class="cer-mist-puff cer-mist-puff--1" cx="105" cy="264" rx="58" ry="18" fill="url(#cer-mist-grad)" />
          <ellipse class="cer-mist-puff cer-mist-puff--2" cx="170" cy="272" rx="74" ry="20" fill="url(#cer-mist-grad)" />
          <ellipse class="cer-mist-puff cer-mist-puff--3" cx="235" cy="264" rx="58" ry="18" fill="url(#cer-mist-grad)" />
        </g>
      </svg>
    `;
  }

  /* ---------------------------------------------------------
     SVG BÁNH CƯỚI 3 TẦNG + DAO BUỘC NƠ + LÁT BÁNH TÁCH RA ĐĨA
     --------------------------------------------------------- */
  function buildWeddingCakeSVG() {
    return `
      <svg class="cer-cake-svg" viewBox="0 0 340 315" aria-label="Bánh cưới 3 tầng">
        <defs>
          <linearGradient id="cer-cream-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#f3e5d8" />
            <stop offset="28%" stop-color="#fffdf9" />
            <stop offset="72%" stop-color="#fff8f0" />
            <stop offset="100%" stop-color="#e8d4c3" />
          </linearGradient>
          <linearGradient id="cer-gold-trim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#b98532" />
            <stop offset="50%" stop-color="#f8e09e" />
            <stop offset="100%" stop-color="#b47f2d" />
          </linearGradient>
          <linearGradient id="cer-blade-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#d9e0e8" />
            <stop offset="100%" stop-color="#9ca6b2" />
          </linearGradient>
          <radialGradient id="cer-flame-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff6b8" stop-opacity="0.9" />
            <stop offset="50%" stop-color="#ffaa33" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#ffaa33" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="cer-sponge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fae0a8" />
            <stop offset="32%" stop-color="#f3c678" />
            <stop offset="48%" stop-color="#f48ca0" />
            <stop offset="62%" stop-color="#fae0a8" />
            <stop offset="82%" stop-color="#fff6ec" />
            <stop offset="100%" stop-color="#f1c276" />
          </linearGradient>
        </defs>

        <!-- Đế bánh cưới vàng đồng sang trọng -->
        <g class="cer-cake-stand">
          <ellipse cx="156" cy="292" rx="68" ry="10" fill="rgba(0,0,0,0.35)" />
          <path d="M132 260 L122 288 Q156 298 190 288 L180 260 Z" fill="url(#cer-gold-trim)" stroke="#8c5f1c" stroke-width="1.2" />
          <ellipse cx="156" cy="256" rx="108" ry="15" fill="url(#cer-gold-trim)" stroke="#9e6d24" stroke-width="1.4" />
          <ellipse cx="156" cy="253" rx="100" ry="11" fill="#fffaf3" stroke="#e4bc6e" stroke-width="1" />
        </g>

        <!-- Tầng 3 (đáy bánh) -->
        <g class="cer-cake-tier">
          <rect x="64" y="196" width="184" height="56" rx="10" fill="url(#cer-cream-body)" stroke="#e5ceb8" stroke-width="1.2" />
          <ellipse cx="156" cy="196" rx="92" ry="12" fill="#fffdf9" stroke="#e8d5c2" stroke-width="1" />
          <!-- Viền ren kem & dải vàng đồng -->
          <path d="M65 204 Q78 214 91 204 Q104 214 117 204 Q130 214 143 204 Q156 214 169 204 Q182 214 195 204 Q208 214 221 204 Q234 214 247 204"
            fill="none" stroke="#f0d38e" stroke-width="2.4" stroke-linecap="round" />
          <rect x="64" y="242" width="184" height="7" rx="3" fill="url(#cer-gold-trim)" />
          <!-- Hoa hồng kem trang trí tầng 3 -->
          <g transform="translate(84,228)">
            <ellipse cx="-9" cy="4" rx="7" ry="3.5" fill="#6aa375" transform="rotate(-22)" />
            <ellipse cx="9" cy="4" rx="7" ry="3.5" fill="#6aa375" transform="rotate(22)" />
            <circle cx="0" cy="0" r="8" fill="#e86a82" />
            <circle cx="0" cy="-1" r="4.5" fill="#f79bb0" />
            <circle cx="0" cy="-1" r="2" fill="#d14663" />
          </g>
          <g transform="translate(156,230)">
            <ellipse cx="-10" cy="4" rx="7.5" ry="3.5" fill="#6aa375" transform="rotate(-18)" />
            <ellipse cx="10" cy="4" rx="7.5" ry="3.5" fill="#6aa375" transform="rotate(18)" />
            <circle cx="0" cy="0" r="8.5" fill="#d94e67" />
            <circle cx="0" cy="-1" r="4.8" fill="#f58fa5" />
            <circle cx="0" cy="-1" r="2.2" fill="#b82e4a" />
          </g>
          <g transform="translate(226,228)">
            <ellipse cx="-8" cy="4" rx="6.5" ry="3" fill="#6aa375" transform="rotate(-20)" />
            <circle cx="0" cy="0" r="7.5" fill="#e86a82" />
            <circle cx="0" cy="-1" r="4" fill="#f79bb0" />
          </g>
        </g>

        <!-- Phần khoét sau khi tách lát bánh -->
        <g class="cer-cake-cutaway">
          <polygon points="184,199 230,204 230,247 184,249" fill="url(#cer-sponge)" stroke="#c7954c" stroke-width="1" />
          <line x1="184" y1="224" x2="230" y2="223" stroke="#e45e78" stroke-width="3.5" />
        </g>

        <!-- Tầng 2 (giữa) -->
        <g class="cer-cake-tier">
          <rect x="90" y="144" width="132" height="52" rx="9" fill="url(#cer-cream-body)" stroke="#e5ceb8" stroke-width="1.2" />
          <ellipse cx="156" cy="144" rx="66" ry="10" fill="#fffdf9" stroke="#e8d5c2" stroke-width="1" />
          <path d="M92 156 Q113 172 134 156 Q156 172 178 156 Q200 172 220 156"
            fill="none" stroke="#cfa052" stroke-width="2" />
          <rect x="90" y="188" width="132" height="6" rx="2.5" fill="url(#cer-gold-trim)" />
          <g transform="translate(116,174)">
            <ellipse cx="-7" cy="3" rx="6" ry="3" fill="#6aa375" transform="rotate(-20)" />
            <circle cx="0" cy="0" r="6.8" fill="#ed7991" />
            <circle cx="0" cy="-0.8" r="3.6" fill="#fab0c0" />
          </g>
          <g transform="translate(196,174)">
            <ellipse cx="7" cy="3" rx="6" ry="3" fill="#6aa375" transform="rotate(20)" />
            <circle cx="0" cy="0" r="6.8" fill="#ed7991" />
            <circle cx="0" cy="-0.8" r="3.6" fill="#fab0c0" />
          </g>
        </g>

        <!-- Tầng 1 (đỉnh bánh) -->
        <g class="cer-cake-tier">
          <rect x="116" y="98" width="80" height="46" rx="8" fill="url(#cer-cream-body)" stroke="#e5ceb8" stroke-width="1.2" />
          <ellipse cx="156" cy="98" rx="40" ry="8" fill="#fffdf9" stroke="#e8d5c2" stroke-width="1" />
          <path d="M118 106 Q128 113 137 106 Q147 113 156 106 Q165 113 175 106 Q184 113 194 106"
            fill="none" stroke="#f0d38e" stroke-width="2" stroke-linecap="round" />
          <rect x="116" y="137" width="80" height="5.5" rx="2" fill="url(#cer-gold-trim)" />
          <circle cx="156" cy="122" r="5.8" fill="#d94e67" />
          <circle cx="156" cy="121.5" r="3" fill="#f79db0" />
        </g>

        <!-- Đỉnh bánh: Trái tim vàng đôi uyên ương & 2 cây nến lung linh -->
        <g class="cer-cake-topper">
          <!-- Nến trái -->
          <rect x="128" y="69" width="6" height="27" rx="2.5" fill="#fff3e0" stroke="#e5b963" stroke-width="0.9" />
          <line x1="128" y1="77" x2="134" y2="74" stroke="#e86a82" stroke-width="1.6" />
          <line x1="128" y1="85" x2="134" y2="82" stroke="#e86a82" stroke-width="1.6" />
          <circle class="cer-flame-halo" cx="131" cy="61" r="12" fill="url(#cer-flame-glow)" />
          <path class="cer-flame" d="M131 53 C135 59 135 66 131 68 C127 66 127 59 131 53 Z" fill="#ffb830" />
          <path class="cer-flame" d="M131 57 C133 61 133 65 131 66.5 C129 65 129 61 131 57 Z" fill="#fff7c2" />

          <!-- Nến phải -->
          <rect x="178" y="69" width="6" height="27" rx="2.5" fill="#fff3e0" stroke="#e5b963" stroke-width="0.9" />
          <line x1="178" y1="77" x2="184" y2="74" stroke="#e86a82" stroke-width="1.6" />
          <line x1="178" y1="85" x2="184" y2="82" stroke="#e86a82" stroke-width="1.6" />
          <circle class="cer-flame-halo" cx="181" cy="61" r="12" fill="url(#cer-flame-glow)" />
          <path class="cer-flame" d="M181 53 C185 59 185 66 181 68 C177 66 177 59 181 53 Z" fill="#ffb830" />
          <path class="cer-flame" d="M181 57 C183 61 183 65 181 66.5 C179 65 179 61 181 57 Z" fill="#fff7c2" />

          <!-- Vòng trái tim vàng đồng & đôi trái tim lồng nhau -->
          <path d="M156 96 C156 96 135 80 135 64 C135 54 143 48 150 51 C154 53 156 57 156 57 C156 57 158 53 162 51 C169 48 177 54 177 64 C177 80 156 96 156 96 Z"
            fill="rgba(248,224,158,0.16)" stroke="url(#cer-gold-trim)" stroke-width="3" />
          <path d="M156 83 C156 83 145 75 145 68 C145 64 148 61 152 63 C154 64 156 66 156 66 C156 66 158 64 160 63 C164 61 167 64 167 68 C167 75 156 83 156 83 Z"
            fill="#e34d67" stroke="#f8e09e" stroke-width="1.2" />
        </g>

        <!-- Đường cắt phát sáng + hạt kim tuyến rơi nhẹ -->
        <g class="cer-cut-fx">
          <path class="cer-cut-line" d="M184 96 L184 252" />
          <circle class="cer-glitter cer-glitter--1" cx="178" cy="122" r="2.2" />
          <circle class="cer-glitter cer-glitter--2" cx="191" cy="146" r="1.9" />
          <circle class="cer-glitter cer-glitter--3" cx="180" cy="176" r="2.4" />
          <circle class="cer-glitter cer-glitter--4" cx="192" cy="204" r="2" />
          <circle class="cer-glitter cer-glitter--5" cx="183" cy="232" r="2.3" />
        </g>

        <!-- Đĩa sứ viền vàng phía trước để đón lát bánh -->
        <g class="cer-plate">
          <ellipse cx="268" cy="285" rx="48" ry="12" fill="rgba(0,0,0,0.28)" />
          <ellipse cx="268" cy="281" rx="46" ry="11.5" fill="#fffdf8" stroke="#cfa052" stroke-width="2" />
          <ellipse cx="268" cy="281" rx="34" ry="7.5" fill="none" stroke="#f0d38e" stroke-width="1.2" />
        </g>

        <!-- Lát bánh cưới tách nhẹ trượt xuống đĩa -->
        <g class="cer-slice">
          <!-- Mặt cắt nhiều lớp bông lan + kem dâu -->
          <polygon points="184,204 228,197 228,244 184,250" fill="url(#cer-sponge)" stroke="#d9b27c" stroke-width="1" />
          <line x1="184" y1="227" x2="228" y2="220" stroke="#e45e78" stroke-width="3.6" />
          <!-- Lớp kem trắng phủ trên lát bánh -->
          <polygon points="184,204 228,197 238,205 196,212" fill="#fffdf9" stroke="#e6d2bf" stroke-width="1" />
          <polygon points="228,197 238,205 238,248 228,244" fill="#f7ebde" stroke="#e2ccb6" stroke-width="1" />
          <!-- Bông hồng nhỏ trang trí trên lát bánh -->
          <circle cx="212" cy="204" r="5" fill="#e86a82" />
          <circle cx="212" cy="203.5" r="2.5" fill="#fab0c0" />
        </g>

        <!-- Dao cưới buộc nơ đỏ/vàng -->
        <g class="cer-knife">
          <!-- Lưỡi dao bạc sáng bóng -->
          <path d="M-86 0 L8 -5 L8 5 L-72 7 C-81 7 -86 4 -86 0 Z" fill="url(#cer-blade-grad)" stroke="#8b96a3" stroke-width="1" />
          <line x1="-74" y1="-1" x2="2" y2="-2.5" stroke="#ffffff" stroke-width="1.6" opacity="0.85" />
          <!-- Khớp vàng & cán dao ngọc trai -->
          <rect x="6" y="-6.5" width="7" height="13" rx="2" fill="url(#cer-gold-trim)" stroke="#8f621f" stroke-width="0.8" />
          <rect x="13" y="-5" width="44" height="10" rx="5" fill="#fff8ec" stroke="#cfa052" stroke-width="1.2" />
          <line x1="20" y1="-1.5" x2="50" y2="-1.5" stroke="#f3d79d" stroke-width="1.3" />
          <!-- Nơ ruy-băng đỏ & vàng đồng buộc cổ dao -->
          <g transform="translate(11,0)">
            <path d="M0 0 C-9 -12 -20 -9 -14 0 C-10 5 -3 2 0 0 Z" fill="#c3302a" stroke="#f3d79d" stroke-width="1" />
            <path d="M0 0 C9 -12 20 -9 14 0 C10 5 3 2 0 0 Z" fill="#c3302a" stroke="#f3d79d" stroke-width="1" />
            <path d="M-2 2 L-10 17 L-4 14 L0 4 Z" fill="#a81d21" stroke="#f3d79d" stroke-width="0.8" />
            <path d="M2 2 L11 16 L5 13 L0 4 Z" fill="#a81d21" stroke="#f3d79d" stroke-width="0.8" />
            <circle cx="0" cy="0" r="3.4" fill="#f3d79d" stroke="#8f621f" stroke-width="0.8" />
          </g>
        </g>
      </svg>
    `;
  }

  function createCerModal(kind) {
    const id = kind === "champagne" ? "modal-champagne" : "modal-cake";
    const isChamp = kind === "champagne";
    const modal = document.createElement("div");
    modal.id = id;
    modal.className = `cer-modal cer-modal--${kind}`;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", `cer-${kind}-title`);
    modal.innerHTML = `
      <div class="cer-card cer-card--${kind}">
        <div class="cer-spotlight" aria-hidden="true"></div>
        <div class="cer-fx-layer" aria-hidden="true"></div>
        <div class="cer-head">
          <div class="cer-head__text">
            <span class="cer-kicker">NGHI THỨC SÂN KHẤU</span>
            <h3 class="cer-title" id="cer-${kind}-title">${isChamp ? "🥂 Rót Tháp Champagne" : "🎂 Cắt Bánh Cưới"}</h3>
          </div>
          <button type="button" class="cer-close" data-cer-close aria-label="Đóng">✕</button>
        </div>
        <div class="cer-stage cer-stage--${kind}">
          <div class="cer-char cer-char--bride">
            <div class="cer-char__av" data-cer-bride-av></div>
            <span class="cer-char__tag" data-cer-bride-name>Cô dâu Hồng</span>
          </div>
          <div class="cer-centerpiece">
            ${isChamp ? buildChampagneTowerSVG() : buildWeddingCakeSVG()}
            ${isChamp ? '<div class="cer-mist-floor" aria-hidden="true"></div>' : ""}
          </div>
          <div class="cer-char cer-char--groom">
            <div class="cer-char__av" data-cer-groom-av></div>
            <span class="cer-char__tag" data-cer-groom-name>Chú rể Hiệp</span>
          </div>
        </div>
        <div class="cer-wish" data-cer-wish aria-live="polite"></div>
        <div class="cer-actions">
          <button type="button" class="cer-btn cer-btn--primary" data-cer-action>
            ${isChamp ? "🍾 Khui chai &amp; Rót tháp" : "🔪 Cùng cắt bánh cưới"}
          </button>
          <button type="button" class="cer-btn cer-btn--ghost" data-cer-close>Đóng</button>
        </div>
      </div>
    `;

    modal.onclick = (event) => {
      if (event.target === modal || event.target.closest("[data-cer-close]")) {
        closeCeremonyModals();
      }
    };

    const actionBtn = modal.querySelector("[data-cer-action]");
    if (actionBtn) {
      actionBtn.addEventListener("click", () => {
        if (kind === "champagne") runChampagneCeremony(modal);
        else runCakeCeremony(modal);
      });
    }

    document.body.appendChild(modal);
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      closeCeremonyModals();
    };
    activeCeremony = { kind, modal, onKeyDown };
    document.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("pagehide", closeCeremonyModals);
    return modal;
  }

  function setTierLiquidProgress(modal, tier, progress) {
    const p = Math.max(0, Math.min(1, progress));
    modal.querySelectorAll(`.cer-liquid[data-tier="${tier}"]`).forEach((rect) => {
      const baseY = Number(rect.getAttribute("data-base-y")) || 0;
      const maxH = Number(rect.getAttribute("data-max-h")) || 19;
      const h = maxH * p;
      rect.setAttribute("y", (baseY - h).toFixed(2));
      rect.setAttribute("height", h.toFixed(2));
    });
    modal.querySelectorAll(`.cer-foam[data-tier="${tier}"]`).forEach((foam) => {
      const baseY = Number(foam.getAttribute("data-base-y")) || 0;
      const maxH = Number(foam.getAttribute("data-max-h")) || 19;
      foam.setAttribute("cy", (baseY - maxH * p + 0.6).toFixed(2));
      foam.setAttribute("opacity", p > 0.06 ? Math.min(0.92, p * 1.4).toFixed(2) : "0");
    });
  }

  function resetChampagneDOM(modal) {
    if (!modal) return;
    modal.classList.remove(
      "cer-is-shaking",
      "cer-is-popped",
      "cer-is-pouring",
      "cer-is-streaming",
      "cer-is-mist",
      "cer-is-mist-full",
      "cer-is-done"
    );
    [1, 2, 3, 4].forEach((tier) => setTierLiquidProgress(modal, tier, 0));
    modal.querySelectorAll(".cer-cascade.is-on").forEach((el) => el.classList.remove("is-on"));
    modal.querySelectorAll(".cer-cup-bubbles.is-on").forEach((el) => el.classList.remove("is-on"));
    modal.querySelectorAll("svg.av").forEach((av) => av.classList.remove("av--toast", "av--clap"));
    const fx = modal.querySelector(".cer-fx-layer");
    if (fx) fx.innerHTML = "";
    const wish = modal.querySelector("[data-cer-wish]");
    if (wish) {
      wish.textContent = "";
      wish.classList.remove("is-visible");
    }
    const btn = modal.querySelector("[data-cer-action]");
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🍾 Khui chai & Rót tháp";
    }
  }

  function resetCakeDOM(modal) {
    if (!modal) return;
    modal.classList.remove(
      "cer-is-knife-ready",
      "cer-is-slicing",
      "cer-is-knife-done",
      "cer-is-sliced",
      "cer-is-done"
    );
    modal.querySelectorAll("svg.av").forEach((av) => av.classList.remove("av--toast", "av--clap"));
    const fx = modal.querySelector(".cer-fx-layer");
    if (fx) fx.innerHTML = "";
    const wish = modal.querySelector("[data-cer-wish]");
    if (wish) {
      wish.textContent = "";
      wish.classList.remove("is-visible");
    }
    const btn = modal.querySelector("[data-cer-action]");
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🔪 Cùng cắt bánh cưới";
    }
  }

  function runChampagneCeremony(modal) {
    const meta = cerMeta.champagne;
    if (!meta || !modal) return;

    // Dọn phiên trước nếu đang chạy hoặc bấm Rót lại
    cerSessions.champagne += 1;
    const runId = cerSessions.champagne;
    clearCerAsync();
    resetChampagneDOM(modal);
    void modal.offsetWidth;
    meta.completed = false;

    const btn = modal.querySelector("[data-cer-action]");
    const wish = modal.querySelector("[data-cer-wish]");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "🥂 Đang rót tháp Champagne…";
    }
    if (wish) {
      wish.textContent = "✨ Khui chai Champagne mừng hạnh phúc đôi uyên ương…";
      wish.classList.add("is-visible");
    }

    if (meta.soundOn) {
      releaseCerDuck = window.WeddingMusic?.duckBriefly?.(5800);
    }

    // Bước 1: Lắc nhẹ chai -> Bật nút POP! + bọt bắn tung tóe
    modal.classList.add("cer-is-shaking");

    cerSchedule("champagne", runId, () => {
      modal.classList.remove("cer-is-shaking");
      modal.classList.add("cer-is-popped");
      playCerSound("champagne_pop", meta.soundOn);
    }, cerDelay(260));

    // Bước 2: Chai nghiêng góc rót dòng rượu vàng vào ly tầng 1
    cerSchedule("champagne", runId, () => {
      modal.classList.add("cer-is-pouring");
      if (wish) {
        wish.textContent = "🍾 Rót dòng Champagne vàng óng tràn đầy 4 tầng ly…";
      }
    }, cerDelay(820));

    cerSchedule("champagne", runId, () => {
      modal.classList.add("cer-is-streaming");
      playCerSound("champagne_pour", meta.soundOn);

      // Mực rượu tầng 1 dâng đầy
      cerAnimate("champagne", runId, 720, (p) => {
        setTierLiquidProgress(modal, 1, p);
      }, () => {
        modal.querySelectorAll('.cer-cup-bubbles[data-tier="1"]').forEach((b) => b.classList.add("is-on"));
        modal.querySelector('.cer-cascade[data-cascade="1-2"]')?.classList.add("is-on");

        // Tràn xuống tầng 2
        cerAnimate("champagne", runId, 760, (p) => {
          setTierLiquidProgress(modal, 2, p);
        }, () => {
          modal.querySelectorAll('.cer-cup-bubbles[data-tier="2"]').forEach((b) => b.classList.add("is-on"));
          modal.querySelector('.cer-cascade[data-cascade="2-3"]')?.classList.add("is-on");
          modal.classList.add("cer-is-mist");

          // Tràn xuống tầng 3 + làn khói đá khô bồng bềnh
          cerAnimate("champagne", runId, 820, (p) => {
            setTierLiquidProgress(modal, 3, p);
          }, () => {
            modal.querySelectorAll('.cer-cup-bubbles[data-tier="3"]').forEach((b) => b.classList.add("is-on"));
            modal.querySelector('.cer-cascade[data-cascade="3-4"]')?.classList.add("is-on");
            modal.classList.add("cer-is-mist-full");

            // Tràn xuống tầng 4
            cerAnimate("champagne", runId, 860, (p) => {
              setTierLiquidProgress(modal, 4, p);
            }, () => {
              modal.querySelectorAll('.cer-cup-bubbles[data-tier="4"]').forEach((b) => b.classList.add("is-on"));

              // Bước 4: Hoàn tất nghi thức
              cerSchedule("champagne", runId, () => {
                modal.classList.remove("cer-is-streaming", "cer-is-pouring");
                modal.querySelectorAll(".cer-cascade.is-on").forEach((el) => el.classList.remove("is-on"));
                modal.classList.add("cer-is-done");
                modal.querySelectorAll("svg.av").forEach((av) => av.classList.add("av--toast"));

                playCerSound("champagne_clink", meta.soundOn);
                spawnCerFx(modal, "champagne", runId, { count: 40, hearts: false });

                if (wish) {
                  wish.textContent = `Chúc ${meta.brideName} & ${meta.groomName} trăm năm hạnh phúc, tình yêu luôn sóng sánh như ly champagne đầu tiên! 🥂`;
                  wish.classList.add("is-visible");
                }
                if (btn) {
                  btn.disabled = false;
                  btn.textContent = "🔁 Rót lại";
                }
                if (!meta.completed) {
                  meta.completed = true;
                  meta.onComplete?.();
                }
              }, cerDelay(220));
            });
          });
        });
      });
    }, cerDelay(1220));
  }

  function runCakeCeremony(modal) {
    const meta = cerMeta.cake;
    if (!meta || !modal) return;

    cerSessions.cake += 1;
    const runId = cerSessions.cake;
    clearCerAsync();
    resetCakeDOM(modal);
    void modal.offsetWidth;
    meta.completed = false;

    const btn = modal.querySelector("[data-cer-action]");
    const wish = modal.querySelector("[data-cer-wish]");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "🎂 Đang cắt bánh cưới…";
    }
    if (wish) {
      wish.textContent = `✨ ${meta.brideName} & ${meta.groomName} tay trong tay cắt chiếc bánh cưới ngọt ngào…`;
      wish.classList.add("is-visible");
    }

    if (meta.soundOn) {
      releaseCerDuck = window.WeddingMusic?.duckBriefly?.(4600);
    }

    // Bước 1: Dao cưới buộc nơ xuất hiện phía trên đỉnh bánh
    modal.classList.add("cer-is-knife-ready");

    // Bước 2: Dao di chuyển cắt mượt từ tầng trên xuống các tầng + đường cắt phát sáng + kim tuyến
    cerSchedule("cake", runId, () => {
      modal.classList.add("cer-is-slicing");
      playCerSound("cake_slice", meta.soundOn);
    }, cerDelay(320));

    // Bước 3: Lát bánh cưới tách nhẹ trượt xuống đĩa phía trước
    cerSchedule("cake", runId, () => {
      modal.classList.add("cer-is-knife-done", "cer-is-sliced");
      if (wish) {
        wish.textContent = "🍰 Lát bánh đầu tiên ngọt ngào chúc phúc hai bạn!";
      }
    }, cerDelay(1820));

    // Bước 4: Trái tim + pháo giấy + tiếng chuông lãng mạn + vỗ tay + gọi onComplete
    cerSchedule("cake", runId, () => {
      modal.classList.add("cer-is-done");
      modal.querySelectorAll("svg.av").forEach((av) => av.classList.add("av--clap"));

      playCerSound("cake_celebrate", meta.soundOn);
      spawnCerFx(modal, "cake", runId, { count: 42, hearts: true });

      if (wish) {
        wish.textContent = `Chúc ${meta.brideName} & ${meta.groomName} luôn ngọt ngào, gắn kết và viên mãn bên nhau trọn đời! 🎂💖`;
        wish.classList.add("is-visible");
      }
      if (btn) {
        btn.disabled = false;
        btn.textContent = "🔁 Cắt lại";
      }
      if (!meta.completed) {
        meta.completed = true;
        meta.onComplete?.();
      }
    }, cerDelay(2580));
  }

  function closeCeremonyModals() {
    if (!activeCeremony) return;
    const { kind, modal, onKeyDown } = activeCeremony;
    activeCeremony = null;
    const onClose = cerMeta[kind]?.onClose;
    cerMeta[kind] = null;
    cerSessions[kind] += 1;
    clearCerAsync();
    document.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("pagehide", closeCeremonyModals);
    modal.onclick = null;
    modal.remove();
    onClose?.();
  }

  function populateCerCouple(modal, { brideSkin, groomSkin, brideName, groomName }) {
    const brideAv = modal.querySelector("[data-cer-bride-av]");
    const groomAv = modal.querySelector("[data-cer-groom-av]");
    const brideTag = modal.querySelector("[data-cer-bride-name]");
    const groomTag = modal.querySelector("[data-cer-groom-name]");
    if (brideAv) brideAv.innerHTML = renderCerCharacter("bride", brideSkin);
    if (groomAv) groomAv.innerHTML = renderCerCharacter("groom", groomSkin);
    if (brideTag) brideTag.textContent = `Cô dâu ${brideName}`;
    if (groomTag) groomTag.textContent = `Chú rể ${groomName}`;
  }

  function openChampagneModal(opts) {
    const o = opts || {};
    closeCeremonyModals();

    const brideName = o.brideName || "Hồng";
    const groomName = o.groomName || "Hiệp";
    const modal = createCerModal("champagne");
    resetChampagneDOM(modal);
    populateCerCouple(modal, {
      brideSkin: o.brideSkin,
      groomSkin: o.groomSkin,
      brideName,
      groomName,
    });

    cerMeta.champagne = {
      soundOn: o.soundOn !== false,
      brideName,
      groomName,
      onComplete: typeof o.onComplete === "function" ? o.onComplete : null,
      onClose: typeof o.onClose === "function" ? o.onClose : null,
      completed: false,
    };

    const wish = modal.querySelector("[data-cer-wish]");
    if (wish) {
      wish.textContent = `Bấm nút bên dưới để ${brideName} & ${groomName} cùng khui Champagne và rót tháp 4 tầng nhé!`;
      wish.classList.add("is-visible");
    }
    modal.classList.add("is-open");
  }

  function openCakeModal(opts) {
    const o = opts || {};
    closeCeremonyModals();

    const brideName = o.brideName || "Hồng";
    const groomName = o.groomName || "Hiệp";
    const modal = createCerModal("cake");
    resetCakeDOM(modal);
    populateCerCouple(modal, {
      brideSkin: o.brideSkin,
      groomSkin: o.groomSkin,
      brideName,
      groomName,
    });

    cerMeta.cake = {
      soundOn: o.soundOn !== false,
      brideName,
      groomName,
      onComplete: typeof o.onComplete === "function" ? o.onComplete : null,
      onClose: typeof o.onClose === "function" ? o.onClose : null,
      completed: false,
    };

    const wish = modal.querySelector("[data-cer-wish]");
    if (wish) {
      wish.textContent = `Bấm nút bên dưới để ${brideName} & ${groomName} cùng cắt chiếc bánh cưới 3 tầng ngọt ngào nhé!`;
      wish.classList.add("is-visible");
    }
    modal.classList.add("is-open");
  }

  return {
    playSound,
    launchFireworks,
    stopFireworks,
    burstConfetti,
    showCenterBanner,
    cancelEffects,
    runDzoSequence,
    runBouquetToss,
    pickDish,
    pickMicLine,
    pickDrunkTease,
    openFortuneModal,
    openChampagneModal,
    openCakeModal,
    closeCeremonyModals,
  };
})();
