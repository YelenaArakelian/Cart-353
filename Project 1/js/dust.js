// ~Dust~
// !most important part! :o
// glowing particles that always float around the room.
// when the mouse lingers near an object, nearby dust gathers around it
// and makes a glowing halo. once enough dust has gathered, the memory opens.

let dust = [];
const dustAmount = 150; // how many dust particles in the room
const dustNeeded = 26; // how many need to gather to reveal a memory
const pullDistance = 450; // how far away dust can feel the pull of an object
let revealCooldown = 0;
const lingerTime = 240; // the mouse has to stay near an object at least this many frames (240 = about 4 seconds)
let lingerFrames = 0;
let lastObject = null;

// create all the dust at random spots
function makeDust() {
  dust = [];
  for (let i = 0; i < dustAmount; i++) {
    dust.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speedX: Math.random() * 0.4 - 0.2,
      speedY: Math.random() * 0.4 - 0.2,
      size: Math.random() * 2 + 1,
      angle: Math.random() * Math.PI * 2, // its spot in the halo circl for when it gathers around an object
      twinkle: Math.random() * 6,
    });
  }
}
makeDust();
window.addEventListener("resize", makeDust);

// this is true if any of the memories or the title screen is open, so the dust doesn't gather around objects while a memory is open
function somethingIsOpen() {
  const titleOpen = !titleScreen.classList.contains("hidden");
  const memoryOpen = memory.classList.contains("visible");
  const laptopOpen = typeof montageRunning !== "undefined" && montageRunning;
  const photosOpen = typeof galleryOpen !== "undefined" && galleryOpen;
  return titleOpen || memoryOpen || laptopOpen || photosOpen;
}

// which object is the mouse close to? (null = none)
function objectNearMouse() {
  const extra = 70; // this is how far away the mouse can be from the object and still count as "near"

  for (let i = 0; i < objects.length; i++) {
    const object = objects[i];
    const left = object.offsetLeft - extra;
    const right = object.offsetLeft + object.offsetWidth + extra;
    const top = object.offsetTop - extra;
    const bottom = object.offsetTop + object.offsetHeight + extra;

    if (mouseX > left && mouseX < right && mouseY > top && mouseY < bottom) {
      return object;
    }
  }
  return null;
}

// move and draw the dust
function updateDust() {
  if (revealCooldown > 0) {
    revealCooldown = revealCooldown - 1;
  }

  // dust only gathers around objects you haven't discovered yet
  let gatheringObject = null;
  const nearObject = objectNearMouse();
  if (
    nearObject &&
    !somethingIsOpen() &&
    !discovered.has(nearObject.id) &&
    revealCooldown === 0
  ) {
    gatheringObject = nearObject;
  }

  // count how long the mouse has stayed near the same object
  if (gatheringObject && gatheringObject === lastObject) {
    lingerFrames = lingerFrames + 1;
  } else {
    lingerFrames = 0;
  }
  lastObject = gatheringObject;

  // the middle of the object and the size of the halo around it
  let centerX = 0;
  let centerY = 0;
  let haloSize = 0;
  if (gatheringObject) {
    centerX = gatheringObject.offsetLeft + gatheringObject.offsetWidth / 2;
    centerY = gatheringObject.offsetTop + gatheringObject.offsetHeight / 2;
    haloSize =
      Math.max(gatheringObject.offsetWidth, gatheringObject.offsetHeight) / 2 +
      15;
  }

  let gathered = 0;

  for (let i = 0; i < dust.length; i++) {
    const speck = dust[i];

    speck.x = speck.x + speck.speedX;
    speck.y = speck.y + speck.speedY;

    // if it leaves the screen, it comes back on the other side
    if (speck.x < 0) speck.x = canvas.width;
    if (speck.x > canvas.width) speck.x = 0;
    if (speck.y < 0) speck.y = canvas.height;
    if (speck.y > canvas.height) speck.y = 0;

    // gently pulled into a circle around the object
    if (gatheringObject) {
      const distX = centerX - speck.x;
      const distY = centerY - speck.y;
      const distance = Math.sqrt(distX * distX + distY * distY);

      if (distance < pullDistance) {
        speck.angle = speck.angle + 0.005; // slowly circle around
        const targetX = centerX + Math.cos(speck.angle) * haloSize;
        const targetY = centerY + Math.sin(speck.angle) * haloSize * 0.6;
        speck.x = speck.x + (targetX - speck.x) * 0.006;
        speck.y = speck.y + (targetY - speck.y) * 0.006;

        // count the ones that are now inside the halo ring
        // (1 = exactly on the ring, smaller = inside, bigger = outside)
        const ringX = (speck.x - centerX) / haloSize;
        const ringY = (speck.y - centerY) / (haloSize * 0.6);
        const ringDistance = Math.sqrt(ringX * ringX + ringY * ringY);
        if (ringDistance > 0.5 && ringDistance < 1.5) {
          gathered = gathered + 1;
        }
      }
    }

    // draw it as a small twinkling glow
    speck.twinkle = speck.twinkle + 0.05;
    ctx.globalAlpha = 0.45 + Math.sin(speck.twinkle) * 0.3;
    ctx.fillStyle = "#ffe9b8";
    ctx.shadowColor = "#ffc078";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(speck.x, speck.y, speck.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  if (gatheringObject) {
    // soft glowing halo: gets stronger the more dust has gathered
    const strength = Math.min(
      gathered / dustNeeded,
      lingerFrames / lingerTime,
      1,
    );
    const halo = ctx.createRadialGradient(
      centerX,
      centerY,
      0,
      centerX,
      centerY,
      haloSize * 1.6,
    );
    halo.addColorStop(0, "rgba(255, 200, 120, " + strength * 0.35 + ")");
    halo.addColorStop(1, "rgba(255, 200, 120, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(centerX, centerY, haloSize * 1.6, 0, Math.PI * 2);
    ctx.fill();

    // enough dust gathered AND lingered long enough = open the memory
    if (gathered >= dustNeeded && lingerFrames >= lingerTime) {
      revealCooldown = 120; // 2 seconds before it can be revealed again
      gatheringObject.click();
    }
  }
}
