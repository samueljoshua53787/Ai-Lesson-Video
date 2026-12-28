/**
 * Data store for the AI Lesson Video Generator prototype.
 * No API keys or external calls are required.
 *
 * NOTE: A separate chapter PDF/text file was not attached in the request,
 * and the uploaded MP4 audio/frames could not be read automatically.
 * To avoid inventing textbook facts, the key points and storyboard entries
 * below intentionally contain only verified metadata from the request/video
 * plus clearly marked editable placeholders ready for exact NCERT Chapter 2 text.
 */

const LESSON_DATA = {
  classLevel: "5",
  subject: "The World Around Us (TWAU)",
  chapterNumber: "2",
  chapterTitle: "2. Journey of a River",
  shortTitle: "Journey of a River",
  tagline: "Learn about the journey\nof a river!",
  videoSrc: "assets/lesson-video.mp4",
  videoPoster: "assets/poster.jpg",
  downloadFilename: "Journey-of-a-River.mp4",
  prototypeNote: "Prototype: video pre-generated using AI tools",
  missingChapterNotice:
    "Chapter text/PDF was not attached. Replace these placeholders in data.js with the exact points and narration from NCERT Class 5 TWAU Chapter 2.",

  // Step 2: Key Points from the chapter (replace with exact textbook points)
  keyPoints: [
    {
      title: "Chapter Focus",
      detail: "NCERT Class 5 — The World Around Us (TWAU), Chapter 2: \"Journey of a River\"."
    },
    {
      title: "Placeholder — Key Point 1",
      detail: "[Paste exact key point 1 from the attached chapter here.]"
    },
    {
      title: "Placeholder — Key Point 2",
      detail: "[Paste exact key point 2 from the attached chapter here.]"
    },
    {
      title: "Placeholder — Key Point 3",
      detail: "[Paste exact key point 3 from the attached chapter here.]"
    },
    {
      title: "Placeholder — Key Point 4",
      detail: "[Paste exact key point 4 from the attached chapter here.]"
    }
  ],

  // Step 3: Script & Storyboard (sum matches the real MP4 duration ~2:30 / 150s)
  storyboard: [
    {
      scene: 1,
      visual: "Title card & signboard: \"Journey of a River (Class 5 - TWAU)\" with girl narrator by the river.",
      narration: "[Paste exact opening narration from Chapter 2 here.]",
      duration: "0:30"
    },
    {
      scene: 2,
      visual: "[Describe scene 2 visual matching the chapter video.]",
      narration: "[Paste exact narration for scene 2 from Chapter 2 here.]",
      duration: "0:30"
    },
    {
      scene: 3,
      visual: "[Describe scene 3 visual matching the chapter video.]",
      narration: "[Paste exact narration for scene 3 from Chapter 2 here.]",
      duration: "0:30"
    },
    {
      scene: 4,
      visual: "[Describe scene 4 visual matching the chapter video.]",
      narration: "[Paste exact narration for scene 4 from Chapter 2 here.]",
      duration: "0:30"
    },
    {
      scene: 5,
      visual: "[Describe closing recap visual matching the chapter video.]",
      narration: "[Paste exact closing narration from Chapter 2 here.]",
      duration: "0:30"
    }
  ],

  // Step 4: Progress stages shown during simulated animation & narration build
  generationStages: [
    { id: "script", label: "Preparing scene timeline & script", target: 100 },
    { id: "animation", label: "Generating 2D river animation scenes", target: 100 },
    { id: "narration", label: "Syncing voice narration & audio", target: 100 },
    { id: "export", label: "Packaging final MP4 lesson video", target: 100 }
  ]
};
