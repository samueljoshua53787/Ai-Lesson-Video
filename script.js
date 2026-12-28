/* ==========================================================================
   AI Lesson Video Generator — Interactive Prototype Script
   Plain JavaScript, no dependencies, no API keys.
   ========================================================================== */

(function () {
  "use strict";

  // Elements
  const appCanvas = document.getElementById("appCanvas");
  const generateBtn = document.getElementById("generateBtn");
  const stepItems = Array.from(document.querySelectorAll(".step-item"));

  const flowOverlay = document.getElementById("flowOverlay");
  const flowStepPill = document.getElementById("flowStepPill");
  const flowTitle = document.getElementById("flowTitle");
  const flowBody = document.getElementById("flowBody");
  const flowCloseBtn = document.getElementById("flowCloseBtn");
  const flowBackBtn = document.getElementById("flowBackBtn");
  const flowNextBtn = document.getElementById("flowNextBtn");

  const videoFrame = document.getElementById("videoFrame");
  const video = document.getElementById("lessonVideo");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const iconPlay = playPauseBtn.querySelector(".icon-play");
  const iconPause = playPauseBtn.querySelector(".icon-pause");
  const timeDisplay = document.getElementById("timeDisplay");
  const seekBar = document.getElementById("seekBar");
  const muteBtn = document.getElementById("muteBtn");
  const iconVolOn = muteBtn.querySelector(".icon-vol-on");
  const iconVolOff = muteBtn.querySelector(".icon-vol-off");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const downloadBtn = document.getElementById("downloadBtn");
  const videoStatusDot = document.getElementById("videoStatusDot");
  const videoStatusText = document.getElementById("videoStatusText");

  let currentStep = 1;
  let maxUnlockedStep = 1;
  let animationTimer = null;
  let isVideoReady = false;

  /* ---------------- DESKTOP 1536x1024 CANVAS SCALING ---------------- */
  function updateCanvasScale() {
    if (window.innerWidth <= 900) {
      appCanvas.style.transform = "none";
      return;
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / 1536, vh / 1024);
    appCanvas.style.transform = `scale(${scale})`;
  }

  window.addEventListener("resize", updateCanvasScale);
  updateCanvasScale();

  /* ---------------- STEPPER STATE ---------------- */
  function setActiveStep(step) {
    currentStep = step;
    if (step > maxUnlockedStep) {
      maxUnlockedStep = step;
    }

    stepItems.forEach((item) => {
      const s = Number(item.dataset.step);
      item.classList.toggle("is-active", s === step);
      item.classList.toggle("is-done", s < maxUnlockedStep && s !== step);
    });
  }

  stepItems.forEach((item) => {
    item.addEventListener("click", () => {
      const target = Number(item.dataset.step);
      if (target === 1) {
        closeOverlay();
        setActiveStep(1);
      } else if (target <= maxUnlockedStep) {
        if (target >= 2 && target <= 4) {
          showFlowStep(target);
        } else if (target === 5) {
          completeToStep5();
        }
      }
    });
  });

  /* ---------------- FLOW OVERLAY (STEPS 2–4) ---------------- */
  function clearAnimationTimer() {
    if (animationTimer) {
      clearInterval(animationTimer);
      animationTimer = null;
    }
  }

  function closeOverlay() {
    clearAnimationTimer();
    flowOverlay.hidden = true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showFlowStep(step) {
    clearAnimationTimer();
    setActiveStep(step);
    flowOverlay.hidden = false;
    flowStepPill.textContent = `Step ${step} of 5`;
    flowNextBtn.disabled = false;

    if (step === 2) {
      flowTitle.textContent = "AI Processing — Key Points";
      flowBackBtn.textContent = "← Chapter";
      flowNextBtn.textContent = "Next →";

      const itemsHtml = LESSON_DATA.keyPoints
        .map(
          (kp) => `
            <li class="keypoint-item">
              <div class="keypoint-title">${escapeHtml(kp.title)}</div>
              <div class="keypoint-detail">${escapeHtml(kp.detail)}</div>
            </li>
          `
        )
        .join("");

      flowBody.innerHTML = `
        <div class="flow-notice">
          <strong>Note:</strong> ${escapeHtml(LESSON_DATA.missingChapterNotice)}
        </div>
        <ul class="keypoints-list">${itemsHtml}</ul>
      `;
    } else if (step === 3) {
      flowTitle.textContent = "Script & Storyboard";
      flowBackBtn.textContent = "← Back";
      flowNextBtn.textContent = "Next →";

      const rowsHtml = LESSON_DATA.storyboard
        .map(
          (row) => `
            <tr>
              <td><span class="scene-badge">${escapeHtml(row.scene)}</span></td>
              <td>${escapeHtml(row.visual)}</td>
              <td>${escapeHtml(row.narration)}</td>
              <td><span class="duration-pill">${escapeHtml(row.duration)}</span></td>
            </tr>
          `
        )
        .join("");

      flowBody.innerHTML = `
        <div class="flow-notice">
          <strong>Total Video Duration:</strong> ${formatTime(video.duration || 150.4)} (from real MP4 metadata).
        </div>
        <table class="storyboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Visual</th>
              <th>Narration</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;
    } else if (step === 4) {
      flowTitle.textContent = "Create Animation & Narration";
      flowBackBtn.textContent = "← Back";
      flowNextBtn.textContent = "Preview Video →";
      flowNextBtn.disabled = true;

      const stagesHtml = LESSON_DATA.generationStages
        .map(
          (stage, idx) => `
            <div class="progress-stage">
              <div class="progress-stage-top">
                <span>${escapeHtml(stage.label)}</span>
                <span class="progress-pct" id="pct-${idx}">0%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" id="bar-${idx}"></div>
              </div>
            </div>
          `
        )
        .join("");

      flowBody.innerHTML = `
        <div class="progress-stage-list">${stagesHtml}</div>
        <div class="flow-ready-note" id="readyNote" hidden>
          Animation &amp; narration ready! Click <strong>Preview Video →</strong> to load Step 5.
        </div>
      `;

      runProgressSimulation();
    }
  }

  function runProgressSimulation() {
    const count = LESSON_DATA.generationStages.length;
    const progress = new Array(count).fill(0);
    let activeIdx = 0;

    animationTimer = setInterval(() => {
      if (activeIdx >= count) {
        clearAnimationTimer();
        const readyNote = document.getElementById("readyNote");
        if (readyNote) readyNote.hidden = false;
        flowNextBtn.disabled = false;
        return;
      }

      progress[activeIdx] = Math.min(100, progress[activeIdx] + 20);
      const bar = document.getElementById(`bar-${activeIdx}`);
      const pct = document.getElementById(`pct-${activeIdx}`);
      if (bar) bar.style.width = `${progress[activeIdx]}%`;
      if (pct) pct.textContent = `${progress[activeIdx]}%`;

      if (progress[activeIdx] >= 100) {
        activeIdx += 1;
      }
    }, 140);
  }

  function completeToStep5() {
    closeOverlay();
    setActiveStep(5);

    if (!isVideoReady) {
      video.load();
      isVideoReady = true;
    }

    // Enable Download Video button
    downloadBtn.classList.remove("is-disabled");
    downloadBtn.removeAttribute("aria-disabled");
    downloadBtn.removeAttribute("tabindex");
    downloadBtn.setAttribute("download", LESSON_DATA.downloadFilename);

    // Update status indicator
    videoStatusDot.classList.add("is-ready");
    videoStatusText.textContent = "Final video ready! Click Play or Download Video.";

    // Scroll video into view on mobile
    if (window.innerWidth <= 900) {
      videoFrame.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // Flow navigation buttons
  generateBtn.addEventListener("click", () => {
    showFlowStep(2);
  });

  flowCloseBtn.addEventListener("click", () => {
    closeOverlay();
    setActiveStep(1);
  });

  flowBackBtn.addEventListener("click", () => {
    if (currentStep <= 2) {
      closeOverlay();
      setActiveStep(1);
    } else {
      showFlowStep(currentStep - 1);
    }
  });

  flowNextBtn.addEventListener("click", () => {
    if (currentStep === 2) {
      showFlowStep(3);
    } else if (currentStep === 3) {
      showFlowStep(4);
    } else if (currentStep === 4) {
      completeToStep5();
    }
  });

  /* ---------------- VIDEO PLAYER CONTROLS ---------------- */
  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  function updateTimeAndSeek() {
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    const cur = video.currentTime || 0;
    timeDisplay.textContent = `${formatTime(cur)} / ${formatTime(dur || 150.4)}`;

    const pct = dur > 0 ? (cur / dur) * 100 : 0;
    seekBar.value = pct;
    seekBar.style.setProperty("--seek-progress", `${pct}%`);
  }

  function updatePlayPauseUI() {
    const playing = !video.paused && !video.ended;
    iconPlay.toggleAttribute("hidden", playing);
    iconPause.toggleAttribute("hidden", !playing);
    playPauseBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
  }

  function updateMuteUI() {
    const muted = video.muted || video.volume === 0;
    iconVolOn.toggleAttribute("hidden", muted);
    iconVolOff.toggleAttribute("hidden", !muted);
    muteBtn.setAttribute("aria-label", muted ? "Unmute audio" : "Mute audio");
  }

  function togglePlay() {
    if (video.paused || video.ended) {
      video.play().catch(() => {
        // Ignore autoplay/playback promise rejection if blocked
      });
    } else {
      video.pause();
    }
  }

  playPauseBtn.addEventListener("click", togglePlay);
  video.addEventListener("click", togglePlay);
  video.addEventListener("play", updatePlayPauseUI);
  video.addEventListener("pause", updatePlayPauseUI);
  video.addEventListener("ended", updatePlayPauseUI);
  video.addEventListener("loadedmetadata", updateTimeAndSeek);
  video.addEventListener("timeupdate", updateTimeAndSeek);

  seekBar.addEventListener("input", () => {
    const dur = video.duration;
    if (Number.isFinite(dur) && dur > 0) {
      const target = (Number(seekBar.value) / 100) * dur;
      video.currentTime = target;
      seekBar.style.setProperty("--seek-progress", `${seekBar.value}%`);
    }
  });

  muteBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    updateMuteUI();
  });

  fullscreenBtn.addEventListener("click", () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } else {
      if (videoFrame.requestFullscreen) {
        videoFrame.requestFullscreen();
      } else if (videoFrame.webkitRequestFullscreen) {
        videoFrame.webkitRequestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    }
  });

  // Initial UI sync
  updateTimeAndSeek();
  updatePlayPauseUI();
  updateMuteUI();
})();
