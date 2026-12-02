// ~Laptop montage~
const montageScreen = document.getElementById("montageScreen");
const montageCanvas = document.getElementById("montageCanvas");
const mctx = montageCanvas.getContext("2d");
const skipMontage = document.getElementById("skipMontage");

// small canvas on purpose = chunky retro pixels
const screenW = 640;
const screenH = 360;
montageCanvas.width = screenW;
montageCanvas.height = screenH;

let montageRunning = false;
let montageStartTime = 0;
let musicWasPlaying = false;
const laptopSound = new Audio("assets/audio/laptop.mp3");
laptopSound.volume = 0.5;
laptopSound.playbackRate = 0.8;
laptopSound.preservesPitch = false;
let laptopFadeTimer;
let laptopFading = false;

function fadeOutLaptopSound() {
  clearInterval(laptopFadeTimer); // don't run two fades at once

  laptopFadeTimer = setInterval(function () {
    if (laptopSound.volume > 0.03) {
      laptopSound.volume = laptopSound.volume - 0.03;
    } else {
      laptopSound.pause();
      clearInterval(laptopFadeTimer);
    }
  }, 50);
}

// the fast meme part: text references only (no copied images)
const memeCards = [
  {
    big: "DRAMA ALERT",
    small: "breaking internet news...",
    bg: "#c4001a",
    color: "#ffffff",
  },

  {
    big: "DAMN DANIEL",
    small: "back at it again with the white vans",
    bg: "#ffffff",
    color: "#111111",
  },
  {
    big: "o sh*t waddup",
    small: "here come dat boi",
    bg: "#2fbf4a",
    color: "#ffffff",
  },
  {
    big: "360 NO SCOPE",
    small: "+100  +100  +100",
    bg: "#00ff66",
    color: "#000000",
    mlg: true,
  },
  { big: "RIP HARAMBE", small: "1999 - 2016", bg: "#222222", color: "#dddddd" },
  {
    big: "BOTTLE FLIP",
    small: "IT LANDED!!!",
    bg: "#1e90ff",
    color: "#ffffff",
    bottle: true,
  },
  {
    big: "ILLUMINATI",
    small: "CONFIRMED",
    bg: "#0b3d0b",
    color: "#7cff7c",
    triangle: true,
  },
  {
    big: "DEW x DORITOS",
    small: "gamer fuel",
    bg: "#ff6a00",
    color: "#ffffff",
    mlg: true,
  },
  {
    big: "IT'S TIME TO STOP",
    small: "- filthy frank",
    bg: "#ff5fa2",
    color: "#ffffff",
  },
  { big: "DAB ON 'EM", small: "*dabs*", bg: "#7b2cff", color: "#ffffff" },
  {
    big: "MANNEQUIN CHALLENGE",
    small: "*everyone freezes*",
    bg: "#333333",
    color: "#ffffff",
    freeze: true,
  },
  {
    big: "POKEMON GO",
    small: "walked 10km for a pidgey",
    bg: "#3d7dca",
    color: "#ffcb05",
  },
  {
    big: "ROAD WORK AHEAD",
    small: "uh yeah, i sure hope it does",
    bg: "#ffd400",
    color: "#111111",
  },
  {
    big: "MINECRAFT",
    small: "mining at 3am with the boys",
    bg: "#5b8c32",
    color: "#ffffff",
  },
  {
    big: "SURVIVE TILL 6AM",
    small: "night 5. the door is open.",
    bg: "#0a0a0a",
    color: "#ff3b3b",
  },
  {
    big: "PACIFIST OR GENOCIDE?",
    small: "you chose mercy",
    bg: "#000000",
    color: "#ffffff",
  },
  { big: "OOF", small: "- every roblox kid", bg: "#e8e8e8", color: "#d00000" },
];

// the slow part: softer, tumblr / old youtube feeling
const slowCards = [
  { player: true, big: "MY FIRST VLOG!!! (not clickbait)" },
  {
    big: "a e s t h e t i c",
    small: "reblogged at 3:12am",
    bg: "#f6c6e8",
    color: "#7a4b8c",
  },
  {
    big: "remember staying up way too late?",
    small: "",
    bg: "#cdb6f7",
    color: "#4a2c6b",
  },
  { big: "everything felt so new", small: "", bg: "#9fd3f0", color: "#3b3f78" },
];

