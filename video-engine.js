/* ==========================================================================
   Dynamic Watermark-Free Lesson Video Engine
   HTML5 Canvas 2D Cartoon Scenes + Web Speech API TTS + MediaRecorder Export
   Zero pre-generated MP4s, zero watermarks, zero API keys required.
   ========================================================================== */

(function (global) {
  "use strict";

  const WIDTH = 832;
  const HEIGHT = 468;

  // Color palette matching Curiosense brand
  const C = {
    navy: "#0A2472",
    pink: "#E0046A",
    pinkLight: "#FDE3F0",
    skyTop: "#7ED2FA",
    skyBottom: "#DDF5FF",
    water: "#1FA6E0",
    waterDeep: "#0E6CA8",
    grass: "#5FC254",
    grassDark: "#3F9A38",
    sun: "#FFD43B",
    white: "#FFFFFF"
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawSky(ctx, top, bottom, t) {
    const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    grad.addColorStop(0, top || C.skyTop);
    grad.addColorStop(0.62, bottom || C.skyBottom);
    grad.addColorStop(1, "#C9F0CE");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Sun with gentle glow
    const sunX = 118;
    const sunY = 82;
    const pulse = 1 + Math.sin(t * 2) * 0.04;
    ctx.save();
    ctx.fillStyle = "rgba(255, 224, 102, 0.28)";
    ctx.beginPath();
    ctx.arc(sunX, sunY, 52 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.sun;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Drifting clouds
    const drawCloud = (cx, cy, s) => {
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.beginPath();
      ctx.arc(cx, cy, 22 * s, 0, Math.PI * 2);
      ctx.arc(cx + 22 * s, cy - 8 * s, 26 * s, 0, Math.PI * 2);
      ctx.arc(cx + 48 * s, cy, 20 * s, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(((240 + t * 14) % (WIDTH + 140)) - 70, 68, 0.9);
    drawCloud(((560 + t * 9) % (WIDTH + 140)) - 70, 96, 0.72);
    drawCloud(((720 + t * 11) % (WIDTH + 140)) - 70, 56, 0.65);
  }

  function drawMountains(ctx, t) {
    drawSky(ctx, "#6CC8F5", "#DCF6FF", t);

    // Distant mountains
    ctx.fillStyle = "#5F8DB8";
    ctx.beginPath();
    ctx.moveTo(0, 320);
    ctx.lineTo(130, 140);
    ctx.lineTo(270, 290);
    ctx.lineTo(420, 118);
    ctx.lineTo(600, 285);
    ctx.lineTo(740, 152);
    ctx.lineTo(WIDTH, 280);
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.lineTo(0, HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Snow/mist caps
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath();
    ctx.moveTo(420, 118);
    ctx.lineTo(378, 168);
    ctx.lineTo(405, 160);
    ctx.lineTo(425, 174);
    ctx.lineTo(448, 160);
    ctx.lineTo(468, 170);
    ctx.closePath();
    ctx.fill();

    // Green foothills
    ctx.fillStyle = C.grass;
    ctx.beginPath();
    ctx.moveTo(0, 285);
    ctx.quadraticCurveTo(210, 235, 420, 290);
    ctx.quadraticCurveTo(640, 240, WIDTH, 290);
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.lineTo(0, HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Winding starting stream
    ctx.strokeStyle = C.water;
    ctx.lineWidth = 42;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(422, 175);
    ctx.bezierCurveTo(380, 250, 495, 290, 410, 365);
    ctx.bezierCurveTo(350, 415, 240, 430, 150, HEIGHT);
    ctx.stroke();

    // Animated stream sparkles
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 18]);
    ctx.lineDashOffset = -t * 48;
    ctx.beginPath();
    ctx.moveTo(422, 180);
    ctx.bezierCurveTo(380, 250, 495, 290, 410, 365);
    ctx.bezierCurveTo(350, 415, 240, 430, 150, HEIGHT);
    ctx.stroke();
    ctx.setLineDash([]);

    // Signpost badge
    roundRect(ctx, 560, 182, 230, 68, 14);
    ctx.fillStyle = "#F5D9A6";
    ctx.fill();
    ctx.strokeStyle = "#8C5A2B";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = C.navy;
    ctx.font = "700 15px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Brahmagiri Hills", 675, 210);
    ctx.fillStyle = C.pink;
    ctx.font = "600 13px Poppins, sans-serif";
    ctx.fillText("Trimbakeshwar, Maharashtra", 675, 232);
    ctx.textAlign = "left";
  }

  function drawMap(ctx, t) {
    drawSky(ctx, "#8CD7FF", "#E8F9FF", t);

    // Stylized land mass
    ctx.fillStyle = "#D4EEB8";
    ctx.strokeStyle = "#7BA85D";
    ctx.lineWidth = 3;
    roundRect(ctx, 32, 70, 565, 310, 40);
    ctx.fill();
    ctx.stroke();

    // Bay of Bengal sea on right
    ctx.fillStyle = "#2BA6E8";
    ctx.beginPath();
    ctx.moveTo(575, 70);
    ctx.quadraticCurveTo(615, 220, 555, 380);
    ctx.lineTo(WIDTH, 380);
    ctx.lineTo(WIDTH, 70);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = C.white;
    ctx.font = "700 16px Poppins, sans-serif";
    ctx.fillText("Bay of Bengal", 638, 232);

    // Godavari main route
    ctx.strokeStyle = C.waterDeep;
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(86, 155);
    ctx.bezierCurveTo(210, 145, 285, 200, 390, 220);
    ctx.bezierCurveTo(475, 236, 520, 265, 610, 285);
    ctx.stroke();

    // Tributaries: Manjira, Indravati, Sabari
    ctx.strokeStyle = "#48C4F5";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(165, 275);
    ctx.quadraticCurveTo(235, 255, 275, 195);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(390, 118);
    ctx.quadraticCurveTo(420, 175, 430, 228);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(495, 128);
    ctx.quadraticCurveTo(500, 200, 515, 255);
    ctx.stroke();

    // Moving water pulse dot
    const p = (t * 0.22) % 1;
    const dotX = 86 + (610 - 86) * p;
    const dotY = 155 + Math.sin(p * Math.PI) * 75 + p * 70;
    ctx.fillStyle = C.pink;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // State pills
    const states = [
      ["Maharashtra", 76, 122],
      ["Telangana", 155, 315],
      ["Chhattisgarh", 322, 100],
      ["Odisha", 472, 106],
      ["Andhra Pradesh", 365, 326]
    ];
    states.forEach(([label, sx, sy]) => {
      ctx.font = "600 12.5px Poppins, sans-serif";
      const tw = ctx.measureText(label).width;
      roundRect(ctx, sx, sy, tw + 20, 26, 13);
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.fill();
      ctx.strokeStyle = C.navy;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = C.navy;
      ctx.fillText(label, sx + 10, sy + 17);
    });

    // Tributary labels
    ctx.fillStyle = C.navy;
    ctx.font = "700 11.5px Poppins, sans-serif";
    ctx.fillText("Manjira", 172, 244);
    ctx.fillText("Indravati", 350, 168);
    ctx.fillText("Sabari", 506, 194);
  }

  function drawTree(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#7D4E2D";
    ctx.fillRect(-8, 0, 16, 48);
    ctx.fillStyle = "#2F8F3D";
    ctx.beginPath();
    ctx.arc(0, -14, 30, 0, Math.PI * 2);
    ctx.arc(-20, 2, 22, 0, Math.PI * 2);
    ctx.arc(20, 2, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWildlife(ctx, t) {
    drawSky(ctx, "#78CEF7", "#D9F7FF", t);

    // Forest ground
    ctx.fillStyle = C.grass;
    ctx.fillRect(0, 220, WIDTH, 160);
    drawTree(ctx, 90, 200, 1.15);
    drawTree(ctx, 190, 190, 0.95);
    drawTree(ctx, 640, 195, 1.1);
    drawTree(ctx, 745, 205, 0.9);

    // Perennial river band
    ctx.fillStyle = C.water;
    ctx.fillRect(0, 285, WIDTH, 183);

    // Water shimmer
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    for (let i = 0; i < 6; i++) {
      const rx = ((i * 160 + t * 55) % (WIDTH + 100)) - 50;
      roundRect(ctx, rx, 315 + (i % 2) * 28, 65, 6, 3);
      ctx.fill();
    }

    // Swimming fish / dolphin silhouette
    const fx = ((t * 72) % (WIDTH + 120)) - 60;
    const fy = 340 + Math.sin(t * 3) * 8;
    ctx.fillStyle = "#2E4A8E";
    ctx.beginPath();
    ctx.ellipse(fx, fy, 36, 13, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(fx - 30, fy);
    ctx.lineTo(fx - 52, fy - 12);
    ctx.lineTo(fx - 48, fy + 12);
    ctx.closePath();
    ctx.fill();

    // Sound ripple rings (Ganges dolphin factoid)
    for (let r = 0; r < 2; r++) {
      const rad = 18 + ((t * 36 + r * 26) % 52);
      ctx.strokeStyle = `rgba(255,255,255,${1 - rad / 70})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(fx + 38, fy, rad, -0.7, 0.7);
      ctx.stroke();
    }

    // Floating fact cards
    const badges = [
      ["🐯 Tiger & Barking Deer", 270, 148],
      ["🦎 Golden Gecko", 270, 194],
      ["🌳 Red Sandalwood Trees", 270, 240]
    ];
    badges.forEach(([txt, bx, by]) => {
      roundRect(ctx, bx, by, 275, 36, 18);
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.fill();
      ctx.strokeStyle = C.navy;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = C.navy;
      ctx.font = "600 14.5px Poppins, sans-serif";
      ctx.fillText(txt, bx + 16, by + 23);
    });
  }

  function drawDelta(ctx, t) {
    drawSky(ctx, "#86D4F8", "#E6F8FF", t);

    // Sandy delta & sea
    ctx.fillStyle = "#5BC0E8";
    ctx.fillRect(0, 190, WIDTH, 278);

    // Mangrove islands
    ctx.fillStyle = "#48B557";
    ctx.beginPath();
    ctx.ellipse(180, 275, 130, 38, 0, 0, Math.PI * 2);
    ctx.ellipse(540, 255, 150, 42, 0, 0, Math.PI * 2);
    ctx.ellipse(390, 330, 120, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    drawTree(ctx, 130, 215, 0.8);
    drawTree(ctx, 215, 220, 0.72);
    drawTree(ctx, 515, 195, 0.9);
    drawTree(ctx, 600, 205, 0.75);

    // Branching river channels
    ctx.strokeStyle = "#199AD6";
    ctx.lineWidth = 24;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 235);
    ctx.quadraticCurveTo(220, 250, 410, 285);
    ctx.stroke();
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(310, 265);
    ctx.quadraticCurveTo(440, 215, 690, 220);
    ctx.moveTo(350, 275);
    ctx.quadraticCurveTo(510, 315, 760, 335);
    ctx.stroke();

    // Animated label
    roundRect(ctx, 250, 118, 332, 52, 16);
    ctx.fillStyle = "rgba(10,36,114,0.9)";
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.font = "700 18px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Freshwater + Salty Sea = Delta", 416, 150);
    ctx.textAlign = "left";
  }

  function drawLives(ctx, t) {
    drawSky(ctx, "#7FD2FA", "#E0F7FF", t);

    // Green fields
    ctx.fillStyle = "#76C957";
    ctx.fillRect(0, 210, WIDTH, 155);

    // Farm rows
    ctx.strokeStyle = "#4B9E35";
    ctx.lineWidth = 6;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(45 + i * 42, 230);
      ctx.lineTo(15 + i * 42, 340);
      ctx.stroke();
    }

    // Little house
    ctx.fillStyle = "#FFF4E0";
    ctx.fillRect(360, 195, 115, 72);
    ctx.fillStyle = C.pink;
    ctx.beginPath();
    ctx.moveTo(345, 198);
    ctx.lineTo(418, 148);
    ctx.lineTo(490, 198);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = C.navy;
    ctx.fillRect(404, 224, 28, 43);

    // River channel with boat
    ctx.fillStyle = C.water;
    ctx.fillRect(0, 305, WIDTH, 163);
    const bx = 540 + Math.sin(t * 1.4) * 55;
    ctx.fillStyle = "#F5A623";
    ctx.beginPath();
    ctx.moveTo(bx, 315);
    ctx.lineTo(bx + 90, 315);
    ctx.lineTo(bx + 72, 342);
    ctx.lineTo(bx + 18, 342);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = C.navy;
    ctx.font = "700 13px Poppins, sans-serif";
    ctx.fillText("Ecotourism", bx + 8, 305);

    // Pill tags
    roundRect(ctx, 560, 110, 228, 34, 17);
    ctx.fillStyle = C.white;
    ctx.fill();
    ctx.fillStyle = C.navy;
    ctx.font = "600 13.5px Poppins, sans-serif";
    ctx.fillText("🚰 Pipes & Canals to Homes", 576, 132);
    roundRect(ctx, 560, 156, 228, 34, 17);
    ctx.fillStyle = C.white;
    ctx.fill();
    ctx.fillStyle = C.navy;
    ctx.fillText("🌾 Crops & Livelihoods", 576, 178);
  }

  function drawDams(ctx, t) {
    drawSky(ctx, "#7DCFF8", "#DCF5FF", t);

    // Mountains behind reservoir
    ctx.fillStyle = "#5B87B0";
    ctx.beginPath();
    ctx.moveTo(0, 240);
    ctx.lineTo(140, 115);
    ctx.lineTo(290, 230);
    ctx.lineTo(440, 140);
    ctx.lineTo(590, 240);
    ctx.lineTo(WIDTH, 180);
    ctx.lineTo(WIDTH, 320);
    ctx.lineTo(0, 320);
    ctx.closePath();
    ctx.fill();

    // Reservoir lake
    ctx.fillStyle = "#167EB8";
    ctx.fillRect(0, 215, 420, 150);

    // Giant dam wall
    ctx.fillStyle = "#8C95A6";
    ctx.beginPath();
    ctx.moveTo(395, 170);
    ctx.lineTo(475, 170);
    ctx.lineTo(525, 365);
    ctx.lineTo(395, 365);
    ctx.closePath();
    ctx.fill();

    // Flowing spillway water
    const splash = Math.sin(t * 9) * 4;
    ctx.fillStyle = "#8FE2FF";
    ctx.beginPath();
    ctx.moveTo(435, 195);
    ctx.lineTo(472, 195);
    ctx.lineTo(565 + splash, 365);
    ctx.lineTo(485 + splash, 365);
    ctx.closePath();
    ctx.fill();

    // Downstream river
    ctx.fillStyle = C.water;
    ctx.fillRect(485, 325, WIDTH - 485, 143);

    // Stat card
    roundRect(ctx, 565, 108, 228, 86, 16);
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.fill();
    ctx.strokeStyle = C.navy;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = C.pink;
    ctx.font = "800 28px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("900+ Dams", 679, 146);
    ctx.fillStyle = C.navy;
    ctx.font = "600 12.5px Poppins, sans-serif";
    ctx.fillText("SRSP • Polavaram Dam", 679, 172);
    ctx.textAlign = "left";
  }

  function drawPollution(ctx, t) {
    // Split screen: Clean River vs Polluted / Green Blanket
    ctx.fillStyle = "#DFF6FF";
    ctx.fillRect(0, 0, WIDTH / 2, HEIGHT);
    ctx.fillStyle = "#E6E8ED";
    ctx.fillRect(WIDTH / 2, 0, WIDTH / 2, HEIGHT);

    // Clean side
    ctx.fillStyle = C.grass;
    ctx.fillRect(0, 175, WIDTH / 2, 95);
    ctx.fillStyle = C.water;
    ctx.fillRect(0, 260, WIDTH / 2, 208);
    drawTree(ctx, 75, 165, 0.85);
    drawTree(ctx, 320, 170, 0.78);

    roundRect(ctx, 52, 92, 310, 42, 21);
    ctx.fillStyle = "#17B26A";
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.font = "700 16px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Clean Healthy River ✓", 207, 119);

    // Polluted side with 'green blanket'
    ctx.fillStyle = "#8C919B";
    ctx.fillRect(WIDTH / 2, 175, WIDTH / 2, 95);
    ctx.fillStyle = "#6B8E4E";
    ctx.fillRect(WIDTH / 2, 260, WIDTH / 2, 208);

    // Factory pipe
    ctx.fillStyle = "#5B616E";
    ctx.fillRect(WIDTH / 2 + 240, 128, 120, 56);
    ctx.fillRect(WIDTH / 2 + 190, 215, 78, 22);

    // Green algae patches
    ctx.fillStyle = "#88B04B";
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(WIDTH / 2 + 65 + i * 58, 295 + (i % 2) * 26 + Math.sin(t * 2 + i) * 3, 42, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    roundRect(ctx, WIDTH / 2 + 52, 92, 312, 42, 21);
    ctx.fillStyle = C.pink;
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.fillText("Pollution & 'Green Blanket' ✗", WIDTH / 2 + 208, 119);
    ctx.textAlign = "left";

    // Divider
    ctx.strokeStyle = C.white;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(WIDTH / 2, 0);
    ctx.lineTo(WIDTH / 2, HEIGHT);
    ctx.stroke();
  }

  function drawFlood(ctx, t) {
    drawSky(ctx, "#66829E", "#AFC3D6", t);

    // Animated rain
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 38; i++) {
      const rx = (i * 23 + t * 22) % WIDTH;
      const ry = (i * 47 + t * 220) % 330;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 6, ry + 18);
      ctx.stroke();
    }

    // Left bare slope (flooding)
    ctx.fillStyle = "#B87A4B";
    ctx.beginPath();
    ctx.moveTo(0, 175);
    ctx.lineTo(WIDTH / 2 - 12, 320);
    ctx.lineTo(WIDTH / 2 - 12, HEIGHT);
    ctx.lineTo(0, HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Right green slope (trees soak water)
    ctx.fillStyle = C.grass;
    ctx.beginPath();
    ctx.moveTo(WIDTH, 175);
    ctx.lineTo(WIDTH / 2 + 12, 320);
    ctx.lineTo(WIDTH / 2 + 12, HEIGHT);
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.closePath();
    ctx.fill();
    drawTree(ctx, 560, 210, 0.95);
    drawTree(ctx, 680, 175, 1.15);

    // Rising water channel center
    ctx.fillStyle = "#1E88C9";
    ctx.fillRect(WIDTH / 2 - 55, 315 - Math.sin(t * 2) * 8, 110, 160);

    // Comparison banners
    roundRect(ctx, 28, 92, 330, 44, 14);
    ctx.fillStyle = "rgba(180,35,24,0.92)";
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.font = "700 14.5px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("No trees → Fast runoff & floods", 193, 119);

    roundRect(ctx, 474, 92, 330, 44, 14);
    ctx.fillStyle = "rgba(23,178,106,0.95)";
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.fillText("Trees → Slow rain & soak soil ✓", 639, 119);
    ctx.textAlign = "left";
  }

  function drawDrought(ctx, t) {
    drawSky(ctx, "#F8C471", "#FDEBD0", t);

    // Left card: Chennai 2019
    roundRect(ctx, 42, 112, 355, 225, 22);
    ctx.fillStyle = C.white;
    ctx.fill();
    ctx.strokeStyle = "#E67E22";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#D35400";
    ctx.font = "800 22px Poppins, sans-serif";
    ctx.fillText("Chennai (2019)", 72, 162);
    ctx.fillStyle = C.navy;
    ctx.font = "500 16px Poppins, sans-serif";
    ctx.fillText("Reservoirs dried up —", 72, 200);
    ctx.fillText("special water trains", 72, 226);
    ctx.fillText("brought drinking water.", 72, 252);
    ctx.font = "600 13.5px Poppins, sans-serif";
    ctx.fillStyle = "#D35400";
    ctx.fillText("🚰 Water Shortage", 72, 298);

    // Right card: Bengaluru 2022
    roundRect(ctx, 434, 112, 355, 225, 22);
    ctx.fillStyle = C.white;
    ctx.fill();
    ctx.strokeStyle = C.waterDeep;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = C.waterDeep;
    ctx.font = "800 22px Poppins, sans-serif";
    ctx.fillText("Bengaluru (2022)", 464, 162);
    ctx.fillStyle = C.navy;
    ctx.font = "500 16px Poppins, sans-serif";
    ctx.fillText("Heavy rains flooded", 464, 200);
    ctx.fillText("homes and roads.", 464, 226);
    ctx.fillText("Manage water wisely!", 464, 252);
    ctx.font = "600 13.5px Poppins, sans-serif";
    ctx.fillStyle = C.waterDeep;
    ctx.fillText("🌧 Excess Rain & Floods", 464, 298);
  }

  function drawSave(ctx, t) {
    drawSky(ctx, "#66C7F4", "#E1F7FF", t);

    // Sparkling blue river
    ctx.fillStyle = C.water;
    ctx.fillRect(0, 295, WIDTH, 173);

    drawTree(ctx, 110, 235, 1.0);
    drawTree(ctx, 725, 235, 1.0);

    // Sparkling drop in center
    const bounce = Math.sin(t * 3) * 8;
    ctx.fillStyle = "#00A8E8";
    ctx.beginPath();
    ctx.moveTo(416, 102 + bounce);
    ctx.quadraticCurveTo(466, 170 + bounce, 416, 198 + bounce);
    ctx.quadraticCurveTo(366, 170 + bounce, 416, 102 + bounce);
    ctx.fill();

    // Action pills
    const tips = [
      "Turn off tap while brushing",
      "Fix leaking taps with adults",
      "Reuse washing water for plants",
      "Keep plastic out of rivers"
    ];
    tips.forEach((tip, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const tx = 148 + col * 276;
      const ty = 216 + row * 48;
      roundRect(ctx, tx, ty, 260, 38, 19);
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.fill();
      ctx.strokeStyle = C.pink;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = C.navy;
      ctx.font = "600 13.5px Poppins, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`✓ ${tip}`, tx + 130, ty + 24);
      ctx.textAlign = "left";
    });
  }

  const SCENE_DRAWERS = {
    mountains: drawMountains,
    map: drawMap,
    wildlife: drawWildlife,
    delta: drawDelta,
    lives: drawLives,
    dams: drawDams,
    pollution: drawPollution,
    flood: drawFlood,
    drought: drawDrought,
    save: drawSave
  };

  function drawOverlayChrome(ctx, scene, index, total, progressPct) {
    // Top bar: Scene badge + title (left) and Curiosense Edu pill (right, NO Gemini watermark)
    roundRect(ctx, 18, 14, 108, 32, 16);
    ctx.fillStyle = C.pink;
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.font = "700 13.5px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Scene ${index + 1} / ${total}`, 72, 35);
    ctx.textAlign = "left";

    // Scene title pill
    ctx.font = "700 15.5px Poppins, sans-serif";
    const titleW = Math.min(360, ctx.measureText(scene.title).width + 30);
    roundRect(ctx, 136, 14, titleW, 32, 16);
    ctx.fillStyle = "rgba(10, 36, 114, 0.88)";
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.fillText(scene.title, 151, 35);

    // Subtle clean brand label (top right)
    roundRect(ctx, WIDTH - 156, 14, 138, 28, 14);
    ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
    ctx.fill();
    ctx.fillStyle = C.navy;
    ctx.font = "700 11.5px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CURIOSENSE • TWAU", WIDTH - 87, 32);
    ctx.textAlign = "left";

    // Bottom caption + subtitle bar
    roundRect(ctx, 20, HEIGHT - 96, WIDTH - 40, 76, 14);
    ctx.fillStyle = "rgba(8, 18, 48, 0.84)";
    ctx.fill();

    // Highlighted key caption
    ctx.fillStyle = "#FFD166";
    ctx.font = "700 13px Poppins, sans-serif";
    ctx.fillText(scene.caption || "", 36, HEIGHT - 71);

    // Narration subtitle (max 2 wrapped lines)
    ctx.fillStyle = C.white;
    ctx.font = "500 14.5px Poppins, sans-serif";
    const lines = wrapText(ctx, scene.narration || "", WIDTH - 76);
    ctx.fillText(lines[0] || "", 36, HEIGHT - 47);
    if (lines[1]) {
      ctx.fillText(lines[1] + (lines.length > 2 ? "…" : ""), 36, HEIGHT - 28);
    }

    // Thin progress bar along very bottom edge of canvas
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.fillRect(0, HEIGHT - 5, WIDTH, 5);
    ctx.fillStyle = C.pink;
    ctx.fillRect(0, HEIGHT - 5, WIDTH * Math.min(1, Math.max(0, progressPct)), 5);
  }

  class LessonVideoEngine {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.canvas.width = WIDTH;
      this.canvas.height = HEIGHT;
      this.cb = callbacks || {};

      this.scenes = [];
      this.totalDuration = 0;
      this.currentTime = 0;
      this.playing = false;
      this.muted = false;
      this.exporting = false;
      this.rafId = null;
      this.lastTs = null;
      this.lastSpokenScene = -1;
    }

    loadScenes(scenes) {
      this.pause();
      this.scenes = (scenes || []).map((s) => ({ ...s }));
      this.totalDuration = this.scenes.reduce((sum, s) => sum + (Number(s.duration) || 10), 0);
      this.currentTime = 0;
      this.lastSpokenScene = -1;
      this.renderFrame(0);
      this._emitTime();
    }

    getSceneAt(timeSec) {
      if (!this.scenes.length) return { index: 0, scene: null, localTime: 0 };
      let acc = 0;
      for (let i = 0; i < this.scenes.length; i++) {
        const dur = Number(this.scenes[i].duration) || 10;
        if (timeSec < acc + dur || i === this.scenes.length - 1) {
          return { index: i, scene: this.scenes[i], localTime: Math.max(0, timeSec - acc) };
        }
        acc += dur;
      }
      return { index: 0, scene: this.scenes[0], localTime: 0 };
    }

    renderFrame(timeSec) {
      const { index, scene, localTime } = this.getSceneAt(timeSec);
      if (!scene) return;
      const drawer = SCENE_DRAWERS[scene.type] || drawMountains;
      this.ctx.clearRect(0, 0, WIDTH, HEIGHT);
      drawer(this.ctx, localTime);
      const pct = this.totalDuration > 0 ? timeSec / this.totalDuration : 0;
      drawOverlayChrome(this.ctx, scene, index, this.scenes.length, pct);
    }

    speakScene(index) {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      if (this.muted || !this.playing) return;
      const scene = this.scenes[index];
      if (!scene || !scene.narration) return;

      const utter = new SpeechSynthesisUtterance(scene.narration);
      utter.rate = 0.96;
      utter.pitch = 1.04;
      const voices = window.speechSynthesis.getVoices() || [];
      const preferred =
        voices.find((v) => /en-IN/i.test(v.lang)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    }

    play() {
      if (this.exporting || !this.scenes.length) return;
      if (this.currentTime >= this.totalDuration - 0.1) {
        this.currentTime = 0;
        this.lastSpokenScene = -1;
      }
      this.playing = true;
      this.lastTs = performance.now();
      const { index } = this.getSceneAt(this.currentTime);
      if (index !== this.lastSpokenScene) {
        this.lastSpokenScene = index;
        this.speakScene(index);
      }
      if (this.cb.onPlayState) this.cb.onPlayState(true);
      this._tick();
    }

    pause() {
      this.playing = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (this.cb.onPlayState) this.cb.onPlayState(false);
    }

    togglePlay() {
      if (this.playing) this.pause();
      else this.play();
    }

    seek(timeSec) {
      this.currentTime = Math.max(0, Math.min(this.totalDuration, timeSec));
      this.renderFrame(this.currentTime);
      this._emitTime();
      if (this.playing) {
        const { index } = this.getSceneAt(this.currentTime);
        this.lastSpokenScene = index;
        this.speakScene(index);
      }
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      if (this.muted && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      } else if (!this.muted && this.playing) {
        const { index } = this.getSceneAt(this.currentTime);
        this.speakScene(index);
      }
      if (this.cb.onMuteState) this.cb.onMuteState(this.muted);
    }

    _tick() {
      if (!this.playing) return;
      const now = performance.now();
      const dt = Math.min(0.1, (now - this.lastTs) / 1000);
      this.lastTs = now;
      this.currentTime += dt;

      if (this.currentTime >= this.totalDuration) {
        this.currentTime = this.totalDuration;
        this.renderFrame(this.currentTime);
        this._emitTime();
        this.pause();
        return;
      }

      const { index } = this.getSceneAt(this.currentTime);
      if (index !== this.lastSpokenScene) {
        this.lastSpokenScene = index;
        this.speakScene(index);
      }

      this.renderFrame(this.currentTime);
      this._emitTime();
      this.rafId = requestAnimationFrame(() => this._tick());
    }

    _emitTime() {
      if (this.cb.onTimeUpdate) {
        this.cb.onTimeUpdate(this.currentTime, this.totalDuration);
      }
    }

    /**
     * Dynamically encodes the animated scenes into a brand-new watermark-free
     * downloadable .webm video file using MediaRecorder + canvas.captureStream().
     */
    async exportVideo(filename, onProgress) {
      if (this.exporting || !this.scenes.length) return;
      this.pause();

      if (typeof MediaRecorder === "undefined" || !this.canvas.captureStream) {
        throw new Error("Video export is not supported in this browser. Try Chrome or Edge.");
      }

      this.exporting = true;
      const stream = this.canvas.captureStream(30);
      const mimeTypes = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
      const mimeType = mimeTypes.find((m) => MediaRecorder.isTypeSupported(m)) || "video/webm";
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2500000 });
      const chunks = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const donePromise = new Promise((resolve) => {
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: mimeType });
          resolve(blob);
        };
      });

      recorder.start();

      // Capture 2 seconds per scene smoothly (≈16–18s total export)
      const perSceneMs = 2000;
      const totalMs = this.scenes.length * perSceneMs;
      const startWall = performance.now();

      await new Promise((resolve) => {
        const step = () => {
          const elapsed = performance.now() - startWall;
          const pct = Math.min(1, elapsed / totalMs);
          const sceneIdx = Math.min(this.scenes.length - 1, Math.floor(elapsed / perSceneMs));
          const localSec = ((elapsed % perSceneMs) / 1000) * 1.4;
          const scene = this.scenes[sceneIdx];

          const drawer = SCENE_DRAWERS[scene.type] || drawMountains;
          this.ctx.clearRect(0, 0, WIDTH, HEIGHT);
          drawer(this.ctx, localSec);
          drawOverlayChrome(this.ctx, scene, sceneIdx, this.scenes.length, pct);

          if (onProgress) onProgress(Math.round(pct * 100), sceneIdx + 1, this.scenes.length);

          if (elapsed < totalMs) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        };
        requestAnimationFrame(step);
      });

      recorder.stop();
      const blob = await donePromise;
      this.exporting = false;
      this.renderFrame(this.currentTime);

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "Journey-of-a-River.webm";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
  }

  global.LessonVideoEngine = LessonVideoEngine;
})(window);
