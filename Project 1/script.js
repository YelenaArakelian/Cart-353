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
    title: "Creativity",
    text: "Remember creating things simply because you enjoyed it?",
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
    text: "Tea going cold while you talked about everything and nothing.",
  },
};

// Object interactions
objects.forEach((object) => {
  object.addEventListener("click", () => {
    const selectedMemory = memories[object.id];

    memoryTitle.textContent = selectedMemory.title;
    typeMessage(selectedMemory.text);

    memory.classList.add("visible"); // Show the memory
    makeParticles(object);

    if (!discovered.has(object.id)) {
      discovered.add(object.id);
      object.classList.add("discovered");
      updateLighting();
    }
  });
});

// Progressive lighting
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

// ~Cursor trail particles~
let mouseX = -1000; // start off screen so nothing reacts at first
let mouseY = -1000;
let mouseSpeed = 0;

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

  // remove the particles that fully faded for cool performance
  particles = particles.filter(function (particle) {
    return particle.opacity > 0;
  });

  // run again next frame
  requestAnimationFrame(animate);
}

animate();