// timing (in seconds)
const bootLength = 4.5;
const vaporStart = 21;
const montageLength = 28.5;

// build the timeline: when each card starts and ends
let timeline = [];

function buildTimeline() {
  timeline = [];
  let time = bootLength;

  // fast cards: start super quick, slowly get longer
  for (let i = 0; i < memeCards.length; i++) {
    const cardLength = 0.32 + (i / memeCards.length) * 0.45;
    timeline.push({
      card: memeCards[i],
      start: time,
      end: time + cardLength,
      fast: true,
    });
    time = time + cardLength;
  }

  // slow cards: 1.5 seconds each
  for (let i = 0; i < slowCards.length; i++) {
    timeline.push({
      card: slowCards[i],
      start: time,
      end: time + 1.5,
      fast: false,
    });
    time = time + 1.5;
  }
}

// ---------- helpers ----------

// pick a font size so the text fits the screen
function fitText(text, biggestSize) {
  mctx.font = biggestSize + "px Pixelta";
  const textWidth = mctx.measureText(text).width;
  if (textWidth > screenW * 0.88) {
    return Math.floor((biggestSize * (screenW * 0.88)) / textWidth);
  }
  return biggestSize;
}

// text with a red/blue "broken TV" outline
function glitchText(text, x, y, color, size) {
  mctx.font = size + "px Pixelta";
  mctx.textAlign = "center";
  mctx.textBaseline = "middle";
  mctx.fillStyle = "rgba(255, 0, 90, 0.7)";
  mctx.fillText(text, x - 3, y);
  mctx.fillStyle = "rgba(0, 220, 255, 0.7)";
  mctx.fillText(text, x + 3, y);
  mctx.fillStyle = color;
  mctx.fillText(text, x, y);
}

// ---------- scenes ----------

// 1. computer boot-up
function drawBoot(time) {
  mctx.fillStyle = "#000000";
  mctx.fillRect(0, 0, screenW, screenH);

  const lines = [
    "HEALING-MEMORIES BIOS v2.016",
    "memory test ........ 2016 KB OK",
    "detecting childhood ........ found",
    "dialing up the internet ...",
  ];

  mctx.font = "18px Pixelta";
  mctx.textAlign = "left";
  mctx.textBaseline = "top";
  mctx.fillStyle = "#b8ffb8";

  // one new line every 0.6 seconds
  for (let i = 0; i < lines.length; i++) {
    if (time > i * 0.6) {
      mctx.fillText(lines[i], 30, 50 + i * 28);
    }
  }

  // loading bar
  if (time > 2.4) {
    const progress = Math.min((time - 2.4) / 1.4, 1);
    mctx.strokeStyle = "#b8ffb8";
    mctx.strokeRect(30, 180, 300, 18);
    mctx.fillRect(33, 183, 294 * progress, 12);
  }

  // blinking cursor
  if (Math.floor(time * 3) % 2 === 0) {
    mctx.fillRect(30, 220, 10, 18);
  }

  // flash into "welcome back"
  if (time > 3.8) {
    mctx.fillStyle = "#1a0b3d";
    mctx.fillRect(0, 0, screenW, screenH);
    glitchText(
      "w e l c o m e   b a c k",
      screenW / 2,
      screenH / 2,
      "#ff9de6",
      34,
    );
  }
}

