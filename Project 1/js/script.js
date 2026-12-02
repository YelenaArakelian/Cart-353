const objects = document.querySelectorAll(".object");
const lighting = document.getElementById("lighting");

const memory = document.getElementById("memory");
const memoryTitle = document.getElementById("memoryTitle");
const memoryText = document.getElementById("memoryText");
const closeMemory = document.getElementById("closeMemory");

const discovered = new Set();

// Memories associated with each object
const memories = {
  plush: {
    title: "Childhood",
    text: "Remember when the smallest things brought you comfort?",
  },

  photos: {
    title: "Photographs",
    text: "A small reminder of the people and moments that shaped you.",
  },

  laptop: {
    title: "Golden Age of the Internet",
    text: "The days of endless memes, viral videos, and late-night chats with friends.",
  },

  window: {
    title: "Quiet Mornings",
    text: "The familiar sound of a mourning dove outside your window.",
  },

  recordPlayer: {
    title: "Familiar Melodies",
    text: "Some songs bring back memories we thought we had forgotten.",
  },

  table: {
    title: "Late Night Talks",
    text: "The table where you shared stories, laughter, and secrets with friends and families.",
  },
};

// Object interactions
objects.forEach((object) => {
  object.addEventListener("click", () => {
    if (object.id === "laptop") {
      openMontage(); // the laptop memory shows after the montage
    } else if (object.id === "photos") {
      openGallery(); // the photos memory shows after the gallery
    } else {
      showMemory(object);
    }
  });
});

// show an object's memory, particles, and count it as discovered
function showMemory(object) {
  const selectedMemory = memories[object.id];
  memory.classList.remove("final");
  gatherToCandle = false;
  let text = selectedMemory.text;

  // different memories if music is playing
  if (object.id === "laptop" && musicPlaying) {
    text =
      " Back then Vevo was the only way to watch music videos, and you had to wait for the ads to finish.";
  }
  if (object.id === "window" && musicPlaying) {
    text = "Even the dove seems to be listening.";
  }

  memoryTitle.textContent = selectedMemory.title;
  typeMessage(text);

  memory.classList.add("visible");
  makeParticles(object);

  // clicking the record player plays/pauses the music
  if (object.id === "recordPlayer") {
    toggleMusic();
  }
  if (object.id === "window") {
    doveCoo();
  }

  if (!discovered.has(object.id)) {
    discovered.add(object.id);
    object.classList.add("discovered");
    updateLighting();
    updateMusicClearness();

    // triggers the ending when all 6 objects are discovered
    if (discovered.size === 6) {
      startEnding();
    }
  }
}

// ~Title Screen~
const titleScreen = document.getElementById("titleScreen");
const nameInput = document.getElementById("nameInput");
const startButton = document.getElementById("startButton");
const startupSound = new Audio("assets/audio/homeScreen.mp4");

startupSound.volume = 0; // starts silent, then fades in

let playerName = "friend";
let titleMusicStarted = false;
let fadeInTimer;

// start the home screen music softly (only once)
function startTitleMusic() {
  if (titleMusicStarted) {
    return;
  }
  titleMusicStarted = true;
  startupSound.play();

  // slowly turn the volume up to 0.4
  fadeInTimer = setInterval(function () {
    if (startupSound.volume < 0.4) {
      startupSound.volume = startupSound.volume + 0.02;
    } else {
      clearInterval(fadeInTimer);
    }
  }, 100);
}

// slowly turn the volume down, then stop
function fadeOutTitleMusic() {
  clearInterval(fadeInTimer); // stop fading in if it still was

  const fadeOutTimer = setInterval(function () {
    if (startupSound.volume > 0.02) {
      startupSound.volume = startupSound.volume - 0.02;
    } else {
      startupSound.pause();
      clearInterval(fadeOutTimer);
    }
  }, 100);
}

