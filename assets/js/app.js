/**
 * Điều phối chính của Thiệp Cưới Online
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const coupleNames = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
  const params = new URLSearchParams(window.location.search);
  const guestName = (params.get("guest") || "").trim() || cfg.meta.defaultGuestName;

  // Toast helper
  let toastTimer = null;
  window.showToast = function (msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 3200);
  };

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. Meta & Hero & Splash
  document.title = cfg.meta.title;
  document.getElementById("splash-badge").textContent = cfg.meta.badgeText;
  document.getElementById("splash-guest").textContent = `Thiệp mời gửi tới ${guestName}`;
  document.getElementById("splash-names").textContent = coupleNames;
  document.getElementById("splash-date").textContent = cfg.couple.dateDisplay;

  document.getElementById("brand-monogram").innerHTML = `
    <span>${escapeHTML(cfg.meta.monogramLeft)}</span>
    <span class="brand-xi">囍</span>
    <span>${escapeHTML(cfg.meta.monogramRight)}</span>
  `;

  document.getElementById("hero-bg").src = cfg.couple.heroPhoto;
  document.getElementById("hero-badge").textContent = cfg.meta.badgeText;
  document.getElementById("hero-title").innerHTML = `${escapeHTML(cfg.couple.bride.name)} <em>và</em> ${escapeHTML(cfg.couple.groom.name)}`;
  document.getElementById("hero-date").textContent = `${cfg.couple.weekday}, ${cfg.couple.dateDisplay} · ${cfg.couple.lunarDate}`;

  document.getElementById("invite-guest").textContent = guestName;
  document.getElementById("invite-message").textContent = cfg.couple.invitationMessage;
  document.getElementById("schedule-date-sub").textContent = `${cfg.couple.weekday}, ${cfg.couple.dateDisplay} (${cfg.couple.lunarDate})`;
  document.getElementById("footer-title").textContent = `Hẹn gặp bạn ngày ${cfg.couple.dateDisplay} · ${coupleNames}`;

  // Pre-fill tên khách vào form RSVP & Lưu bút nếu URL có ?guest=
  if (params.get("guest")) {
    document.getElementById("rsvp-name").value = guestName;
    document.getElementById("wish-name").value = guestName;
  }

  // Online Party promo toggle
  if (cfg.onlineParty?.enabled) {
    const descEl = document.getElementById("party-promo-desc");
    if (descEl) descEl.textContent = cfg.onlineParty.description;
  } else {
    document.querySelectorAll("[data-open-party], #party-promo-box").forEach((el) => el.remove());
  }

  // 2. Parents & Couple cards
  const { bride, groom } = cfg.couple;
  document.getElementById("parents-grid").innerHTML = `
    <div class="parent-box">
      <h3>${escapeHTML(bride.parentsTitle)}</h3>
      <p>${escapeHTML(bride.father)}</p>
      <p>${escapeHTML(bride.mother)}</p>
      <p class="parent-addr">${escapeHTML(bride.address)}</p>
    </div>
    <div class="parents-xi" aria-hidden="true">囍</div>
    <div class="parent-box">
      <h3>${escapeHTML(groom.parentsTitle)}</h3>
      <p>${escapeHTML(groom.father)}</p>
      <p>${escapeHTML(groom.mother)}</p>
      <p class="parent-addr">${escapeHTML(groom.address)}</p>
    </div>
  `;

  document.getElementById("couple-grid").innerHTML = [bride, groom]
    .map(
      (p) => `
      <article class="person-card">
        <img class="person-photo" src="${escapeHTML(p.photo)}" alt="${escapeHTML(p.fullName)}" loading="lazy" />
        <div class="person-body">
          <div class="person-role">${escapeHTML(p.role)}</div>
          <h3 class="person-name">${escapeHTML(p.fullName || p.name)}</h3>
          <p class="person-bio">${escapeHTML(p.bio)}</p>
        </div>
      </article>
    `
    )
    .join("");

  // 3. Story Timeline
  document.getElementById("story-timeline").innerHTML = cfg.story
    .map(
      (s) => `
      <article class="story-item">
        <div class="story-media">
          <img src="${escapeHTML(s.photo)}" alt="${escapeHTML(s.title)}" loading="lazy" />
        </div>
        <div class="story-copy">
          <div class="story-year">${escapeHTML(s.year)}</div>
          <h3 class="story-title">${escapeHTML(s.title)}</h3>
          <p class="story-text">${escapeHTML(s.text)}</p>
        </div>
      </article>
    `
    )
    .join("");

  // 4. Events Schedule
  const eventsGrid = document.getElementById("events-grid");
  eventsGrid.innerHTML = cfg.events
    .map(
      (ev) => `
      <article class="event-card">
        <div>
          <div class="event-top">
            <div class="event-time">${escapeHTML(ev.time)}</div>
          </div>
          <h3 class="event-title">${escapeHTML(ev.title)}</h3>
          <p class="event-venue">${escapeHTML(ev.venue)}</p>
          <p class="event-address">${escapeHTML(ev.address)}</p>
        </div>
        <div class="event-actions">
          <a class="btn btn-outline" href="${escapeHTML(ev.mapUrl)}" target="_blank" rel="noopener">Chỉ đường</a>
          <button type="button" class="btn btn-primary" data-cal-event="${escapeHTML(ev.id)}">Thêm vào lịch</button>
        </div>
      </article>
    `
    )
    .join("");

  eventsGrid.querySelectorAll("[data-cal-event]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ev = cfg.events.find((e) => e.id === btn.dataset.calEvent);
      if (ev) window.WeddingCalendar.openModal(ev, cfg.events, coupleNames);
    });
  });

  // 5. Album & Lightbox
  const albumGrid = document.getElementById("album-grid");
  albumGrid.innerHTML = cfg.album
    .map(
      (item, idx) => `
      <button type="button" class="album-item" data-album-idx="${idx}" aria-label="Xem ảnh ${idx + 1}">
        <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.caption || `Ảnh ${idx + 1}`)}" loading="lazy" />
      </button>
    `
    )
    .join("");

  window.WeddingLightbox.init(cfg.album);
  albumGrid.querySelectorAll("[data-album-idx]").forEach((btn) => {
    btn.addEventListener("click", () => window.WeddingLightbox.open(Number(btn.dataset.albumIdx)));
  });

  // 6. Background Music (Chuẩn iPhone/Android đồng bộ, âm lượng to rõ, 0 quảng cáo khi có file MP3)
  const isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  let mainAudio = null;
  let partyAudio = null;
  let hasLocalMain = false;
  let hasLocalParty = false;
  let ytPlayer = null;
  let ytReady = false;
  let ytPendingVideo = null;
  let usingYouTube = false;
  let isPlaying = false;
  let inPartyMusic = false;
  let wasPlayingBeforeParty = true;
  const musicBtn = document.getElementById("btn-music");

  function setMusicState(playing) {
    isPlaying = playing;
    musicBtn.classList.toggle("is-playing", playing);
  }

  function createHtmlAudio(src, vol) {
    const a = new Audio();
    a.src = src;
    a.loop = true;
    a.preload = "auto";
    a.volume = vol;
    a.setAttribute("playsinline", "");
    return a;
  }

  // Kiểm tra sẵn file MP3 nội bộ ngay khi tải trang để lúc khách chạm mở thiệp gọi .play() ĐỒNG BỘ (bắt buộc cho iPhone!)
  if (cfg.music?.enabled) {
    if (cfg.music.fallbackUrl) {
      mainAudio = createHtmlAudio(cfg.music.fallbackUrl, 0.92);
    }
    if (cfg.music.url) {
      fetch(cfg.music.url, { method: "HEAD" })
        .then((res) => {
          if (res.ok) {
            hasLocalMain = true;
            mainAudio = createHtmlAudio(cfg.music.url, 0.92);
          }
        })
        .catch(() => {});
    }
    if (cfg.music.partyUrl) {
      fetch(cfg.music.partyUrl, { method: "HEAD" })
        .then((res) => {
          if (res.ok) {
            hasLocalParty = true;
            partyAudio = createHtmlAudio(cfg.music.partyUrl, 1.0);
          }
        })
        .catch(() => {});
    }
  }

  function playYouTubeVideo(videoId, { startSeconds = 0, title = "", volume = 95 } = {}) {
    if (!videoId) return;
    usingYouTube = true;

    if (ytPlayer) {
      if (ytReady) {
        ytPlayer.setVolume(volume);
        ytPlayer.loadVideoById({ videoId, startSeconds });
        setMusicState(true);
        if (title) window.showToast(title);
      } else {
        ytPendingVideo = { id: videoId, startSeconds, title, volume };
      }
      return;
    }

    ytPendingVideo = { id: videoId, startSeconds, title, volume };

    let holder = document.getElementById("yt-bg-player");
    if (!holder) {
      holder = document.createElement("div");
      holder.id = "yt-bg-player";
      holder.style.cssText = "position:fixed;width:1px;height:1px;left:-9999px;top:-9999px;opacity:0;pointer-events:none;";
      document.body.appendChild(holder);
    }

    const createPlayer = () => {
      const target = ytPendingVideo || { id: videoId, startSeconds, title, volume };
      ytPlayer = new window.YT.Player("yt-bg-player", {
        height: "1",
        width: "1",
        videoId: target.id,
        playerVars: {
          autoplay: 1,
          controls: 0,
          start: target.startSeconds || 0,
          loop: 1,
          playlist: target.id,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            ytReady = true;
            const cur = ytPendingVideo || target;
            ytPendingVideo = null;
            e.target.setVolume(cur.volume || 95);
            if (cur.id !== target.id) {
              e.target.loadVideoById({ videoId: cur.id, startSeconds: cur.startSeconds || 0 });
            } else {
              e.target.playVideo();
            }
            setMusicState(true);
            if (cur.title) window.showToast(cur.title);
          },
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) setMusicState(true);
            if (e.data === window.YT.PlayerState.PAUSED) setMusicState(false);
            if (e.data === window.YT.PlayerState.ENDED) e.target.playVideo();
          },
          onError: () => {
            if (!inPartyMusic && mainAudio) {
              usingYouTube = false;
              mainAudio.play().then(() => setMusicState(true)).catch(() => setMusicState(false));
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = createPlayer;
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
    }
  }

  function startMusic() {
    if (!cfg.music?.enabled) return;
    inPartyMusic = false;
    if (partyAudio) {
      partyAudio.pause();
      partyAudio.currentTime = 0;
    }

    // Ưu tiên 1: File MP3 nội bộ -> phát ĐỒNG BỘ 100% mượt trên cả iPhone & Android, 0 quảng cáo!
    if (hasLocalMain && mainAudio) {
      usingYouTube = false;
      if (ytPlayer && ytReady) ytPlayer.pauseVideo();
      mainAudio.volume = 0.92;
      mainAudio
        .play()
        .then(() => {
          setMusicState(true);
          window.showToast(`Đang phát nhạc nền: "${cfg.music.title}"`);
        })
        .catch(() => setMusicState(false));
      return;
    }

    // Trên iPhone khi chưa có file MP3 nội bộ: phát đồng bộ <audio> chuẩn vì iOS chặn YouTube iframe ẩn
    if (isIOS && mainAudio) {
      usingYouTube = false;
      mainAudio.volume = 0.92;
      mainAudio
        .play()
        .then(() => {
          setMusicState(true);
          window.showToast(`Đang phát nhạc nền (chép file MP3 vào assets/audio để phát đúng bài trên iPhone)`);
        })
        .catch(() => setMusicState(false));
      return;
    }

    // Android / PC khi chưa có MP3 nội bộ: phát YouTube âm lượng 95%
    if (cfg.music.youtubeId) {
      playYouTubeVideo(cfg.music.youtubeId, {
        startSeconds: 0,
        title: `Đang phát nhạc nền: "${cfg.music.title}"`,
        volume: 95,
      });
    } else if (mainAudio) {
      mainAudio.volume = 0.92;
      mainAudio.play().then(() => setMusicState(true)).catch(() => setMusicState(false));
    }
  }

  function startPartyMusic() {
    if (!cfg.music?.enabled) return;
    wasPlayingBeforeParty = isPlaying;
    inPartyMusic = true;
    if (mainAudio) mainAudio.pause();

    const partyTitle = `🔥 Nhạc quẩy: "${cfg.music.partyTitle || "Lên Nóc Nhà"}"`;

    // Ưu tiên 1: File MP3 len-noc-nha.mp3 nội bộ -> 0 quảng cáo, chạy mượt trên 100% iPhone & Android!
    if (hasLocalParty && partyAudio) {
      if (ytPlayer && ytReady) ytPlayer.pauseVideo();
      partyAudio.volume = 1.0;
      partyAudio.currentTime = 0;
      partyAudio
        .play()
        .then(() => {
          setMusicState(true);
          window.showToast(partyTitle);
        })
        .catch(() => setMusicState(false));
      return;
    }

    // Nếu chưa có file MP3 trên Android/PC -> phát YouTube âm lượng 100%
    if (!isIOS && cfg.music.partyYoutubeId) {
      playYouTubeVideo(cfg.music.partyYoutubeId, {
        startSeconds: cfg.music.partyStartSeconds || 0,
        title: partyTitle,
        volume: 100,
      });
    } else {
      // iPhone chưa có file len-noc-nha.mp3: giữ tiếng sôi động bằng hiệu ứng nhạc ăn mừng
      window.WeddingHallFun?.playSound("fanfare", true);
      window.showToast("🕺 Đang quẩy! (Chép file len-noc-nha.mp3 để phát nhạc quẩy 0 quảng cáo trên iPhone)");
    }
  }

  function stopPartyMusic() {
    if (!inPartyMusic) return;
    inPartyMusic = false;
    if (partyAudio) {
      partyAudio.pause();
      partyAudio.currentTime = 0;
    }
    if (wasPlayingBeforeParty) {
      startMusic();
    } else {
      if (ytPlayer && ytReady) ytPlayer.pauseVideo();
      if (mainAudio) mainAudio.pause();
      setMusicState(false);
    }
  }

  window.WeddingMusic = {
    startPartyMode: startPartyMusic,
    stopPartyMode: stopPartyMusic,
  };

  if (!cfg.music?.enabled) {
    musicBtn.style.display = "none";
  } else {
    musicBtn.addEventListener("click", () => {
      if (isPlaying) {
        if (usingYouTube && ytPlayer && ytReady) ytPlayer.pauseVideo();
        if (mainAudio) mainAudio.pause();
        if (partyAudio) partyAudio.pause();
        setMusicState(false);
        window.showToast("Đã tắt nhạc nền");
      } else {
        startMusic();
      }
    });
  }

  const splash = document.getElementById("envelope-splash");
  function openEnvelope() {
    if (splash.classList.contains("is-opening")) return;
    splash.classList.add("is-opening");
    startMusic();
    setTimeout(() => {
      splash.classList.add("is-opened");
      document.body.classList.remove("no-scroll");
    }, 680);
  }
  splash.addEventListener("click", openEnvelope);
  splash.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  // 7. Generic Modal Close
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => btn.closest(".modal").classList.remove("is-open"));
  });
  document.querySelectorAll(".modal").forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("is-open");
    });
  });

  // 8. Backend helper (Google Apps Script + fallback localStorage khi chưa cấu hình)
  const STORAGE_WISHES_KEY = "wedding_wishes_v1";

  async function postToBackend(payload) {
    if (!cfg.meta.appsScriptUrl) return { ok: true, local: true };
    // Dùng text/plain để tránh CORS preflight với Google Apps Script Web App
    await fetch(cfg.meta.appsScriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return { ok: true, local: false };
  }

  // 9. RSVP Form
  const rsvpState = {
    status: "Chắc chắn đến",
    side: "Nhà gái",
    guests: "1",
  };

  document.querySelectorAll("#rsvp-form [data-choice]").forEach((group) => {
    const key = group.dataset.choice;
    group.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        rsvpState[key] = btn.dataset.value;
        group.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  });

  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpDone = document.getElementById("rsvp-done");

  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("rsvp-submit-btn");
    const name = document.getElementById("rsvp-name").value.trim();
    const note = document.getElementById("rsvp-note").value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi...";

    try {
      await postToBackend({
        type: "rsvp",
        name,
        status: rsvpState.status,
        side: rsvpState.side,
        guests: Number(rsvpState.guests),
        note,
      });

      document.getElementById("rsvp-done-title").textContent = `Cảm ơn ${name}!`;
      document.getElementById("rsvp-done-summary").textContent =
        `Đã ghi nhận: ${rsvpState.status} · ${rsvpState.guests} người (${rsvpState.side}).`;
      rsvpForm.hidden = true;
      rsvpDone.hidden = false;
      window.showToast("Đã gửi xác nhận tham dự");
    } catch {
      window.showToast("Có lỗi kết nối, bạn vui lòng thử lại nhé");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Gửi xác nhận";
    }
  });

  document.getElementById("rsvp-edit-btn").addEventListener("click", () => {
    rsvpDone.hidden = true;
    rsvpForm.hidden = false;
  });

  document.getElementById("rsvp-add-cal").addEventListener("click", () => {
    const party = cfg.events[cfg.events.length - 1];
    if (party) window.WeddingCalendar.openModal(party, cfg.events, coupleNames);
  });

  // 10. Guestbook / Lưu bút
  let wishes = [];

  function renderWishes() {
    const grid = document.getElementById("wishes-grid");
    const countEl = document.getElementById("wishes-count");
    countEl.textContent = `${wishes.length} lời chúc đã được gửi tới ${coupleNames}`;

    grid.innerHTML = wishes
      .map(
        (w) => `
        <article class="wish-card">
          <p class="wish-msg">${escapeHTML(w.message)}</p>
          <div class="wish-foot">
            <div>
              <div class="wish-author">${escapeHTML(w.name)}</div>
              <div class="wish-rel">${escapeHTML(w.relation || "Khách mời")}</div>
            </div>
            ${w.hasGift ? '<span class="wish-gift-tag">Kèm quà mừng</span>' : ""}
          </div>
        </article>
      `
      )
      .join("");
  }

  async function loadWishes() {
    // Luôn có sẵn local + mẫu
    const localSaved = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || "[]");
    wishes = [...localSaved, ...(cfg.sampleWishes || [])];
    renderWishes();

    if (cfg.meta.appsScriptUrl) {
      try {
        const res = await fetch(`${cfg.meta.appsScriptUrl}?action=wishes`);
        const data = await res.json();
        if (Array.isArray(data.wishes) && data.wishes.length) {
          wishes = data.wishes;
          renderWishes();
        }
      } catch {
        // Giữ dữ liệu fallback nếu Google Script chưa phản hồi
      }
    }
  }

  async function addWish(entry) {
    wishes.unshift(entry);
    renderWishes();

    const localSaved = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || "[]");
    localSaved.unshift(entry);
    localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(localSaved.slice(0, 50)));

    try {
      await postToBackend({ type: "wish", ...entry });
    } catch {
      // Đã hiển thị trên UI & lưu local
    }
  }

  document.getElementById("wish-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("wish-name");
    const relEl = document.getElementById("wish-relation");
    const msgEl = document.getElementById("wish-message");

    const name = nameEl.value.trim();
    const message = msgEl.value.trim();
    if (!name || !message) return;

    await addWish({
      name,
      relation: relEl.value,
      message,
      hasGift: false,
    });

    msgEl.value = "";
    window.showToast("Cảm ơn lời chúc ngọt ngào của bạn!");
  });

  loadWishes();

  // 11. Gift VietQR & Share Card
  if (cfg.gifts?.enabled) {
    window.WeddingGift.init(cfg.gifts, addWish);
    document.querySelectorAll("[data-open-gift]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.WeddingGift.open(btn.dataset.openGift, params.get("guest") ? guestName : "");
      });
    });
  } else {
    document.getElementById("mung-cuoi")?.remove();
  }

  window.WeddingShareCard.init(cfg);

  // 12. Tiệc cưới online (#tiec-cuoi)
  if (cfg.onlineParty?.enabled && window.WeddingHall) {
    window.WeddingHall.init(cfg, {
      defaultGuest: params.get("guest") ? guestName : "",
      onOpenGift: (target) => window.WeddingGift.open(target || "groom", params.get("guest") ? guestName : ""),
      onSubmitWish: (entry) => addWish(entry),
    });
    document.querySelectorAll("[data-open-party]").forEach((btn) => {
      btn.addEventListener("click", () => window.WeddingHall.open());
    });
    if (window.location.hash === "#tiec-cuoi") {
      openEnvelope();
      setTimeout(() => window.WeddingHall.open(), 200);
    }
  }
})();