// 2. one meme card
function drawCard(card, cardTime) {
  // shake for the MLG ones
  let shakeX = 0;
  let shakeY = 0;
  if (card.mlg) {
    shakeX = Math.random() * 12 - 6;
    shakeY = Math.random() * 12 - 6;
  }

  mctx.fillStyle = card.bg;
  mctx.fillRect(0, 0, screenW, screenH);

  // big text pops in (starts a bit bigger, settles)
  let size = fitText(card.big, 64);
  if (!card.freeze) {
    size = size * (1 + Math.max(0, 0.25 - cardTime));
  }
  glitchText(
    card.big,
    screenW / 2 + shakeX,
    screenH / 2 - 20 + shakeY,
    card.color,
    size,
  );

  // small text underneath
  if (card.small !== "") {
    mctx.font = "20px Pixelta";
    mctx.fillStyle = card.color;
    mctx.fillText(card.small, screenW / 2, screenH / 2 + 40);
  }

  // MLG hitmarkers
  if (card.mlg) {
    mctx.strokeStyle = "#ffffff";
    mctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const x = Math.random() * screenW;
      const y = Math.random() * screenH;
      mctx.beginPath();
      mctx.moveTo(x - 10, y - 10);
      mctx.lineTo(x - 4, y - 4);
      mctx.moveTo(x + 10, y - 10);
      mctx.lineTo(x + 4, y - 4);
      mctx.moveTo(x - 10, y + 10);
      mctx.lineTo(x - 4, y + 4);
      mctx.moveTo(x + 10, y + 10);
      mctx.lineTo(x + 4, y + 4);
      mctx.stroke();
    }
    mctx.lineWidth = 1;
  }

  // illuminati triangle with an eye
  if (card.triangle) {
    const cx = screenW / 2;
    const cy = 70;
    mctx.strokeStyle = card.color;
    mctx.lineWidth = 3;
    mctx.beginPath();
    mctx.moveTo(cx, cy - 45);
    mctx.lineTo(cx + 50, cy + 40);
    mctx.lineTo(cx - 50, cy + 40);
    mctx.closePath();
    mctx.stroke();
    mctx.beginPath();
    mctx.ellipse(cx, cy + 12, 16, 9, 0, 0, Math.PI * 2);
    mctx.stroke();
    mctx.fillStyle = card.color;
    mctx.beginPath();
    mctx.arc(cx, cy + 12, 4, 0, Math.PI * 2);
    mctx.fill();
    mctx.lineWidth = 1;
  }

  // flipping water bottle that lands upright
  if (card.bottle) {
    const spin = Math.max(0, 1 - cardTime * 2) * Math.PI * 4;
    mctx.save();
    mctx.translate(screenW / 2, 300);
    mctx.rotate(spin);
    mctx.fillStyle = "rgba(220, 240, 255, 0.9)";
    mctx.fillRect(-10, -30, 20, 50);
    mctx.fillStyle = "#3399ff";
    mctx.fillRect(-10, 0, 20, 20);
    mctx.fillStyle = "#ffffff";
    mctx.fillRect(-5, -38, 10, 8);
    mctx.restore();
  }

  // mannequin challenge: everything frozen
  if (card.freeze) {
    mctx.fillStyle = "#ffffff";
    mctx.fillRect(screenW - 50, 20, 8, 26);
    mctx.fillRect(screenW - 36, 20, 8, 26);
  }
}

// 3. an old 2010s video site page (made up, no real logos)
function drawOldPlayer(card, cardTime) {
  mctx.fillStyle = "#f1f1f1";
  mctx.fillRect(0, 0, screenW, screenH);

  // header + search box
  mctx.fillStyle = "#ffffff";
  mctx.fillRect(0, 0, screenW, 34);
  mctx.strokeStyle = "#cccccc";
  mctx.strokeRect(160, 7, 300, 20);

  // video area
  mctx.fillStyle = "#000000";
  mctx.fillRect(20, 46, 420, 236);

  // buffering circle
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const lit = Math.floor(cardTime * 8) % 8 === i;
    if (lit) {
      mctx.fillStyle = "#ffffff";
    } else {
      mctx.fillStyle = "#555555";
    }
    mctx.beginPath();
    mctx.arc(
      230 + Math.cos(angle) * 20,
      164 + Math.sin(angle) * 20,
      4,
      0,
      Math.PI * 2,
    );
    mctx.fill();
  }

  // progress bar
  mctx.fillStyle = "#333333";
  mctx.fillRect(20, 282, 420, 18);
  mctx.fillStyle = "#cc0000";
  mctx.fillRect(20, 282, 420 * (cardTime / 1.5) * 0.3, 4);

  mctx.font = "14px Pixelta";
  mctx.textAlign = "left";
  mctx.textBaseline = "middle";
  mctx.fillStyle = "#ffffff";
  mctx.fillText("0:0" + Math.floor(cardTime + 1) + " / 4:20", 28, 293);
  mctx.fillText("240p", 400, 293);

  // title + views
  mctx.fillStyle = "#111111";
  mctx.font = "16px Pixelta";
  mctx.fillText(card.big, 20, 318);
  mctx.fillStyle = "#666666";
  mctx.font = "13px Pixelta";
  mctx.fillText("1,337,420 views", 20, 340);

  // recommended videos on the side
  for (let i = 0; i < 4; i++) {
    mctx.fillStyle = "#cfcfcf";
    mctx.fillRect(455, 46 + i * 62, 80, 50);
    mctx.fillStyle = "#999999";
    mctx.fillRect(542, 52 + i * 62, 80, 6);
    mctx.fillRect(542, 64 + i * 62, 55, 6);
  }
}

