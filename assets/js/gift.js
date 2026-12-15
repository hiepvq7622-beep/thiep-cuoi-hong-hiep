/**
 * Modal Mừng cưới VietQR động qua https://img.vietqr.io (0đ, không cần backend)
 */
window.WeddingGift = (function () {
  let cfg = null;
  let currentTarget = "groom";
  let onWishSubmit = null;

  const modal = document.getElementById("modal-gift");
  const amountInput = document.getElementById("gift-amount");
  const senderInput = document.getElementById("gift-sender");
  const wishInput = document.getElementById("gift-wish");
  let qrImg = document.getElementById("gift-qr-img");
  const bankNameEl = document.getElementById("gift-bank-name");
  const accountNameEl = document.getElementById("gift-account-name");
  const accountNoEl = document.getElementById("gift-account-no");
  const presetsWrap = document.getElementById("gift-presets");
  const tabsWrap = document.getElementById("gift-target-tabs");

  const amountError = document.createElement("div");
  amountError.id = "gift-amount-error";
  amountError.setAttribute("role", "status");
  amountError.className = "tool-error";

  const qrStatus = document.createElement("div");
  qrStatus.setAttribute("role", "status");

  const copyField = document.createElement("input");
  copyField.className = "input";
  copyField.readOnly = true;
  copyField.hidden = true;
  copyField.setAttribute("aria-label", "Số tài khoản để tự sao chép");

  function formatVNDShort(val) {
    if (val >= 1000000) return `${val / 1000000} triệu`;
    return `${val / 1000}k`;
  }

  function updateQR() {
    if (!cfg) return;
    const bank = cfg[currentTarget];
    const rawAmount = amountInput.value.trim();
    // Dấu chấm hoặc phẩy chỉ hợp lệ khi phân tách từng nhóm ba chữ số.
    const amountPattern = /^(?:\d+|\d{1,3}(?:\.\d{3})+|\d{1,3}(?:,\d{3})+)$/;
    const amount = Number(rawAmount.replace(/[.,]/g, ""));
    const invalid = rawAmount !== "" && (!amountPattern.test(rawAmount) || !Number.isSafeInteger(amount) || amount <= 0);
    amountError.textContent = invalid ? "Nhập số tiền nguyên dương, ví dụ 500.000." : "";
    amountInput.setAttribute("aria-invalid", String(invalid));
    const sender = (senderInput.value || "").trim();
    const addInfo = sender ? `${bank.defaultNote} - ${sender}` : bank.defaultNote;

    const params = new URLSearchParams({
      accountName: bank.accountName,
      addInfo,
    });
    if (amount > 0) params.set("amount", String(amount));

    bankNameEl.textContent = bank.bankName;
    accountNameEl.textContent = bank.accountName;
    accountNoEl.textContent = bank.accountNo;
    if (copyField.value !== String(bank.accountNo)) copyField.hidden = true;

    tabsWrap.querySelectorAll("[data-gift-target]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.giftTarget === currentTarget);
    });

    // Mỗi yêu cầu có ảnh riêng để sự kiện tải cũ không ghi đè trạng thái mới.
    // Bắt buộc loading="eager" vì ảnh hidden=true + loading="lazy" sẽ bị trình duyệt trì hoãn tải vĩnh viễn.
    const image = qrImg.cloneNode(false);
    image.loading = "eager";
    image.removeAttribute("loading");
    image.removeAttribute("src");
    image.hidden = true;
    qrImg.replaceWith(image);
    qrImg = image;
    qrStatus.classList.remove("tool-error");
    qrStatus.textContent = invalid ? "" : "Đang tải mã QR…";
    if (invalid) return;

    image.onload = () => {
      if (qrImg !== image) return;
      image.hidden = false;
      qrStatus.textContent = "";
    };
    image.onerror = () => {
      if (qrImg !== image) return;
      qrStatus.classList.add("tool-error");
      qrStatus.textContent = "Không tải được mã VietQR. Bạn có thể tự chuyển theo thông tin tài khoản bên dưới.";
    };
    image.src = `https://img.vietqr.io/image/${bank.bankId}-${bank.accountNo}-compact2.png?${params.toString()}`;
  }

  function open(target, defaultGuest) {
    currentTarget = target === "bride" ? "bride" : "groom";
    if (defaultGuest && !senderInput.value) {
      senderInput.value = defaultGuest;
    }
    updateQR();
    modal.classList.add("is-open");
  }

  function init(giftConfig, wishCallback) {
    cfg = giftConfig;
    onWishSubmit = wishCallback;
    amountInput.type = "text";
    amountInput.inputMode = "decimal";
    amountInput.removeAttribute("min");
    amountInput.removeAttribute("step");
    amountInput.setAttribute("aria-describedby", amountError.id);
    amountInput.after(amountError);
    qrImg.after(qrStatus);
    const copyButton = document.getElementById("btn-copy-stk");
    copyButton.parentElement.after(copyField);

    // Render nút mệnh giá gợi ý
    presetsWrap.innerHTML = "";
    (cfg.presets || [200000, 500000, 1000000, 2000000]).forEach((amt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = formatVNDShort(amt);
      btn.addEventListener("click", () => {
        amountInput.value = String(amt);
        presetsWrap.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        updateQR();
      });
      presetsWrap.appendChild(btn);
    });

    tabsWrap.querySelectorAll("[data-gift-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTarget = btn.dataset.giftTarget;
        updateQR();
      });
    });

    amountInput.addEventListener("input", () => {
      presetsWrap.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("is-active"));
      updateQR();
    });
    senderInput.addEventListener("input", updateQR);

    copyButton.addEventListener("click", async () => {
      const target = currentTarget;
      const stk = String(cfg[target].accountNo);
      let copied = false;
      try {
        await navigator.clipboard.writeText(stk);
        copied = true;
      } catch {
        if (currentTarget !== target || !modal.classList.contains("is-open")) return;
        const field = document.createElement("textarea");
        field.value = stk;
        field.readOnly = true;
        field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none;";
        modal.appendChild(field);
        field.focus();
        field.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        } finally {
          field.remove();
        }
      }
      if (copied) {
        copyField.hidden = true;
        window.showToast?.(`Đã sao chép STK: ${stk}`);
      } else {
        copyField.value = stk;
        copyField.hidden = false;
        copyField.focus();
        copyField.select();
        window.showToast?.("Hãy sao chép số tài khoản trong ô đã chọn.");
      }
    });

    const confirmButton = document.getElementById("btn-gift-confirm");
    confirmButton.addEventListener("click", async () => {
      if (confirmButton.disabled) return;
      const sender = senderInput.value;
      const wish = wishInput.value;
      const target = currentTarget;
      const name = sender.trim() || "Khách mời";
      const msg = wish.trim() || "Chúc cô dâu và chú rể trăm năm hạnh phúc!";
      const relation = target === "groom" ? "Gửi mừng chú rể" : "Gửi mừng cô dâu";

      confirmButton.disabled = true;
      try {
        const saved = await onWishSubmit?.({ name, relation, message: msg, hasGift: true });
        if (saved && currentTarget === target && senderInput.value === sender && wishInput.value === wish) {
          wishInput.value = "";
          modal.classList.remove("is-open");
        }
      } finally {
        confirmButton.disabled = false;
      }
    });
  }

  return { init, open };
})();
