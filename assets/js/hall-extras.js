/**
 * Tiện ích nâng cao cho Tiệc Cưới Online:
 * - Đố vui 5 câu "Hiểu Cô dâu & Chú rể" + phong danh hiệu VIP hài hước
 * - Photo Booth nâng cấp: 3 khung ảnh + ghép ảnh Selfie thật từ máy khách (100% client-side)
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
     PHOTO BOOTH NÂNG CẤP (3 KHUNG ẢNH + GHÉP SELFIE THẬT)
     ========================================================= */
  const PB_THEMES = {
    crimson: { bg1: "#9b1a1e", bg2: "#5c0d11", border: "#ecca84", text: "#fffaf4", sub: "#f3d79d" },
    royal: { bg1: "#231426", bg2: "#4d1a2d", border: "#f5d78e", text: "#fff8eb", sub: "#f5d78e" },
    ivory: { bg1: "#faf2e7", bg2: "#efe0cc", border: "#b8893e", text: "#7c1217", sub: "#8a6225" },
  };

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
        svgToImage(Art.characterSVG({ charType: "nu", special: "bride", skin: "#f7d5b9" }), session.signal),
        svgToImage(Art.characterSVG({ charType: "nam", special: "groom", skin: "#e7b992" }), session.signal),
        svgToImage(Art.characterSVG({ charType: userState.charType, outfit: userState.outfit, skin: userState.skin, wave: true }), session.signal),
      ]);
    }
    const characters = loadCharacters().catch(() => null);

    function paint([brideImg, groomImg, userImg]) {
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
