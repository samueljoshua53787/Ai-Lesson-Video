# AI Lesson Video Generator

Static HTML, CSS, and JavaScript prototype replicating the **Curiosense Innovations Pvt Ltd** lesson generator dashboard for **NCERT Class 5 — The World Around Us (TWAU), Chapter 2: "Journey of a River"**.

> *Prototype: video pre-generated using AI tools.*

## Files
- `index.html` — Layout, custom SVG branding/icons, 5-step stepper, chapter selector, video player, and Key Benefits card
- `style.css` — Responsive styles (`1536×1024` scaled desktop canvas, stacked mobile layout)
- `data.js` — Editable chapter key points, storyboard scenes, and generation stages (no API keys required)
- `script.js` — Stepper navigation, overlay flow (Steps 2–4), progress animation, and custom video controls
- `assets/` — `lesson-video.mp4` (`2:30`), `poster.jpg`, and `boy-mascot.jpg`

## Running Locally
Because HTML5 video seeking requires HTTP byte-range (`206 Partial Content`) support, serve the folder with any static server or deploy directly to GitHub Pages / Netlify / Vercel.

## Updating Chapter Text
Open `data.js` and replace the placeholder entries in `keyPoints` and `storyboard` with the exact text and narration from your NCERT Class 5 TWAU Chapter 2 textbook.
