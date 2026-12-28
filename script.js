/* ==========================================================================
   AI Lesson Video Generator — Dynamic Interactive Prototype
   Connects NCERT Ch. 2 data + Narrative Style selector + Editable Storyboard
   + Watermark-Free Canvas 2D Engine + Web Speech TTS + MediaRecorder Export
   ========================================================================== */

(function () {
  "use strict";

  // Elements
  const appCanvas = document.getElementById("appCanvas");
  const narrativeSelect = document.getElementById("narrativeSelect");
  const bulbText = document.getElementById("bulbText");
  const generateBtn = document.getElementById("generateBtn");
  const stepItems = Array.from(document.querySelectorAll(".step-item"));

  const flowOverlay = document.getElementById("flowOverlay");
  const flowStepPill = document.getElementById("flowStepPill");
  const flowTitle = document.getElementById("flowTitle");
  const flowBody = document.getElementById("flowBody");
  const flowFooterNote = document.getElementById("flowFooterNote");
  const flowCloseBtn = document.getElementById("flowCloseBtn");
  const flowBackBtn = document.getElementById("flowBackBtn");
  const flowNextBtn = document.getElementById("flowNextBtn");

  const videoFrame = document.getElementById("videoFrame");
  const posterPreview = document.getElementById("posterPreview");
  const lessonCanvas = document.getElementById("lessonCanvas");
  const prevSceneBtn = document.getElementById("prevSceneBtn");
  const nextSceneBtn = document.getElementById("nextSceneBtn");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const sceneStrip = document.getElementById("sceneStrip");
  const quizBtn = document.getElementById("quizBtn");
  const quizModal = document.getElementById("quizModal");
  const quizCloseBtn = document.getElementById("quizCloseBtn");
  const quizBody = document.getElementById("quizBody");
  const quizNextBtn = document.getElementById("quizNextBtn");
  const quizScorePill = document.getElementById("quizScorePill");
  const quizProgressFill = document.getElementById("quizProgressFill");
  const iconPlay = playPauseBtn.querySelector(".icon-play");
  const iconPause = playPauseBtn.querySelector(".icon-pause");
  const timeDisplay = document.getElementById("timeDisplay");
  const seekBar = document.getElementById("seekBar");
  const muteBtn = document.getElementById("muteBtn");
  const iconVolOn = muteBtn.querySelector(".icon-vol-on");
  const iconVolOff = muteBtn.querySelector(".icon-vol-off");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const downloadBtn = document.getElementById("downloadBtn");
  const downloadLabel = document.getElementById("downloadLabel");
  const videoStatusDot = document.getElementById("videoStatusDot");
  const videoStatusText = document.getElementById("videoStatusText");

  const pipelineBtn = document.getElementById("pipelineBtn");
  const pipelineModal = document.getElementById("pipelineModal");
  const pipelineBody = document.getElementById("pipelineBody");
  const pipelineCloseBtn = document.getElementById("pipelineCloseBtn");
  const pipelineDoneBtn = document.getElementById("pipelineDoneBtn");

  let currentStep = 1;
  let maxUnlockedStep = 1;
  let animationTimer = null;
  let isGenerated = false;
  let activeModeId = narrativeSelect.value || "diary";
  let editableScenes = cloneModeScenes(activeModeId);

  function cloneModeScenes(modeId) {
    const mode = NARRATIVE_MODES[modeId] || NARRATIVE_MODES.diary;
    return mode.scenes.map((s, idx) => ({
      ...s,
      audioSrc: `assets/audio/${modeId}-${idx + 1}.mp3`,
      edited: false
    }));
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------------- VIDEO ENGINE INIT ---------------- */
  const engine = new LessonVideoEngine(lessonCanvas, {
    onPlayState(playing) {
      iconPlay.toggleAttribute("hidden", playing);
      iconPause.toggleAttribute("hidden", !playing);
      playPauseBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
    },
    onMuteState(muted) {
      iconVolOn.toggleAttribute("hidden", muted);
      iconVolOff.toggleAttribute("hidden", !muted);
      muteBtn.setAttribute("aria-label", muted ? "Unmute voiceover" : "Mute voiceover");
    },
    onTimeUpdate(cur, total) {
      timeDisplay.textContent = `${formatTime(cur)} / ${formatTime(total)}`;
      const pct = total > 0 ? (cur / total) * 100 : 0;
      seekBar.value = pct;
      seekBar.style.setProperty("--seek-progress", `${pct}%`);
    },
    onSceneChange(idx) {
      updateActiveSceneChip(idx);
    },
    onComplete() {
      videoStatusText.textContent = "Lesson complete! Try the Interactive Quiz 🧠";
      quizBtn.classList.add("is-pulse");
    }
  });

  function renderSceneStrip() {
    sceneStrip.innerHTML = editableScenes
      .map(
        (sc, idx) =>
          `<button type="button" class="scene-chip${idx === 0 ? " is-active" : ""}" data-scene-jump="${idx}">${idx + 1}. ${escapeHtml(sc.title)}</button>`
      )
      .join("");
    sceneStrip.querySelectorAll(".scene-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        if (!isGenerated) return;
        engine.jumpToScene(Number(chip.dataset.sceneJump));
      });
    });
  }

  function updateActiveSceneChip(idx) {
    sceneStrip.querySelectorAll(".scene-chip").forEach((chip) => {
      chip.classList.toggle("is-active", Number(chip.dataset.sceneJump) === idx);
    });
  }

  function updateTotalDurationPreview() {
    const total = editableScenes.reduce((sum, s) => sum + (Number(s.duration) || 10), 0);
    timeDisplay.textContent = `0:00 / ${formatTime(total)}`;
  }

  /* ---------------- DESKTOP 1536x1024 SCALING ---------------- */
  function updateCanvasScale() {
    if (window.innerWidth <= 900) {
      appCanvas.style.transform = "none";
      return;
    }
    const scale = Math.min(window.innerWidth / 1536, window.innerHeight / 1024);
    appCanvas.style.transform = `scale(${scale})`;
  }

  window.addEventListener("resize", updateCanvasScale);
  updateCanvasScale();

  /* ---------------- NARRATIVE STYLE SWITCHER ---------------- */
  function applyNarrativeMode(modeId) {
    activeModeId = modeId;
    const mode = NARRATIVE_MODES[modeId] || NARRATIVE_MODES.diary;
    editableScenes = cloneModeScenes(modeId);

    const lines = mode.bulbText.split("\n");
    bulbText.innerHTML = lines.map(escapeHtml).join("<br />");

    if (isGenerated) {
      engine.loadScenes(editableScenes);
      renderSceneStrip();
      videoStatusText.textContent = `Updated to "${mode.label}" • Ready to play or export`;
    } else {
      updateTotalDurationPreview();
    }
  }

  narrativeSelect.addEventListener("change", () => {
    applyNarrativeMode(narrativeSelect.value);
  });

  /* ---------------- STEPPER STATE ---------------- */
  function setActiveStep(step) {
    currentStep = step;
    if (step > maxUnlockedStep) maxUnlockedStep = step;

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
        if (target >= 2 && target <= 4) showFlowStep(target);
        else if (target === 5) completeToStep5();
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

  function showFlowStep(step) {
    clearAnimationTimer();
    setActiveStep(step);
    flowOverlay.hidden = false;
    flowStepPill.textContent = `Step ${step} of 5`;
    flowNextBtn.disabled = false;

    const mode = NARRATIVE_MODES[activeModeId] || NARRATIVE_MODES.diary;
    flowFooterNote.textContent = `Mode: ${mode.label} • NCERT Ch. 2`;

    if (step === 2) {
      flowTitle.textContent = "AI Processing — Grounded Key Points";
      flowBackBtn.textContent = "← Chapter";
      flowNextBtn.textContent = "Next →";

      const itemsHtml = mode.keyPoints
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
          <strong>${escapeHtml(mode.badge)}:</strong> ${escapeHtml(mode.description)}
        </div>
        <ul class="keypoints-list">${itemsHtml}</ul>
      `;
    } else if (step === 3) {
      flowTitle.textContent = "Editable Script & Storyboard";
      flowBackBtn.textContent = "← Back";
      flowNextBtn.textContent = "Generate Animation →";

      const totalSec = editableScenes.reduce((sum, s) => sum + (Number(s.duration) || 10), 0);
      const rowsHtml = editableScenes
        .map(
          (row, idx) => `
            <tr>
              <td><span class="scene-badge">${idx + 1}</span></td>
              <td><strong>${escapeHtml(row.title)}</strong><br />${escapeHtml(row.visual)}</td>
              <td>
                <textarea
                  class="narration-edit"
                  data-scene-idx="${idx}"
                  aria-label="Edit narration for scene ${idx + 1}"
                >${escapeHtml(row.narration)}</textarea>
              </td>
              <td><span class="duration-pill">${formatTime(row.duration)}</span></td>
            </tr>
          `
        )
        .join("");

      flowBody.innerHTML = `
        <div class="flow-notice">
          <strong>Tip:</strong> Edit any scene narration below — your changes update both subtitles and live voiceover! Total: <strong>${formatTime(totalSec)}</strong>
        </div>
        <table class="storyboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Visual Scene</th>
              <th>Narration (Editable)</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;

      // Bind live narration editing
      flowBody.querySelectorAll(".narration-edit").forEach((ta) => {
        ta.addEventListener("input", () => {
          const i = Number(ta.dataset.sceneIdx);
          if (editableScenes[i]) {
            editableScenes[i].narration = ta.value;
            editableScenes[i].edited = true;
          }
        });
      });
    } else if (step === 4) {
      flowTitle.textContent = "Rendering Animation & Voiceover";
      flowBackBtn.textContent = "← Back";
      flowNextBtn.textContent = "Preview Video →";
      flowNextBtn.disabled = true;

      const stagesHtml = GENERATION_STAGES.map(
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
      ).join("");

      flowBody.innerHTML = `
        <div class="progress-stage-list">${stagesHtml}</div>
        <div class="flow-ready-note" id="readyNote" hidden>
          Watermark-free video generated! Click <strong>Preview Video →</strong> to watch &amp; export.
        </div>
      `;

      runProgressSimulation();
    }
  }

  function runProgressSimulation() {
    const count = GENERATION_STAGES.length;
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

      progress[activeIdx] = Math.min(100, progress[activeIdx] + 25);
      const bar = document.getElementById(`bar-${activeIdx}`);
      const pct = document.getElementById(`pct-${activeIdx}`);
      if (bar) bar.style.width = `${progress[activeIdx]}%`;
      if (pct) pct.textContent = `${progress[activeIdx]}%`;

      if (progress[activeIdx] >= 100) activeIdx += 1;
    }, 130);
  }

  function completeToStep5() {
    closeOverlay();
    setActiveStep(5);
    isGenerated = true;

    posterPreview.hidden = true;
    lessonCanvas.hidden = false;
    sceneStrip.hidden = false;
    renderSceneStrip();
    engine.loadScenes(editableScenes);

    downloadBtn.disabled = false;
    quizBtn.classList.add("is-pulse");
    const mode = NARRATIVE_MODES[activeModeId] || NARRATIVE_MODES.diary;
    videoStatusDot.classList.add("is-ready");
    videoStatusText.textContent = `Ready • "${mode.label}" (Watermark-free • Voiceover enabled)`;

    if (window.innerWidth <= 900) {
      videoFrame.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // Flow buttons
  generateBtn.addEventListener("click", () => showFlowStep(2));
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
    if (currentStep === 2) showFlowStep(3);
    else if (currentStep === 3) showFlowStep(4);
    else if (currentStep === 4) completeToStep5();
  });

  /* ---------------- VIDEO CONTROLS ---------------- */
  function handlePlayClick() {
    if (!isGenerated) {
      showFlowStep(2);
      return;
    }
    engine.togglePlay();
  }

  prevSceneBtn.addEventListener("click", () => {
    if (!isGenerated) return;
    engine.prevScene();
  });
  nextSceneBtn.addEventListener("click", () => {
    if (!isGenerated) return;
    engine.nextScene();
  });
  playPauseBtn.addEventListener("click", handlePlayClick);
  lessonCanvas.addEventListener("click", handlePlayClick);
  posterPreview.addEventListener("click", handlePlayClick);

  seekBar.addEventListener("input", () => {
    if (!isGenerated) return;
    const target = (Number(seekBar.value) / 100) * engine.totalDuration;
    engine.seek(target);
  });

  muteBtn.addEventListener("click", () => {
    engine.setMuted(!engine.muted);
  });

  fullscreenBtn.addEventListener("click", () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    } else {
      if (videoFrame.requestFullscreen) videoFrame.requestFullscreen();
      else if (videoFrame.webkitRequestFullscreen) videoFrame.webkitRequestFullscreen();
    }
  });

  /* ---------------- REAL WATERMARK-FREE EXPORT ---------------- */
  downloadBtn.addEventListener("click", async () => {
    if (!isGenerated || engine.exporting) return;
    downloadBtn.disabled = true;
    const safeMode = activeModeId.replace(/[^a-z0-9]/gi, "-");
    const filename = `Journey-of-a-River-${safeMode}.webm`;
    try {
      await engine.exportVideo(filename, (pct, sceneNum, totalScenes) => {
        downloadLabel.textContent = `Exporting ${pct}%`;
        videoStatusText.textContent = `Rendering scene ${sceneNum}/${totalScenes} to watermark-free WebM…`;
      });
      videoStatusText.textContent = `Downloaded ${filename}! (Zero watermark)`;
    } catch (err) {
      videoStatusText.textContent = err.message || "Export failed in this browser.";
    } finally {
      downloadLabel.textContent = "Export Video";
      downloadBtn.disabled = false;
    }
  });

  /* ---------------- AI PIPELINE MODAL ---------------- */
  pipelineBody.innerHTML = PIPELINE_ARCHITECTURE.map(
    (item) => `
      <div class="arch-step">
        <span class="arch-num">${escapeHtml(item.step)}</span>
        <div>
          <div class="arch-title">${escapeHtml(item.title)}</div>
          <div class="arch-desc">${escapeHtml(item.desc)}</div>
        </div>
      </div>
    `
  ).join("");

  function openPipelineModal() {
    pipelineModal.hidden = false;
  }
  function closePipelineModal() {
    pipelineModal.hidden = true;
  }

  pipelineBtn.addEventListener("click", openPipelineModal);
  pipelineCloseBtn.addEventListener("click", closePipelineModal);
  pipelineDoneBtn.addEventListener("click", closePipelineModal);
  pipelineModal.addEventListener("click", (e) => {
    if (e.target === pipelineModal) closePipelineModal();
  });

  /* ---------------- INTERACTIVE QUIZ MODAL ---------------- */
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  function renderQuizQuestion() {
    const total = QUIZ_QUESTIONS.length;
    quizScorePill.textContent = `Score: ${quizScore} / ${total}`;
    quizProgressFill.style.width = `${(quizIndex / total) * 100}%`;
    quizNextBtn.hidden = true;
    quizAnswered = false;

    if (quizIndex >= total) {
      quizProgressFill.style.width = "100%";
      const pct = Math.round((quizScore / total) * 100);
      const trophy = pct >= 80 ? "🏆" : pct >= 50 ? "🌟" : "💪";
      const title = pct >= 80 ? "River Champion!" : pct >= 50 ? "Curious Explorer!" : "Keep Exploring!";
      quizBody.innerHTML = `
        <div class="quiz-result-card">
          <div class="quiz-trophy">${trophy}</div>
          <div class="quiz-result-title">${title}</div>
          <p class="quiz-result-sub">You scored <strong>${quizScore} out of ${total} (${pct}%)</strong> on NCERT Class 5 TWAU Chapter 2 — Journey of a River.</p>
          <button type="button" class="btn-next quiz-retry-btn" id="quizRetryBtn">Play Quiz Again ↻</button>
        </div>
      `;
      document.getElementById("quizRetryBtn").addEventListener("click", startQuiz);
      return;
    }

    const q = QUIZ_QUESTIONS[quizIndex];
    const letters = ["A", "B", "C", "D"];
    quizBody.innerHTML = `
      <div class="quiz-q-counter">Question ${quizIndex + 1} of ${total}</div>
      <div class="quiz-question-text">${escapeHtml(q.question)}</div>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, i) => `
              <button type="button" class="quiz-option" data-opt="${i}">
                <span class="quiz-letter">${letters[i]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `
          )
          .join("")}
      </div>
      <div class="quiz-feedback" id="quizFeedback" hidden></div>
    `;

    quizBody.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => handleQuizAnswer(Number(btn.dataset.opt)));
    });
  }

  function handleQuizAnswer(chosen) {
    if (quizAnswered) return;
    quizAnswered = true;
    const q = QUIZ_QUESTIONS[quizIndex];
    const correct = chosen === q.answer;
    if (correct) quizScore += 1;

    quizBody.querySelectorAll(".quiz-option").forEach((btn) => {
      const idx = Number(btn.dataset.opt);
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add("is-correct");
      else if (idx === chosen && !correct) btn.classList.add("is-wrong");
    });

    const fb = document.getElementById("quizFeedback");
    fb.hidden = false;
    fb.className = `quiz-feedback ${correct ? "is-good" : "is-bad"}`;
    fb.innerHTML = `<strong>${correct ? "✓ Spot on!" : "✗ Good try!"}</strong> ${escapeHtml(q.explanation)}`;

    quizScorePill.textContent = `Score: ${quizScore} / ${QUIZ_QUESTIONS.length}`;
    quizNextBtn.textContent =
      quizIndex + 1 < QUIZ_QUESTIONS.length ? "Next Question →" : "See Results 🏆";
    quizNextBtn.hidden = false;
  }

  function startQuiz() {
    quizBtn.classList.remove("is-pulse");
    quizIndex = 0;
    quizScore = 0;
    quizModal.hidden = false;
    renderQuizQuestion();
  }

  function closeQuiz() {
    quizModal.hidden = true;
  }

  quizBtn.addEventListener("click", startQuiz);
  quizCloseBtn.addEventListener("click", closeQuiz);
  quizModal.addEventListener("click", (e) => {
    if (e.target === quizModal) closeQuiz();
  });
  quizNextBtn.addEventListener("click", () => {
    quizIndex += 1;
    renderQuizQuestion();
  });

  // Initial UI sync
  applyNarrativeMode(activeModeId);
})();
