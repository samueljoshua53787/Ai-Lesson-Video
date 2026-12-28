/**
 * Official NCERT Class 5 — The World Around Us (Our Wondrous World)
 * Chapter 2: "Journey of a River" (Reprint 2026-27)
 *
 * ALL facts, names, numbers, and activities below are sourced strictly
 * from the attached 17-page NCERT PDF. Zero invented facts, zero API keys.
 *
 * Supports 3 dynamic storytelling narratives from the same chapter:
 *   1. "diary"   — First-Person River Diary (Godavari tells its own story)
 *   2. "explore" — Explorer & Adventure Journey (Map + Science + Action)
 *   3. "quiz"    — Mystery & Quiz Quest (Curiosity riddles before answers)
 */

const LESSON_META = {
  classLevel: "5",
  subject: "The World Around Us (TWAU)",
  chapterNumber: "2",
  chapterTitle: "2. Journey of a River",
  shortTitle: "Journey of a River",
  sourceNote: "Source: NCERT Class 5 TWAU (Our Wondrous World), Ch. 2 — Reprint 2026-27",
  prototypeNote: "Dynamic in-browser AI workflow • Watermark-free live rendering"
};

const NARRATIVE_MODES = {
  diary: {
    id: "diary",
    label: "River's First-Person Diary",
    badge: "Storytelling Mode",
    bulbText: "Hear Godavari tell\nits own story!",
    description: "Godavari speaks directly to children about its birth, wildlife, people, dams, and how kids can protect it.",
    keyPoints: [
      {
        title: "Where I Begin (Page 21)",
        detail: "I am Godavari. I start as a small stream in the Brahmagiri Hills of the Western Ghats at Trimbakeshwar in Maharashtra."
      },
      {
        title: "My Tributaries & 1,465 km Path (Pages 21–22)",
        detail: "Rainwater and smaller streams called tributaries (Manjira, Indravati, Sabari) join me as I travel 1,465 km across Maharashtra, Telangana, Chhattisgarh, Odisha, and Andhra Pradesh to the Bay of Bengal."
      },
      {
        title: "Sacred & Perennial (Page 23)",
        detail: "People call me Dakshina Ganga. I am a perennial river that flows all year round, unlike seasonal rivers that flow only in the rainy season."
      },
      {
        title: "Wildlife & Delta End (Pages 23–24)",
        detail: "I pass forests with tigers, barking deer, Indian golden geckos, and red sandalwood trees. At the sea, I form a delta at the Coringa Mangrove Forests."
      },
      {
        title: "Dams, Pollution & Floods (Pages 26–32)",
        detail: "Over 900 dams store my water for dry seasons and electricity, but also flood homes and forests. Plastic, dirty soapy water, and fertilisers ('green blanket') harm fish. Heavy rain causes floods."
      },
      {
        title: "How You Can Help (Page 36)",
        detail: "Turn off the tap while brushing, fix leaks, reuse fruit/vegetable washing water for plants, plant trees, and keep waste out of rivers — every drop counts!"
      }
    ],
    scenes: [
      {
        id: 1,
        type: "mountains",
        title: "Where I Begin",
        duration: 12,
        visual: "Sunrise over Brahmagiri Hills (Western Ghats) at Trimbakeshwar, Maharashtra; a tiny stream begins flowing.",
        caption: "Godavari starts at Trimbakeshwar, Western Ghats (Maharashtra)",
        narration: "I have no feet, but I travel far, from mountain to sea! Hello, I am Godavari. My journey begins high up in the Brahmagiri Hills of the Western Ghats at Trimbakeshwar in Maharashtra."
      },
      {
        id: 2,
        type: "map",
        title: "Growing Stronger Together",
        duration: 13,
        visual: "Animated river map showing Manjira, Indravati, and Sabari joining Godavari across 5 states to the Bay of Bengal.",
        caption: "1,465 km • 2nd longest river in India after Ganga",
        narration: "Rainwater and smaller streams called tributaries—like Manjira, Indravati, and Sabari—join me, making me wider and stronger. I travel 1,465 kilometres through Maharashtra, Telangana, Chhattisgarh, Odisha, and Andhra Pradesh before reaching the Bay of Bengal."
      },
      {
        id: 3,
        type: "wildlife",
        title: "The Life I Hold",
        duration: 12,
        visual: "Lush forests along Godavari with barking deer, tiger, golden gecko, and red sandalwood trees.",
        caption: "Perennial river • Flows all year round",
        narration: "I am called Dakshina Ganga and I flow all year round, making me a perennial river. I pass rich forests full of tigers, barking deer, the Indian golden gecko, and red sandalwood trees."
      },
      {
        id: 4,
        type: "delta",
        title: "Meeting the Sea",
        duration: 10,
        visual: "River splits into streams at a green mangrove delta with pink flamingos and turtles meeting salty sea water.",
        caption: "Coringa Mangrove Forests Delta",
        narration: "When I reach the sea, I spread out into many small streams to form a delta. Here my freshwater meets the salty sea at the Coringa Mangrove Forests, where my journey ends."
      },
      {
        id: 5,
        type: "lives",
        title: "Supporting Daily Lives",
        duration: 11,
        visual: "Villages, farms with irrigation canals, drinking water pipes, and cheerful ecotourism rafting.",
        caption: "Drinking • Farming • Factories • Ecotourism",
        narration: "Every day, my water travels in pipes and canals to houses, schools, farms, and factories. People depend on me for drinking, growing food, livelihoods, and even ecotourism."
      },
      {
        id: 6,
        type: "dams",
        title: "Dams Change My Flow",
        duration: 12,
        visual: "Giant dam wall holding back a reservoir lake with water rushing through spillways.",
        caption: "More than 900 dams store Godavari's water",
        narration: "More than 900 dams, like the Sriram Sagar Project and Polavaram Dam, store my water in reservoirs to drink, grow crops, and make electricity. But reservoirs can also flood forests and force people and animals to shift."
      },
      {
        id: 7,
        type: "pollution",
        title: "Keep Me Clean",
        duration: 12,
        visual: "Clean blue river vs polluted pipe, plastic waste, and a 'green blanket' of fast-growing plants from fertilisers.",
        caption: "Stop plastic, soaps & excess fertiliser runoff",
        narration: "Plastic, factory waste, and soapy water pollute me. Fertilisers from fields can make a green blanket of plants grow across my surface, choking fish and making my water unsafe. Programs like Namami Gange show how people help clean rivers."
      },
      {
        id: 8,
        type: "flood",
        title: "Floods & Trees",
        duration: 11,
        visual: "Split scene: bare soil causes fast runoff & flooding; green trees slow rainwater and help soil soak it up.",
        caption: "Trees slow rainwater & help reduce flooding",
        narration: "When too much rain falls, I roar and overflow my banks, flooding homes, fields, and roads. Remember: trees slow down rainwater and help the soil soak it up, reducing floods."
      },
      {
        id: 9,
        type: "save",
        title: "Every Drop Counts!",
        duration: 12,
        visual: "Sparkling clean river with smiling kids planting trees, fixing a tap, and reusing water.",
        caption: "Save water • Plant trees • Keep rivers clean",
        narration: "When a river runs dry, everyone suffers—just like when Chennai needed water trains in 2019. Turn off the tap while brushing, fix leaks, reuse vegetable-washing water for plants, and stop waste from reaching me. Every drop counts!"
      }
    ]
  },

  explore: {
    id: "explore",
    label: "Explorer & Science Guide",
    badge: "Fact & Map Mode",
    bulbText: "Explore India's river\nscience & geography!",
    description: "A structured field-expedition journey covering geography, ecosystems, water dissolving science, floods, and conservation.",
    keyPoints: [
      {
        title: "River Identity & Length",
        detail: "Godavari starts at Trimbakeshwar (Western Ghats, Maharashtra) and flows 1,465 km to the Bay of Bengal — India's 2nd longest river after Ganga."
      },
      {
        title: "5 States & 3 Key Tributaries",
        detail: "States on the map: Maharashtra, Telangana, Chhattisgarh, Odisha, Andhra Pradesh. Tributaries: Manjira, Indravati, and Sabari."
      },
      {
        title: "Dams & Wildlife Reserves",
        detail: "Dams: Sriram Sagar Project (SRSP), Polavaram Dam. Wildlife areas: Pench National Park, Kawal Tiger Reserve, Coringa Wildlife Sanctuary."
      },
      {
        title: "Science: Dissolving vs Non-Dissolving",
        detail: "Activity 3 shows sugar dissolves in water (looks clear), while cooking oil does not. Harmful chemicals and soaps can hide even in clear-looking water."
      },
      {
        title: "Floods vs Droughts in India",
        detail: "Chennai (2019) ran water trains due to dried-up reservoirs, while Bengaluru (2022) saw flooding from heavy rains — both shortage and excess affect lives."
      },
      {
        title: "National Missions & Record Facts",
        detail: "Namami Gange cleans the Ganga; National Water Mission promotes wise water use; Water ATMs provide clean drinking water via coin or card."
      }
    ],
    scenes: [
      {
        id: 1,
        type: "map",
        title: "Expedition Route",
        duration: 13,
        visual: "Explorer map tracing Godavari across 5 Indian states with distance marker 1,465 km.",
        caption: "Maharashtra → Telangana → Chhattisgarh → Odisha → Andhra Pradesh",
        narration: "Welcome, young explorers! Today we trace Godavari, India's second longest river after the Ganga. Starting in Maharashtra's Western Ghats, it travels 1,465 kilometres across five states to the Bay of Bengal."
      },
      {
        id: 2,
        type: "mountains",
        title: "Birthplace & Tributaries",
        duration: 11,
        visual: "Brahmagiri Hills waterfall feeding smaller streams labelled Manjira, Indravati, and Sabari.",
        caption: "Tributaries: Manjira • Indravati • Sabari",
        narration: "At Trimbakeshwar in the Brahmagiri Hills, Godavari starts small. As rainwater and tributaries like Manjira, Indravati, and Sabari merge in, the stream grows into a mighty river."
      },
      {
        id: 3,
        type: "wildlife",
        title: "Sanctuaries & Migration",
        duration: 12,
        visual: "Pench, Kawal, and Coringa wildlife zones with deer, tiger, fish, and river dolphin icon.",
        caption: "Pench • Kawal • Coringa Sanctuaries",
        narration: "Along the river lie Pench National Park, Kawal Tiger Reserve, and Coringa Wildlife Sanctuary. In India's rivers, fish like hilsa even travel from sea to river to lay eggs—a wonder called fish migration."
      },
      {
        id: 4,
        type: "dams",
        title: "Engineering Dams",
        duration: 11,
        visual: "Reservoir dam cross-section showing water storage and hydroelectricity.",
        caption: "SRSP & Polavaram Dam • 900+ dams on Godavari",
        narration: "More than 900 dams sit on Godavari, including the Sriram Sagar Project and Polavaram Dam. Dams store water for dry seasons and generate electricity, though they also require careful planning to protect displaced people and forests."
      },
      {
        id: 5,
        type: "pollution",
        title: "The Clear Water Mystery",
        duration: 12,
        visual: "Two science glasses: sugar dissolves (clear) vs oil floats; then green algae blanket over a river.",
        caption: "Activity 3: Sugar dissolves • Oil does not",
        narration: "Try this experiment: stir sugar into one glass of water and cooking oil into another. Sugar dissolves, while oil does not. Similarly, harmful chemicals and soaps can hide in clear-looking river water, while fertilisers create a choking green blanket."
      },
      {
        id: 6,
        type: "flood",
        title: "Flood Safety Plan",
        duration: 12,
        visual: "Raincloud over slopes with and without trees, plus emergency kit badge.",
        caption: "Before: Emergency Kit • During: Higher Ground • After: Avoid Flood Water",
        narration: "Before floods, stay informed and pack an emergency bag with food, medicines, and a flashlight. During floods, disconnect electricity and gas, move to higher ground, and free animals. Afterwards, avoid flood water and power lines."
      },
      {
        id: 7,
        type: "drought",
        title: "Too Little vs Too Much",
        duration: 11,
        visual: "Split comparison card: Chennai 2019 water trains vs Bengaluru 2022 floods, plus a Water ATM.",
        caption: "Chennai 2019 (shortage) vs Bengaluru 2022 (excess)",
        narration: "In 2019, Chennai ran special water trains when reservoirs dried up. In 2022, heavy rains flooded Bengaluru. Solutions like Water ATMs and the National Water Mission help India manage water wisely."
      },
      {
        id: 8,
        type: "save",
        title: "Explorer Mission Complete",
        duration: 11,
        visual: "Clean blue river, tree-planting badge, and checklist of water-saving habits.",
        caption: "Action Checklist: Save • Reuse • Protect",
        narration: "Your mission: turn off taps while brushing, fix leaks with an adult, reuse clean washing water for plants, and avoid single-use plastic near water bodies. Every small step protects our rivers!"
      }
    ]
  },

  quiz: {
    id: "quiz",
    label: "Mystery & Quiz Quest",
    badge: "Curiosity Mode",
    bulbText: "Solve river riddles &\nunlock every answer!",
    description: "Turns the textbook into interactive riddles and 'Can you guess?' questions that spark curiosity in children.",
    keyPoints: [
      {
        title: "Riddle 1: Who Travels Without Feet?",
        detail: "Answer: A river! Godavari begins in the Western Ghats at Trimbakeshwar, Maharashtra, and runs 1,465 km to the Bay of Bengal."
      },
      {
        title: "Riddle 2: Perennial or Seasonal?",
        detail: "Answer: Godavari is perennial (flows all year round), unlike seasonal rivers that depend only on rainy-season water."
      },
      {
        title: "Riddle 3: Why Can Clear Water Still Be Unsafe?",
        detail: "Answer: Because harmful chemicals and dirty soapy water can dissolve and hide in water even when it looks clear!"
      },
      {
        title: "Riddle 4: What Is a 'Green Blanket'?",
        detail: "Answer: Fertilisers washed into rivers make plants grow very fast, covering the surface and making it hard for fish to breathe."
      },
      {
        title: "Riddle 5: Trees vs Bare Land in Heavy Rain",
        detail: "Answer: Trees slow rainwater and help soil soak it up. Without trees, water runs off faster and causes flooding."
      },
      {
        title: "Bonus Factoid: National Aquatic Animal",
        detail: "The Ganges river dolphin is India's national aquatic animal—it is blind and uses sound to find its way in the water!"
      }
    ],
    scenes: [
      {
        id: 1,
        type: "mountains",
        title: "Riddle #1: Who Am I?",
        duration: 12,
        visual: "Animated mystery question card over misty Western Ghats mountains revealing Godavari.",
        caption: "Clue: No feet, travels 1,465 km to the sea!",
        narration: "Riddle number one! I have no feet, but I travel far, through fields and forests, under moon and star. Who am I? Yes! A river! Meet Godavari, starting at Trimbakeshwar in Maharashtra."
      },
      {
        id: 2,
        type: "map",
        title: "Quiz #2: Name the Helpers",
        duration: 12,
        visual: "Map glowing with 3 blank helper streams before revealing Manjira, Indravati, and Sabari.",
        caption: "Answer: Tributaries — Manjira, Indravati & Sabari",
        narration: "Quiz time! What do we call the smaller streams that join a big river? Tributaries! Godavari's helpers include Manjira, Indravati, and Sabari, helping it flow across five states to the Bay of Bengal."
      },
      {
        id: 3,
        type: "delta",
        title: "Quiz #3: Freshwater Meets Salt!",
        duration: 11,
        visual: "Branching river delta graphic leading to Coringa Mangrove Forests with flamingos.",
        caption: "Answer: A Delta at Coringa Mangrove Forests",
        narration: "Can you guess what a river forms when it splits into many small streams right before meeting the sea? A delta! Godavari's journey ends at the Coringa Mangrove Forests delta."
      },
      {
        id: 4,
        type: "dams",
        title: "Quiz #4: Giant Wall Wonder",
        duration: 11,
        visual: "Mystery silhouette turning into a dam wall storing water in a reservoir.",
        caption: "Answer: A Dam! (Over 900 on Godavari)",
        narration: "What giant wall blocks a river to store water in a reservoir for drinking, crops, and electricity? A dam! Over 900 dams sit on Godavari—but building them can also flood land and homes."
      },
      {
        id: 5,
        type: "pollution",
        title: "Mystery #5: The Green Blanket",
        duration: 12,
        visual: "Question mark over green algal surface revealing washed-down fertilisers.",
        caption: "Answer: Fertilisers make water plants overgrow",
        narration: "Why does a river sometimes get covered by a thick green blanket that chokes fish? Because fertilisers washed from farms make plants and organisms grow too fast! That's why protecting water matters."
      },
      {
        id: 6,
        type: "flood",
        title: "Quiz #6: Flood Hero!",
        duration: 11,
        visual: "Compare bare hill vs leafy trees during rain with a big green checkmark on trees.",
        caption: "Answer: Trees slow rain & help soil soak it up",
        narration: "True or false: cutting down trees reduces flooding? False! Trees slow down rainwater and help the soil soak it up. Without trees, water rushes off faster and causes dangerous floods."
      },
      {
        id: 7,
        type: "wildlife",
        title: "Bonus Wonder!",
        duration: 11,
        visual: "Ganges river dolphin sending sound ripples underwater plus starry fact badge.",
        caption: "India's National Aquatic Animal: Ganges River Dolphin",
        narration: "Bonus curiosity fact! Did you know India's national aquatic animal, the Ganges river dolphin, is blind? It uses sound to find its way through river water!"
      },
      {
        id: 8,
        type: "save",
        title: "Your Final Challenge!",
        duration: 11,
        visual: "Celebration star burst with 3 simple water-saving pledges kids can do today.",
        caption: "Quest Complete! Remember: Every Drop Counts",
        narration: "Quest complete! Here is your daily challenge: pick one habit today—turn off the tap while brushing, reuse vegetable-washing water for plants, or say no to littering near water. Every drop counts!"
      }
    ]
  }
};

