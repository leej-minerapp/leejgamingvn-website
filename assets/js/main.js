(() => {
  "use strict";

  const config = window.PROFILE_CONFIG;
  if (!config) {
    console.error("Không tìm thấy window.PROFILE_CONFIG trong config.js");
    return;
  }

  // ==========================================================================
  // SVG ICONS (UI, BRANDS, GAMES, AVATAR EMBLEM)
  // ==========================================================================
  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    volumeOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    volumeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,

    // Brand Social Icons
    facebook: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="22" fill="#1877F2"/><path d="M29.8 30.8l1-6.5h-6.2v-4.2c0-1.8.9-3.5 3.7-3.5h2.8V11s-2.6-.4-5-.4c-5.1 0-8.4 3.1-8.4 8.7v4.9h-5.7v6.5h5.7V45.8c1.1.2 2.3.3 3.5.3s2.4-.1 3.5-.3V30.8h5.1z" fill="#FFFFFF"/></svg>`,
    youtube: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M45.1 14.3a5.7 5.7 0 0 0-4-4C37.6 9.3 24 9.3 24 9.3s-13.6 0-17.1 1a5.7 5.7 0 0 0-4 4C2 17.9 2 24 2 24s0 6.1.9 9.7a5.7 5.7 0 0 0 4 4c3.5 1 17.1 1 17.1 1s13.6 0 17.1-1a5.7 5.7 0 0 0 4-4c.9-3.6.9-9.7.9-9.7s0-6.1-.9-9.7z" fill="#FF0000"/><polygon points="19.5,30.2 31,24 19.5,17.8" fill="#FFFFFF"/></svg>`,
    tiktok: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="44" rx="12" fill="#111111"/><path d="M33.2 17.5a7.2 7.2 0 0 1-5.6-6.3V9.5h-4.7v20.4a4.3 4.3 0 0 1-4.3 3.7 4.3 4.3 0 0 1-4.3-4.3 4.3 4.3 0 0 1 4.3-4.3c.4 0 .8.1 1.2.2v-4.8a9.2 9.2 0 0 0-1.2-.1 9.1 9.1 0 0 0-9.1 9.1 9.1 9.1 0 0 0 9.1 9.1 9.1 9.1 0 0 0 9.1-9.1V19.6a12 12 0 0 0 7 2.2v-4.4c-.5.1-1 .1-1.5.1z" fill="#25F4EE" transform="translate(-1.3,-1.1)"/><path d="M33.2 17.5a7.2 7.2 0 0 1-5.6-6.3V9.5h-4.7v20.4a4.3 4.3 0 0 1-4.3 3.7 4.3 4.3 0 0 1-4.3-4.3 4.3 4.3 0 0 1 4.3-4.3c.4 0 .8.1 1.2.2v-4.8a9.2 9.2 0 0 0-1.2-.1 9.1 9.1 0 0 0-9.1 9.1 9.1 9.1 0 0 0 9.1 9.1 9.1 9.1 0 0 0 9.1-9.1V19.6a12 12 0 0 0 7 2.2v-4.4c-.5.1-1 .1-1.5.1z" fill="#FE2C55" transform="translate(1.3,1.1)"/><path d="M33.2 17.5a7.2 7.2 0 0 1-5.6-6.3V9.5h-4.7v20.4a4.3 4.3 0 0 1-4.3 3.7 4.3 4.3 0 0 1-4.3-4.3 4.3 4.3 0 0 1 4.3-4.3c.4 0 .8.1 1.2.2v-4.8a9.2 9.2 0 0 0-1.2-.1 9.1 9.1 0 0 0-9.1 9.1 9.1 9.1 0 0 0 9.1 9.1 9.1 9.1 0 0 0 9.1-9.1V19.6a12 12 0 0 0 7 2.2v-4.4c-.5.1-1 .1-1.5.1z" fill="#FFFFFF"/></svg>`,
    discord: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="44" rx="12" fill="#5865F2"/><path d="M33.8 15.1a24.3 24.3 0 0 0-6-1.9.1.1 0 0 0-.1.1c-.3.5-.5 1.1-.7 1.5a22.4 22.4 0 0 0-6.7 0c-.2-.5-.5-1.1-.8-1.5a.1.1 0 0 0-.1-.1 24.2 24.2 0 0 0-6 1.9.1.1 0 0 0 0 .1c-3.8 5.7-4.9 11.3-4.3 16.8a.1.1 0 0 0 0 .1 24.5 24.5 0 0 0 7.4 3.7.1.1 0 0 0 .1 0c.6-.8 1.1-1.6 1.5-2.5a.1.1 0 0 0-.1-.1 16.1 16.1 0 0 1-2.3-1.1.1.1 0 0 1 0-.2c.2-.1.3-.2.5-.4a.1.1 0 0 1 .1 0c4.8 2.2 10 2.2 14.8 0a.1.1 0 0 1 .1 0c.1.1.3.2.5.4a.1.1 0 0 1 0 .2c-.7.4-1.5.8-2.3 1.1a.1.1 0 0 0-.1.1c.4.9.9 1.7 1.5 2.5a.1.1 0 0 0 .1 0 24.4 24.4 0 0 0 7.4-3.7.1.1 0 0 0 0-.1c.6-6.4-1-11.9-4.4-16.8a.1.1 0 0 0 0-.1zM18.7 28.6c-1.5 0-2.7-1.3-2.7-3s1.2-3 2.7-3c1.5 0 2.7 1.3 2.7 3s-1.2 3-2.7 3zm9.8 0c-1.5 0-2.7-1.3-2.7-3s1.2-3 2.7-3c1.5 0 2.7 1.3 2.7 3s-1.2 3-2.7 3z" fill="#FFFFFF"/></svg>`,

    // Bespoke Game Icons (LoL / TFT Crest & Minecraft Grass Block)
    lol: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="17" fill="#0B1E2D" stroke="#C89B3C" stroke-width="2.2"/><circle cx="20" cy="20" r="13" fill="none" stroke="#C89B3C" stroke-opacity="0.45" stroke-width="1.2"/><path d="M14 10.5h5.2v15.2h8.2L26 30H14V10.5z" fill="#F0E6D2"/><path d="M14 10.5h5.2v3H14z" fill="#C89B3C"/></svg>`,
    minecraft: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><polygon points="20,4 35,12 20,20 5,12" fill="#52B748"/><polygon points="5,12 20,20 20,36 5,28" fill="#7D5538"/><polygon points="35,12 20,20 20,36 35,28" fill="#5E3E26"/><polygon points="5,12 20,20 20,25 5,17" fill="#449C3B"/><polygon points="35,12 20,20 20,25 35,17" fill="#357F2E"/><rect x="10" y="23" width="3" height="3" fill="#63422A"/><rect x="25" y="26" width="3" height="3" fill="#4A301D"/></svg>`,
    gamepad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,

    // Intentional Monogram Avatar Emblem (LeeJ)
    avatarEmblem: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biểu trưng LeeJ">
      <defs>
        <linearGradient id="lj-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#131D31"/>
          <stop offset="100%" stop-color="#0B1120"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#lj-bg)"/>
      <polygon points="64,12 110,38 110,90 64,116 18,90 18,38" fill="none" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="2"/>
      <polygon points="64,20 103,42 103,86 64,108 25,86 25,42" fill="#18253E" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.5"/>
      <path d="M40 42h10v34h16v9H40V42z" fill="#F8FAFC"/>
      <path d="M74 42h10v30c0 9-5.5 14-14.5 14-4.2 0-7.6-1-10.2-2.6l3.2-7.6c1.8 1 4 1.7 6.3 1.7 3.4 0 5.2-1.8 5.2-5.7V42z" fill="#38BDF8"/>
    </svg>`
  };

  // ==========================================================================
  // TOAST & CLIPBOARD
  // ==========================================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  const copyButtonTimers = new WeakMap();

  function setupCopyButton(btn, ariaLabel) {
    btn.innerHTML = ICONS.copy;
    btn.setAttribute("aria-label", ariaLabel);
    btn.setAttribute("title", ariaLabel);
  }

  function flashCopySuccess(btn) {
    if (!btn) return;
    btn.innerHTML = ICONS.check;
    btn.classList.add("is-copied");
    clearTimeout(copyButtonTimers.get(btn));
    const timer = setTimeout(() => {
      btn.innerHTML = ICONS.copy;
      btn.classList.remove("is-copied");
    }, 1500);
    copyButtonTimers.set(btn, timer);
  }

  async function copyToClipboard(text, label, triggerBtn = null) {
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.top = "-9999px";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        copied = document.execCommand("copy");
        document.body.removeChild(tempInput);
      } catch (_) {
        copied = false;
      }
    }

    if (copied) {
      flashCopySuccess(triggerBtn);
      showToast(`Đã sao chép ${label}: ${text}`);
    } else {
      showToast("Không thể sao chép tự động, vui lòng sao chép thủ công.");
    }
  }

  // ==========================================================================
  // THEME (DARK SPACE DEFAULT / LIGHT SKY TOGGLE — ICON ONLY)
  // ==========================================================================
  const THEME_STORAGE_KEY = "leej-profile-theme";
  const themeToggleBtn = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    const validTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", validTheme);
    themeToggleBtn.innerHTML = validTheme === "dark" ? ICONS.moon : ICONS.sun;
    themeToggleBtn.setAttribute("aria-pressed", String(validTheme === "light"));
    try {
      localStorage.setItem(THEME_STORAGE_KEY, validTheme);
    } catch (_) {
      // Bỏ qua nếu trình duyệt hạn chế storage
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_) {
      return null;
    }
  })();

  applyTheme(savedTheme || config.appearance?.defaultTheme || "dark");

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(next === "dark" ? "Đã chuyển sang chế độ Tối" : "Đã chuyển sang chế độ Sáng");
  });

  // ==========================================================================
  // MUSIC PLAYER (NO AUTOPLAY, ICON-ONLY BUTTON, IN-FLOW PANEL)
  // ==========================================================================
  const audioEl = document.getElementById("bg-audio");
  const audioTogglePanelBtn = document.getElementById("audio-toggle-panel");

  const musicPanel = document.getElementById("music-player-panel");
  const playerTrackTitle = document.getElementById("player-track-title");
  const playerTime = document.getElementById("player-time");
  const playerCloseBtn = document.getElementById("player-close-btn");
  const playerPlayBtn = document.getElementById("player-play-btn");
  const playerMuteBtn = document.getElementById("player-mute-btn");
  const playerVolDown = document.getElementById("player-vol-down");
  const playerVolUp = document.getElementById("player-vol-up");
  const playerVolSlider = document.getElementById("player-vol-slider");
  const playerVolValue = document.getElementById("player-vol-value");
  const playerProgressBar = document.getElementById("player-progress-bar");
  const playerProgressFill = document.getElementById("player-progress-fill");
  const visualizerCanvas = document.getElementById("audio-visualizer");

  const audioCfg = config.audio || {};
  if (audioCfg.src) {
    audioEl.src = audioCfg.src;
  }
  if (audioCfg.title) {
    playerTrackTitle.textContent = audioCfg.title;
  }

  const initialVolume =
    typeof audioCfg.volume === "number" ? Math.min(1, Math.max(0, audioCfg.volume)) : 0.7;
  audioEl.volume = initialVolume;
  audioEl.loop = Boolean(audioCfg.loop);

  let lastNonZeroVolume = initialVolume > 0 ? initialVolume : 0.7;
  let audioCtx = null;
  let analyser = null;
  let frequencyData = null;

  function setupWebAudio() {
    if (audioCtx || window.location.protocol === "file:") return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
      const source = audioCtx.createMediaElementSource(audioEl);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.8;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      frequencyData = new Uint8Array(analyser.frequencyBinCount);
    } catch (_) {
      audioCtx = null;
      analyser = null;
    }
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function updateVolumeUI() {
    const effectivePct = audioEl.muted ? 0 : Math.round(audioEl.volume * 100);
    playerVolSlider.value = String(effectivePct);
    playerVolValue.textContent = `${effectivePct}%`;
    const isMuted = audioEl.muted || audioEl.volume === 0;
    playerMuteBtn.innerHTML = isMuted ? ICONS.volumeOff : ICONS.volumeOn;
    playerMuteBtn.title = isMuted ? "Bật âm thanh" : "Tắt âm thanh";
    playerMuteBtn.setAttribute("aria-label", isMuted ? "Bật âm thanh" : "Tắt âm thanh");
  }

  function updatePlayerUI() {
    const isPlaying = !audioEl.paused && !audioEl.ended;
    const isPanelOpen = !musicPanel.classList.contains("hidden");

    audioTogglePanelBtn.classList.toggle("is-active", isPanelOpen || isPlaying);
    audioTogglePanelBtn.classList.toggle("is-playing", isPlaying);
    audioTogglePanelBtn.setAttribute("aria-expanded", String(isPanelOpen));
    audioTogglePanelBtn.innerHTML = isPlaying
      ? `<span class="mini-eq" aria-hidden="true"><span></span><span></span><span></span></span>`
      : ICONS.music;

    musicPanel.classList.toggle("is-playing", isPlaying);
    playerPlayBtn.innerHTML = isPlaying
      ? `${ICONS.pause}<span>Dừng</span>`
      : `${ICONS.play}<span>Phát</span>`;
    playerPlayBtn.title = isPlaying ? "Dừng nhạc" : "Phát nhạc";
    updateVolumeUI();
  }

  function updateProgressUI() {
    const current = audioEl.currentTime || 0;
    const duration = audioEl.duration || 0;
    const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
    playerProgressFill.style.width = `${pct}%`;
    playerProgressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    playerTime.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
  }

  function setVolume(nextVol) {
    const clamped = Math.min(1, Math.max(0, Math.round(nextVol * 100) / 100));
    audioEl.volume = clamped;
    if (clamped > 0) {
      lastNonZeroVolume = clamped;
      audioEl.muted = false;
    } else {
      audioEl.muted = true;
    }
    updatePlayerUI();
  }

  function startPlaybackImmediate() {
    setupWebAudio();
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    if (audioEl.ended) {
      audioEl.currentTime = 0;
    }
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          updatePlayerUI();
        })
        .catch((err) => {
          console.error("Không thể phát nhạc:", err);
          updatePlayerUI();
          showToast("Không thể phát nhạc nền — hãy kiểm tra quyền phát âm thanh của trình duyệt.");
        });
    }
    updatePlayerUI();
  }

  function togglePlayAudio() {
    if (!audioEl.paused && !audioEl.ended) {
      audioEl.pause();
      updatePlayerUI();
      return;
    }
    startPlaybackImmediate();
  }

  // Bấm icon nhạc góc trên phải:
  // - Đang tắt/ẩn -> mở player nổi và gọi audio.play() NGAY trong cú bấm này
  // - Đang mở/phát -> tạm dừng nhạc và thu gọn player
  audioTogglePanelBtn.addEventListener("click", () => {
    const isPanelHidden = musicPanel.classList.contains("hidden");
    const isPlaying = !audioEl.paused && !audioEl.ended;

    if (isPanelHidden || !isPlaying) {
      musicPanel.classList.remove("hidden");
      startPlaybackImmediate();
    } else {
      audioEl.pause();
      musicPanel.classList.add("hidden");
      updatePlayerUI();
    }
  });

  // Nút đóng ✕ trong player: tạm dừng nhạc và đóng player
  playerCloseBtn.addEventListener("click", () => {
    audioEl.pause();
    musicPanel.classList.add("hidden");
    updatePlayerUI();
  });

  playerPlayBtn.addEventListener("click", togglePlayAudio);

  playerMuteBtn.addEventListener("click", () => {
    if (audioEl.muted || audioEl.volume === 0) {
      audioEl.muted = false;
      if (audioEl.volume === 0) {
        audioEl.volume = lastNonZeroVolume;
      }
    } else {
      audioEl.muted = true;
    }
    updatePlayerUI();
  });

  playerVolDown.addEventListener("click", () => {
    setVolume((audioEl.muted ? 0 : audioEl.volume) - 0.1);
  });

  playerVolUp.addEventListener("click", () => {
    setVolume((audioEl.muted ? 0 : audioEl.volume) + 0.1);
  });

  playerVolSlider.addEventListener("input", (e) => {
    setVolume(Number(e.target.value) / 100);
  });

  playerProgressBar.addEventListener("click", (e) => {
    if (!audioEl.duration) return;
    const rect = playerProgressBar.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    audioEl.currentTime = ratio * audioEl.duration;
    updateProgressUI();
  });

  audioEl.addEventListener("play", updatePlayerUI);
  audioEl.addEventListener("pause", updatePlayerUI);
  audioEl.addEventListener("ended", () => {
    updatePlayerUI();
    updateProgressUI();
  });
  audioEl.addEventListener("loadedmetadata", updateProgressUI);
  audioEl.addEventListener("timeupdate", updateProgressUI);

  function initAudioVisualizer() {
    const ctx = visualizerCanvas?.getContext("2d");
    if (!ctx) return;

    const barCount = 32;
    const heights = new Array(barCount).fill(3);
    let phase = 0;

    function draw() {
      const w = visualizerCanvas.width;
      const h = visualizerCanvas.height;
      ctx.clearRect(0, 0, w, h);

      const isPlaying = !audioEl.paused && !audioEl.ended;
      const effectiveVol = audioEl.muted ? 0 : audioEl.volume;
      const isLight = document.documentElement.getAttribute("data-theme") === "light";

      let hasLiveFreq = false;
      if (analyser && frequencyData && isPlaying && effectiveVol > 0) {
        analyser.getByteFrequencyData(frequencyData);
        for (let i = 0; i < frequencyData.length; i++) {
          if (frequencyData[i] > 0) {
            hasLiveFreq = true;
            break;
          }
        }
      }

      phase += isPlaying ? 0.14 : 0.02;

      const gap = 3;
      const barW = (w - 16 - gap * (barCount - 1)) / barCount;
      ctx.fillStyle = isLight ? "#0284c7" : "#38bdf8";

      for (let i = 0; i < barCount; i++) {
        let target = 3;
        if (isPlaying && effectiveVol > 0) {
          if (hasLiveFreq) {
            const idx = Math.min(frequencyData.length - 1, Math.floor((i / barCount) * frequencyData.length));
            target = Math.max(4, (frequencyData[idx] / 255) * (h - 8) * Math.max(0.35, effectiveVol));
          } else {
            const center = 1 - Math.abs(i - (barCount - 1) / 2) / ((barCount - 1) / 2);
            const wave = (Math.sin(phase * 1.4 + i * 0.5) * 0.5 + 0.5) * (0.45 + center * 0.55);
            target = Math.max(4, wave * (h - 8) * Math.max(0.3, effectiveVol));
          }
        }
        heights[i] += (target - heights[i]) * 0.24;
        const barH = heights[i];
        const x = 8 + i * (barW + gap);
        const y = (h - barH) / 2;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barW, barH, 2);
        } else {
          ctx.rect(x, y, barW, barH);
        }
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    draw();
  }

  updatePlayerUI();
  updateProgressUI();
  initAudioVisualizer();

  // ==========================================================================
  // RENDER PROFILE
  // ==========================================================================
  const profile = config.profile || {};
  document.title = `${profile.name || "LeeJ"} — Thông tin cá nhân & Donate`;

  const avatarEl = document.getElementById("profile-avatar");
  if (profile.avatar) {
    const img = document.createElement("img");
    img.src = profile.avatar;
    img.alt = `Ảnh đại diện ${profile.name || "LeeJ"}`;
    avatarEl.appendChild(img);
  } else {
    avatarEl.innerHTML = ICONS.avatarEmblem;
  }

  document.getElementById("profile-name").textContent = profile.name || "LeeJ";
  document.getElementById("profile-realname").textContent = profile.realName || "";
  document.getElementById("profile-status-text").textContent = profile.status || "Online";
  document.getElementById("profile-bio").textContent = profile.bio || "";

  const badgesContainer = document.getElementById("profile-badges");
  (profile.badges || []).forEach((label) => {
    const span = document.createElement("span");
    span.className = "badge-pill";
    span.textContent = typeof label === "string" ? label : label.label;
    badgesContainer.appendChild(span);
  });

  // ==========================================================================
  // RENDER SOCIALS (LOCAL OFFICIAL ICONS, UNIFIED 56x56 BOX)
  // ==========================================================================
  const SOCIAL_ICON_FILES = {
    facebook: "assets/icons/facebook.svg",
    youtube: "assets/icons/youtube.svg",
    tiktok: "assets/icons/tiktok.svg",
    discord: "assets/icons/discord.svg"
  };

  const socialsGrid = document.getElementById("socials-grid");
  (config.socials || []).forEach((item) => {
    const link = document.createElement("a");
    link.className = "social-card" + (item.fullWidth ? " is-full-width" : "");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute(
      "aria-label",
      item.ctaHint
        ? `Mở ${item.name} ${item.subtitle || ""} — ${item.ctaHint}`
        : `Mở ${item.name} ${item.subtitle || ""}`
    );
    if (item.color) {
      link.style.setProperty("--social-color", item.color);
    }

    let iconHtml = ICONS.gamepad;
    if (item.id === "github") {
      iconHtml = ICONS.github;
    } else if (SOCIAL_ICON_FILES[item.id]) {
      iconHtml = `<img src="${SOCIAL_ICON_FILES[item.id]}" alt="${escapeHtml(item.name)}" width="34" height="34" />`;
    }

    const hintHtml = item.ctaHint
      ? `<span class="social-cta-hint">${escapeHtml(item.ctaHint)}</span>`
      : "";

    link.innerHTML = `
      <span class="social-icon-box" aria-hidden="true">${iconHtml}</span>
      <span class="social-meta">
        <span class="social-name">${escapeHtml(item.name)}</span>
        <span class="social-sub">${escapeHtml(item.subtitle || "")}</span>
      </span>
      <span class="social-right" aria-hidden="true">
        ${hintHtml}
        <span class="social-arrow">↗</span>
      </span>
    `;
    socialsGrid.appendChild(link);
  });

  // ==========================================================================
  // RENDER GAME IDS (OFFICIAL LOCAL ICONS: TFT ONLY & MINECRAFT PIXEL)
  // ==========================================================================
  function renderGameIconBox(iconType) {
    if (iconType === "lol" || iconType === "tft") {
      return `
        <span class="game-icon-box" aria-hidden="true">
          <img src="assets/icons/tft.svg" alt="Teamfight Tactics" width="38" height="38" class="is-tft" />
        </span>
      `;
    }
    if (iconType === "minecraft") {
      return `
        <span class="game-icon-box" aria-hidden="true">
          <img src="assets/icons/minecraft-icon.png" alt="Minecraft" width="36" height="36" class="is-pixelated" />
        </span>
      `;
    }
    return `<span class="game-icon-box" aria-hidden="true">${ICONS.gamepad}</span>`;
  }

  const gamesList = document.getElementById("games-list");
  (config.games || []).forEach((game) => {
    const card = document.createElement("div");
    card.className = "game-card";

    card.innerHTML = `
      <div class="game-left">
        ${renderGameIconBox(game.icon)}
        <div class="game-details">
          <div class="game-name">${escapeHtml(game.name)}</div>
          <div class="game-meta">${escapeHtml(game.meta || "")}</div>
        </div>
      </div>
      <div class="game-right">
        <code class="mono-value game-id-pill">${escapeHtml(game.id)}</code>
        <button class="btn btn-copy game-copy-btn" type="button"></button>
      </div>
    `;

    const copyBtn = card.querySelector(".game-copy-btn");
    const ariaLabel = game.copyAriaLabel || `Sao chép ${game.name} ${game.id}`;
    setupCopyButton(copyBtn, ariaLabel);
    copyBtn.addEventListener("click", () => {
      copyToClipboard(game.id, game.toastLabel || game.name, copyBtn);
    });

    gamesList.appendChild(card);
  });

  // ==========================================================================
  // RENDER DONATE (MB BANK + VIETQR + SUGGESTED AMOUNTS + MODAL)
  // ==========================================================================
  const donateCfg = config.donate || {};
  const acc = donateCfg.account || {};

  document.getElementById("donate-title-text").textContent = donateCfg.title || "Ủng hộ / Donate";
  document.getElementById("donate-description").textContent = donateCfg.description || "";
  document.getElementById("donate-bank-name").textContent = acc.bankName || "MB Bank";
  document.getElementById("donate-account-no").textContent = acc.accountNo || "";
  document.getElementById("donate-account-name").textContent = acc.accountName || "";
  document.getElementById("donate-add-info").textContent = acc.addInfo || "";

  const copyAccountBtn = document.getElementById("copy-account-btn");
  const copyOwnerBtn = document.getElementById("copy-owner-btn");
  const copyNoteBtn = document.getElementById("copy-note-btn");

  setupCopyButton(copyAccountBtn, "Sao chép số tài khoản");
  setupCopyButton(copyOwnerBtn, "Sao chép chủ tài khoản");
  setupCopyButton(copyNoteBtn, "Sao chép nội dung chuyển khoản");

  const qrImg = document.getElementById("donate-qr-img");
  const qrPreviewBtn = document.getElementById("qr-preview-btn");
  const qrModal = document.getElementById("qr-modal");
  const modalBankTitle = document.getElementById("modal-bank-title");
  const modalAccountSummary = document.getElementById("modal-account-summary");
  const modalQrImg = document.getElementById("modal-qr-img");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const amountChipsContainer = document.getElementById("donate-amount-chips");

  let selectedAmount = null;

  function buildVietQrUrl(amount) {
    const template = acc.qrTemplate || "compact2";
    const params = new URLSearchParams();
    if (amount) params.set("amount", String(amount));
    if (acc.accountName) params.set("accountName", acc.accountName);
    if (acc.addInfo) params.set("addInfo", acc.addInfo);
    return `https://img.vietqr.io/image/${encodeURIComponent(acc.bankId)}-${encodeURIComponent(acc.accountNo)}-${encodeURIComponent(template)}.png?${params.toString()}`;
  }

  function formatVnd(amount) {
    return `${Number(amount).toLocaleString("vi-VN")}đ`;
  }

  function updateQrDisplay() {
    const url = buildVietQrUrl(selectedAmount);
    qrImg.src = url;
    if (!qrModal.classList.contains("hidden")) {
      modalQrImg.src = url;
    }
  }

  const suggestedAmounts = donateCfg.suggestedAmounts || [];
  const chipOptions = [
    { value: null, label: "Tự chọn" },
    ...suggestedAmounts.map((amt) => ({ value: amt, label: formatVnd(amt) }))
  ];

  chipOptions.forEach((opt) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "amount-chip" + (opt.value === null ? " active" : "");
    chip.textContent = opt.label;
    chip.setAttribute("aria-pressed", String(opt.value === null));
    chip.addEventListener("click", () => {
      selectedAmount = opt.value;
      Array.from(amountChipsContainer.children).forEach((el) => {
        const isThis = el === chip;
        el.classList.toggle("active", isThis);
        el.setAttribute("aria-pressed", String(isThis));
      });
      updateQrDisplay();
    });
    amountChipsContainer.appendChild(chip);
  });

  updateQrDisplay();

  copyAccountBtn.addEventListener("click", () => {
    copyToClipboard(acc.accountNo, "số tài khoản", copyAccountBtn);
  });

  copyOwnerBtn.addEventListener("click", () => {
    copyToClipboard(acc.accountName, "chủ tài khoản", copyOwnerBtn);
  });

  copyNoteBtn.addEventListener("click", () => {
    copyToClipboard(acc.addInfo, "nội dung chuyển khoản", copyNoteBtn);
  });

  function openQrModal() {
    modalBankTitle.textContent = acc.bankName || "MB Bank";
    const amountSuffix = selectedAmount ? ` • ${formatVnd(selectedAmount)}` : "";
    modalAccountSummary.textContent = `${acc.accountNo} • ${acc.accountName}${amountSuffix}`;
    modalQrImg.src = buildVietQrUrl(selectedAmount);
    qrModal.classList.remove("hidden");
    modalCloseBtn.focus();
  }

  function closeQrModal() {
    qrModal.classList.add("hidden");
    qrPreviewBtn.focus();
  }

  qrPreviewBtn.addEventListener("click", openQrModal);
  modalCloseBtn.addEventListener("click", closeQrModal);
  qrModal.addEventListener("click", (e) => {
    if (e.target === qrModal) closeQrModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !qrModal.classList.contains("hidden")) {
      closeQrModal();
    }
  });

  // ==========================================================================
  // FOOTER
  // ==========================================================================
  document.getElementById("footer-text").textContent =
    config.footer?.text || `© ${new Date().getFullYear()} ${profile.name || "LeeJ"}`;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