function startGame() {
  // save the name they typed
  if (nameInput.value.trim() !== "") {
    playerName = nameInput.value.trim();
  }

  fadeOutTitleMusic();
  titleScreen.classList.add("hidden");

  // after the fade (2 seconds), greet the player
  setTimeout(function () {
    memoryTitle.textContent = "Welcome";
    typeMessage("Okay " + playerName + "... let's begin this experiment.");
    memory.classList.add("visible");
  }, 2000);
}

// music starts the first time they click or type on the title screen
titleScreen.addEventListener("click", startTitleMusic);
nameInput.addEventListener("keydown", startTitleMusic);

// start the game when they click Begin
startButton.addEventListener("click", startGame);
// Enter key also works to start the game
nameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    startGame();
  }
});

// ~Progressive lighting~
function updateLighting() {
  const warmth = discovered.size * 0.045;

  lighting.style.background = `rgba(255, 180, 90, ${warmth})`;
}

// Close the memory
closeMemory.addEventListener("click", () => {
  memory.classList.remove("visible");
});

// Dialogue typing animation for indie game style effect
let typingTimer;
let isTyping = false;
let fullMessage = "";

function typeMessage(text) {
  clearInterval(typingTimer);

  fullMessage = text;
  memoryText.textContent = "";
  isTyping = true;

  let index = 0;

  typingTimer = setInterval(() => {
    memoryText.textContent += text.charAt(index);
    index++;

    if (index >= text.length) {
      clearInterval(typingTimer);
      isTyping = false;
    }
  }, 65);
}

// Click dialogue to continue
memory.addEventListener("click", (event) => {
  if (event.target === closeMemory) return;

  if (isTyping) {
    clearInterval(typingTimer);
    memoryText.textContent = fullMessage;
    isTyping = false;
  } else {
    memory.classList.remove("visible");
  }
});

// Particles System

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
let beat = 0;

// each object gets its own particle look
const particleStyles = {
  plush: {
    words: ["♥", "♡", "♥", "·"],
    color: "#ffc4d6",
    glow: "#ff8fb1",
    windX: 0,
  },

  photos: {
    words: ["✦", "✧", "+", "·"],
    color: "#ffe9a8",
    glow: "#ffcf5a",
    windX: 0,
  },

  laptop: {
    words: [
      ":)",
      "xD",
      "<3",
      "lol",
      "brb",
      "^_^",
      "o_O",
      "404",
      "LOADING...",
      "g2g",
    ],
    color: "#ffe2b0",
    glow: "#ffc078",
    windX: 0,
  },

  window: {
    words: ["✦", "⋆", "·", "✧"],
    color: "#cfe0ff",
    glow: "#8fb4ff",
    windX: 0.6, // stars drift to the side like wind for cool fading effect
  },

  recordPlayer: {
    words: ["♪", "♫", "♬"],
    color: "#e6c8ff",
    glow: "#b98cff",
    windX: 0,
  },

  table: {
    words: ["*", "+", "°"],
    color: "#ffb46b",
    glow: "#ff8a3d",
    windX: 0,
  },
};

// create particles coming out of an object
function makeParticles(object) {
  // get the look for this object
  const style = particleStyles[object.id];
  const middleX = object.offsetLeft + object.offsetWidth / 2;
  const middleY = object.offsetTop + object.offsetHeight / 2;

  // make 25 particles
  for (let i = 0; i < 25; i++) {
    const randomWord =
      style.words[Math.floor(Math.random() * style.words.length)];

    particles.push({
      x: middleX,
      y: middleY,
      speedX: Math.random() * 2 - 1,
      speedY: -(Math.random() * 1.5 + 0.5),
      word: randomWord,
      size: Math.random() * 12 + 22,
      opacity: 1,
      wiggle: Math.random() * 6,
      fadeSpeed: Math.random() * 0.004 + 0.004,
      color: style.color,
      glow: style.glow,
      windX: style.windX,
    });
  }

  // (keeps it from lagging)
  if (particles.length > 150) {
    particles = particles.slice(particles.length - 150);
  }
}