// Generation stages shown in Step 4 progress panel
const GENERATION_STAGES = [
  { id: "extract", label: "Grounding facts in NCERT Ch. 2 data" },
  { id: "script", label: "Building scene timeline & captions" },
  { id: "visuals", label: "Rendering watermark-free 2D scenes" },
  { id: "narration", label: "Preparing voice narration & export" }
];

// Production Architecture explanation shown in the "AI Pipeline" modal
const PIPELINE_ARCHITECTURE = [
  {
    step: "1",
    title: "NCERT Content Ingestion & RAG",
    desc: "Extracts official textbook PDF text, maps, and activities into grounded chunks so generated scripts stay 100% curriculum-accurate with zero hallucinations."
  },
  {
    step: "2",
    title: "Multi-Narrative LLM Script Engine",
    desc: "Accepts (Chapter + Narrative Style + Grade Level) and outputs strict JSON scenes: visual prompt, age-appropriate narration, caption, duration, and quiz hook."
  },
  {
    step: "3",
    title: "Parallel Visual & Voiceover Generation",
    desc: "Prototype renders live watermark-free 2D Canvas animations + browser TTS. Production scales to Flux/Imagen + consistent character seeds, Veo/Runway hero clips, and Neural TTS."
  },
  {
    step: "4",
    title: "Composition, Subtitles & Real Export",
    desc: "Prototype encodes directly via canvas.captureStream() + MediaRecorder (zero watermark). Production uses Remotion/FFmpeg to merge audio, Ken Burns motion, and captions into MP4."
  },
  {
    step: "5",
    title: "Cost, Caching & Safety Guardrails",
    desc: "Caches generated videos by (chapter, narrative_style, language), runs automated fact/age checks before serving, and avoids wasting API credits on repeated views."
  }
];

