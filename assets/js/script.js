(() => {
  "use strict";

  const STYLE_DESCRIPTIONS = {
    determinate: "Smooth determinate progress with animated shimmer",
    indeterminate: "Continuous bi-directional pulse sweep for unknown durations",
    striped: "Animated diagonal barber-pole stripes over gradient fill",
    segmented: "Crisp segmented block steps for milestone-style feedback",
    neon: "High-contrast cyber glow with leading highlight beacon"
  };

  const THEME_PALETTES = {
    indigo: { start: "#21028a", mid: "#4832aa", end: "#b2a3ec" },
    emerald: { start: "#065f46", mid: "#10b981", end: "#6ee7b7" },
    coral: { start: "#9f1239", mid: "#f43f5e", end: "#fb923c" },
    cyan: { start: "#0e7490", mid: "#06b6d4", end: "#7dd3fc" }
  };

  const STYLE_KEYS = ["determinate", "indeterminate", "striped", "segmented", "neon"];

  const state = {
    progress: 0,
    isRunning: true,
    speed: 1,
    style: "determinate",
    theme: "indigo",
    label: "Loading...",
    lastTimestamp: null,
    rafId: null
  };

  // DOM Elements
  const loadingBar = document.getElementById("loadingBar");
  const loadingFill = document.getElementById("loadingFill");
  const loadingLabel = document.getElementById("loadingLabel");
  const loadingPercent = document.getElementById("loadingPercent");
  const stageHint = document.getElementById("stageHint");
  const statusBadge = document.getElementById("statusBadge");

  const playPauseBtn = document.getElementById("playPauseBtn");
  const restartBtn = document.getElementById("restartBtn");
  const completeBtn = document.getElementById("completeBtn");
  const speedRange = document.getElementById("speedRange");
  const speedValue = document.getElementById("speedValue");
  const customLabelInput = document.getElementById("customLabelInput");

  const styleButtons = document.querySelectorAll("[data-style]");
  const themeButtons = document.querySelectorAll("[data-theme]");
  const jumpButtons = document.querySelectorAll("[data-jump]");

  const codePreview = document.getElementById("codePreview");
  const copyCodeBtn = document.getElementById("copyCodeBtn");
  const shortcutsBtn = document.getElementById("shortcutsBtn");
  const shortcutsModal = document.getElementById("shortcutsModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const toast = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  function updateStatusBadge() {
    if (state.style === "indeterminate") {
      statusBadge.className = state.isRunning ? "status-badge is-running" : "status-badge is-paused";
      statusBadge.innerHTML = state.isRunning
        ? '<i class="fa-solid fa-wave-square" aria-hidden="true"></i><span>Active</span>'
        : '<i class="fa-solid fa-pause" aria-hidden="true"></i><span>Paused</span>';
      return;
    }

    if (state.progress >= 100) {
      statusBadge.className = "status-badge is-complete";
      statusBadge.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>Completed</span>';
      return;
    }

    if (state.isRunning) {
      statusBadge.className = "status-badge is-running";
      statusBadge.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i><span>Running</span>';
    } else {
      statusBadge.className = "status-badge is-paused";
      statusBadge.innerHTML = '<i class="fa-solid fa-pause" aria-hidden="true"></i><span>Paused</span>';
    }
  }

  function updatePlayPauseButton() {
    const icon = playPauseBtn.querySelector("i");
    const label = playPauseBtn.querySelector("span");
    if (state.isRunning) {
      icon.className = "fa-solid fa-pause";
      label.textContent = "Pause";
    } else {
      icon.className = "fa-solid fa-play";
      label.textContent = state.progress >= 100 ? "Replay" : "Resume";
    }
  }

  function renderProgress() {
    const rounded = Math.round(state.progress);
    if (state.style === "indeterminate") {
      loadingPercent.textContent = "Live";
      loadingBar.removeAttribute("aria-valuenow");
    } else {
      loadingFill.style.width = `${state.progress.toFixed(2)}%`;
      loadingPercent.textContent = `${rounded}%`;
      loadingBar.setAttribute("aria-valuenow", String(rounded));
    }

    loadingBar.classList.toggle("is-paused", !state.isRunning);
    updateStatusBadge();
    updatePlayPauseButton();
  }

  function updateSnippet() {
    const palette = THEME_PALETTES[state.theme];
    const durationSec = (2.2 / state.speed).toFixed(2);
    const snippet = [
      `<div class="loading-bar style-${state.style}" role="progressbar" aria-valuenow="${Math.round(state.progress)}" aria-valuemin="0" aria-valuemax="100">`,
      `  <div class="loading-fill" style="width: ${Math.round(state.progress)}%"></div>`,
      `</div>`,
      ``,
      `<style>`,
      `  .loading-bar {`,
      `    width: 100%; height: 26px; background: #1e293b; border-radius: 999px; overflow: hidden;`,
      `  }`,
      `  .loading-fill {`,
      `    height: 100%;`,
      `    background: linear-gradient(90deg, ${palette.start}, ${palette.mid}, ${palette.end});`,
      `    animation-duration: ${durationSec}s;`,
      `  }`,
      `</style>`
    ].join("\n");

    codePreview.textContent = snippet;
  }

  function applyStyle(styleName) {
    state.style = styleName;
    STYLE_KEYS.forEach((key) => {
      loadingBar.classList.toggle(`style-${key}`, key === styleName);
    });

    styleButtons.forEach((btn) => {
      const active = btn.dataset.style === styleName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    stageHint.textContent = STYLE_DESCRIPTIONS[styleName];
    renderProgress();
    updateSnippet();
  }

  function applyTheme(themeName) {
    state.theme = themeName;
    Object.keys(THEME_PALETTES).forEach((key) => {
      loadingBar.classList.toggle(`theme-${key}`, key === themeName);
    });

    themeButtons.forEach((btn) => {
      const active = btn.dataset.theme === themeName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateSnippet();
  }

  function applySpeed(speed) {
    state.speed = speed;
    speedValue.textContent = `${speed.toFixed(2).replace(/\.00$/, ".0")}x`;
    const duration = (2.2 / speed).toFixed(2);
    document.documentElement.style.setProperty("--anim-duration", `${duration}s`);
    updateSnippet();
  }

  function tick(timestamp) {
    if (state.lastTimestamp === null) {
      state.lastTimestamp = timestamp;
    }

    const deltaSeconds = (timestamp - state.lastTimestamp) / 1000;
    state.lastTimestamp = timestamp;

    if (state.isRunning && state.style !== "indeterminate") {
      // Base rate: ~22% per second at 1.0x speed
      state.progress = Math.min(100, state.progress + deltaSeconds * 22 * state.speed);
      if (state.progress >= 100) {
        state.isRunning = false;
      }
      renderProgress();
    }

    state.rafId = requestAnimationFrame(tick);
  }

  function togglePlayPause() {
    if (!state.isRunning && state.progress >= 100) {
      state.progress = 0;
    }
    state.isRunning = !state.isRunning;
    state.lastTimestamp = null;
    renderProgress();
  }

  function restartProgress() {
    state.progress = 0;
    state.isRunning = true;
    state.lastTimestamp = null;
    renderProgress();
    updateSnippet();
  }

  function completeNow() {
    if (state.style === "indeterminate") {
      applyStyle("determinate");
    }
    state.progress = 100;
    state.isRunning = false;
    renderProgress();
    updateSnippet();
  }

  function jumpTo(percent) {
    if (state.style === "indeterminate") {
      applyStyle("determinate");
    }
    state.progress = percent;
    state.isRunning = percent < 100;
    state.lastTimestamp = null;
    renderProgress();
    updateSnippet();
  }

  async function copySnippet() {
    const text = codePreview.textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Code snippet copied to clipboard!");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("Code snippet copied to clipboard!");
    }
  }

  function openShortcutsModal() {
    shortcutsModal.hidden = false;
    closeModalBtn.focus();
  }

  function closeShortcutsModal() {
    shortcutsModal.hidden = true;
    shortcutsBtn.focus();
  }

  // Event Listeners
  playPauseBtn.addEventListener("click", togglePlayPause);
  restartBtn.addEventListener("click", restartProgress);
  completeBtn.addEventListener("click", completeNow);
  copyCodeBtn.addEventListener("click", copySnippet);

  styleButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyStyle(btn.dataset.style));
  });

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => jumpTo(Number(btn.dataset.jump)));
  });

  speedRange.addEventListener("input", (event) => {
    applySpeed(Number(event.target.value));
  });

  customLabelInput.addEventListener("input", (event) => {
    const nextValue = event.target.value.trim();
    state.label = nextValue || "Loading...";
    loadingLabel.textContent = state.label;
  });

  shortcutsBtn.addEventListener("click", openShortcutsModal);
  closeModalBtn.addEventListener("click", closeShortcutsModal);
  shortcutsModal.addEventListener("click", (event) => {
    if (event.target === shortcutsModal) {
      closeShortcutsModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") {
      return;
    }

    if (event.key === "Escape" && !shortcutsModal.hidden) {
      closeShortcutsModal();
      return;
    }

    if (!shortcutsModal.hidden) {
      return;
    }

    if (event.code === "Space") {
      event.preventDefault();
      togglePlayPause();
    } else if (event.key.toLowerCase() === "r") {
      restartProgress();
    } else if (event.key.toLowerCase() === "c") {
      copySnippet();
    } else if (["1", "2", "3", "4", "5"].includes(event.key)) {
      const idx = Number(event.key) - 1;
      applyStyle(STYLE_KEYS[idx]);
    }
  });

  // Initialize
  applyStyle("determinate");
  applyTheme("indigo");
  applySpeed(1);
  renderProgress();
  state.rafId = requestAnimationFrame(tick);
})();
