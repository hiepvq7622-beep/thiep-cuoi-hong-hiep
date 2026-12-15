/**
 * Tạo Ảnh Báo Hỷ trên <canvas> (4:5, 9:16, 1:1) kèm mã QR dẫn về trang thiệp
 */
window.WeddingShareCard = (function () {
  const SIZES = {
    post: { w: 1080, h: 1350 },
    story: { w: 1080, h: 1920 },
    square: { w: 1080, h: 1080 },
  };

  let state = {
    format: "post",
    theme: "lacquer",
    caption: "Trân trọng báo tin vui",
  };
  let cfg = null;
  let heroImage = null;
  let photoLoading = true;

  const modal = document.getElementById("modal-share");
  const canvas = document.getElementById("share-canvas");
  const ctx = canvas.getContext("2d");

  const downloadButton = document.getElementById("btn-download-card");
  const openButton = document.createElement("button");
  const status = document.createElement("div");
  const preview = document.createElement("div");
  const previewImage = document.createElement("img");

  function publicInviteUrl() {
    const url = new URL(window.location.href);
    url.searchParams.delete("guest");
    url.hash = "";
    return url.href;
  }

  function drawQR(url, x, y, size, fg, bg) {
    const qr = window.qrcode(0, "M");
    qr.addData(url);
    qr.make();
    const count = qr.getModuleCount();
    const cell = Math.floor(size / count);
    if (cell < 1) throw new Error("QR matrix is too large");
    const offset = Math.floor((size - cell * count) / 2);
    x += offset;
    y += offset;
    const quietZone = cell * 4;
    const area = (count + 8) * cell;
    ctx.fillStyle = bg;
    ctx.fillRect(x - quietZone, y - quietZone, area, area);

    ctx.fillStyle = fg;
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
        }
      }
    }
  }

  function render() {
    if (!cfg) return;
    preview.hidden = true;
    previewImage.removeAttribute("src");
    const notices = [];
    const { w, h } = SIZES[state.format];
    canvas.width = w;
    canvas.height = h;

    const coupleNames = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const isLacquer = state.theme === "lacquer";
    const isPhoto = state.theme === "photo";

    // 1. Background
    if (isPhoto && heroImage) {
      const scale = Math.max(w / heroImage.width, h / heroImage.height);
      const dw = heroImage.width * scale;
      const dh = heroImage.height * scale;
      ctx.drawImage(heroImage, (w - dw) / 2, (h - dh) / 2, dw, dh);
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "rgba(24,14,12,0.35)");
      grad.addColorStop(0.55, "rgba(24,14,12,0.38)");
      grad.addColorStop(1, "rgba(24,14,12,0.88)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (isLacquer) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#A91F24");
      grad.addColorStop(1, "#741115");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = isPhoto ? "#281914" : "#FAF6F0";
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Decorative frame
    const fgPrimary = isLacquer || isPhoto ? "#FFF8EF" : "#9B1A1E";
    const fgMuted = isLacquer || isPhoto ? "rgba(255,245,232,0.8)" : "#665851";
    const gold = isLacquer || isPhoto ? "#E8C684" : "#B69054";

    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    // 3. Double Happiness & Kicker
    ctx.textAlign = "center";
    ctx.fillStyle = gold;
    ctx.font = "400 54px serif";
    ctx.fillText("囍", w / 2, 150);

    ctx.font = "600 26px 'Be Vietnam Pro', sans-serif";
    ctx.fillStyle = fgMuted;
    ctx.fillText(state.caption.toUpperCase(), w / 2, 220);

    // 4. Couple Names
    ctx.fillStyle = fgPrimary;
    ctx.font = "400 88px 'Noto Serif Display', 'Lora', Georgia, serif";
    ctx.fillText(coupleNames, w / 2, h * 0.43);

    // 5. Date & Lunar Date
    ctx.fillStyle = gold;
    ctx.font = "600 42px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(`${cfg.couple.weekday}, ${cfg.couple.dateDisplay}`, w / 2, h * 0.52);

    ctx.fillStyle = fgMuted;
    ctx.font = "400 26px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(cfg.couple.lunarDate, w / 2, h * 0.565);

    // 6. QR Code
    const qrSize = 210;
    const qrX = (w - qrSize) / 2;
    const qrY = h - 360;
    let qrFailed = false;
    try {
      drawQR(publicInviteUrl(), qrX, qrY, qrSize, "#231A16", "#FFFFFF");
    } catch {
      qrFailed = true;
      notices.push("Không tạo được mã QR. Hãy tải lại trang để thử lại.");
    }
    if (!qrFailed) {
      ctx.fillStyle = fgMuted;
      ctx.font = "500 24px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("Quét mã QR để xem thiệp cưới online", w / 2, h - 98);
    }

    const waitingForPhoto = isPhoto && photoLoading;
    if (isPhoto && !heroImage) {
      notices.push(waitingForPhoto ? "Đang tải ảnh cưới…" : "Không tải được ảnh cưới. Đang dùng nền tối dự phòng.");
    }
    status.textContent = notices.join(" ");
    downloadButton.disabled = openButton.disabled = qrFailed || waitingForPhoto;
  }

  function bindGroup(groupId, attr, key) {
    const group = document.getElementById(groupId);
    group.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state[key] = btn.dataset[attr];
        group.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        render();
      });
    });
  }

  function init(weddingConfig) {
    cfg = weddingConfig;

    status.className = "tool-error";
    status.setAttribute("role", "status");
    canvas.parentElement.after(status);

    openButton.type = "button";
    openButton.className = "btn btn-outline";
    openButton.textContent = "Mở ảnh để lưu";
    downloadButton.parentElement.appendChild(openButton);

    const saveHint = document.createElement("p");
    saveHint.textContent = "Chạm và giữ ảnh bên dưới để mở tùy chọn lưu ảnh.";
    previewImage.alt = "Ảnh báo hỷ";
    preview.hidden = true;
    preview.append(saveHint, previewImage);
    downloadButton.parentElement.after(preview);

    // Tải ảnh nền với CORS để canvas vẫn xuất được PNG.
    const img = new Image();
    const finishPhoto = (image) => {
      clearTimeout(photoTimer);
      img.onload = img.onerror = null;
      photoLoading = false;
      heroImage = image;
      if (state.theme === "photo" && modal.classList.contains("is-open")) render();
    };
    const photoTimer = setTimeout(() => finishPhoto(null), 8000);
    img.crossOrigin = "anonymous";
    img.onload = () => finishPhoto(img);
    img.onerror = () => finishPhoto(null);
    img.src = cfg.couple.heroPhoto;

    bindGroup("sc-format-group", "format", "format");
    bindGroup("sc-theme-group", "theme", "theme");
    bindGroup("sc-caption-group", "caption", "caption");

    const coupleNames = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
    const ensureCanvasFonts = () => {
      if (!document.fonts?.load) return;
      Promise.all([
        document.fonts.load("400 88px 'Noto Serif Display'", coupleNames),
        document.fonts.load("600 42px 'Be Vietnam Pro'", coupleNames),
      ])
        .then(() => {
          if (modal.classList.contains("is-open")) render();
        })
        .catch(() => {});
    };
    ensureCanvasFonts();

    document.getElementById("btn-share-card").addEventListener("click", () => {
      modal.classList.add("is-open");
      render();
      ensureCanvasFonts();
    });

    const exportError = "Không mở được tệp PNG. Hãy thử chọn mẫu Sơn son hoặc Ngà.";
    downloadButton.addEventListener("click", () => {
      if (downloadButton.disabled) return;
      try {
        const a = document.createElement("a");
        a.download = `anh-bao-hy-${state.format}.png`;
        a.href = canvas.toDataURL("image/png");
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.showToast?.("Đã mở hoặc bắt đầu tải tệp ảnh PNG");
      } catch {
        window.showToast?.(exportError);
      }
    });

    openButton.addEventListener("click", () => {
      if (openButton.disabled) return;
      try {
        previewImage.src = canvas.toDataURL("image/png");
        preview.hidden = false;
        preview.scrollIntoView({ block: "nearest" });
      } catch {
        window.showToast?.(exportError);
      }
    });

    document.getElementById("btn-copy-caption").addEventListener("click", async () => {
      const coupleNames = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
      const text = `${state.caption}! ${coupleNames} — ${cfg.couple.weekday}, ${cfg.couple.dateDisplay}. Xem thiệp mời tại: ${publicInviteUrl()}`;
      try {
        await navigator.clipboard.writeText(text);
        window.showToast?.("Đã sao chép chú thích đăng Facebook");
      } catch {
        window.showToast?.("Không thể sao chép tự động, vui lòng thử lại");
      }
    });
  }

  return { init, render };
})();
