/* ==========================================================================
   Dynamic Watermark-Free Lesson Video Engine v2
   Enhanced 2D Cartoon Animations • Smooth Transitions • Clear Visual Teaching
   Web Speech API Narration • Scene Navigation • MediaRecorder Export
   ========================================================================== */

(function (global) {
  "use strict";

  const WIDTH = 832;
  const HEIGHT = 468;

  const C = {
    navy: "#0A2472",
    navySoft: "#16358E",
    pink: "#E0046A",
    pinkLight: "#FDE3F0",
    gold: "#FFD166",
    green: "#17B26A",
    skyTop: "#5BC0F8",
    skyBottom: "#DCF6FF",
    water: "#1FA6E0",
    waterDeep: "#0E6CA8",
    grass: "#59C351",
    grassDark: "#389134",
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

  function drawBird(ctx, x, y, wingPhase, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "#2A3B6E";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    const flap = Math.sin(wingPhase) * 6;
    ctx.beginPath();
    ctx.moveTo(-12, flap);
    ctx.quadraticCurveTo(-5, -6, 0, 0);
    ctx.quadraticCurveTo(5, -6, 12, flap);
    ctx.stroke();
    ctx.restore();
  }

  function drawCloud(ctx, cx, cy, s) {
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.arc(cx, cy, 22 * s, 0, Math.PI * 2);
    ctx.arc(cx + 22 * s, cy - 10 * s, 27 * s, 0, Math.PI * 2);
    ctx.arc(cx + 50 * s, cy - 2 * s, 21 * s, 0, Math.PI * 2);
    ctx.arc(cx + 25 * s, cy + 8 * s, 20 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSky(ctx, top, bottom, t, showSun = true) {
    const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    grad.addColorStop(0, top || C.skyTop);
    grad.addColorStop(0.58, bottom || C.skyBottom);
    grad.addColorStop(1, "#C4F0CE");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    if (showSun) {
      const sunX = 112;
      const sunY = 82;
      const pulse = 1 + Math.sin(t * 2.4) * 0.05;
      ctx.fillStyle = "rgba(255, 224, 102, 0.24)";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 58 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 224, 102, 0.42)";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 42 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.sun;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 29, 0, Math.PI * 2);
      ctx.fill();
    }

    drawCloud(ctx, ((220 + t * 18) % (WIDTH + 160)) - 80, 68, 0.88);
    drawCloud(ctx, ((560 + t * 11) % (WIDTH + 160)) - 80, 96, 0.7);
    drawCloud(ctx, ((740 + t * 14) % (WIDTH + 160)) - 80, 58, 0.62);

    // Gentle flying birds
    drawBird(ctx, ((340 + t * 42) % (WIDTH + 80)) - 40, 118 + Math.sin(t * 2) * 8, t * 7, 0.9);
    drawBird(ctx, ((375 + t * 42) % (WIDTH + 80)) - 40, 104 + Math.sin(t * 2 + 1) * 8, t * 7 + 1, 0.72);
  }

  function drawTree(ctx, x, y, scale, sway = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#7D4E2D";
    roundRect(ctx, -8, -4, 16, 50, 4);
    ctx.fill();
    ctx.translate(sway, 0);
    ctx.fillStyle = "#247D36";
    ctx.beginPath();
    ctx.arc(0, -14, 31, 0, Math.PI * 2);
    ctx.arc(-22, 2, 23, 0, Math.PI * 2);
    ctx.arc(22, 2, 23, 0, Math.PI * 2);
    ctx.fill();
    // Highlight puff
    ctx.fillStyle = "#48B852";
    ctx.beginPath();
    ctx.arc(-7, -22, 18, 0, Math.PI * 2);
    ctx.arc(13, -12, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPill(ctx, text, x, y, bg, fg, fontSize = 13.5, align = "left") {
    ctx.save();
    ctx.font = `700 ${fontSize}px Poppins, sans-serif`;
    const w = ctx.measureText(text).width + 26;
    const drawX = align === "center" ? x - w / 2 : x;
    roundRect(ctx, drawX, y, w, fontSize + 18, (fontSize + 18) / 2);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.fillText(text, drawX + w / 2, y + fontSize + 4);
    ctx.restore();
  }

  function drawLotus(ctx, x, y, s = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#2E9E4B";
    ctx.beginPath();
    ctx.ellipse(0, 6, 22, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FF6BA9";
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 5, -1, 5.5, 11, i * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#FFD43B";
    ctx.beginPath();
    ctx.arc(0, -1, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ==================== SCENE DRAWERS ==================== */

  function drawMountains(ctx, t) {
    drawSky(ctx, "#53BCF7", "#DDF6FF", t);

    // Back mountain layer
    ctx.fillStyle = "#5682B2";
    ctx.beginPath();
    ctx.moveTo(0, 320);
    ctx.lineTo(130, 125);
    ctx.lineTo(270, 275);
    ctx.lineTo(425, 96);
    ctx.lineTo(595, 270);
    ctx.lineTo(750, 132);
    ctx.lineTo(WIDTH, 265);
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.lineTo(0, HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Mountain shadow facets
    ctx.fillStyle = "#3E6996";
    ctx.beginPath();
    ctx.moveTo(425, 96);
    ctx.lineTo(595, 270);
    ctx.lineTo(455, 275);
    ctx.closePath();
    ctx.fill();

    // Snow/mist caps
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.beginPath();
    ctx.moveTo(425, 96);
    ctx.lineTo(380, 152);
    ctx.lineTo(405, 144);
    ctx.lineTo(425, 160);
    ctx.lineTo(448, 144);
    ctx.lineTo(472, 152);
    ctx.closePath();
    ctx.fill();

    // Rolling meadows
    const meadow = ctx.createLinearGradient(0, 250, 0, HEIGHT);
    meadow.addColorStop(0, "#6FD45E");
    meadow.addColorStop(1, "#3F9E3A");
    ctx.fillStyle = meadow;
    ctx.beginPath();
    ctx.moveTo(0, 278);
    ctx.quadraticCurveTo(210, 225, 425, 278);
    ctx.quadraticCurveTo(645, 228, WIDTH, 280);
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.lineTo(0, HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Cascading stream + waterfall
    const riverGrad = ctx.createLinearGradient(420, 160, 180, HEIGHT);
    riverGrad.addColorStop(0, "#7FE3FF");
    riverGrad.addColorStop(0.45, "#23A9E3");
    riverGrad.addColorStop(1, "#0D70B2");
    ctx.strokeStyle = riverGrad;
    ctx.lineWidth = 46;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(422, 162);
    ctx.bezierCurveTo(368, 232, 500, 272, 412, 345);
    ctx.bezierCurveTo(348, 398, 240, 425, 145, HEIGHT);
    ctx.stroke();

    // Animated white water flow dashes
    ctx.strokeStyle = "rgba(255,255,255,0.82)";
    ctx.lineWidth = 4.5;
    ctx.setLineDash([14, 20]);
    ctx.lineDashOffset = -t * 62;
    ctx.beginPath();
    ctx.moveTo(422, 165);
    ctx.bezierCurveTo(368, 232, 500, 272, 412, 345);
    ctx.bezierCurveTo(348, 398, 240, 425, 145, HEIGHT);
    ctx.stroke();
    ctx.setLineDash([]);

    // Mist bubbles at stream base
    for (let i = 0; i < 4; i++) {
      const mr = 6 + ((t * 14 + i * 5) % 10);
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.arc(395 + i * 16, 265 + Math.sin(t * 3 + i) * 4, mr, 0, Math.PI * 2);
      ctx.fill();
    }

    drawTree(ctx, 84, 275, 0.9, Math.sin(t * 1.8) * 1.5);
    drawTree(ctx, 168, 268, 0.72, Math.sin(t * 2.1 + 1) * 1.2);
    drawTree(ctx, 745, 276, 0.85, Math.sin(t * 1.7 + 2) * 1.5);

    // Rustic wooden signboard
    ctx.fillStyle = "#7D4E2D";
    ctx.fillRect(666, 242, 16, 54);
    roundRect(ctx, 550, 174, 246, 74, 14);
    ctx.fillStyle = "#F7DCAB";
    ctx.fill();
    ctx.strokeStyle = "#8C5A2B";
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.fillStyle = C.navy;
    ctx.font = "700 17px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Brahmagiri Hills", 673, 204);
    ctx.fillStyle = C.pink;
    ctx.font = "600 13.5px Poppins, sans-serif";
    ctx.fillText("Trimbakeshwar, Maharashtra", 673, 228);
    ctx.textAlign = "left";

    // Floating start marker
    drawPill(ctx, "1. Starting Point", 280, 152 + Math.sin(t * 2.5) * 4, C.navy, C.white, 13);
  }

  function drawMap(ctx, t) {
    drawSky(ctx, "#7ED2FF", "#EBF9FF", t, false);

    // Stylized green landmass
    ctx.fillStyle = "#C9EBA8";
    ctx.strokeStyle = "#6B9F4D";
    ctx.lineWidth = 3.5;
    roundRect(ctx, 28, 66, 565, 298, 42);
    ctx.fill();
    ctx.stroke();

    // Bay of Bengal sea with animated wave lines
    const sea = ctx.createLinearGradient(560, 0, WIDTH, 0);
    sea.addColorStop(0, "#23A9E3");
    sea.addColorStop(1, "#0E6CA8");
    ctx.fillStyle = sea;
    ctx.beginPath();
    ctx.moveTo(575, 66);
    ctx.quadraticCurveTo(615, 215, 552, 364);
    ctx.lineTo(WIDTH, 364);
    ctx.lineTo(WIDTH, 66);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 4; i++) {
      const wx = 625 + Math.sin(t * 2 + i) * 12;
      const wy = 135 + i * 56;
      ctx.beginPath();
      ctx.arc(wx, wy, 14, Math.PI, 0);
      ctx.stroke();
    }

    ctx.fillStyle = C.white;
    ctx.font = "800 17px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Bay of", 698, 206);
    ctx.fillText("Bengal", 698, 228);
    ctx.textAlign = "left";

    // Godavari main route (progressive glow)
    ctx.strokeStyle = "rgba(14,108,168,0.28)";
    ctx.lineWidth = 26;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(86, 152);
    ctx.bezierCurveTo(210, 142, 285, 198, 390, 216);
    ctx.bezierCurveTo(475, 232, 520, 260, 610, 276);
    ctx.stroke();

    ctx.strokeStyle = C.waterDeep;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(86, 152);
    ctx.bezierCurveTo(210, 142, 285, 198, 390, 216);
    ctx.bezierCurveTo(475, 232, 520, 260, 610, 276);
    ctx.stroke();

    // Animated white dashes showing flow direction
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 3.5;
    ctx.setLineDash([10, 16]);
    ctx.lineDashOffset = -t * 50;
    ctx.beginPath();
    ctx.moveTo(86, 152);
    ctx.bezierCurveTo(210, 142, 285, 198, 390, 216);
    ctx.bezierCurveTo(475, 232, 520, 260, 610, 276);
    ctx.stroke();
    ctx.setLineDash([]);

    // Tributaries
    ctx.strokeStyle = "#3DC4F6";
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(162, 272);
    ctx.quadraticCurveTo(232, 250, 275, 192);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(390, 114);
    ctx.quadraticCurveTo(420, 170, 430, 224);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(495, 122);
    ctx.quadraticCurveTo(500, 195, 515, 248);
    ctx.stroke();

    // Traveling glowing water droplet along path
    const p = (t * 0.25) % 1;
    const dotX = 86 + (610 - 86) * p;
    const dotY = 152 + Math.sin(p * Math.PI) * 68 + p * 66;
    ctx.fillStyle = "rgba(224,4,106,0.28)";
    ctx.beginPath();
    ctx.arc(dotX, dotY, 18 + Math.sin(t * 6) * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.pink;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
    ctx.fill();

    // State labels
    drawPill(ctx, "Maharashtra", 74, 114, C.white, C.navy, 12);
    drawPill(ctx, "Telangana", 142, 304, C.white, C.navy, 12);
    drawPill(ctx, "Chhattisgarh", 295, 92, C.white, C.navy, 12);
    drawPill(ctx, "Odisha", 464, 96, C.white, C.navy, 12);
    drawPill(ctx, "Andhra Pradesh", 342, 312, C.white, C.navy, 12);

    // Tributary callouts
    ctx.fillStyle = C.navy;
    ctx.font = "700 12px Poppins, sans-serif";
    ctx.fillText("Manjira ↗", 150, 240);
    ctx.fillText("Indravati ↓", 340, 165);
    ctx.fillText("Sabari ↓", 502, 186);

    // Distance badge
    drawPill(ctx, "📏 1,465 km • 2nd Longest in India", 698, 294, C.navy, C.gold, 12.5, "center");
  }

  function drawWildlife(ctx, t) {
    drawSky(ctx, "#66CCF8", "#DAF8FF", t);

    // Lush riverbank
    ctx.fillStyle = C.grass;
    ctx.fillRect(0, 212, WIDTH, 90);
    ctx.fillStyle = C.grassDark;
    ctx.fillRect(0, 272, WIDTH, 14);

    drawTree(ctx, 88, 198, 1.15, Math.sin(t * 1.6) * 2);
    drawTree(ctx, 188, 188, 0.92, Math.sin(t * 1.9 + 1) * 1.5);
    drawTree(ctx, 648, 192, 1.08, Math.sin(t * 1.5 + 2) * 2);
    drawTree(ctx, 750, 202, 0.9, Math.sin(t * 2 + 0.5) * 1.5);

    // River water gradient
    const rg = ctx.createLinearGradient(0, 282, 0, HEIGHT);
    rg.addColorStop(0, "#24ADE6");
    rg.addColorStop(1, "#0B5E98");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 282, WIDTH, HEIGHT - 282);

    // Floating lotuses
    drawLotus(ctx, 120 + Math.sin(t * 1.4) * 8, 304, 0.9);
    drawLotus(ctx, 705 + Math.cos(t * 1.3) * 8, 312, 1.0);

    // Shimmer lines
    ctx.fillStyle = "rgba(255,255,255,0.38)";
    for (let i = 0; i < 6; i++) {
      const rx = ((i * 155 + t * 62) % (WIDTH + 100)) - 50;
      roundRect(ctx, rx, 326 + (i % 2) * 26, 62, 5, 2.5);
      ctx.fill();
    }

    // Swimming Ganges river dolphin with sound wave rings
    const fx = ((t * 82) % (WIDTH + 140)) - 70;
    const fy = 336 + Math.sin(t * 3.4) * 8;
    ctx.fillStyle = "#2A4E99";
    ctx.beginPath();
    ctx.ellipse(fx, fy, 40, 14, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(fx - 34, fy);
    ctx.lineTo(fx - 56, fy - 14);
    ctx.lineTo(fx - 52, fy + 14);
    ctx.closePath();
    ctx.fill();
    // Long beak
    ctx.strokeStyle = "#2A4E99";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(fx + 32, fy + 2);
    ctx.lineTo(fx + 52, fy + 4);
    ctx.stroke();

    // Echolocation arcs
    for (let r = 0; r < 2; r++) {
      const rad = 18 + ((t * 40 + r * 24) % 50);
      ctx.strokeStyle = `rgba(255,255,255,${Math.max(0, 1 - rad / 68)})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(fx + 54, fy + 2, rad, -0.7, 0.7);
      ctx.stroke();
    }

    // Crisp fact badges
    drawPill(ctx, "🐯 Tiger & Barking Deer", 416, 118, C.white, C.navy, 14, "center");
    drawPill(ctx, "🦎 Indian Golden Gecko", 416, 166, C.white, C.navy, 14, "center");
    drawPill(ctx, "🌳 Red Sandalwood • Perennial River", 416, 214, C.navy, C.gold, 13.5, "center");
  }

  function drawDelta(ctx, t) {
    drawSky(ctx, "#77D0F8", "#E6F8FF", t);

    const sea = ctx.createLinearGradient(0, 190, 0, HEIGHT);
    sea.addColorStop(0, "#4DC0EC");
    sea.addColorStop(1, "#0F74B5");
    ctx.fillStyle = sea;
    ctx.fillRect(0, 190, WIDTH, 278);

    // Mangrove islands
    ctx.fillStyle = "#48B557";
    ctx.beginPath();
    ctx.ellipse(175, 274, 138, 38, 0, 0, Math.PI * 2);
    ctx.ellipse(550, 256, 155, 42, 0, 0, Math.PI * 2);
    ctx.ellipse(390, 332, 128, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    drawTree(ctx, 125, 215, 0.8, Math.sin(t * 1.8) * 1.5);
    drawTree(ctx, 218, 220, 0.72, Math.sin(t * 1.6 + 1) * 1.5);
    drawTree(ctx, 515, 195, 0.9, Math.sin(t * 1.9 + 2) * 1.5);
    drawTree(ctx, 608, 205, 0.75, Math.sin(t * 1.7 + 1) * 1.5);

    // Animated branching channels
    ctx.strokeStyle = "#1289C8";
    ctx.lineWidth = 24;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 232);
    ctx.quadraticCurveTo(220, 248, 412, 284);
    ctx.stroke();

    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(310, 265);
    ctx.quadraticCurveTo(440, 215, 690, 220);
    ctx.moveTo(350, 275);
    ctx.quadraticCurveTo(510, 315, 760, 335);
    ctx.stroke();

    // Water flow dashes
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 16]);
    ctx.lineDashOffset = -t * 44;
    ctx.beginPath();
    ctx.moveTo(0, 232);
    ctx.quadraticCurveTo(220, 248, 412, 284);
    ctx.stroke();
    ctx.setLineDash([]);

    // Pink bobbing flamingos
    const drawFlamingo = (fx, fy) => {
      ctx.save();
      ctx.translate(fx, fy + Math.sin(t * 2.5) * 3);
      ctx.strokeStyle = "#FF6BA9";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 24);
      ctx.moveTo(6, 0);
      ctx.lineTo(10, 24);
      ctx.stroke();
      ctx.fillStyle = "#FF6BA9";
      ctx.beginPath();
      ctx.ellipse(2, -4, 14, 9, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(16, -24, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FF6BA9";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(10, -8);
      ctx.quadraticCurveTo(18, -14, 15, -24);
      ctx.stroke();
      ctx.restore();
    };
    drawFlamingo(170, 260);
    drawFlamingo(258, 266);

    drawPill(ctx, "Freshwater + Salty Sea = Delta", 416, 114, C.navy, C.white, 17, "center");
    drawPill(ctx, "🦩 Coringa Mangrove Forests", 416, 158, C.pink, C.white, 13.5, "center");
  }

  function drawLives(ctx, t) {
    drawSky(ctx, "#72CDF9", "#E0F7FF", t);

    ctx.fillStyle = "#70C955";
    ctx.fillRect(0, 206, WIDTH, 108);

    // Irrigated farm rows
    ctx.strokeStyle = "#489E32";
    ctx.lineWidth = 7;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(45 + i * 44, 224);
      ctx.lineTo(12 + i * 44, 306);
      ctx.stroke();
    }

    // House with soft roof
    ctx.fillStyle = "#FFF5E4";
    roundRect(ctx, 352, 186, 122, 82, 6);
    ctx.fill();
    ctx.strokeStyle = "#D4C2A6";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = C.pink;
    ctx.beginPath();
    ctx.moveTo(338, 190);
    ctx.lineTo(413, 138);
    ctx.lineTo(488, 190);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = C.navy;
    ctx.fillRect(399, 222, 28, 46);
    ctx.fillStyle = "#98DCF9";
    ctx.fillRect(366, 208, 22, 20);
    ctx.fillRect(438, 208, 22, 20);

    // River + bobbing ecotourism boat
    const rg = ctx.createLinearGradient(0, 298, 0, HEIGHT);
    rg.addColorStop(0, "#24ADE6");
    rg.addColorStop(1, "#0C64A0");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 298, WIDTH, HEIGHT - 298);

    const bx = 540 + Math.sin(t * 1.4) * 58;
    const by = 310 + Math.sin(t * 3.5) * 4;
    ctx.fillStyle = "#F5A623";
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + 98, by);
    ctx.lineTo(bx + 78, by + 28);
    ctx.lineTo(bx + 20, by + 28);
    ctx.closePath();
    ctx.fill();
    // Sail / flag
    ctx.fillStyle = C.white;
    ctx.beginPath();
    ctx.moveTo(bx + 49, by);
    ctx.lineTo(bx + 49, by - 32);
    ctx.lineTo(bx + 76, by - 12);
    ctx.closePath();
    ctx.fill();

    drawPill(ctx, "🚰 Pipes & Canals to Homes", 548, 108, C.white, C.navy, 13.5);
    drawPill(ctx, "🌾 Crops & Livelihoods", 548, 152, C.white, C.navy, 13.5);
    drawPill(ctx, "🛶 Ecotourism & Boating", 548, 196, C.navy, C.gold, 13.5);
  }

  function drawDams(ctx, t) {
    drawSky(ctx, "#77CBF6", "#DCF5FF", t);

    ctx.fillStyle = "#5B87B0";
    ctx.beginPath();
    ctx.moveTo(0, 240);
    ctx.lineTo(145, 110);
    ctx.lineTo(295, 226);
    ctx.lineTo(440, 138);
    ctx.lineTo(605, 240);
    ctx.lineTo(WIDTH, 180);
    ctx.lineTo(WIDTH, 320);
    ctx.lineTo(0, 320);
    ctx.closePath();
    ctx.fill();

    // Deep reservoir lake
    const resGrad = ctx.createLinearGradient(0, 210, 0, 365);
    resGrad.addColorStop(0, "#1C93CF");
    resGrad.addColorStop(1, "#0B4C7D");
    ctx.fillStyle = resGrad;
    ctx.fillRect(0, 210, 425, 160);

    // Concrete dam wall
    ctx.fillStyle = "#8C97AB";
    ctx.beginPath();
    ctx.moveTo(395, 168);
    ctx.lineTo(476, 168);
    ctx.lineTo(526, 365);
    ctx.lineTo(395, 365);
    ctx.closePath();
    ctx.fill();

    // Animated roaring spillway waterfall
    const splash = Math.sin(t * 10) * 5;
    ctx.fillStyle = "#A3ECFF";
    ctx.beginPath();
    ctx.moveTo(434, 192);
    ctx.lineTo(472, 192);
    ctx.lineTo(570 + splash, 365);
    ctx.lineTo(486 + splash, 365);
    ctx.closePath();
    ctx.fill();

    // Downstream river
    ctx.fillStyle = C.water;
    ctx.fillRect(485, 325, WIDTH - 485, 143);

    // Foam puffs
    for (let i = 0; i < 4; i++) {
      const r = 10 + ((t * 18 + i * 7) % 14);
      ctx.fillStyle = "rgba(255,255,255,0.68)";
      ctx.beginPath();
      ctx.arc(500 + i * 24, 344 + Math.sin(t * 5 + i) * 3, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stat card
    roundRect(ctx, 560, 102, 236, 98, 18);
    ctx.fillStyle = C.white;
    ctx.fill();
    ctx.strokeStyle = C.navy;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = C.pink;
    ctx.font = "800 30px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("900+ Dams", 678, 144);
    ctx.fillStyle = C.navy;
    ctx.font = "600 13px Poppins, sans-serif";
    ctx.fillText("SRSP • Polavaram Dam", 678, 168);
    ctx.fillStyle = "#5A6A94";
    ctx.font = "500 11.5px Poppins, sans-serif";
    ctx.fillText("Stores water & makes electricity", 678, 187);
    ctx.textAlign = "left";
  }

  function drawPollution(ctx, t) {
    // Clean side (left)
    ctx.fillStyle = "#DAF5FF";
    ctx.fillRect(0, 0, WIDTH / 2, HEIGHT);
    ctx.fillStyle = C.grass;
    ctx.fillRect(0, 175, WIDTH / 2, 95);
    ctx.fillStyle = C.water;
    ctx.fillRect(0, 260, WIDTH / 2, 208);
    drawTree(ctx, 72, 164, 0.85, Math.sin(t * 1.8) * 1.5);
    drawTree(ctx, 326, 168, 0.78, Math.sin(t * 1.6 + 1) * 1.5);

    // Happy jumping fish
    const fj = Math.abs(Math.sin(t * 2.8)) * 28;
    ctx.fillStyle = "#FFD166";
    ctx.beginPath();
    ctx.ellipse(205, 304 - fj, 22, 10, -0.2, 0, Math.PI * 2);
    ctx.fill();
    drawPill(ctx, "Clean Healthy River ✓", 208, 86, C.green, C.white, 15, "center");

    // Polluted side (right)
    ctx.fillStyle = "#E3E6EC";
    ctx.fillRect(WIDTH / 2, 0, WIDTH / 2, HEIGHT);
    ctx.fillStyle = "#8C929D";
    ctx.fillRect(WIDTH / 2, 175, WIDTH / 2, 95);
    ctx.fillStyle = "#6B8E4E";
    ctx.fillRect(WIDTH / 2, 260, WIDTH / 2, 208);

    // Factory & dark smoke puffs
    ctx.fillStyle = "#565C68";
    ctx.fillRect(WIDTH / 2 + 240, 128, 124, 58);
    ctx.fillRect(WIDTH / 2 + 292, 98, 22, 34);
    for (let s = 0; s < 3; s++) {
      const sy = 88 - ((t * 22 + s * 18) % 44);
      ctx.fillStyle = "rgba(95,100,112,0.5)";
      ctx.beginPath();
      ctx.arc(WIDTH / 2 + 303 + s * 12, sy, 12 + s * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Drain pipe
    ctx.fillStyle = "#4A505A";
    ctx.fillRect(WIDTH / 2 + 186, 214, 78, 24);
    ctx.fillStyle = "#4F5A45";
    ctx.fillRect(WIDTH / 2 + 180, 232, 18, 42 + Math.sin(t * 6) * 4);

    // Spreading 'green blanket'
    ctx.fillStyle = "#8CB34B";
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(
        WIDTH / 2 + 65 + i * 58,
        295 + (i % 2) * 24 + Math.sin(t * 2.2 + i) * 3,
        44,
        15,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    drawPill(ctx, "Pollution & 'Green Blanket' ✗", WIDTH / 2 + 208, 86, C.pink, C.white, 14.5, "center");

    // Center divider
    ctx.strokeStyle = C.white;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(WIDTH / 2, 0);
    ctx.lineTo(WIDTH / 2, HEIGHT);
    ctx.stroke();
  }

  function drawFlood(ctx, t) {
    drawSky(ctx, "#5A7694", "#A4BCD4", t, false);

    // Rain streaks
    ctx.strokeStyle = "rgba(255,255,255,0.68)";
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 42; i++) {
      const rx = (i * 23 + t * 28) % WIDTH;
      const ry = (i * 47 + t * 240) % 320;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 7, ry + 18);
      ctx.stroke();
    }

    // Left bare slope
    ctx.fillStyle = "#B87A4B";
    ctx.beginPath();
    ctx.moveTo(0, 175);
    ctx.lineTo(WIDTH / 2 - 12, 320);
    ctx.lineTo(WIDTH / 2 - 12, HEIGHT);
    ctx.lineTo(0, HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Right green slope
    ctx.fillStyle = C.grass;
    ctx.beginPath();
    ctx.moveTo(WIDTH, 175);
    ctx.lineTo(WIDTH / 2 + 12, 320);
    ctx.lineTo(WIDTH / 2 + 12, HEIGHT);
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.closePath();
    ctx.fill();
    drawTree(ctx, 560, 208, 0.95, Math.sin(t * 2) * 2);
    drawTree(ctx, 680, 174, 1.15, Math.sin(t * 1.8 + 1) * 2);

    // Rising floodwater center
    ctx.fillStyle = "#1E88C9";
    ctx.fillRect(WIDTH / 2 - 58, 312 - Math.sin(t * 2.4) * 9, 116, 165);

    drawPill(ctx, "No trees → Fast runoff & floods", 196, 86, "#B42318", C.white, 13.5, "center");
    drawPill(ctx, "Trees → Slow rain & soak soil ✓", 636, 86, C.green, C.white, 13.5, "center");
  }

  function drawDrought(ctx, t) {
    drawSky(ctx, "#F9C772", "#FEF0D4", t, false);

    // Chennai 2019 Card
    roundRect(ctx, 40, 96, 358, 240, 22);
    ctx.fillStyle = C.white;
    ctx.fill();
    ctx.strokeStyle = "#E67E22";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#D35400";
    ctx.font = "800 22px Poppins, sans-serif";
    ctx.fillText("Chennai (2019)", 70, 146);
    ctx.fillStyle = C.navy;
    ctx.font = "500 15.5px Poppins, sans-serif";
    ctx.fillText("Reservoirs dried up — special", 70, 182);
    ctx.fillText("water trains carried drinking", 70, 206);
    ctx.fillText("water from other districts.", 70, 230);

    // Animated mini water train
    const tx = 70 + ((t * 48) % 210);
    ctx.fillStyle = "#1D7AF3";
    roundRect(ctx, tx, 260, 74, 28, 6);
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.font = "700 10px Poppins, sans-serif";
    ctx.fillText("WATER", tx + 18, 278);
    ctx.strokeStyle = "#8C95A6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(64, 294);
    ctx.lineTo(372, 294);
    ctx.stroke();

    // Bengaluru 2022 Card
    roundRect(ctx, 434, 96, 358, 240, 22);
    ctx.fillStyle = C.white;
    ctx.fill();
    ctx.strokeStyle = C.waterDeep;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = C.waterDeep;
    ctx.font = "800 22px Poppins, sans-serif";
    ctx.fillText("Bengaluru (2022)", 464, 146);
    ctx.fillStyle = C.navy;
    ctx.font = "500 15.5px Poppins, sans-serif";
    ctx.fillText("Heavy rains flooded homes", 464, 182);
    ctx.fillText("and roads — showing why", 464, 206);
    ctx.fillText("wise water use matters!", 464, 230);

    drawPill(ctx, "🌧 Floods • Excess Water", 613, 256, "#E3F3FF", C.waterDeep, 13, "center");
  }

  function drawSave(ctx, t) {
    drawSky(ctx, "#5DC4F5", "#E2F7FF", t);

    const rg = ctx.createLinearGradient(0, 295, 0, HEIGHT);
    rg.addColorStop(0, "#24ADE6");
    rg.addColorStop(1, "#0B5F9B");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 295, WIDTH, HEIGHT - 295);

    drawTree(ctx, 96, 232, 1.0, Math.sin(t * 1.8) * 1.5);
    drawTree(ctx, 736, 232, 1.0, Math.sin(t * 1.7 + 1) * 1.5);

    // Cute smiling animated water drop mascot
    const bounce = Math.sin(t * 3.2) * 7;
    ctx.save();
    ctx.translate(416, 146 + bounce);
    ctx.fillStyle = "#00A8E8";
    ctx.strokeStyle = C.navy;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.quadraticCurveTo(48, 12, 0, 44);
    ctx.quadraticCurveTo(-48, 12, 0, -48);
    ctx.fill();
    ctx.stroke();
    // Eyes
    ctx.fillStyle = C.navy;
    ctx.beginPath();
    ctx.arc(-11, 6, 3.8, 0, Math.PI * 2);
    ctx.arc(11, 6, 3.8, 0, Math.PI * 2);
    ctx.fill();
    // Smile
    ctx.strokeStyle = C.navy;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, 14, 11, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.restore();

    const tips = [
      "✓ Turn off tap while brushing",
      "✓ Fix leaking taps with adults",
      "✓ Reuse washing water for plants",
      "✓ Keep plastic out of rivers"
    ];
    tips.forEach((tip, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const tx = 278 + col * 276;
      const ty = 214 + row * 46;
      drawPill(ctx, tip, tx, ty, C.white, C.navy, 13.5, "center");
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
    // Scene badge
    drawPill(ctx, `Scene ${index + 1}/${total}`, 16, 14, C.pink, C.white, 13);

    // Scene title badge
    drawPill(ctx, scene.title, 122, 14, "rgba(10,36,114,0.92)", C.white, 14);

    // Clean brand tag (NO Gemini watermark)
    drawPill(ctx, "CURIOSENSE • TWAU", WIDTH - 102, 14, "rgba(255,255,255,0.88)", C.navy, 11, "center");

    // Clear, high-contrast bottom caption + subtitle card
    roundRect(ctx, 18, HEIGHT - 102, WIDTH - 36, 82, 15);
    ctx.fillStyle = "rgba(8, 18, 48, 0.88)";
    ctx.fill();

    // Key takeaway caption line
    ctx.fillStyle = C.gold;
    ctx.font = "700 13.5px Poppins, sans-serif";
    ctx.fillText(scene.caption || "", 34, HEIGHT - 76);

    // Readable narration subtitle (max 2 wrapped lines)
    ctx.fillStyle = C.white;
    ctx.font = "500 15px Poppins, sans-serif";
    const lines = wrapText(ctx, scene.narration || "", WIDTH - 72);
    ctx.fillText(lines[0] || "", 34, HEIGHT - 50);
    if (lines[1]) {
      ctx.fillText(lines[1] + (lines.length > 2 ? "…" : ""), 34, HEIGHT - 29);
    }

    // Progress bar at very bottom edge
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(0, HEIGHT - 6, WIDTH, 6);
    ctx.fillStyle = C.pink;
    ctx.fillRect(0, HEIGHT - 6, WIDTH * Math.min(1, Math.max(0, progressPct)), 6);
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
      this.isSpeaking = false;
      this._cachedVoices = [];
      this.audioEl = new Audio();
      this.audioEl.preload = "auto";
      this.audioEl.playbackRate = 1.0;
      this.audioEl.addEventListener("playing", () => {
        this.isSpeaking = true;
      });
      this.audioEl.addEventListener("ended", () => {
        this.isSpeaking = false;
      });
      this.audioEl.addEventListener("error", () => {
        this.isSpeaking = false;
      });

      if ("speechSynthesis" in window) {
        const loadVoices = () => {
          this._cachedVoices = window.speechSynthesis.getVoices() || [];
        };
        loadVoices();
        if (typeof window.speechSynthesis.addEventListener === "function") {
          window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
        }
      }
    }

    pickSoftGirlVoice() {
      const voices =
        (window.speechSynthesis.getVoices && window.speechSynthesis.getVoices().length
          ? window.speechSynthesis.getVoices()
          : this._cachedVoices) || [];

      const femaleHints = [
        /neerja/i,
        /heera/i,
        /veena/i,
        /aditi/i,
        /kavya/i,
        /priya/i,
        /raveena/i,
        /lekha/i,
        /aria/i,
        /jenny/i,
        /samantha/i,
        /google uk english female/i,
        /google.*female/i,
        /zira/i,
        /moira/i,
        /karen/i,
        /tessa/i,
        /victoria/i,
        /female/i,
        /woman/i,
        /girl/i
      ];

      // 1. Prefer Indian English soft female voice
      for (const hint of femaleHints) {
        const match = voices.find((v) => /en-IN/i.test(v.lang) && hint.test(v.name));
        if (match) return match;
      }
      // 2. Any English soft female voice
      for (const hint of femaleHints) {
        const match = voices.find((v) => /^en/i.test(v.lang) && hint.test(v.name));
        if (match) return match;
      }
      // 3. Fallback to Indian English or any English voice
      return (
        voices.find((v) => /en-IN/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang)) ||
        null
      );
    }

    loadScenes(scenes) {
      this.pause();
      this.scenes = (scenes || []).map((s) => ({ ...s }));
      this.totalDuration = this.scenes.reduce((sum, s) => sum + (Number(s.duration) || 10), 0);
      this.currentTime = 0;
      this.lastSpokenScene = -1;
      this.renderFrame(0);
      this._emitTime();
      this._emitSceneChange(0);
    }

    getSceneAt(timeSec) {
      if (!this.scenes.length) return { index: 0, scene: null, localTime: 0, startTime: 0 };
      let acc = 0;
      for (let i = 0; i < this.scenes.length; i++) {
        const dur = Number(this.scenes[i].duration) || 10;
        if (timeSec < acc + dur || i === this.scenes.length - 1) {
          return { index: i, scene: this.scenes[i], localTime: Math.max(0, timeSec - acc), startTime: acc };
        }
        acc += dur;
      }
      return { index: 0, scene: this.scenes[0], localTime: 0, startTime: 0 };
    }

    getSceneStartTime(index) {
      let acc = 0;
      for (let i = 0; i < index && i < this.scenes.length; i++) {
        acc += Number(this.scenes[i].duration) || 10;
      }
      return acc;
    }

    jumpToScene(index) {
      const clamped = Math.max(0, Math.min(this.scenes.length - 1, index));
      this.seek(this.getSceneStartTime(clamped));
    }

    nextScene() {
      const { index } = this.getSceneAt(this.currentTime);
      this.jumpToScene(index + 1);
    }

    prevScene() {
      const { index } = this.getSceneAt(this.currentTime);
      this.jumpToScene(index - 1);
    }

    renderFrame(timeSec) {
      const { index, scene, localTime } = this.getSceneAt(timeSec);
      if (!scene) return;
      const drawer = SCENE_DRAWERS[scene.type] || drawMountains;
      this.ctx.clearRect(0, 0, WIDTH, HEIGHT);

      // Gentle entrance zoom/fade transition for first 0.45s of each scene
      const fadeIn = Math.min(1, localTime / 0.45);
      this.ctx.save();
      this.ctx.globalAlpha = 0.72 + fadeIn * 0.28;
      drawer(this.ctx, localTime);
      this.ctx.restore();

      const pct = this.totalDuration > 0 ? timeSec / this.totalDuration : 0;
      drawOverlayChrome(this.ctx, scene, index, this.scenes.length, pct);
    }

    stopAudio() {
      this.isSpeaking = false;
      try {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
      } catch (_) {}
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }

    speakScene(index) {
      this.stopAudio();
      if (this.muted || !this.playing) return;
      const scene = this.scenes[index];
      if (!scene || !scene.narration) return;

      // Prefer pre-synthesized Indian English soft girl neural voice MP3 at 1x speed
      if (scene.audioSrc && !scene.edited) {
        this.isSpeaking = true;
        this.audioEl.src = scene.audioSrc;
        this.audioEl.muted = this.muted;
        this.audioEl.playbackRate = 1.0;
        this.audioEl.currentTime = 0;
        const p = this.audioEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            this._speakFallbackTTS(scene.narration);
          });
        }
        return;
      }

      this._speakFallbackTTS(scene.narration);
    }

    _speakFallbackTTS(text) {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.88;
      utter.pitch = 1.12;
      utter.volume = 0.92;
      const preferred = this.pickSoftGirlVoice();
      if (preferred) utter.voice = preferred;
      utter.onstart = () => {
        this.isSpeaking = true;
      };
      utter.onend = () => {
        this.isSpeaking = false;
      };
      utter.onerror = () => {
        this.isSpeaking = false;
      };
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
        this._emitSceneChange(index);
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
      this.stopAudio();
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
      const { index } = this.getSceneAt(this.currentTime);
      this._emitSceneChange(index);
      if (this.playing) {
        this.lastSpokenScene = index;
        this.speakScene(index);
      }
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      this.audioEl.muted = this.muted;
      if (this.muted) {
        this.stopAudio();
      } else if (this.playing) {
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

      const curInfo = this.getSceneAt(this.currentTime);
      const sceneDur = Number(curInfo.scene && curInfo.scene.duration) || 10;
      const nextTime = this.currentTime + dt;
      const nextInfo = this.getSceneAt(nextTime);

      // Hold gently at end of scene while the soft voice finishes its sentence
      const aboutToChangeScene =
        nextInfo.index !== curInfo.index || nextTime >= this.totalDuration;
      if (aboutToChangeScene && !this.muted && this.isSpeaking && curInfo.localTime >= sceneDur - 0.12) {
        this.renderFrame(this.currentTime);
        this.rafId = requestAnimationFrame(() => this._tick());
        return;
      }

      this.currentTime = nextTime;

      if (this.currentTime >= this.totalDuration) {
        this.currentTime = this.totalDuration;
        this.renderFrame(this.currentTime);
        this._emitTime();
        this.pause();
        if (this.cb.onComplete) this.cb.onComplete();
        return;
      }

      const { index } = this.getSceneAt(this.currentTime);
      if (index !== this.lastSpokenScene) {
        this.lastSpokenScene = index;
        this.speakScene(index);
        this._emitSceneChange(index);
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

    _emitSceneChange(index) {
      if (this.cb.onSceneChange) {
        this.cb.onSceneChange(index);
      }
    }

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
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2800000 });
      const chunks = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const donePromise = new Promise((resolve) => {
        recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      });

      recorder.start();

      const perSceneMs = 2000;
      const totalMs = this.scenes.length * perSceneMs;
      const startWall = performance.now();

      await new Promise((resolve) => {
        const step = () => {
          const elapsed = performance.now() - startWall;
          const pct = Math.min(1, elapsed / totalMs);
          const sceneIdx = Math.min(this.scenes.length - 1, Math.floor(elapsed / perSceneMs));
          const localSec = ((elapsed % perSceneMs) / 1000) * 1.6;
          const scene = this.scenes[sceneIdx];

          const drawer = SCENE_DRAWERS[scene.type] || drawMountains;
          this.ctx.clearRect(0, 0, WIDTH, HEIGHT);
          drawer(this.ctx, localSec);
          drawOverlayChrome(this.ctx, scene, sceneIdx, this.scenes.length, pct);

          if (onProgress) onProgress(Math.round(pct * 100), sceneIdx + 1, this.scenes.length);

          if (elapsed < totalMs) requestAnimationFrame(step);
          else resolve();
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
