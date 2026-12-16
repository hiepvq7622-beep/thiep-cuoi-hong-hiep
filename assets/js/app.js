/**
 * Điều phối chính của Thiệp Cưới Online
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const coupleNames = `${cfg.couple.bride.name} & ${cfg.couple.groom.name}`;
  const params = new URLSearchParams(window.location.search);
  const guestName = (params.get("guest") || "").trim() || cfg.meta.defaultGuestName;
  const rawSide = (params.get("side") || "").trim().toLowerCase();
  const urlSide =
    rawSide === "nhagai" || rawSide === "nha-gai" || rawSide === "bride" || rawSide === "gai"
      ? "bride"
      : rawSide === "nhatrai" || rawSide === "nha-trai" || rawSide === "groom" || rawSide === "trai"
        ? "groom"
        : "";
  let activeSide = urlSide || "groom";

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
  if (urlSide === "groom") {
    document.title = `${coupleNames} | Thiệp Mời Nhà Trai — 16–17.01.2027`;
  } else if (urlSide === "bride") {
    document.title = `${coupleNames} | Thiệp Mời Nhà Gái — 16–17.01.2027`;
  } else {
    document.title = cfg.meta.title;
  }
  document.getElementById("splash-badge").textContent =
    urlSide === "groom" ? "Thiệp mời Nhà trai" : urlSide === "bride" ? "Thiệp mời Nhà gái" : "Thân mời";
  document.getElementById("splash-guest").textContent = guestName;
  document.getElementById("splash-names").textContent = coupleNames;
  document.getElementById("splash-date").textContent = "16 – 17.01.2027";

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
  document.getElementById("schedule-date-sub").textContent =
    "Thứ Bảy, 16.01 & Chủ Nhật, 17.01.2027 (09 – 10 tháng 12 năm Bính Ngọ)";
  document.getElementById("footer-title").textContent = `Hẹn gặp bạn ngày 16 – 17.01.2027 · ${coupleNames}`;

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
  const storyWrap = document.getElementById("story-timeline");
  storyWrap.innerHTML = cfg.story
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

  storyWrap.querySelectorAll(".story-media").forEach((media) => {
    const img = media.querySelector("img");
    if (!img) return;
    const syncStoryRatio = () => {
      if (img.naturalWidth && img.naturalHeight) {
        media.classList.toggle("is-portrait", img.naturalHeight > img.naturalWidth * 1.08);
      }
    };
    if (img.complete) syncStoryRatio();
    else img.addEventListener("load", syncStoryRatio, { once: true });
  });

  // 4. Events Schedule — Luxury 2-Wing Opened Hoa Rum Wedding Card (Thứ Bảy 16.01 & Chủ Nhật 17.01.2027)
  const eventsGrid = document.getElementById("events-grid");
  const tlCard = document.getElementById("wedding-timeline-card");
  const sideTabs = document.getElementById("events-side-tabs");
  const pinSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>';

  function getSideEvents(side) {
    return cfg.events.filter((ev) => {
      const s = ev.side || (ev.id === "vuquy" || /nhà gái/i.test(ev.venue || "") ? "bride" : "groom");
      return s === side;
    });
  }

  function formatDateDots(dateISO) {
    const [yStr, mStr, dStr] = String(dateISO || "2027-01-17").split("-");
    return { d: dStr || "17", m: mStr || "01", y: yStr || "2027" };
  }

  function renderEventsDiptych(side) {
    activeSide = side === "bride" ? "bride" : "groom";
    const sideEvents = getSideEvents(activeSide);
    const satEv = sideEvents[0] || cfg.events[0];
    const sunEv = sideEvents[1] || sideEvents[0] || cfg.events[1];
    const satDate = formatDateDots(satEv.dateISO);
    const sunDate = formatDateDots(sunEv.dateISO);

    const famLeft = activeSide === "bride" ? bride : groom;
    const famRight = activeSide === "bride" ? groom : bride;
    const famLeftRole = activeSide === "bride" ? "Cô dâu: Lê Thị Hồng" : "Chú rể: Vũ Quang Hiệp";
    const famRightRole = activeSide === "bride" ? "Chú rể: Vũ Quang Hiệp" : "Cô dâu: Lê Thị Hồng";

    const coupleFirst = activeSide === "bride" ? "Lê Thị Hồng" : "Vũ Quang Hiệp";
    const coupleSecond = activeSide === "bride" ? "Vũ Quang Hiệp" : "Lê Thị Hồng";
    const ceremonyLead =
      activeSide === "bride"
        ? "Tới dự <em>Lễ Vu Quy</em> của hai con chúng tôi"
        : "Tới dự <em>Lễ Thành Hôn</em> của hai con chúng tôi";

    eventsGrid.innerHTML = `
      <div class="hr-diptych" data-active-side="${activeSide}">
        <!-- CÁNH TRÁI: THỨ BẢY 16.01.2027 — BỮA CƠM THÂN MẬT -->
        <article class="hr-diptych-leaf hr-diptych-leaf--left">
          <div class="hr-diptych-frame">
            <div class="hr-card-crest" aria-hidden="true">
              <span>${escapeHTML(cfg.meta.monogramLeft)}<em>&amp;</em>${escapeHTML(cfg.meta.monogramRight)}</span>
            </div>

            <div class="hr-card-day-pill">${escapeHTML(satEv.dayLabel || "Ngày 01 · Thứ Bảy")}</div>
            <div class="hr-card-kicker">Trân trọng kính mời</div>
            <div class="hr-card-guest-line"><span>${escapeHTML(guestName)}</span></div>

            <p class="hr-card-lead">${escapeHTML(satEv.inviteLead || "Tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi")}</p>

            <div class="hr-card-venue-box">
              <div class="hr-card-venue-label">Tại ${escapeHTML(satEv.venue)}</div>
              <div class="hr-card-venue-addr">${pinSvg}<span>${escapeHTML(satEv.address)}</span></div>
            </div>

            <div class="hr-card-datetime">
              <div class="hr-card-time-line">Vào lúc <strong>${escapeHTML(satEv.timeText || satEv.time)}</strong> · ${escapeHTML(satEv.weekday || "Thứ Bảy")}</div>
              <div class="hr-card-big-date">${escapeHTML(satDate.d)}<span>·</span>${escapeHTML(satDate.m)}<span>·</span>${escapeHTML(satDate.y)}</div>
              <div class="hr-card-lunar">(${escapeHTML(satEv.lunarDate || "Tức ngày 09 tháng 12 năm Bính Ngọ")})</div>
            </div>

            <p class="hr-card-script-note">Rất hân hạnh được đón tiếp!</p>

            <div class="hr-card-families">
              <div class="hr-card-fam-col">
                <h4>${escapeHTML(famLeft.parentsTitle)}</h4>
                <p>${escapeHTML(famLeft.father)}</p>
                <p>${escapeHTML(famLeft.mother)}</p>
                <p class="hr-card-fam-child">${escapeHTML(famLeftRole)}</p>
                <p class="hr-card-fam-addr">${escapeHTML(famLeft.address)}</p>
              </div>
              <div class="hr-card-fam-col">
                <h4>${escapeHTML(famRight.parentsTitle)}</h4>
                <p>${escapeHTML(famRight.father)}</p>
                <p>${escapeHTML(famRight.mother)}</p>
                <p class="hr-card-fam-child">${escapeHTML(famRightRole)}</p>
                <p class="hr-card-fam-addr">${escapeHTML(famRight.address)}</p>
              </div>
            </div>

            <div class="event-actions hr-card-actions">
              <a class="btn btn-outline hr-pulse-soft" href="${escapeHTML(satEv.mapUrl)}" target="_blank" rel="noopener">Xem bản đồ</a>
              <button type="button" class="btn btn-primary" data-cal-event="${escapeHTML(satEv.id)}">Thêm vào lịch</button>
            </div>
          </div>
        </article>

        <div class="hr-diptych-fold" aria-hidden="true"><span>囍</span></div>

        <!-- CÁNH PHẢI: CHỦ NHẬT 17.01.2027 — LỄ THÀNH HÔN / LỄ VU QUY -->
        <article class="hr-diptych-leaf hr-diptych-leaf--right">
          <img class="hr-diptych-floral" src="./assets/images/theme/calla-bouquet.svg" alt="" aria-hidden="true" />
          <div class="hr-diptych-arch">
            <div class="hr-card-day-pill hr-card-day-pill--wine">${escapeHTML(sunEv.dayLabel || "Ngày 02 · Chủ Nhật")}</div>
            <div class="hr-card-kicker">Trân trọng kính mời</div>
            <div class="hr-card-guest-line"><span>${escapeHTML(guestName)}</span></div>

            <p class="hr-card-ceremony-lead">${ceremonyLead}</p>

            <div class="hr-card-couple">
              <span>${escapeHTML(coupleFirst)}</span>
              <em class="hr-card-amp">&amp;</em>
              <span>${escapeHTML(coupleSecond)}</span>
            </div>

            <div class="hr-card-venue-box">
              <div class="hr-card-venue-sub">Được tổ chức tại</div>
              <div class="hr-card-venue-label">${escapeHTML(sunEv.venue)}</div>
              <div class="hr-card-venue-addr">${pinSvg}<span>${escapeHTML(sunEv.address)}</span></div>
            </div>

            <div class="hr-card-datetime hr-card-datetime--main">
              <div class="hr-card-time-line">Vào lúc <strong>${escapeHTML(sunEv.timeText || sunEv.time)}</strong> · ${escapeHTML(sunEv.weekday || "Chủ Nhật")}</div>
              <div class="hr-card-big-date">${escapeHTML(sunDate.d)}<span>·</span>${escapeHTML(sunDate.m)}<span>·</span>${escapeHTML(sunDate.y)}</div>
              <div class="hr-card-lunar">(${escapeHTML(sunEv.lunarDate || "Tức ngày 10 tháng 12 năm Bính Ngọ")})</div>
            </div>

            <div class="hr-card-blessing">
              <p>Sự hiện diện của Quý vị là niềm vinh dự cho gia đình chúng tôi.</p>
              <p class="hr-card-script-note">Rất hân hạnh được đón tiếp!</p>
            </div>

            <div class="event-actions hr-card-actions">
              <a class="btn btn-outline hr-pulse-soft" href="${escapeHTML(sunEv.mapUrl)}" target="_blank" rel="noopener">Xem bản đồ</a>
              <button type="button" class="btn btn-primary" data-cal-event="${escapeHTML(sunEv.id)}">Thêm vào lịch</button>
            </div>
          </div>
        </article>
      </div>
    `;

    eventsGrid.querySelectorAll("[data-cal-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = cfg.events.find((e) => e.id === btn.dataset.calEvent);
        if (ev) window.WeddingCalendar.openModal(ev, sideEvents, coupleNames);
      });
    });

    if (tlCard) {
      const timelineRows =
        activeSide === "bride"
          ? [
              { day: "T7 · 16.01", time: satEv.time, title: satEv.title, sub: `${satEv.venue} · ${satEv.address}` },
              { day: "CN · 17.01", time: sunEv.time, title: sunEv.title, sub: `${sunEv.venue} · ${sunEv.address}` },
              { day: "CN · 17.01", time: "09:15", title: "Lễ rước dâu", sub: "Đón dâu từ tư gia nhà gái về tư gia nhà trai" },
            ]
          : [
              { day: "T7 · 16.01", time: satEv.time, title: satEv.title, sub: `${satEv.venue} · ${satEv.address}` },
              { day: "CN · 17.01", time: sunEv.time, title: sunEv.title, sub: `${sunEv.venue} · ${sunEv.address}` },
              { day: "CN · 17.01", time: "11:30", title: "Tiệc mừng chung vui", sub: `${sunEv.venue} · ${sunEv.address}` },
            ];

      tlCard.innerHTML = timelineRows
        .map(
          (row) => `
          <div class="hr-tl-row">
            <div class="hr-tl-time">
              <span class="hr-tl-day-tag">${escapeHTML(row.day)}</span>
              <strong>${escapeHTML(row.time)}</strong>
            </div>
            <div class="hr-tl-dot" aria-hidden="true"></div>
            <div class="hr-tl-info">
              <strong>${escapeHTML(row.title)}</strong>
              <span>${escapeHTML(row.sub)}</span>
            </div>
          </div>
        `
        )
        .join("");
    }

    if (sideTabs) {
      sideTabs.querySelectorAll("[data-event-side]").forEach((b) => {
        const active = b.dataset.eventSide === activeSide;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
  }

  renderEventsDiptych(activeSide);

  if (sideTabs) {
    sideTabs.querySelectorAll("[data-event-side]").forEach((tab) => {
      tab.addEventListener("click", () => {
        renderEventsDiptych(tab.dataset.eventSide);
      });
    });
  }

  // 5. Album & Lightbox
  const albumGrid = document.getElementById("album-grid");
  albumGrid.innerHTML = cfg.album
    .map(
      (item, idx) => `
      <button type="button" class="album-item" data-album-idx="${idx}" aria-label="Xem ảnh ${idx + 1}${item.caption ? `: ${escapeHTML(item.caption)}` : ""}">
        <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.caption || `Ảnh ${idx + 1}`)}" loading="lazy" decoding="async" />
        ${item.caption ? `<span class="album-caption">${escapeHTML(item.caption)}</span>` : ""}
      </button>
    `
    )
    .join("");

  albumGrid.querySelectorAll(".album-item").forEach((btn) => {
    const img = btn.querySelector("img");
    if (!img) return;
    const syncOrientation = () => {
      if (img.naturalWidth && img.naturalHeight) {
        btn.classList.toggle("is-landscape", img.naturalWidth > img.naturalHeight * 1.12);
      }
    };
    if (img.complete) syncOrientation();
    else img.addEventListener("load", syncOrientation, { once: true });
  });

  window.WeddingLightbox.init(cfg.album);
  albumGrid.querySelectorAll("[data-album-idx]").forEach((btn) => {
    btn.addEventListener("click", () => window.WeddingLightbox.open(Number(btn.dataset.albumIdx)));
  });

  // 6. Background Music (100% file MP3 nội bộ — 0 quảng cáo, phát đồng bộ tức thì trên iPhone & Android)
  let mainAudio = null;
  let partyAudio = null;
  let musicRequested = false;
  let inPartyMusic = false;
  let wasPlayingBeforeParty = false;
  let partyIntroTimer;
  let micSuspensions = 0;
  let micMusic = null;
  const partyStartSec = Number(cfg.music?.partyStartSeconds) || 0;
  const musicBtn = document.getElementById("btn-music");

  function activeMusic() {
    return inPartyMusic ? partyAudio : mainAudio;
  }

  function syncMusicState() {
    const active = activeMusic();
    const playing = Boolean(active && !active.paused && !active.ended);
    musicBtn.classList.toggle("is-playing", playing);
  }

  function createHtmlAudio(src, vol, loop) {
    const a = new Audio();
    a.src = src;
    a.loop = !!loop;
    a.preload = "auto";
    a.volume = vol;
    a.setAttribute("playsinline", "");
    ["play", "playing", "pause", "ended", "error"].forEach((event) =>
      a.addEventListener(event, syncMusicState)
    );
    return a;
  }

  function seekPartyToStart() {
    if (!partyAudio || partyStartSec <= 0) return false;
    try {
      if (partyAudio.readyState >= 1) {
        partyAudio.currentTime = partyStartSec;
        return true;
      }
    } catch {
      // iOS sẽ seek ngay khi loadedmetadata / playing kích hoạt
    }
    return false;
  }

  // Khởi tạo sẵn cả 2 file MP3 ngay khi tải trang -> gọi .play() đồng bộ 0ms trong cú chạm tay (chuẩn iPhone Safari!)
  if (cfg.music?.enabled) {
    if (cfg.music.url) {
      mainAudio = createHtmlAudio(cfg.music.url, 0.92, true);
    }
    if (cfg.music.partyUrl) {
      partyAudio = createHtmlAudio(cfg.music.partyUrl, 1.0, partyStartSec <= 0);
      const ensureSkipIntro = () => {
        if (partyStartSec <= 0) return;
        if (partyAudio.currentTime < partyStartSec - 0.5) {
          seekPartyToStart();
        } else if (partyAudio.muted) {
          partyAudio.muted = false;
        }
      };
      partyAudio.addEventListener("loadedmetadata", ensureSkipIntro);
      partyAudio.addEventListener("canplay", ensureSkipIntro);
      partyAudio.addEventListener("playing", ensureSkipIntro);
      partyAudio.addEventListener("seeked", () => {
        if (partyAudio.currentTime >= partyStartSec - 0.5) partyAudio.muted = false;
      });
      if (partyStartSec > 0) {
        partyAudio.addEventListener("ended", () => {
          if (!inPartyMusic || !musicRequested || micSuspensions) return;
          seekPartyToStart();
          partyAudio.play().catch(syncMusicState);
        });
      }
    }
  }

  function startMusic() {
    if (!cfg.music?.enabled || !mainAudio) return;
    inPartyMusic = false;
    clearTimeout(partyIntroTimer);
    if (partyAudio) {
      partyAudio.pause();
    }
    mainAudio.volume = 0.92;
    requestMusic(mainAudio);
  }

  function startPartyMusic() {
    if (!cfg.music?.enabled || !partyAudio) return;
    if (!inPartyMusic) {
      wasPlayingBeforeParty = micSuspensions ? micMusic === mainAudio && mainAudio !== null
        : Boolean(mainAudio && !mainAudio.paused && !mainAudio.ended);
    }
    inPartyMusic = true;
    clearTimeout(partyIntroTimer);
    if (mainAudio) mainAudio.pause();

    partyAudio.volume = 1.0;
    const soughtNow = seekPartyToStart();
    if (partyStartSec > 0 && (!soughtNow || partyAudio.currentTime < partyStartSec - 0.5)) {
      // Tắt tiếng tạm ~0.2s trong lúc nhảy qua đoạn đầu 22 giây để không bị lọt intro
      partyAudio.muted = true;
      partyIntroTimer = setTimeout(() => {
        partyAudio.muted = false;
      }, 1500);
    } else {
      partyAudio.muted = false;
    }

    requestMusic(partyAudio);
  }

  function stopPartyMusic() {
    if (!inPartyMusic) return;
    inPartyMusic = false;
    clearTimeout(partyIntroTimer);
    if (partyAudio) {
      partyAudio.pause();
      seekPartyToStart();
    }
    if (wasPlayingBeforeParty) {
      startMusic();
    } else {
      if (mainAudio) mainAudio.pause();
      musicRequested = false;
      micMusic = null;
      syncMusicState();
    }
  }

  let releaseDuck;
  function duckBriefly(ms = 2400) {
    const active = activeMusic();
    if (!active || active.paused) return;
    releaseDuck?.();
    const volume = active.volume;
    active.volume = 0.25;
    const timer = setTimeout(restore, ms);
    function restore() {
      if (releaseDuck !== restore) return;
      releaseDuck = null;
      clearTimeout(timer);
      active.volume = volume;
    }
    releaseDuck = restore;
    return restore;
  }

  function requestMusic(active) {
    musicRequested = true;
    if (micSuspensions) {
      micMusic = active;
    } else {
      active.play().catch(syncMusicState);
    }
    syncMusicState();
  }

  function suspendForMic() {
    if (micSuspensions++ > 0) return;
    const active = activeMusic();
    micMusic = active && !active.paused && !active.ended ? active : null;
    micMusic?.pause();
    syncMusicState();
  }

  function resumeAfterMic() {
    if (micSuspensions === 0 || --micSuspensions > 0) return;
    const saved = micMusic;
    micMusic = null;
    if (saved && saved === activeMusic()) requestMusic(saved);
    else syncMusicState();
  }

  window.WeddingMusic = {
    startPartyMode: startPartyMusic,
    stopPartyMode: stopPartyMusic,
    duckBriefly,
    suspendForMic,
    resumeAfterMic,
  };

  if (!cfg.music?.enabled) {
    musicBtn.style.display = "none";
  } else {
    musicBtn.addEventListener("click", () => {
      const active = activeMusic();
      if ((active && !active.paused && !active.ended) || micMusic) {
        musicRequested = false;
        micMusic = null;
        if (inPartyMusic) wasPlayingBeforeParty = false;
        if (mainAudio) mainAudio.pause();
        if (partyAudio) partyAudio.pause();
        syncMusicState();
      } else if (inPartyMusic) {
        startPartyMusic();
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
      document.body.classList.add("is-hero-ready");
      window.dispatchEvent(new CustomEvent("wedding:envelope-opened"));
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
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".modal.is-open").forEach((m) => m.classList.remove("is-open"));
  });

  // 8. Google Apps Script và dữ liệu lưu trên máy
  const STORAGE_WISHES_KEY = "wedding_wishes_v1";
  const storageRsvpKey = "wedding_rsvp_v1:" + (params.get("guest") || "").trim();
  const backendUrl = cfg.meta.appsScriptUrl?.trim();

  function readSaved(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }

  function saveLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function newSubmissionId() {
    return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  async function requestBackend(payload) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const url = new URL(backendUrl);
      const options = { signal: controller.signal };
      if (payload) {
        options.method = "POST";
        options.headers = { "Content-Type": "text/plain;charset=utf-8" };
        options.body = JSON.stringify(payload);
      } else {
        url.searchParams.set("action", "wishes");
      }

      const res = await fetch(url, options);
      if (!res.ok) throw new Error(`Máy chủ trả lỗi HTTP ${res.status}.`);
      const data = await res.json();
      if (data?.ok !== true) throw new Error(data?.error || "Máy chủ chưa xác nhận yêu cầu.");
      return data;
    } catch (error) {
      if (controller.signal.aborted) throw new Error("Đã hết thời gian chờ.");
      if (error instanceof TypeError || error instanceof SyntaxError) {
        throw new Error("Không đọc được phản hồi từ Google Sheets. Vui lòng kiểm tra kết nối và thử lại.");
      }
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  const SENT = "Đã gửi tới gia đình";
  const SAVED = "Đã lưu tạm trên máy này";
  const SESSION = "Chỉ lưu tạm trong phiên đang mở";

  function formMessage(anchor) {
    const message = document.createElement("p");
    message.setAttribute("role", "status");
    anchor.after(message);
    return message;
  }

  function limitedField(id, label, limit, required = true) {
    const input = document.getElementById(id);
    input.maxLength = limit;
    const error = formMessage(input);
    error.id = id + "-error";
    input.setAttribute("aria-describedby", error.id);
    function showError(message) {
      error.textContent = message;
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
    input.addEventListener("input", () => showError(""));
    return {
      input,
      validate() {
        const value = input.value.trim();
        if (required && !value) showError(`Vui lòng nhập ${label}.`);
        else if (value.length > limit) showError(`${label} tối đa ${limit} ký tự.`);
        else {
          showError("");
          return value;
        }
        return null;
      },
    };
  }

  // 9. RSVP Form
  const rsvpForm = document.getElementById("rsvp-form");
  rsvpForm.noValidate = true;
  const rsvpDone = document.getElementById("rsvp-done");
  const rsvpName = limitedField("rsvp-name", "tên của bạn", 60);
  const rsvpNote = limitedField("rsvp-note", "ghi chú", 300, false);
  const rsvpSubmit = document.getElementById("rsvp-submit-btn");
  const rsvpMessage = formMessage(rsvpSubmit);
  const savedRsvp = readSaved(storageRsvpKey);
  const rsvpState = {
    status: "Chắc chắn đến",
    side: urlSide === "groom" ? "Nhà trai" : "Nhà gái",
    guests: "1",
  };

  if (typeof savedRsvp?.id === "string") {
    rsvpName.input.value = savedRsvp.name;
    rsvpNote.input.value = savedRsvp.note;
    rsvpState.status = savedRsvp.status;
    rsvpState.side = savedRsvp.side;
    rsvpState.guests = String(savedRsvp.guests);
  }
  const rsvpId = typeof savedRsvp?.id === "string" ? savedRsvp.id : newSubmissionId();

  rsvpForm.querySelectorAll("[data-choice]").forEach((group) => {
    const key = group.dataset.choice;
    if (key === "guests") {
      for (let guests = 6; guests <= 10; guests++) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice-btn";
        button.dataset.value = String(guests);
        button.textContent = String(guests);
        group.append(button);
      }
    }

    const buttons = Array.from(group.querySelectorAll(".choice-btn"));
    if (!buttons.some((button) => button.dataset.value === rsvpState[key])) {
      rsvpState[key] = buttons[0].dataset.value;
    }
    function updateChoices() {
      buttons.forEach((button) => button.classList.toggle("is-active", button.dataset.value === rsvpState[key]));
    }
    updateChoices();
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        rsvpState[key] = button.dataset.value;
        updateChoices();
      });
    });
  });

  function showRsvpDone(entry, confirmation) {
    document.getElementById("rsvp-done-title").textContent = `Cảm ơn ${entry.name}!`;
    document.getElementById("rsvp-done-summary").textContent =
      `${confirmation}. ${entry.status} · ${entry.guests} người (${entry.side}).`;
    rsvpForm.hidden = true;
    rsvpDone.hidden = false;
  }

  if (savedRsvp?.id && savedRsvp.result === "sent") showRsvpDone(savedRsvp, SENT);
  if (savedRsvp?.id && savedRsvp.result === "local") {
    if (backendUrl) rsvpMessage.textContent = `${SAVED}. Bạn có thể gửi tới gia đình ngay bây giờ.`;
    else showRsvpDone(savedRsvp, SAVED);
  }
  if (savedRsvp?.id && savedRsvp.result === "pending") {
    rsvpMessage.textContent = `${SAVED}. Chưa nhận được xác nhận từ gia đình.`;
  }

  rsvpForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (rsvpSubmit.disabled) return;

    rsvpMessage.textContent = "";
    const name = rsvpName.validate();
    const note = rsvpNote.validate();
    if (name === null || note === null) {
      (name === null ? rsvpName : rsvpNote).input.focus();
      return;
    }
    const guests = Number(rsvpState.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
      rsvpMessage.textContent = "Vui lòng chọn từ 1 đến 10 người.";
      return;
    }

    const entry = { type: "rsvp", id: rsvpId, name, note, ...rsvpState, guests };
    const buttonLabel = rsvpSubmit.textContent;
    rsvpSubmit.disabled = true;
    rsvpSubmit.textContent = "Đang gửi...";
    const saved = saveLocal(storageRsvpKey, { ...entry, result: backendUrl ? "pending" : "local" });

    try {
      let confirmation = saved ? SAVED : SESSION;
      if (backendUrl) {
        await requestBackend(entry);
        saveLocal(storageRsvpKey, { ...entry, result: "sent" });
        confirmation = SENT;
      }
      showRsvpDone(entry, confirmation);
    } catch (error) {
      rsvpMessage.textContent = `Chưa xác nhận đã gửi tới gia đình. ${error.message} ${saved ? SAVED : SESSION}.`;
    } finally {
      rsvpSubmit.disabled = false;
      rsvpSubmit.textContent = buttonLabel;
    }
  });

  document.getElementById("rsvp-edit-btn").addEventListener("click", () => {
    rsvpDone.hidden = true;
    rsvpForm.hidden = false;
  });

  document.getElementById("rsvp-add-cal").addEventListener("click", () => {
    const sideKey = rsvpState.side === "Nhà trai" ? "groom" : "bride";
    const sideEvents = getSideEvents(sideKey);
    const mainEv = sideEvents[1] || sideEvents[0] || cfg.events[0];
    if (mainEv) window.WeddingCalendar.openModal(mainEv, sideEvents, coupleNames);
  });

  // 10. Guestbook / Lưu bút
  const wishForm = document.getElementById("wish-form");
  wishForm.noValidate = true;
  const wishName = limitedField("wish-name", "tên của bạn", 60);
  const wishText = limitedField("wish-message", "lời chúc", 500);
  const wishRelation = document.getElementById("wish-relation");
  const wishSubmit = document.getElementById("wish-submit-btn");
  const wishMessage = formMessage(wishSubmit);
  const wishesCount = document.getElementById("wishes-count");
  const wishesLoadMessage = formMessage(wishesCount);
  const savedWishes = readSaved(STORAGE_WISHES_KEY);
  let localWishes = Array.isArray(savedWishes) ? savedWishes.filter(isWish) : [];
  let remoteWishes = [];
  let hasRemoteWishes = false;

  function isWish(entry) {
    return typeof entry?.name === "string" && entry.name.trim() &&
      typeof entry.message === "string" && entry.message.trim() &&
      (entry.relation == null || typeof entry.relation === "string") &&
      (entry.id == null || typeof entry.id === "string");
  }

  function mergedWishes() {
    const remoteIds = new Set(remoteWishes.filter((wish) => wish.id).map((wish) => wish.id));
    return [...localWishes.filter((wish) => !remoteIds.has(wish.id)), ...remoteWishes];
  }

  const wishesUpdated = "wedding:wishes-updated";
  const listWishes = () => mergedWishes().map(({ name, message }) => ({ name, message }));
  window.WeddingWishes = {
    list: listWishes,
    subscribe(callback) {
      const listener = (event) => callback(event.detail);
      window.addEventListener(wishesUpdated, listener);
      return () => window.removeEventListener(wishesUpdated, listener);
    },
  };

  function publishWishes() {
    window.dispatchEvent(new CustomEvent(wishesUpdated, { detail: listWishes() }));
  }

  function renderWishes() {
    const grid = document.getElementById("wishes-grid");
    const wishes = mergedWishes();
    if (!hasRemoteWishes) wishes.push(...(cfg.sampleWishes || []).filter(isWish));
    wishesCount.textContent = wishes.length
      ? `${wishes.length} lời chúc dành cho ${coupleNames}`
      : `Hãy là người đầu tiên gửi lời chúc tới ${coupleNames}!`;
    grid.replaceChildren();
    if (!wishes.length) {
      const empty = document.createElement("p");
      empty.className = "hr-wishes-empty";
      empty.textContent = "Chưa có lời chúc nào được gửi. Hãy viết đôi lời chúc phúc tới cô dâu & chú rể ở biểu mẫu phía trên nhé!";
      grid.append(empty);
      return;
    }
    wishes.forEach((wish) => {
      const card = document.createElement("article");
      card.className = "wish-card";
      card.innerHTML = '<p class="wish-msg"></p><div class="wish-foot"><div><div class="wish-author"></div><div class="wish-rel"></div></div></div>';
      card.querySelector(".wish-msg").textContent = wish.message;
      card.querySelector(".wish-author").textContent = wish.name;
      card.querySelector(".wish-rel").textContent = wish.relation || "Khách mời";
      if (wish.hasGift === true) {
        const tag = document.createElement("span");
        tag.className = "wish-gift-tag";
        tag.textContent = "Kèm quà mừng";
        card.querySelector(".wish-foot").append(tag);
      }
      grid.append(card);
    });
  }

  async function loadWishes() {
    renderWishes();
    if (!backendUrl) return;
    try {
      const data = await requestBackend();
      if (!Array.isArray(data.wishes)) throw new Error("Máy chủ trả danh sách không hợp lệ.");
      const ids = new Set();
      remoteWishes = data.wishes.filter((wish) => {
        if (!isWish(wish) || ids.has(wish.id)) return false;
        if (wish.id) ids.add(wish.id);
        return true;
      });
      hasRemoteWishes = true;
      renderWishes();
      publishWishes();
    } catch (error) {
      wishesLoadMessage.textContent = `Chưa tải được lời chúc từ Google Sheets. ${error.message}`;
    }
  }

  async function addWish(entry, report = (message) => window.showToast(message)) {
    const { name, message, relation, hasGift } = entry;
    if (!isWish(entry) || name.length > 60 || message.length > 500 ||
        (relation || "").length > 60 || typeof hasGift !== "boolean") {
      report("Vui lòng nhập tên tối đa 60 ký tự và lời chúc tối đa 500 ký tự.");
      return false;
    }

    const previous = localWishes.find((wish) => wish.result === "pending" && wish.name === name &&
      wish.message === message && wish.relation === relation && wish.hasGift === hasGift);
    const wish = { name, message, relation, hasGift, id: previous?.id || newSubmissionId() };
    const pending = { ...wish, result: backendUrl ? "pending" : "local" };
    localWishes = [pending, ...localWishes.filter((item) => item.id !== wish.id)].slice(0, 50);
    const saved = saveLocal(STORAGE_WISHES_KEY, localWishes);
    const localStatus = saved ? SAVED : SESSION;
    renderWishes();
    publishWishes();

    try {
      if (backendUrl) {
        await requestBackend({ type: "wish", ...wish });
        pending.result = "sent";
        saveLocal(STORAGE_WISHES_KEY, localWishes);
      }
      await Promise.resolve();
      report(backendUrl ? SENT : localStatus);
      return true;
    } catch (error) {
      report(`Chưa xác nhận đã gửi tới gia đình. ${error.message} ${localStatus}.`);
      return false;
    }
  }

  wishForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (wishSubmit.disabled) return;
    wishMessage.textContent = "";
    const name = wishName.validate();
    const message = wishText.validate();
    if (name === null || message === null) {
      (name === null ? wishName : wishText).input.focus();
      return;
    }

    const entry = { name, message, relation: wishRelation.value, hasGift: false };
    const buttonLabel = wishSubmit.textContent;
    wishSubmit.disabled = true;
    wishSubmit.textContent = "Đang gửi...";
    try {
      const saved = await addWish(entry, (status) => { wishMessage.textContent = status; });
      if (saved && wishText.input.value.trim() === entry.message) wishText.input.value = "";
    } finally {
      wishSubmit.disabled = false;
      wishSubmit.textContent = buttonLabel;
    }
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

  // 13. UI Polish: Dual Countdowns, Progress, Quick-Nav Drawer & Scroll Reveal
  (function initUiPolish() {
    // 13a. Live Wedding Countdowns (Top 4-box + Finale wine heart)
    const cdBox = document.getElementById("hero-countdown");
    const firstEv = cfg.events?.[0];
    if (cdBox && firstEv?.dateISO) {
      const targetMs = new Date(`${firstEv.dateISO}T${firstEv.startTime || "08:00"}:00+07:00`).getTime();
      const dEl = document.getElementById("cd-days");
      const hEl = document.getElementById("cd-hours");
      const mEl = document.getElementById("cd-mins");
      const sEl = document.getElementById("cd-secs");
      const fdEl = document.getElementById("fin-days");
      const fhEl = document.getElementById("fin-hours");
      const fmEl = document.getElementById("fin-mins");
      const fsEl = document.getElementById("fin-secs");
      const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

      if (Number.isFinite(targetMs)) {
        let timer = null;
        const tick = () => {
          const diff = targetMs - Date.now();
          if (diff <= 0) {
            cdBox.hidden = true;
            if (fdEl) fdEl.textContent = "0";
            if (fhEl) fhEl.textContent = "00";
            if (fmEl) fmEl.textContent = "00";
            if (fsEl) fsEl.textContent = "00";
            if (timer) clearInterval(timer);
            return;
          }
          const totalSec = Math.floor(diff / 1000);
          const days = Math.floor(totalSec / 86400);
          const hours = Math.floor((totalSec % 86400) / 3600);
          const mins = Math.floor((totalSec % 3600) / 60);
          const secs = totalSec % 60;
          if (dEl) dEl.textContent = String(days);
          if (hEl) hEl.textContent = pad(hours);
          if (mEl) mEl.textContent = pad(mins);
          if (sEl) sEl.textContent = pad(secs);
          if (fdEl) fdEl.textContent = String(days);
          if (fhEl) fhEl.textContent = pad(hours);
          if (fmEl) fmEl.textContent = pad(mins);
          if (fsEl) fsEl.textContent = pad(secs);
        };
        tick();
        timer = setInterval(tick, 1000);
      }
    }

    // 13b. Reading Progress Bar
    const header = document.getElementById("wp-head");
    const progress = document.getElementById("read-progress");
    let scrollTicking = false;
    const syncScrollUi = () => {
      scrollTicking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle("is-scrolled", y > 40);
      if (y < 140) {
        document.querySelectorAll(".hr-desk-nav a.is-active, .mobile-nav-panel a.is-active").forEach((a) => {
          a.classList.remove("is-active");
        });
      }
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
        progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
        progress.classList.toggle("is-visible", y > 60);
      }
    };
    window.addEventListener(
      "scroll",
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(syncScrollUi);
      },
      { passive: true }
    );
    syncScrollUi();

    // 13c. Quick-Nav Drawer
    const menuBtn = document.getElementById("btn-mobile-menu");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      const setMenuOpen = (open) => {
        mobileNav.classList.toggle("is-open", open);
        mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      };
      menuBtn.addEventListener("click", () => {
        setMenuOpen(!mobileNav.classList.contains("is-open"));
      });
      mobileNav.addEventListener("click", (e) => {
        if (e.target === mobileNav || e.target.closest("a")) setMenuOpen(false);
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileNav.classList.contains("is-open")) setMenuOpen(false);
      });
    }

    // 13d. Active Nav Section Highlight (both Desktop Top Nav & Mobile Drawer)
    const navAnchors = Array.from(document.querySelectorAll(".hr-desk-nav a[href^='#'], .mobile-nav-panel a[href^='#']"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (navAnchors.length && sections.length && "IntersectionObserver" in window) {
      const setActive = (id) => {
        navAnchors.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
      };
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-28% 0px -55% 0px", threshold: 0.01 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }

    // 13e. Hoa Rum Signature Text & Element Reveal Choreography
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && "IntersectionObserver" in window) {
      const heroSpecs = [
        [".hr-save-date", "fx-slideInRight", "2.4s"],
        [".hr-desk-couple", "fx-fadeIn", "2.2s"],
        [".hr-polaroid--left", "fx-zoomInLeftTilt", "2s"],
        [".hr-polaroid--right", "fx-zoomInRightTilt", "2s"],
        [".hr-tagline", "fx-slideInLeft", "2.4s"],
        [".hr-hero-subdate", "fx-fadeIn", "2.2s"],
        [".hr-desk-hero-ctas", "fx-fadeInUp", "2s"],
      ];

      const scrollSpecs = [
        // Monogram & Countdown & Tiệc Online
        [".hr-tick-kicker", "fx-fadeInLeft", "2.6s"],
        [".hr-tick-grid", "fx-fadeInRight", "2.6s"],
        [".hr-party-card", "fx-zoomIn", "2s"],
        // Couple portrait, salutation, polaroid labels & two families
        [".hr-feature-frame", "fx-flipInY", "2s"],
        [".hr-invite-block", "fx-zoomIn", "2.6s"],
        [".person-body", "fx-slideInUp", "2s"],
        [".hr-floral--couple-br", "fx-zoomIn", "2.6s"],
        [".hr-parents-grid .parent-box:first-child", "fx-slideInLeft", "2.6s"],
        [".hr-parents-grid .parent-box:last-child", "fx-slideInRight", "2.6s"],
        // Events details & Timeline & Dress code
        [".event-card .event-title", "fx-zoomIn", "2.4s"],
        [".event-card .hr-event-date-row", "fx-zoomIn", "2.4s"],
        [".event-card .hr-event-lunar", "fx-fadeIn", "2.4s"],
        [".event-card .hr-event-pin", "fx-zoomIn", "2.4s"],
        [".event-card .event-venue", "fx-fadeIn", "2.4s"],
        [".event-card .event-address", "fx-fadeIn", "2.4s"],
        [".hr-timeline-card", "fx-zoomIn", "2s"],
        [".hr-dresscode", "fx-fadeIn", "2s"],
        // Love story alternating text
        [".story-item:nth-child(odd) .story-copy", "fx-fadeInRight", "2.2s"],
        [".story-item:nth-child(even) .story-copy", "fx-fadeInLeft", "2.2s"],
        // Album photo cells
        [".hr-album-grid .album-item", "fx-zoomIn", "2.4s"],
        // RSVP, Guestbook, Gift leads & cards
        [".hr-rsvp-sec .hr-sec-lead", "fx-fadeIn", "2s"],
        [".wish-form-card", "fx-zoomIn", "2s"],
        [".hr-gift-lead", "fx-fadeIn", "2s"],
        // Finale & Footer
        [".hr-finale-card", "fx-zoomIn", "2s"],
        [".hr-footer-script", "fx-zoomIn", "2.8s"],
        [".hr-footer .foot-title", "fx-fadeInUp", "2.4s"],
        [".hr-footer-note", "fx-fadeInUp", "2.6s"],
      ];

      const prepNodes = (specs) => {
        const list = [];
        specs.forEach(([sel, fx, dur]) => {
          document.querySelectorAll(sel).forEach((el) => {
            el.classList.add("hr-reveal", fx);
            el.style.animationDuration = dur;
            list.push(el);
          });
        });
        return list;
      };

      const heroNodes = prepNodes(heroSpecs);
      const scrollNodes = prepNodes(scrollSpecs);

      const triggerHero = () => {
        heroNodes.forEach((el) => el.classList.add("reveal-in"));
      };
      if (document.body.classList.contains("is-hero-ready") || !document.body.classList.contains("no-scroll")) {
        triggerHero();
      } else {
        window.addEventListener("wedding:envelope-opened", triggerHero, { once: true });
      }

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("reveal-in");
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
      );
      scrollNodes.forEach((el) => revealObserver.observe(el));
    }
  })();
})();
