window.WeddingHallMic = (function () {
  const fallback = "Micro chưa dùng được 😅. Bạn có thể mở link bằng Safari hoặc Chrome để thử giọng Mèo Tom, hoặc chọn câu chúc bên dưới.";
  const formats = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"];
  const rates = [1.48, 1, 0.78];
  let session = null;

  function setPhase(s, phase) {
    s.phase = phase;
    s.overlay.dataset.phase = phase;
    s.character.classList.toggle("mic-listening", phase === "recording");
    s.character.classList.toggle("mic-dancing", phase === "playing");
    s.record.disabled = phase === "requesting" || phase === "decoding";
    s.record.textContent = phase === "recording"
      ? "⏹ Dừng thu"
      : "🎙️ Bấm để nói / hát (tối đa 12 giây)";
    s.replay.disabled = !s.buffer || ["requesting", "recording", "decoding"].includes(phase);
  }

  function suspendMusic(s) {
    if (s.musicHeld) return;
    window.WeddingMusic?.suspendForMic?.();
    s.musicHeld = true;
  }

  function resumeMusic(s) {
    if (!s.musicHeld) return;
    s.musicHeld = false;
    window.WeddingMusic?.resumeAfterMic?.();
  }

  function stopTracks(stream) {
    stream?.getTracks().forEach((track) => track.stop());
  }

  function stopMeter(s) {
    cancelAnimationFrame(s.frame);
    s.frame = 0;
    s.bars.forEach((bar) => bar.style.removeProperty("--mic-level"));
  }

  function startMeter(s, analyser, playing) {
    const bins = new Uint8Array(analyser.frequencyBinCount);
    let lastNote = 0;
    function draw(now) {
      analyser.getByteFrequencyData(bins);
      let peak = 0;
      s.bars.forEach((bar, i) => {
        const level = bins[Math.floor(i * bins.length / (2 * s.bars.length))] / 255;
        peak = Math.max(peak, level);
        bar.style.setProperty("--mic-level", 0.1 + 0.9 * level);
      });
      if (playing && peak > 0.15 && now - lastNote > 225 && s.notes.childElementCount < 6
          && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        lastNote = now;
        const note = document.createElement("span");
        note.className = "mic-note";
        note.textContent = Math.random() < 0.5 ? "♪" : "♫";
        note.style.left = (25 + Math.random() * 50) + "%";
        const timer = setTimeout(removeNote, 1200);
        function removeNote() {
          clearTimeout(timer);
          s.noteTimers.delete(timer);
          note.remove();
        }
        s.noteTimers.add(timer);
        note.addEventListener("animationend", removeNote, { once: true });
        s.notes.append(note);
      }
      s.frame = requestAnimationFrame(draw);
    }
    s.frame = requestAnimationFrame(draw);
  }

  function closeAudioContext(s) {
    const ctx = s.ctx;
    s.ctx = null;
    if (ctx && ctx.state !== "closed") ctx.close().catch(() => {});
  }

  function releaseInput(s) {
    stopTracks(s.stream);
    s.stream = null;
    s.input?.disconnect();
    s.inputAnalyser?.disconnect();
    s.input = null;
    s.inputAnalyser = null;
    clearInterval(s.countdown);
    clearTimeout(s.recordLimit);
    s.clock.textContent = "";
    stopMeter(s);
  }

  function stopPlayback(s) {
    const playback = s.playback;
    if (!playback) return;
    s.playback = null;
    clearTimeout(playback.tail);
    playback.source.onended = null;
    try { playback.source.stop(); } catch {}
    playback.nodes.forEach((node) => node.disconnect());
    stopMeter(s);
    s.noteTimers.forEach((timer) => clearTimeout(timer));
    s.noteTimers.clear();
    s.notes.replaceChildren();
  }

  function clearRecorder(s) {
    if (!s.recorder) return;
    const recorder = s.recorder;
    s.recorder = null;
    recorder.ondataavailable = null;
    recorder.onstop = null;
    recorder.onerror = null;
    if (recorder.state !== "inactive") {
      try { recorder.stop(); } catch {}
    }
  }

  function showFallback(s) {
    if (session !== s) return;
    clearRecorder(s);
    releaseInput(s);
    stopPlayback(s);
    s.chunks = null;
    closeAudioContext(s);
    s.status.textContent = fallback;
    setPhase(s, "idle");
  }

  async function audioContext(s) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!s.ctx) s.ctx = new Context();
    if (s.ctx.state !== "running") await s.ctx.resume();
    return s.ctx;
  }

  async function play(s) {
    if (!s.buffer || !["idle", "decoding", "playing"].includes(s.phase)) return;
    const attempt = ++s.playAttempt;
    stopPlayback(s);
    setPhase(s, "playing");
    try {
      const ctx = await audioContext(s);
      if (session !== s || attempt !== s.playAttempt) return;
      const source = ctx.createBufferSource();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      const playback = { source, nodes: [source, analyser] };
      s.playback = playback;
      source.buffer = s.buffer;
      source.playbackRate.value = rates[s.mode];
      source.connect(analyser);
      analyser.connect(ctx.destination);
      const echo = s.mode === 1;
      if (echo) {
        const delay = ctx.createDelay();
        const feedback = ctx.createGain();
        const wet = ctx.createGain();
        playback.nodes.push(delay, feedback, wet);
        delay.delayTime.value = 0.18;
        feedback.gain.value = 0.3;
        wet.gain.value = 0.35;
        source.connect(delay);
        delay.connect(feedback);
        feedback.connect(delay);
        delay.connect(wet);
        wet.connect(analyser);
      }
      function finish() {
        if (session !== s || s.playback !== playback) return;
        stopPlayback(s);
        setPhase(s, "idle");
        s.status.textContent = "Bạn có thể đổi giọng hoặc nghe lại.";
      }
      source.onended = () => {
        if (echo) playback.tail = setTimeout(finish, 850);
        else finish();
      };
      source.start();
      s.status.textContent = "Đang phát lại…";
      startMeter(s, analyser, true);
    } catch {
      if (attempt === s.playAttempt) showFallback(s);
    }
  }

  function stopRecording(s) {
    if (s.phase !== "recording") return;
    setPhase(s, "decoding");
    s.status.textContent = "Đang chuẩn bị phát lại…";
    try {
      s.recorder.stop();
    } catch {
      showFallback(s);
    } finally {
      releaseInput(s);
    }
  }

  async function startRecording(s) {
    if (!["idle", "playing"].includes(s.phase)) return;
    const attempt = ++s.playAttempt;
    stopPlayback(s);
    setPhase(s, "requesting");
    s.status.textContent = "Đang xin quyền sử dụng micro…";
    try {
      const Recorder = window.MediaRecorder;
      if (!navigator.mediaDevices?.getUserMedia || !Recorder) {
        showFallback(s);
        return;
      }
      const audioReady = audioContext(s);
      const streamReady = navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      }).then((stream) => {
        if (session !== s || attempt !== s.playAttempt || s.phase !== "requesting") {
          stopTracks(stream);
          return null;
        }
        s.stream = stream;
        return stream;
      });
      const [ctx, stream] = await Promise.all([audioReady, streamReady]);
      if (session !== s || attempt !== s.playAttempt || !stream) return;
      const mimeType = formats.find((type) => Recorder.isTypeSupported?.(type));
      const recorder = mimeType ? new Recorder(stream, { mimeType }) : new Recorder(stream);
      s.recorder = recorder;
      s.chunks = [];
      recorder.ondataavailable = ({ data }) => {
        if (session === s && s.recorder === recorder && data.size) s.chunks.push(data);
      };
      recorder.onerror = () => {
        if (s.recorder === recorder) showFallback(s);
      };
      recorder.onstop = async () => {
        if (session !== s || s.recorder !== recorder) return;
        releaseInput(s);
        setPhase(s, "decoding");
        const blob = new Blob(s.chunks, { type: recorder.mimeType || s.chunks[0]?.type || mimeType });
        clearRecorder(s);
        s.chunks = null;
        try {
          const bytes = await blob.arrayBuffer();
          if (session !== s) return;
          // Safari cũ trả kết quả qua callback, các bản mới cũng hỗ trợ Promise.
          const buffer = await new Promise((resolve, reject) => {
            const result = ctx.decodeAudioData(bytes, resolve, reject);
            result?.then(resolve, reject);
          });
          if (session !== s) return;
          s.buffer = buffer;
          await play(s);
        } catch {
          showFallback(s);
        }
      };
      s.input = ctx.createMediaStreamSource(stream);
      s.inputAnalyser = ctx.createAnalyser();
      s.inputAnalyser.fftSize = 256;
      s.input.connect(s.inputAnalyser);
      recorder.start();
      s.buffer = null;
      const deadline = performance.now() + 12000;
      function updateClock() {
        s.clock.textContent = Math.max(0, Math.ceil((deadline - performance.now()) / 1000)) + " giây";
      }
      setPhase(s, "recording");
      s.status.textContent = "Đang thu âm…";
      updateClock();
      s.countdown = setInterval(updateClock, 100);
      s.recordLimit = setTimeout(() => stopRecording(s), 12000);
      startMeter(s, s.inputAnalyser, false);
    } catch {
      showFallback(s);
    }
  }

  function closeMicModal() {
    const s = session;
    if (!s) return;
    session = null;
    clearRecorder(s);
    releaseInput(s);
    stopPlayback(s);
    s.chunks = null;
    s.buffer = null;
    closeAudioContext(s);
    resumeMusic(s);
    setPhase(s, "idle");
    document.removeEventListener("keydown", s.onKeyDown, true);
    window.removeEventListener("pagehide", closeMicModal);
    s.overlay.onclick = null;
    s.overlay.remove();
    if (s.previousFocus?.isConnected) s.previousFocus.focus();
    s.onClose?.();
  }

  function openMicModal({ charSVG, playerName, pickLine, onShareLine, onClose }) {
    closeMicModal();
    const overlay = document.createElement("div");
    overlay.id = "modal-mic";
    overlay.className = "mic-overlay";
    overlay.innerHTML = `
      <section class="mic-dialog" role="dialog" aria-modal="true" aria-labelledby="mic-title">
        <button class="mic-close" type="button" aria-label="Đóng">✕</button>
        <h2 id="mic-title">🎤 Sân khấu Cầm Mic</h2>
        <div class="mic-layout">
          <div class="mic-stage">
            <div class="mic-notes" aria-hidden="true"></div>
            <div class="mic-character" aria-hidden="true"></div>
            <svg class="mic-stand" viewBox="0 0 115 128" aria-hidden="true">
              <ellipse cx="57" cy="116" rx="53" ry="10" fill="#3c1019"/>
              <path d="M22 78h71l-8 39H30z" fill="#8d192d" stroke="#f5c875" stroke-width="3"/>
              <path d="M15 72h85v10H15z" fill="#f5c875"/>
              <path d="M58 71V41l-14-16" fill="none" stroke="#f5c875" stroke-width="4"/>
              <rect x="24" y="14" width="28" height="13" rx="6" transform="rotate(23 38 20)" fill="#38222b" stroke="#ffe1a3" stroke-width="2"/>
              <text x="57" y="108" fill="#ffe1a3" font-size="25" text-anchor="middle">囍</text>
            </svg>
            <strong class="mic-name"></strong>
          </div>
          <div class="mic-controls">
            <button class="mic-record mic-primary" type="button"></button>
            <div class="mic-meter-row">
              <div class="mic-meter" aria-hidden="true"></div>
              <span class="mic-clock" aria-label="Thời gian còn lại"></span>
            </div>
            <div class="mic-modes" role="group" aria-label="Chọn giọng phát lại">
              <button type="button" aria-pressed="true">🐱 Giọng Mèo Tom</button>
              <button type="button" aria-pressed="false">🎤 Giọng thật (vang sân khấu nhẹ)</button>
              <button type="button" aria-pressed="false">🐻 Giọng trầm hài</button>
            </div>
            <button class="mic-replay" type="button">🔊 Nghe lại</button>
            <p class="mic-status" role="status"></p>
            <div class="mic-text">
              <h3>Hát/chúc bằng chữ</h3>
              <p class="mic-line" aria-live="polite"></p>
              <div class="mic-text-actions">
                <button class="mic-pick" type="button">🎲 Đổi câu</button>
                <button class="mic-share mic-primary" type="button">📣 Hát lên sân khấu</button>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    const find = (selector) => overlay.querySelector(selector);
    const meter = find(".mic-meter");
    const bars = Array.from({ length: 20 }, () => document.createElement("span"));
    meter.append(...bars);
    const s = {
      overlay, bars, onClose, noteTimers: new Set(), mode: 0, playAttempt: 0, previousFocus: document.activeElement,
      character: find(".mic-character"), notes: find(".mic-notes"),
      record: find(".mic-record"), clock: find(".mic-clock"),
      replay: find(".mic-replay"), status: find(".mic-status"),
    };
    s.character.innerHTML = charSVG;
    find(".mic-name").textContent = playerName;
    const line = find(".mic-line");
    line.textContent = pickLine();
    session = s;
    suspendMusic(s);
    setPhase(s, "idle");
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) s.status.textContent = fallback;
    s.record.onclick = () => s.phase === "recording" ? stopRecording(s) : startRecording(s);
    s.replay.onclick = () => play(s);
    const modes = [...overlay.querySelectorAll(".mic-modes button")];
    modes.forEach((button, index) => {
      button.onclick = () => {
        if (s.mode === index) return;
        s.mode = index;
        modes.forEach((mode) => mode.setAttribute("aria-pressed", String(mode === button)));
        if (s.phase === "idle" || s.phase === "playing") play(s);
      };
    });
    find(".mic-pick").onclick = () => { line.textContent = pickLine(); };
    find(".mic-share").onclick = () => {
      if (session !== s) return;
      closeMicModal();
      onShareLine?.(line.textContent);
    };
    const closeButton = find(".mic-close");
    closeButton.onclick = closeMicModal;
    overlay.onclick = (event) => { if (event.target === overlay) closeMicModal(); };
    s.onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeMicModal();
      }
      if (event.key === "Tab") {
        const buttons = overlay.querySelectorAll("button:not(:disabled)");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const active = document.activeElement;
        if (!overlay.contains(active) || (event.shiftKey ? active === first : active === last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
    };
    document.addEventListener("keydown", s.onKeyDown, true);
    window.addEventListener("pagehide", closeMicModal);
    document.body.append(overlay);
    closeButton.focus();
  }

  return { openMicModal, closeMicModal };
})();