// Interactive Quiz grounded strictly in NCERT Class 5 TWAU Chapter 2 (Reprint 2026-27)
const QUIZ_QUESTIONS = [
  {
    question: "Where does the river Godavari begin its journey?",
    options: [
      "Brahmagiri Hills, Trimbakeshwar (Maharashtra)",
      "Sundarbans in West Bengal",
      "Himalayas in Uttarakhand",
      "Chennai coast in Tamil Nadu"
    ],
    answer: 0,
    explanation: "Godavari starts as a small stream high up in the Brahmagiri Hills of the Western Ghats at Trimbakeshwar in Maharashtra (Page 21)."
  },
  {
    question: "What are the smaller streams that join a big river called?",
    options: ["Deltas", "Reservoirs", "Tributaries", "Canals"],
    answer: 2,
    explanation: "The small streams joining Godavari—such as Manjira, Indravati, and Sabari—are called tributaries (Pages 21–22)."
  },
  {
    question: "How long is Godavari before it joins the Bay of Bengal?",
    options: ["465 km", "900 km", "1,465 km", "2,500 km"],
    answer: 2,
    explanation: "Godavari travels 1,465 kilometres and is the second longest river in India after river Ganga (Page 21)."
  },
  {
    question: "Why is Godavari called a 'perennial river'?",
    options: [
      "It dries up every summer",
      "It flows only in the rainy season",
      "It flows all year round",
      "It flows backwards into mountains"
    ],
    answer: 2,
    explanation: "A perennial river flows all year round. Seasonal rivers flow only when they receive water in the rainy season (Page 23)."
  },
  {
    question: "Where does Godavari's freshwater meet the salty sea to form a delta?",
    options: [
      "Pench National Park",
      "Coringa Mangrove Forests",
      "Kawal Tiger Reserve",
      "Polavaram Dam"
    ],
    answer: 1,
    explanation: "When Godavari reaches the sea, it spreads into many small streams forming a delta at the Coringa Mangrove Forests (Page 24)."
  },
  {
    question: "In Activity 3, what happens when you stir sugar and cooking oil in separate glasses of water?",
    options: [
      "Both dissolve completely",
      "Neither dissolves in water",
      "Sugar dissolves; cooking oil does not",
      "Oil dissolves; sugar floats on top"
    ],
    answer: 2,
    explanation: "Sugar dissolves in water (appearing clear), while cooking oil does not dissolve. Harmful chemicals and soaps can also hide in clear-looking water (Pages 29–30)."
  },
  {
    question: "What causes a 'green blanket' to cover a river's surface and choke fish?",
    options: [
      "Swimming turtles",
      "Fertilisers washed into the river making plants overgrow",
      "Too many wooden boats",
      "Cold mountain wind"
    ],
    answer: 1,
    explanation: "Fertilisers used for crops can wash into rivers and make plants grow very fast, covering the surface like a 'green blanket' that makes it hard for fish to breathe (Page 30)."
  },
  {
    question: "How do trees help prevent flooding during heavy rains?",
    options: [
      "They make rainwater run off faster",
      "They block the sun completely",
      "They slow down rainwater and help soil soak it up",
      "They turn rivers into salty seas"
    ],
    answer: 2,
    explanation: "Trees slow down rainwater and help the soil soak up water. Without trees, water runs off faster and causes flooding (Page 32)."
  }
];
