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
  const qrImg = document.getElementById("gift-qr-img");
  const bankNameEl = document.getElementById("gift-bank-name");
  const accountNameEl = document.getElementById("gift-account-name");
  const accountNoEl = document.getElementById("gift-account-no");
  const presetsWrap = document.getElementById("gift-presets");
  const tabsWrap = document.getElementById("gift-target-tabs");

  function formatVNDShort(val) {
    if (val >= 1000000) return `${val / 1000000} triệu`;
    return `${val / 1000}k`;
  }

  function updateQR() {
    if (!cfg) return;
    const bank = cfg[currentTarget];
    const amount = Number(amountInput.value) || 0;
    const sender = (senderInput.value || "").trim();
    const addInfo = sender ? `${bank.defaultNote} - ${sender}` : bank.defaultNote;

    const params = new URLSearchParams({
      accountName: bank.accountName,
      addInfo,
    });
    if (amount > 0) params.set("amount", String(amount));

    qrImg.src = `https://img.vietqr.io/image/${bank.bankId}-${bank.accountNo}-compact2.png?${params.toString()}`;
    bankNameEl.textContent = bank.bankName;
    accountNameEl.textContent = bank.accountName;
    accountNoEl.textContent = bank.accountNo;

    tabsWrap.querySelectorAll("[data-gift-target]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.giftTarget === currentTarget);
    });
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

    document.getElementById("btn-copy-stk").addEventListener("click", async () => {
      const stk = cfg[currentTarget].accountNo;
      try {
        await navigator.clipboard.writeText(stk);
        window.showToast?.(`Đã sao chép STK: ${stk}`);
      } catch {
        window.showToast?.(`Số tài khoản: ${stk}`);
      }
    });

    document.getElementById("btn-gift-confirm").addEventListener("click", () => {
      const name = senderInput.value.trim() || "Khách mời";
      const msg = wishInput.value.trim() || "Chúc cô dâu và chú rể trăm năm hạnh phúc!";
      const relation = currentTarget === "groom" ? "Gửi mừng chú rể" : "Gửi mừng cô dâu";

      if (typeof onWishSubmit === "function") {
        onWishSubmit({ name, relation, message: msg, hasGift: true });
      }
      wishInput.value = "";
      modal.classList.remove("is-open");
      window.showToast?.("Cảm ơn tấm lòng và lời chúc của bạn!");
    });
  }

  return { init, open };
})();
