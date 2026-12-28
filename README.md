# AI Lesson Video Generator — Dynamic Prototype

A working, **watermark-free** web prototype built for the **Curiosense Innovations Pvt Ltd** internship challenge that dynamically converts **NCERT Class 5 — The World Around Us (*Our Wondrous World*), Chapter 2: "Journey of a River" (Reprint 2026-27)** into an animated educational video with voiceover and downloadable export.

Live Demo (GitHub Pages): **`https://samueljoshua53787.github.io/Ai-Lesson-Video/`**

## What Changed Based on Reviewer Feedback
- **Removed pre-generated Gemini-watermarked MP4** completely — zero watermarks anywhere in the prototype.
- **Grounded 100% in the official NCERT Chapter 2 PDF** (all 17 pages: Trimbakeshwar / Brahmagiri Hills, tributaries Manjira/Indravati/Sabari, 5 states, 1,465 km, Coringa Mangrove Forests delta, 900+ dams, Activity 3 sugar vs oil, "green blanket" fertilisers, Namami Gange, floods & trees, Chennai 2019 vs Bengaluru 2022, Water ATMs, National Water Mission, Ganges river dolphin).
- **Dynamic Multi-Narrative Generation** — choose from 3 storytelling modes for the same chapter:
  1. **River's First-Person Diary** — Godavari narrates its own journey
  2. **Explorer & Science Guide** — map, ecosystems, dissolving experiment & safety plan
  3. **Mystery & Quiz Quest** — curiosity-sparking riddles before each answer
- **Editable Script & Storyboard (Step 3)** — edit any scene narration before rendering; changes immediately update both on-screen subtitles and live voiceover.
- **Live Watermark-Free Video Renderer (`video-engine.js`)** — renders animated 2D cartoon scenes on `<canvas>` + Web Speech API voiceover (`en-IN` preferred) + real **WebM video export** via `canvas.captureStream(30)` and `MediaRecorder`.
- **AI Workflow Architecture Modal** — explains how this prototype maps cleanly to a production pipeline (NCERT PDF/RAG → LLM Script Engine → Parallel Image/Video & Neural TTS → Remotion/FFmpeg → Caching & Guardrails).

## Files
- `index.html` — Layout, Curiosense branding, 5-step stepper, chapter + narrative selector, video player, Key Benefits strip, and AI Workflow modal
- `style.css` — `1536×1024` scaled desktop canvas + stacked responsive mobile layout
- `data.js` — Official NCERT Class 5 TWAU Ch. 2 grounded content, 3 narrative scripts, and architecture roadmap
- `video-engine.js` — HTML5 Canvas 2D animated scene renderer, Web Speech TTS sync, and `MediaRecorder` video exporter
- `script.js` — Stepper flow, narrative switcher, live storyboard editing, video controls, and modal interactions
- `assets/` — `poster.jpg` and `boy-mascot.jpg` (clean, watermark-free artwork)