// ~MP3 Player~
// change the names to whatever you want shown
const playlist = [
  { file: "assets/audio/song1.mp3", name: "Bullet Train - Stephen" },
  { file: "assets/audio/song2.mp3", name: "Viva La Vida - Coldplay" },
  { file: "assets/audio/song3.mp3", name: "Bad Romance - Lady Gaga" },
  { file: "assets/audio/song4.mp3", name: "Animals - Martin Garrix" },
  { file: "assets/audio/song5.mp3", name: "Memories -  David Guetta" },
  { file: "assets/audio/song6.mp3", name: "Thrift Shop -  Macklemore" },
  { file: "assets/audio/song7.mp3", name: "Get lucky - Daft Punk" },
  {
    file: "assets/audio/song8.mp3",
    name: "Boulevard of Broken Dreams - Green Day",
  },
  { file: "assets/audio/song9.mp3", name: "First of the Day - Skrillex" },
  { file: "assets/audio/song10.mp3", name: "Otis McMusic - Otis McMusic" },
  { file: "assets/audio/song11.mp3", name: "Beach Walk - Whitewoods" },
  { file: "assets/audio/song12.mp3", name: "We're Finally Landing - HOME" },
];

// start on a random song
let currentSong = Math.floor(Math.random() * playlist.length);
let shuffleOn = true;

const music = new Audio(playlist[currentSong].file);
music.volume = 0.6;

const mp3Player = document.getElementById("mp3Player");
const songName = document.getElementById("songName");
const playButton = document.getElementById("playButton");
const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");
const shuffleButton = document.getElementById("shuffleButton");
const volumeSlider = document.getElementById("volumeSlider");

let audioContext;
let filter;
let analyser;
let soundData;
let musicPlaying = false;

// how clear the music is for each number of memories found
// small number = muffled, big number = clear
const clearnessSteps = [400, 800, 1500, 3000, 6000, 12000, 20000];

// set up the sound effects (only happens once)
function setUpMusic() {
  if (audioContext) {
    return; // already set up
  }

  audioContext = new AudioContext();
  const source = audioContext.createMediaElementSource(music);

  // the "muffle" effect
  filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = clearnessSteps[0];

  // lets us check how loud the music is
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 64;
  soundData = new Uint8Array(analyser.frequencyBinCount);

  // connect: song -> muffle -> loudness checker -> speakers
  source.connect(filter);
  filter.connect(analyser);
  analyser.connect(audioContext.destination);
}

function playSong() {
  music.play();
  musicPlaying = true;
  playButton.textContent = "||";
  songName.textContent = "♪ " + playlist[currentSong].name;
  mp3Player.classList.add("visible"); // show the mp3 player
}

function pauseSong() {
  music.pause();
  musicPlaying = false;
  playButton.textContent = ">";
}

// record player click or the || button: play or pause
function toggleMusic() {
  setUpMusic();

  if (musicPlaying) {
    pauseSong();
  } else {
    playSong();
  }

  updateMusicClearness();
}

function nextSong() {
  if (shuffleOn) {
    // pick a random song that isn't the one playing now
    let randomSong = currentSong;
    while (randomSong === currentSong) {
      randomSong = Math.floor(Math.random() * playlist.length);
    }
    currentSong = randomSong;
  } else {
    // go to the next song in order
    currentSong = currentSong + 1;
    if (currentSong >= playlist.length) {
      currentSong = 0; // back to the first song
    }
  }

  music.src = playlist[currentSong].file;
  playSong();
}

function previousSong() {
  currentSong = currentSong - 1;
  if (currentSong < 0) {
    currentSong = playlist.length - 1; // go to the last song
  }
  music.src = playlist[currentSong].file;
  playSong();
}

// turn shuffle on or off
function toggleShuffle() {
  shuffleOn = !shuffleOn;

  if (shuffleOn) {
    shuffleButton.textContent = "shuffle: on";
  } else {
    shuffleButton.textContent = "shuffle: off";
  }
}

// volume slider
volumeSlider.addEventListener("input", function () {
  music.volume = volumeSlider.value;
});

// when a song finishes, play the next one automatically
music.addEventListener("ended", nextSong);