// 4. vaporwave sunset
function drawVaporwave(time) {
  const horizon = screenH * 0.6;

  // sky
  const sky = mctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#1a0b3d");
  sky.addColorStop(0.6, "#7b2c8f");
  sky.addColorStop(1, "#ff6fb5");
  mctx.fillStyle = sky;
  mctx.fillRect(0, 0, screenW, horizon);

  // sun
  const sunX = screenW / 2;
  const sunRadius = 85;
  const sunColor = mctx.createLinearGradient(
    0,
    horizon - sunRadius,
    0,
    horizon,
  );
  sunColor.addColorStop(0, "#ffd36e");
  sunColor.addColorStop(1, "#ff4fa3");
  mctx.fillStyle = sunColor;
  mctx.beginPath();
  mctx.arc(sunX, horizon, sunRadius, Math.PI, 0);
  mctx.fill();

  // stripes through the sun
  mctx.fillStyle = sky;
  for (let i = 0; i < 6; i++) {
    mctx.fillRect(
      sunX - sunRadius,
      horizon - 8 - i * 12,
      sunRadius * 2,
      1 + (6 - i) * 0.8,
    );
  }

  // floor
  mctx.fillStyle = "#12002a";
  mctx.fillRect(0, horizon, screenW, screenH - horizon);

  // neon grid
  mctx.strokeStyle = "rgba(255, 61, 242, 0.8)";
  mctx.lineWidth = 1;
  for (let i = -12; i <= 12; i++) {
    mctx.beginPath();
    mctx.moveTo(sunX + i * 18, horizon);
    mctx.lineTo(sunX + i * 110, screenH);
    mctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const move = ((i + time * 1.2) % 12) / 12;
    const y = horizon + (screenH - horizon) * move * move;
    mctx.beginPath();
    mctx.moveTo(0, y);
    mctx.lineTo(screenW, y);
    mctx.stroke();
  }

  // greek columns on the sides
  drawColumn(60, horizon);
  drawColumn(screenW - 100, horizon);

  // slow words
  if (time > 1.5) {
    const fade = Math.min((time - 1.5) / 1.5, 1);
    mctx.globalAlpha = fade;
    glitchText("it's all still in here.", screenW / 2, 70, "#ffe6fa", 30);
    mctx.globalAlpha = 1;
  }
  if (time > 4.5) {
    const fade = Math.min((time - 4.5) / 1.5, 1);
    mctx.globalAlpha = fade;
    glitchText("~ 2016 ~", screenW / 2, 115, "#9ff3ff", 24);
    mctx.globalAlpha = 1;
  }

  // fade to black at the very end
  const timeLeft = montageLength - vaporStart - time;
  if (timeLeft < 1) {
    mctx.fillStyle = "rgba(0, 0, 0, " + (1 - Math.max(timeLeft, 0)) + ")";
    mctx.fillRect(0, 0, screenW, screenH);
  }
}

function drawColumn(x, groundY) {
  const columnColor = mctx.createLinearGradient(x, 0, x + 40, 0);
  columnColor.addColorStop(0, "#e9d8ff");
  columnColor.addColorStop(1, "#a98bd6");
  mctx.fillStyle = columnColor;
  mctx.fillRect(x - 6, groundY - 160, 52, 12); // top
  mctx.fillRect(x, groundY - 148, 40, 140); // body
  mctx.fillRect(x - 6, groundY - 10, 52, 12); // bottom

  // lines carved in the column
  mctx.fillStyle = "rgba(90, 60, 140, 0.4)";
  for (let i = 1; i < 4; i++) {
    mctx.fillRect(x + i * 10, groundY - 145, 2, 134);
  }
}

