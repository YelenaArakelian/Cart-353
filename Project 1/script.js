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
};

// Object interactions
objects.forEach((object) => {
  object.addEventListener("click", () => {
    const selectedMemory = memories[object.id];

    memoryTitle.textContent = selectedMemory.title;
    typeMessage(selectedMemory.text);

    memory.classList.add("visible");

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

// Dialogue typing animation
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