// mp3 player buttons
playButton.addEventListener("click", toggleMusic);
nextButton.addEventListener("click", nextSong);
prevButton.addEventListener("click", previousSong);
shuffleButton.addEventListener("click", toggleShuffle);

// make the music clearer based on how many memories were found
function updateMusicClearness() {
  if (!filter) {
    return; // music hasn't started yet
  }

  const newClearness = clearnessSteps[discovered.size];
  // glide to the new clearness smoothly instead of jumping
  filter.frequency.setTargetAtTime(newClearness, audioContext.currentTime, 0.5);
}

// ~Ending~
let gatherToCandle = false;
let endingShown = false;

function startEnding() {
  if (endingShown) {
    return;
  }
  endingShown = true;

  // wait a few seconds, then make particles for all the objects
  setTimeout(function () {
    objects.forEach(function (object) {
      makeParticles(object);
    });

    // pull them all into the candle
    gatherToCandle = true;

    // then show the final memory
    setTimeout(function () {
      memoryTitle.textContent = "Welcome Back";
      typeMessage(
        "Life felt so simple back then, didn't it, " +
          playerName +
          "? Nyan Cat on loop, Charlie biting fingers, Gangnam Style at every party, and getting Rickrolled by your own friends. Videos in 240p, \"first!\" in every comment section. You don't have to stay here, but it's nice to visit sometimes. The good moments are always here whenever you need a little comfort.",
      );
      memory.classList.add("final");
      // after 4 seconds, stop pulling particles into the candle
      setTimeout(function () {
        gatherToCandle = false;
      }, 4000);
      memory.classList.add("visible");
    }, 3000);
  }, 5000);
}

// ~Cursor trail particles~
let mouseX = -1000; // start off screen so nothing reacts at first
let mouseY = -1000;
let mouseSpeed = 0;

// ~Mourning dove~
const doveSound = new Audio("assets/audio/dove.mp3");
doveSound.volume = 1;

// the dove coos and lets out a few soft notes
function doveCoo() {
  doveSound.currentTime = 0;
  doveSound.play();

  // where the dove is on screen
  const doveX = canvas.width * 0.69;
  const doveY = canvas.height * 0.58;

  // 6 little notes floating up from the dove
  for (let i = 0; i < 6; i++) {
    particles.push({
      x: doveX,
      y: doveY,
      speedX: Math.random() * 1 - 0.5,
      speedY: -(Math.random() * 0.8 + 0.4),
      word: "♪",
      size: 22,
      opacity: 1,
      wiggle: Math.random() * 6,
      fadeSpeed: 0.008,
      color: "#cfe0ff",
      glow: "#8fb4ff",
      windX: 0.3,
    });
  }
}

function randomDoveCoo() {
  const gameStarted = titleScreen.classList.contains("hidden");
  const laptopOpen = typeof montageRunning !== "undefined" && montageRunning;

  // only coo if the game started and the laptop montage isn't playing for no overlapping sounds
  if (gameStarted && !laptopOpen) {
    doveCoo();
  }

  const nextCoo = Math.random() * 20000 + 25000;
  setTimeout(randomDoveCoo, nextCoo);
}

// first random coo 30 seconds after the page loads
setTimeout(randomDoveCoo, 30000);

window.addEventListener("mousemove", function (event) {
  // how far the mouse moved since last time
  mouseSpeed =
    Math.abs(event.clientX - mouseX) + Math.abs(event.clientY - mouseY);
  mouseX = event.clientX;
  mouseY = event.clientY;

  // sometimes leave a tiny sparkle behind the cursor
  if (Math.random() < 0.3) {
    particles.push({
      x: mouseX,
      y: mouseY,
      speedX: Math.random() * 0.6 - 0.3,
      speedY: -0.3,
      word: "+",
      size: 32,
      opacity: 0.8,
      wiggle: Math.random() * 6,
      fadeSpeed: 0.01, // fades fast so the trail stays short
      color: "#fff2d6",
      glow: "#ffd28a",
      windX: 0,
    });
  }
});

