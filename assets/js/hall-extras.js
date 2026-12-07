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
      options: ["Gà luộc lá chanh", "Tôm sú hấp bia", "Nem rán Hà Nội", "Tất cả đều ngon!"],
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

  function openQuizModal(cfg, playerName, soundOn, onFinish) {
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
            <button type="button" class="btn btn-primary" id="quiz-claim-btn">Gắn danh hiệu &amp; Khoe vào bàn</button>
            <button type="button" class="btn btn-outline" id="quiz-retry-btn">Chơi lại</button>
          </div>
        </div>
      `;

      body.querySelector("#quiz-retry-btn").addEventListener("click", () => {
        qIdx = 0;
        score = 0;
        renderQuestion();
      });

      body.querySelector("#quiz-claim-btn").addEventListener("click", () => {
        onFinish?.({
          score,
          total: questions.length,
          badge: badge.title,
          shareText: `🎯 Mình vừa đạt ${score}/${questions.length} đố vui và nhận danh hiệu "${badge.title}"!`,
        });
        modal.classList.remove("is-open");
        window.showToast?.(`Đã gắn danh hiệu: ${badge.title}`);
      });
    }

    renderQuestion();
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
  let pbSelfieImg = null;

  function svgToImage(svgMarkup) {
    return new Promise((resolve) => {
      const wrapped = svgMarkup.includes("xmlns=")
        ? svgMarkup
        : svgMarkup.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
      const blob = new Blob([wrapped], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  function openPhotoBooth(cfg, userState, relationText) {
    const modal = document.getElementById("modal-photobooth");
    const canvas = document.getElementById("photobooth-canvas");
    if (!modal || !canvas) return;
    modal.classList.add("is-open");

    const Art = window.WeddingHallArt;

    async function draw() {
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

      const [brideImg, groomImg, userImg] = await Promise.all([
        svgToImage(Art.characterSVG({ charType: "nu", special: "bride", skin: "#f7d5b9" })),
        svgToImage(Art.characterSVG({ charType: "nam", special: "groom", skin: "#e7b992" })),
        svgToImage(Art.characterSVG({ charType: userState.charType, outfit: userState.outfit, skin: userState.skin, wave: true })),
      ]);

      if (brideImg) ctx.drawImage(brideImg, 185, 290, 230, 345);
      if (groomImg) ctx.drawImage(groomImg, 405, 290, 230, 345);

      if (pbSelfieImg) {
        // Vẽ ảnh selfie thật của khách trong khung tròn viền vàng sang trọng
        const cx = 775;
        const cy = 460;
        const r = 128;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        const scale = Math.max((r * 2) / pbSelfieImg.width, (r * 2) / pbSelfieImg.height);
        const dw = pbSelfieImg.width * scale;
        const dh = pbSelfieImg.height * scale;
        ctx.drawImage(pbSelfieImg, cx - dw / 2, cy - dh / 2, dw, dh);
        ctx.restore();
        ctx.strokeStyle = th.border;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (userImg) {
        ctx.drawImage(userImg, 645, 290, 230, 345);
      }

      ctx.fillStyle = pbTheme === "ivory" ? "rgba(124, 18, 23, 0.92)" : "rgba(27, 7, 9, 0.74)";
      ctx.fillRect(150, 670, 780, 64);
      ctx.fillStyle = "#fffaf4";
      ctx.font = "600 23px 'Be Vietnam Pro', sans-serif";
      const badgeStr = userState.quizBadge ? ` · ${userState.quizBadge}` : "";
      ctx.fillText(`${userState.name || "Khách mời"} (${relationText}${badgeStr})`, w / 2, 710);
    }

    // Bind theme buttons
    modal.querySelectorAll("[data-pb-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.pbTheme === pbTheme);
      btn.onclick = () => {
        pbTheme = btn.dataset.pbTheme;
        modal.querySelectorAll("[data-pb-theme]").forEach((b) => b.classList.toggle("is-active", b.dataset.pbTheme === pbTheme));
        draw();
      };
    });

    // Bind selfie upload (100% local FileReader)
    const fileIn = document.getElementById("pb-selfie-input");
    const clearBtn = document.getElementById("pb-clear-selfie");
    if (fileIn) {
      fileIn.onchange = () => {
        const file = fileIn.files && fileIn.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            pbSelfieImg = img;
            if (clearBtn) clearBtn.hidden = false;
            draw();
            window.showToast?.("Đã ghép ảnh của bạn vào khung kỷ niệm!");
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      };
    }
    if (clearBtn) {
      clearBtn.hidden = !pbSelfieImg;
      clearBtn.onclick = () => {
        pbSelfieImg = null;
        if (fileIn) fileIn.value = "";
        clearBtn.hidden = true;
        draw();
      };
    }

    document.getElementById("btn-photobooth-download").onclick = () => {
      const a = document.createElement("a");
      a.download = `anh-ky-niem-${pbTheme}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      window.showToast?.("Đã tải ảnh kỷ niệm PNG xuống máy!");
    };

    draw();
  }

  return { openQuizModal, openPhotoBooth };
})();
