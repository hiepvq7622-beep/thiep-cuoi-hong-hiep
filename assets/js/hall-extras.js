/**
 * Tiện ích nâng cao cho Tiệc Cưới Online:
 * - Đố vui 5 câu "Hiểu Cô dâu & Chú rể" + phong danh hiệu VIP hài hước
 * - Photo Booth nâng cấp: 4 khung ảnh + ghép ảnh Selfie thật từ máy khách (100% client-side)
 */
window.WeddingHallExtras = (function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function badgeForScore(score, total) {
    const ratio = total ? score / total : 0;
    if (ratio === 1) return { title: "🏆 Tri Kỷ Ruột Thịt", desc: "Hiểu cặp đôi từng chân tơ kẽ tóc! Xứng đáng ngồi bàn VIP nhận quà đặc biệt." };
    if (ratio >= 0.75) return { title: "🌟 Bạn Thân Chính Hiệu", desc: "Gần như hoàn hảo! Chỉ thiếu chút xíu nữa là biết luôn mật khẩu WiFi nhà hai đứa." };
    if (ratio >= 0.4) return { title: "🥂 Khách Quý Nhiệt Tình", desc: "Rất có tâm! Vào bàn làm thêm 2 ly nữa là thân thiết 100% ngay." };
    return { title: "🍗 Tới Vì Đĩa Gà Luộc", desc: "Không sao hết, miễn có mặt chung vui và ăn hết mâm cỗ là hai bạn vui lắm rồi! 😂" };
  }

  const DEFAULT_QUIZ = [
    {
      q: "Hai bạn gặp nhau lần đầu tiên vào dịp nào?",
      options: ["Một buổi chiều mưa ở quán cà phê", "Trong rạp chiếu phim", "Trên chuyến bay du lịch", "Tại lễ cưới bạn chung"],
      answer: 0,
      note: "Một buổi chiều mưa đầy duyên phận!",
    },
    {
      q: "Chuyến đi xa đáng nhớ đầu tiên của hai bạn là ở đâu?",
      options: ["Sa Pa", "Đà Lạt", "Nha Trang", "Hội An"],
      answer: 1,
      note: "Đón bình minh tuyệt đẹp trên đồi chè Đà Lạt.",
    },
    {
      q: "Lời cầu hôn ngọt ngào diễn ra ở đâu?",
      options: ["Hồ Tây", "Đỉnh Fansipan", "Hoàng hôn Phú Quốc", "Biển Mỹ Khê"],
      answer: 2,
      note: "Dưới ánh hoàng hôn lãng mạn ở Phú Quốc!",
    },
    {
      q: "Món khoái khẩu nhất trong mâm cỗ cưới hôm nay là gì?",
      options: ["Vũ nữ chân dài tắm lá chanh", "Xích long say khướt tắm suối bia", "Ngưu Ma Vương nhảy disco trên chảo lửa", "Tất cả đều ngon!"],
      answer: 3,
      note: "Món nào cũng ngon, nhớ ăn hết mâm nhé!",
    },
    {
      q: "Điều quý giá nhất với cô dâu & chú rể trong ngày hôm nay là gì?",
      options: ["Sự hiện diện & lời chúc của bạn", "Thời tiết mát mẻ", "Bánh cưới thật cao", "Nhạc thật to"],
      answer: 0,
      note: "Cảm ơn bạn đã dành thời gian chung vui cùng hai đứa!",
    },
  ];

  function closeQuizModal() {
    document.getElementById("modal-quiz")?.classList.remove("is-open");
  }

  function bindModalClose(modal, close) {
    modal.onclick = (event) => {
      if (event.target === modal || event.target.closest("[data-close-modal]")) close();
    };
  }

  function openQuizModal(cfg, playerName, soundOn, onFinish, opts = {}) {
    const canShare = opts.canShare !== false;
    const modal = document.getElementById("modal-quiz");
    const body = document.getElementById("quiz-body");
    const questions = cfg?.onlineParty?.quiz?.length ? cfg.onlineParty.quiz : DEFAULT_QUIZ;
    if (!modal || !body) return;

    let qIdx = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      const q = questions[qIdx];
      answered = false;
      body.innerHTML = `
        <div class="quiz-progress">Câu ${qIdx + 1} / ${questions.length} · Điểm: <strong>${score}</strong></div>
        <h4 class="quiz-q">${esc(q.q)}</h4>
        <div class="quiz-opts">
          ${q.options
            .map((opt, idx) => `<button type="button" class="quiz-opt" data-qopt="${idx}">${esc(opt)}</button>`)
            .join("")}
        </div>
        <div id="quiz-feedback" class="quiz-feedback" hidden></div>
      `;

      body.querySelectorAll("[data-qopt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.qopt);
          const isRight = chosen === q.answer;
          if (isRight) {
            score += 1;
            window.WeddingHallFun?.playSound("count", soundOn);
          }

          body.querySelectorAll("[data-qopt]").forEach((b) => {
            const i = Number(b.dataset.qopt);
            b.disabled = true;
            if (i === q.answer) b.classList.add("is-correct");
            else if (i === chosen) b.classList.add("is-wrong");
          });

          const fb = body.querySelector("#quiz-feedback");
          fb.hidden = false;
          fb.innerHTML = `
            <p style="margin:0 0 12px"><strong>${isRight ? "Chuẩn luôn! ✅" : "Tiếc quá, gần đúng rồi! 😄"}</strong> ${esc(q.note || "")}</p>
            <button type="button" class="btn btn-primary" style="width:100%" id="quiz-next-btn">
              ${qIdx + 1 < questions.length ? "Câu tiếp theo →" : "Xem danh hiệu của bạn 🏆"}
            </button>
          `;
          fb.querySelector("#quiz-next-btn").addEventListener("click", () => {
            if (qIdx + 1 < questions.length) {
              qIdx += 1;
              renderQuestion();
            } else {
              renderResult();
            }
          });
        });
      });
    }

    function renderResult() {
      const badge = badgeForScore(score, questions.length);
      window.WeddingHallFun?.playSound("fanfare", soundOn);
      window.WeddingHallFun?.burstConfetti(28);

      body.innerHTML = `
        <div class="fortune-result">
          <span class="fortune-badge">KẾT QUẢ: ${score} / ${questions.length} CÂU ĐÚNG</span>
          <h4>${badge.title}</h4>
          <p>${badge.desc}</p>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:18px">
            <button type="button" class="btn btn-primary" id="quiz-claim-btn">Gắn danh hiệu${canShare ? " &amp; Khoe vào bàn" : ""}</button>
            <button type="button" class="btn btn-outline" id="quiz-retry-btn">Chơi lại</button>
          </div>
        </div>
      `;

      body.querySelector("#quiz-retry-btn").addEventListener("click", () => {
        qIdx = 0;
        score = 0;
        renderQuestion();
      });

      body.querySelector("#quiz-claim-btn").addEventListener("click", (event) => {
        const button = event.currentTarget;
        if (button.disabled || !modal.classList.contains("is-open")) return;
        button.disabled = true;
        onFinish?.({
          score,
          total: questions.length,
          badge: badge.title,
          shareText: canShare ? `🎯 Mình vừa đạt ${score}/${questions.length} đố vui và nhận danh hiệu "${badge.title}"!` : "",
        });
        closeQuizModal();
        window.showToast?.(`Đã gắn danh hiệu: ${badge.title}`);
      });
    }

    renderQuestion();
    bindModalClose(modal, closeQuizModal);
    modal.classList.add("is-open");
  }

  /* =========================================================
     PHOTO BOOTH NÂNG CẤP (4 KHUNG ẢNH + GHÉP SELFIE THẬT)
     ========================================================= */
  const PB_THEMES = {
    crimson: { bg1: "#9b1a1e", bg2: "#5c0d11", border: "#ecca84", text: "#fffaf4", sub: "#f3d79d" },
    royal: { bg1: "#231426", bg2: "#4d1a2d", border: "#f5d78e", text: "#fff8eb", sub: "#f5d78e" },
    ivory: { bg1: "#faf2e7", bg2: "#efe0cc", border: "#b8893e", text: "#7c1217", sub: "#8a6225" },
    vip: { bg1: "#9f1a1f", bg2: "#530a0e", border: "#f0cf88", gold: "#d4a44c", text: "#fffaf2", sub: "#f6dca2", stub: "#fff7e8", ink: "#5c0d11" },
  };

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function traceTicketPath(ctx, x, y, w, h, r, notchY, nr) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, notchY - nr);
    ctx.arc(x + w, notchY, nr, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, notchY + nr);
    ctx.arc(x, notchY, nr, Math.PI / 2, -Math.PI / 2, true);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawCornerOrnament(ctx, cx, cy, sx, sy, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.lineTo(0, 0);
    ctx.lineTo(34, 0);
    ctx.moveTo(10, 24);
    ctx.lineTo(10, 10);
    ctx.lineTo(24, 10);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(10, 10, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function fitCanvasText(ctx, rawText, maxWidth, weight, startSize, minSize, family) {
    const text = String(rawText || "").trim();
    let size = startSize;
    ctx.font = `${weight} ${size}px ${family}`;
    while (size > minSize && ctx.measureText(text).width > maxWidth) {
      size -= 2;
      ctx.font = `${weight} ${size}px ${family}`;
    }
    if (ctx.measureText(text).width <= maxWidth) return text;
    const chars = Array.from(text);
    while (chars.length > 1 && ctx.measureText(chars.join("").trimEnd() + "…").width > maxWidth) {
      chars.pop();
    }
    return chars.join("").trimEnd() + "…";
  }

  let pbTheme = "crimson";
  let renderToken = 0;
  let disposePhotoBooth;

  function closePhotoBooth() {
    renderToken += 1;
    disposePhotoBooth?.();
    disposePhotoBooth = undefined;
  }

  function loadImage(blob, signal) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(blob);

      function cleanup() {
        signal.removeEventListener("abort", abort);
        img.onload = img.onerror = null;
        URL.revokeObjectURL(url);
      }

      function abort() {
        cleanup();
        img.removeAttribute("src");
        reject(new Error("Image load cancelled"));
      }

      img.onload = () => {
        cleanup();
        resolve(img);
      };
      img.onerror = () => {
        cleanup();
        reject(new Error("Image decode failed"));
      };
      signal.addEventListener("abort", abort, { once: true });
      if (signal.aborted) abort();
      else img.src = url;
    });
  }

  function svgToImage(svgMarkup, signal) {
    const wrapped = svgMarkup.includes("xmlns=")
      ? svgMarkup
      : svgMarkup.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    return loadImage(new Blob([wrapped], { type: "image/svg+xml;charset=utf-8" }), signal);
  }

  async function resizeSelfie(file, signal) {
    let bitmap;
    let image;
    try {
      if (typeof window.createImageBitmap === "function") {
        try {
          bitmap = await window.createImageBitmap(file, { imageOrientation: "from-image" });
        } catch {
          // Try the browser's Image decoder if ImageBitmap fails.
        }
      }
      if (signal.aborted) return null;
      image = bitmap || await loadImage(file, signal);
      if (signal.aborted) return null;

      const width = bitmap ? bitmap.width : image.naturalWidth;
      const height = bitmap ? bitmap.height : image.naturalHeight;
      if (!width || !height) throw new Error("Empty image");
      const scale = Math.min(1, 512 / Math.max(width, height));
      const resized = document.createElement("canvas");
      resized.width = Math.max(1, Math.round(width * scale));
      resized.height = Math.max(1, Math.round(height * scale));
      resized.getContext("2d").drawImage(image, 0, 0, resized.width, resized.height);
      return resized;
    } finally {
      bitmap?.close();
      if (!bitmap) image?.removeAttribute("src");
    }
  }

  function openPhotoBooth(cfg, userState, relationText) {
    const modal = document.getElementById("modal-photobooth");
    const canvas = document.getElementById("photobooth-canvas");
    const download = document.getElementById("btn-photobooth-download");
    const fileIn = document.getElementById("pb-selfie-input");
    const clearBtn = document.getElementById("pb-clear-selfie");
    if (!modal || !canvas || !download || !fileIn || !clearBtn) return;

    closePhotoBooth();
    const session = new AbortController();
    let selfie;
    let selfieRead;
    let pendingSelfie;
    const status = document.createElement("p");
    status.hidden = true;
    status.setAttribute("role", "status");
    download.before(status);

    function releaseSelfie() {
      if (selfie) {
        selfie.width = selfie.height = 0;
        selfie = undefined;
      }
    }

    disposePhotoBooth = () => {
      session.abort();
      selfieRead?.abort();
      pendingSelfie = undefined;
      releaseSelfie();
      canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
      fileIn.value = "";
      fileIn.onchange = null;
      clearBtn.onclick = null;
      download.onclick = null;
      modal.querySelectorAll("[data-pb-theme]").forEach((button) => { button.onclick = null; });
      status.remove();
      modal.classList.remove("is-open");
    };

    function showStatus(message) {
      status.textContent = message;
      status.hidden = !message;
    }

    function setDownload(disabled, label = "Tải ảnh kỷ niệm PNG") {
      download.disabled = disabled;
      download.textContent = label;
    }

    function isCurrent(token) {
      return token === renderToken && modal.classList.contains("is-open");
    }

    const Art = window.WeddingHallArt;
    async function loadCharacters() {
      return Promise.all([
        svgToImage(Art.characterSVG({ preset: "bride", skin: "#f7d5b9" }), session.signal),
        svgToImage(Art.characterSVG({ preset: "groom", skin: "#e7b992" }), session.signal),
        svgToImage(Art.characterSVG({ charType: userState.charType, side: userState.side, outfit: userState.outfit, skin: userState.skin, wave: true }), session.signal),
      ]);
    }
    const characters = loadCharacters().catch(() => null);

    function paintVip([brideImg, groomImg, userImg]) {
      const ctx = canvas.getContext("2d");
      const w = 1080;
      const h = 1350;
      canvas.width = w;
      canvas.height = h;
      const th = PB_THEMES.vip;

      const brideName = cfg?.couple?.bride?.name || "Hồng";
      const groomName = cfg?.couple?.groom?.name || "Hiệp";
      const dateStr = cfg?.couple?.dateDisplay || "17.01.2027";
      const venueParts = String(cfg?.onlineParty?.venueName || "Ninh Bình")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const cityStr = venueParts.length ? venueParts[venueParts.length - 1] : "Ninh Bình";
      const guestName = String(userState?.name || "Khách mời").trim() || "Khách mời";
      const relStr = String(relationText || "Khách quý").trim();
      const badgeStr = userState?.quizBadge ? ` · ${userState.quizBadge}` : "";
      const roleLine = `${relStr}${badgeStr}`;

      // 1. Nền sơn son đậm bên ngoài tấm vé
      const outerGrad = ctx.createLinearGradient(0, 0, w, h);
      outerGrad.addColorStop(0, "#6d0e13");
      outerGrad.addColorStop(0.5, "#42070b");
      outerGrad.addColorStop(1, "#260306");
      ctx.fillStyle = outerGrad;
      ctx.fillRect(0, 0, w, h);

      const halo = ctx.createRadialGradient(w / 2, 460, 40, w / 2, 520, 620);
      halo.addColorStop(0, "rgba(240, 207, 136, 0.22)");
      halo.addColorStop(1, "rgba(240, 207, 136, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Hoa văn chấm sao nhũ vàng nhẹ ở viền ngoài
      ctx.fillStyle = "rgba(246, 220, 162, 0.35)";
      const stars = [
        [30, 140, 3], [1050, 180, 3], [28, 620, 2.5], [1052, 690, 3],
        [32, 1120, 3], [1048, 1180, 2.5], [220, 24, 2.5], [860, 26, 3],
        [310, 1326, 2.5], [780, 1324, 3],
      ];
      stars.forEach(([sx, sy, sr]) => {
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Thân tấm vé VIP có lỗ bấm bán nguyệt hai bên
      const tx = 56;
      const ty = 52;
      const tw = w - tx * 2;
      const thgt = h - ty * 2;
      const notchY = 955;
      const nr = 28;

      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 12;
      traceTicketPath(ctx, tx, ty, tw, thgt, 34, notchY, nr);
      const cardGrad = ctx.createLinearGradient(tx, ty, tx + tw, ty + thgt);
      cardGrad.addColorStop(0, th.bg1);
      cardGrad.addColorStop(0.55, "#781116");
      cardGrad.addColorStop(1, th.bg2);
      ctx.fillStyle = cardGrad;
      ctx.fill();
      ctx.restore();

      const goldGrad = ctx.createLinearGradient(tx, ty, tx + tw, ty + thgt);
      goldGrad.addColorStop(0, "#fae4ad");
      goldGrad.addColorStop(0.35, "#cfa052");
      goldGrad.addColorStop(0.7, "#f7dfa4");
      goldGrad.addColorStop(1, "#c89643");

      traceTicketPath(ctx, tx, ty, tw, thgt, 34, notchY, nr);
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 5;
      ctx.stroke();

      // Khung viền chỉ vàng bên trong phần thân trên & phần cuống vé
      ctx.strokeStyle = "rgba(246, 220, 162, 0.48)";
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, tx + 20, ty + 20, tw - 40, notchY - ty - 42, 22);
      ctx.stroke();
      drawRoundedRect(ctx, tx + 20, notchY + 22, tw - 40, ty + thgt - notchY - 42, 22);
      ctx.stroke();

      // Hoa văn 4 góc phần thân trên
      drawCornerOrnament(ctx, tx + 32, ty + 32, 1, 1, "#f0cf88");
      drawCornerOrnament(ctx, tx + tw - 32, ty + 32, -1, 1, "#f0cf88");
      drawCornerOrnament(ctx, tx + 32, notchY - 34, 1, -1, "#f0cf88");
      drawCornerOrnament(ctx, tx + tw - 32, notchY - 34, -1, -1, "#f0cf88");

      // 3. Chữ Hỷ & dải trang trí đầu vé
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(240, 207, 136, 0.6)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(180, 126);
      ctx.lineTo(484, 126);
      ctx.moveTo(596, 126);
      ctx.lineTo(900, 126);
      ctx.stroke();

      ctx.fillStyle = "rgba(27, 5, 7, 0.45)";
      ctx.beginPath();
      ctx.arc(w / 2, 126, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = th.border;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#f9e3ad";
      ctx.font = "400 40px serif";
      ctx.fillText("囍", w / 2, 140);

      ctx.fillStyle = th.sub;
      ctx.font = "600 19px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("✦  VÉ CHECK-IN TIỆC CƯỚI ĐẶC BIỆT  ✦", w / 2, 194);

      // 4. Tiêu đề chính "TÔI ĐI ĂN CƯỚI HỒNG & HIỆP"
      ctx.save();
      ctx.shadowColor = "rgba(38, 4, 6, 0.55)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = "#f8dea2";
      const line1 = fitCanvasText(ctx, "TÔI ĐI ĂN CƯỚI", 620, "700", 44, 30, "'Be Vietnam Pro', sans-serif");
      ctx.fillText(line1, w / 2, 256);

      ctx.fillStyle = th.text;
      const coupleUpper = `${brideName} & ${groomName}`.toUpperCase();
      const line2 = fitCanvasText(ctx, coupleUpper, 660, "700", 72, 42, "'Noto Serif Display', Georgia, serif");
      ctx.fillText(line2, w / 2, 336);
      ctx.restore();

      // 5. Dòng ngày & địa điểm: "17.01.2027 · Ninh Bình"
      drawRoundedRect(ctx, w / 2 - 235, 362, 470, 48, 24);
      ctx.fillStyle = "rgba(32, 5, 8, 0.55)";
      ctx.fill();
      ctx.strokeStyle = "rgba(240, 207, 136, 0.72)";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = "#fae3ae";
      const dateLine = fitCanvasText(ctx, `✦  ${dateStr} · ${cityStr}  ✦`, 436, "600", 23, 17, "'Be Vietnam Pro', sans-serif");
      ctx.fillText(dateLine, w / 2, 394);

      // 6. Tem tròn xoay nghiêng "KHÁCH MỜI VIP"
      ctx.save();
      ctx.translate(888, 196);
      ctx.rotate(-0.24);
      ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "rgba(116, 14, 19, 0.94)";
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = "#f5d792";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "rgba(248, 224, 168, 0.85)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.textAlign = "center";
      ctx.fillStyle = "#f6dca2";
      ctx.font = "700 13px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("★ ★ ★", 0, -32);
      ctx.font = "700 16px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("KHÁCH MỜI", 0, -6);
      ctx.fillStyle = "#fff9e6";
      ctx.font = "800 32px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("VIP", 0, 28);
      ctx.fillStyle = "#f6dca2";
      ctx.font = "700 13px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("★ ★ ★", 0, 48);
      ctx.restore();

      // 7. Vùng sân khấu ảnh trung tâm (Cô dâu Hồng + Khách Selfie/Chibi + Chú rể Hiệp)
      const stageX = 104;
      const stageY = 436;
      const stageW = 872;
      const stageH = 486;

      drawRoundedRect(ctx, stageX, stageY, stageW, stageH, 28);
      const stageBg = ctx.createRadialGradient(w / 2, stageY + 130, 30, w / 2, stageY + 260, 480);
      stageBg.addColorStop(0, "rgba(255, 228, 174, 0.2)");
      stageBg.addColorStop(0.55, "rgba(88, 12, 16, 0.42)");
      stageBg.addColorStop(1, "rgba(31, 4, 7, 0.72)");
      ctx.fillStyle = stageBg;
      ctx.fill();
      ctx.strokeStyle = "rgba(240, 207, 136, 0.62)";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Vầng sáng nền dưới chân nhân vật
      ctx.save();
      const floorGlow = ctx.createRadialGradient(w / 2, 845, 20, w / 2, 845, 360);
      floorGlow.addColorStop(0, "rgba(245, 214, 146, 0.42)");
      floorGlow.addColorStop(1, "rgba(245, 214, 146, 0)");
      ctx.fillStyle = floorGlow;
      ctx.beginPath();
      ctx.ellipse(w / 2, 845, 360, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cô dâu Hồng bên trái & Chú rể Hiệp bên phải
      ctx.drawImage(brideImg, 132, 492, 230, 345);
      ctx.drawImage(groomImg, 718, 492, 230, 345);

      // Trung tâm: ảnh Selfie thật (bo góc/cover-crop) hoặc Chibi khách mời
      if (selfie) {
        const fx = 385;
        const fy = 472;
        const fw = 310;
        const fh = 368;
        const fr = 30;

        ctx.save();
        ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
        ctx.shadowBlur = 22;
        ctx.shadowOffsetY = 8;
        drawRoundedRect(ctx, fx, fy, fw, fh, fr);
        ctx.fillStyle = "#3a070b";
        ctx.fill();
        ctx.restore();

        ctx.save();
        drawRoundedRect(ctx, fx, fy, fw, fh, fr);
        ctx.clip();
        const scale = Math.max(fw / selfie.width, fh / selfie.height);
        const dw = selfie.width * scale;
        const dh = selfie.height * scale;
        ctx.drawImage(selfie, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh);
        ctx.restore();

        drawRoundedRect(ctx, fx, fy, fw, fh, fr);
        ctx.strokeStyle = goldGrad;
        ctx.lineWidth = 6;
        ctx.stroke();

        drawRoundedRect(ctx, fx + 7, fy + 7, fw - 14, fh - 14, fr - 5);
        ctx.strokeStyle = "rgba(255, 250, 240, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Nhãn nhỏ trên đỉnh khung selfie
        drawRoundedRect(ctx, w / 2 - 96, fy - 16, 192, 32, 16);
        ctx.fillStyle = "#f0cf88";
        ctx.fill();
        ctx.fillStyle = "#530a0e";
        ctx.font = "700 15px 'Be Vietnam Pro', sans-serif";
        ctx.fillText("★ VIP CHECK-IN ★", w / 2, fy + 5);
      } else {
        drawRoundedRect(ctx, 404, 466, 272, 378, 136);
        const spotGrad = ctx.createLinearGradient(540, 466, 540, 844);
        spotGrad.addColorStop(0, "rgba(246, 220, 162, 0.22)");
        spotGrad.addColorStop(1, "rgba(246, 220, 162, 0.04)");
        ctx.fillStyle = spotGrad;
        ctx.fill();
        ctx.strokeStyle = "rgba(240, 207, 136, 0.65)";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.drawImage(userImg, 418, 474, 244, 366);
      }

      // Nhãn tên nhỏ dưới 3 nhân vật
      function drawNamePill(cx, py, pw, ph, label, highlight) {
        drawRoundedRect(ctx, cx - pw / 2, py, pw, ph, ph / 2);
        ctx.fillStyle = highlight ? "#f0cf88" : "rgba(29, 5, 8, 0.78)";
        ctx.fill();
        ctx.strokeStyle = highlight ? "#fff5d8" : "rgba(240, 207, 136, 0.65)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = highlight ? "#4e090d" : "#fff7ea";
        const fitted = fitCanvasText(ctx, label, pw - 24, "700", 19, 14, "'Be Vietnam Pro', sans-serif");
        ctx.fillText(fitted, cx, py + ph / 2 + 7);
      }

      drawNamePill(247, 862, 196, 38, `Cô dâu ${brideName}`, false);
      drawNamePill(w / 2, 859, 236, 44, `★ ${guestName}`, true);
      drawNamePill(833, 862, 196, 38, `Chú rể ${groomName}`, false);

      // 8. Đường răng cưa xé vé nối giữa 2 lỗ bấm
      ctx.save();
      ctx.setLineDash([12, 12]);
      ctx.strokeStyle = "rgba(246, 220, 162, 0.75)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(tx + nr + 16, notchY);
      ctx.lineTo(tx + tw - nr - 16, notchY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#700f14";
      ctx.beginPath();
      ctx.arc(w / 2, notchY, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f5d792";
      ctx.font = "600 18px serif";
      ctx.fillText("✦", w / 2, notchY + 6);

      // 9. Cuống vé VIP màu kem ngà độ tương phản cao
      const stubX = 104;
      const stubY = 988;
      const stubW = 872;
      const stubH = 266;

      drawRoundedRect(ctx, stubX, stubY, stubW, stubH, 22);
      ctx.fillStyle = th.stub;
      ctx.fill();
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 3;
      ctx.stroke();

      drawRoundedRect(ctx, stubX + 10, stubY + 10, stubW - 20, stubH - 20, 15);
      ctx.strokeStyle = "rgba(155, 26, 30, 0.22)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#9b1a1e";
      ctx.font = "700 18px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("KHÁCH MỜI DANH DỰ  ·  ĐÃ CHECK-IN TIỆC CƯỚI", w / 2, stubY + 44);

      ctx.strokeStyle = "rgba(207, 160, 82, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(250, stubY + 60);
      ctx.lineTo(830, stubY + 60);
      ctx.stroke();

      // Tên khách mời (tự co chữ hoặc cắt "…" nếu quá dài)
      ctx.fillStyle = th.ink;
      const fittedGuest = fitCanvasText(ctx, guestName, 790, "700", 50, 26, "'Noto Serif Display', Georgia, serif");
      ctx.fillText(fittedGuest, w / 2, stubY + 122);

      // Vai vế nhân vật (+ danh hiệu quiz nếu có)
      ctx.fillStyle = "#8a1519";
      const fittedRole = fitCanvasText(ctx, roleLine, 780, "600", 24, 16, "'Be Vietnam Pro', sans-serif");
      ctx.fillText(fittedRole, w / 2, stubY + 166);

      // Đường chân cuống vé & mã check-in
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "rgba(155, 26, 30, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(stubX + 34, stubY + 196);
      ctx.lineTo(stubX + stubW - 34, stubY + 196);
      ctx.stroke();
      ctx.restore();

      const codeDate = dateStr.replace(/\D/g, "") || "17012027";
      ctx.textAlign = "left";
      ctx.fillStyle = "#7c5223";
      ctx.font = "600 18px 'Be Vietnam Pro', sans-serif";
      ctx.fillText(`🎟️ VÉ VIP · TIỆC CƯỚI ${coupleUpper}`, stubX + 38, stubY + 232);

      ctx.textAlign = "right";
      ctx.fillStyle = "#9b1a1e";
      ctx.font = "700 18px 'Be Vietnam Pro', sans-serif";
      ctx.fillText(`MÃ CHECK-IN: HH-${codeDate}`, stubX + stubW - 38, stubY + 232);
      ctx.textAlign = "center";
    }

    function paint([brideImg, groomImg, userImg]) {
      if (pbTheme === "vip") {
        paintVip([brideImg, groomImg, userImg]);
        return;
      }
      const ctx = canvas.getContext("2d");
      const w = 1080;
      const h = 810;
      canvas.width = w;
      canvas.height = h;
      const th = PB_THEMES[pbTheme] || PB_THEMES.crimson;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, th.bg1);
      grad.addColorStop(1, th.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = th.border;
      ctx.lineWidth = 6;
      ctx.strokeRect(36, 36, w - 72, h - 72);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(52, 52, w - 104, h - 104);

      const couple = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
      ctx.textAlign = "center";
      ctx.fillStyle = th.sub;
      ctx.font = "400 52px serif";
      ctx.fillText("囍", w / 2, 122);
      ctx.fillStyle = th.text;
      ctx.font = "400 54px 'Noto Serif Display', Georgia, serif";
      ctx.fillText(couple, w / 2, 192);
      ctx.fillStyle = th.sub;
      ctx.font = "500 22px 'Be Vietnam Pro', sans-serif";
      ctx.fillText(`Kỷ niệm ngày chung đôi · ${cfg.couple.dateDisplay}`, w / 2, 232);

      ctx.drawImage(brideImg, 185, 290, 230, 345);
      ctx.drawImage(groomImg, 405, 290, 230, 345);

      if (selfie) {
        // Vẽ ảnh selfie thật của khách trong khung tròn viền vàng sang trọng
        const cx = 775;
        const cy = 460;
        const r = 128;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        const scale = Math.max((r * 2) / selfie.width, (r * 2) / selfie.height);
        const dw = selfie.width * scale;
        const dh = selfie.height * scale;
        ctx.drawImage(selfie, cx - dw / 2, cy - dh / 2, dw, dh);
        ctx.restore();
        ctx.strokeStyle = th.border;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.drawImage(userImg, 645, 290, 230, 345);
      }

      ctx.fillStyle = pbTheme === "ivory" ? "rgba(124, 18, 23, 0.92)" : "rgba(27, 7, 9, 0.74)";
      ctx.fillRect(150, 670, 780, 64);
      ctx.fillStyle = "#fffaf4";
      ctx.font = "600 23px 'Be Vietnam Pro', sans-serif";
      const badgeStr = userState.quizBadge ? ` · ${userState.quizBadge}` : "";
      ctx.fillText(`${userState.name || "Khách mời"} (${relationText}${badgeStr})`, w / 2, 710);
    }

    async function draw() {
      const token = ++renderToken;
      setDownload(true, "Đang vẽ…");

      try {
        const [images, merged] = await Promise.all([characters, pendingSelfie]);
        if (!isCurrent(token)) return;
        pendingSelfie = undefined;
        if (!images) throw new Error("Character artwork unavailable");
        paint(images);
        setDownload(false);
        if (merged) window.showToast?.("Đã ghép ảnh của bạn vào khung kỷ niệm!");
      } catch {
        if (!isCurrent(token)) return;
        setDownload(true);
        showStatus("Không vẽ được ảnh kỷ niệm. Bạn hãy mở lại hộp chụp ảnh nhé.");
      }
    }

    modal.querySelectorAll("[data-pb-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.pbTheme === pbTheme);
      btn.onclick = () => {
        pbTheme = btn.dataset.pbTheme;
        modal.querySelectorAll("[data-pb-theme]").forEach((b) => b.classList.toggle("is-active", b.dataset.pbTheme === pbTheme));
        draw();
      };
    });

    clearBtn.hidden = true;
    fileIn.onchange = () => {
      const file = fileIn.files[0];
      if (!file) return;
      fileIn.value = "";
      selfieRead?.abort();
      selfieRead = new AbortController();
      const { signal } = selfieRead;
      showStatus("");
      clearBtn.hidden = false;
      pendingSelfie = resizeSelfie(file, signal).then((resized) => {
        if (!resized) return false;
        if (signal.aborted) {
          resized.width = resized.height = 0;
          return false;
        }
        releaseSelfie();
        selfie = resized;
        return true;
      }).catch(() => {
        if (!signal.aborted) {
          clearBtn.hidden = !selfie;
          showStatus("Không đọc được ảnh này, bạn hãy chọn ảnh JPG hoặc PNG nhé");
        }
        return false;
      });
      draw();
    };

    clearBtn.onclick = () => {
      selfieRead?.abort();
      pendingSelfie = undefined;
      releaseSelfie();
      clearBtn.hidden = true;
      showStatus("");
      draw();
    };

    download.onclick = () => {
      if (download.disabled) return;
      const token = renderToken;
      const theme = pbTheme;
      setDownload(true, "Đang tạo PNG…");

      function downloadFailed() {
        if (!isCurrent(token)) return;
        setDownload(false);
        showStatus("Không tạo được ảnh PNG. Bạn hãy thử tải lại nhé.");
      }

      try {
        canvas.toBlob((blob) => {
          if (!isCurrent(token)) return;
          if (!blob || !blob.size || blob.type !== "image/png") {
            downloadFailed();
            return;
          }

          try {
            const a = document.createElement("a");
            const url = URL.createObjectURL(blob);
            try {
              a.download = "anh-ky-niem-" + theme + ".png";
              a.href = url;
              a.click();
            } finally {
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            }
            setDownload(false);
            window.showToast?.("Đã bắt đầu tải ảnh kỷ niệm PNG!");
          } catch {
            downloadFailed();
          }
        }, "image/png");
      } catch {
        downloadFailed();
      }
    };

    bindModalClose(modal, closePhotoBooth);
    modal.classList.add("is-open");
    draw();
  }

  return { openQuizModal, openPhotoBooth, closePhotoBooth, closeQuizModal };
})();