// move and draw every particle
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // check how loud the music is right now (0 = silent, 1 = super loud)
  if (analyser && musicPlaying) {
    analyser.getByteFrequencyData(soundData);

    let total = 0;
    for (let i = 0; i < soundData.length; i++) {
      total = total + soundData[i];
    }
    beat = total / soundData.length / 255;
  } else {
    beat = 0;
  }

  // glowing dust that gathers around objects
  if (typeof updateDust === "function") {
    updateDust();
  }

  for (let i = 0; i < particles.length; i++) {
    const particle = particles[i];

    // move it
    particle.wiggle = particle.wiggle + 0.05;
    particle.x =
      particle.x +
      particle.speedX +
      particle.windX +
      Math.sin(particle.wiggle) * (0.4 + beat * 2);
    particle.y = particle.y + particle.speedY;
    particle.speedY = particle.speedY * 0.99; // floating

    // ending: particles drift into the candle for summary effect
    if (gatherToCandle) {
      const table = document.getElementById("table");
      const candleX = table.offsetLeft + table.offsetWidth * 0.43;
      const candleY = table.offsetTop + table.offsetHeight * 0.2;
      particle.x = particle.x + (candleX - particle.x) * 0.03;
      particle.y = particle.y + (candleY - particle.y) * 0.03;
    }

    // fade it out
    particle.opacity = particle.opacity - particle.fadeSpeed;
    if (particle.opacity < 0) {
      particle.opacity = 0;
    }

    // draw it with its own colour
    ctx.globalAlpha = particle.opacity;
    ctx.fillStyle = particle.color;
    ctx.shadowColor = particle.glow;
    ctx.shadowBlur = 6;
    ctx.font = particle.size + "px Pixelta";
    ctx.fillText(particle.word, particle.x, particle.y);
  }

  // reset so it doesn't affect anything else
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  // the dove glows with the music for a wholesome effect
  if (beat > 0) {
    const doveX = canvas.width * 0.69;
    const doveY = canvas.height * 0.58;
    const glowSize = 40 + beat * 120;

    const gradient = ctx.createRadialGradient(
      doveX,
      doveY,
      0,
      doveX,
      doveY,
      glowSize,
    );
    gradient.addColorStop(0, "rgba(207, 224, 255, " + beat * 0.6 + ")");
    gradient.addColorStop(1, "rgba(207, 224, 255, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(doveX, doveY, glowSize, 0, Math.PI * 2);
    ctx.fill();

    // on loud moments, the dove lets out a little note particle for wholesome effect
    if (beat > 0.3 && Math.random() < 0.03) {
      particles.push({
        x: doveX,
        y: doveY,
        speedX: Math.random() * 1 - 0.5,
        speedY: -1,
        word: "♪",
        size: 26,
        opacity: 1,
        wiggle: Math.random() * 6,
        fadeSpeed: 0.008,
        color: "#cfe0ff",
        glow: "#8fb4ff",
        windX: 0.3,
      });
    }
  }

  // remove the particles that fully faded for cool performance
  particles = particles.filter(function (particle) {
    return particle.opacity > 0;
  });

  // run again next frame
  requestAnimationFrame(animate);
}

animate();

// ~End card~
const endCard = document.getElementById("endCard");
const stayButton = document.getElementById("stayButton");
const restartButton = document.getElementById("restartButton");

let endCardShown = false;

// when the final message gets closed, show the end card (only once)
memory.addEventListener("click", function () {
  const finalMessageClosed =
    memory.classList.contains("final") && !memory.classList.contains("visible");

  if (finalMessageClosed && !endCardShown) {
    endCardShown = true;

    // wait a second so it doesn't pop up instantly
    setTimeout(function () {
      endCard.classList.add("visible");
    }, 1000);
  }
});

// "stay a while": close the box and keep exploring
stayButton.addEventListener("click", function () {
  endCard.classList.remove("visible");
});

// "start over": restart the whole game
restartButton.addEventListener("click", function () {
  location.reload();
});