// ---------- VHS / CRT effects on top ----------
function drawVHSEffects(time, glitchAmount) {
  // glitch: shift random strips of the picture sideways
  if (Math.random() < glitchAmount) {
    for (let i = 0; i < 3; i++) {
      const y = Math.floor(Math.random() * screenH);
      const height = Math.floor(Math.random() * 20) + 4;
      const shift = Math.floor(Math.random() * 40) - 20;
      mctx.drawImage(
        montageCanvas,
        0,
        y,
        screenW,
        height,
        shift,
        y,
        screenW,
        height,
      );
    }
  }

  // scanlines
  mctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  for (let y = 0; y < screenH; y = y + 3) {
    mctx.fillRect(0, y, screenW, 1);
  }

  // dark corners (old CRT screen)
  const corners = mctx.createRadialGradient(
    screenW / 2,
    screenH / 2,
    screenH * 0.4,
    screenW / 2,
    screenH / 2,
    screenW * 0.65,
  );
  corners.addColorStop(0, "rgba(0, 0, 0, 0)");
  corners.addColorStop(1, "rgba(0, 0, 0, 0.55)");
  mctx.fillStyle = corners;
  mctx.fillRect(0, 0, screenW, screenH);

  // VHS on-screen text
  mctx.font = "16px Pixelta";
  mctx.textAlign = "left";
  mctx.textBaseline = "top";
  mctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  mctx.fillText("PLAY >", 16, 12);
  mctx.textAlign = "right";
  mctx.fillText("SP", screenW - 16, 12);
  mctx.textAlign = "left";
  const seconds = Math.floor(time) % 60;
  let secondsText = "" + seconds;
  if (seconds < 10) {
    secondsText = "0" + seconds;
  }
}

// ---------- draw one frame ----------
function drawMontageFrame(time) {
  let glitchAmount = 0.1;

  if (time < bootLength) {
    drawBoot(time);
    glitchAmount = 0.05;
  } else if (time < vaporStart) {
    // find which card is on screen right now
    let current = timeline[timeline.length - 1];
    for (let i = 0; i < timeline.length; i++) {
      if (time >= timeline[i].start && time < timeline[i].end) {
        current = timeline[i];
      }
    }
    const cardTime = time - current.start;

    if (current.card.player) {
      drawOldPlayer(current.card, cardTime);
    } else {
      drawCard(current.card, cardTime);
    }

    if (current.fast) {
      glitchAmount = 0.5;
      // quick white flash when a new card appears
      if (cardTime < 0.04) {
        mctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        mctx.fillRect(0, 0, screenW, screenH);
      }
    } else {
      glitchAmount = 0.08;
      // soft fade in for the slow cards
      if (cardTime < 0.4) {
        mctx.fillStyle = "rgba(0, 0, 0, " + (0.4 - cardTime) * 2.5 + ")";
        mctx.fillRect(0, 0, screenW, screenH);
      }
    }
  } else {
    drawVaporwave(time - vaporStart);
    glitchAmount = 0.04;
  }

  drawVHSEffects(time, glitchAmount);
}

// ---------- open / close ----------
function montageLoop() {
  if (!montageRunning) {
    return;
  }

  const time = (performance.now() - montageStartTime) / 1000;
  drawMontageFrame(time);

  // how many seconds of the sound are left
  const soundLeft = laptopSound.duration - laptopSound.currentTime;
  // fade out
  if ((soundLeft < 2.5 || time >= montageLength - 2) && !laptopFading) {
    laptopFading = true;
    fadeOutLaptopSound();
  }

  if (time >= montageLength) {
    closeMontage();
    return;
  }

  requestAnimationFrame(montageLoop);
}

function openMontage() {
  if (montageRunning) {
    return; // already playing
  }

  // pause the record player while the montage plays
  musicWasPlaying = musicPlaying;
  if (musicPlaying) {
    pauseSong();
  }

  // boot-up sound
  clearInterval(laptopFadeTimer); // stop any old fade
  laptopFading = false;
  laptopSound.volume = 0.5; // back to full volume
  laptopSound.currentTime = 0;
  laptopSound.play();
  buildTimeline();
  montageRunning = true;
  montageStartTime = performance.now();
  montageScreen.classList.add("open");
  montageLoop();
}

function closeMontage() {
  if (!montageRunning) {
    return;
  }
  montageRunning = false;
  montageScreen.classList.remove("open");
  fadeOutLaptopSound();

  // bring the music back if it was on
  if (musicWasPlaying) {
    playSong();
  }

  // now show the laptop memory like normal
  showMemory(document.getElementById("laptop"));
}

skipMontage.addEventListener("click", closeMontage);
