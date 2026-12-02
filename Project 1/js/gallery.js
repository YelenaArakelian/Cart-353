// ~Photo gallery~
const gallery = document.getElementById("gallery");
const polaroid = document.getElementById("polaroid");
const galleryPhoto = document.getElementById("galleryPhoto");
const galleryCaption = document.getElementById("galleryCaption");
const photoCount = document.getElementById("photoCount");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");
const closeGalleryButton = document.getElementById("closeGalleryButton");

// all the photos (the first one shows first) - change the captions however you want
const galleryPhotos = [
  { file: "assets/photos/gta.jpg", caption: "christmas morning. GTA V!!!" },
  {
    file: "assets/photos/2010s-youtube-era.jpg",
    caption: "the 2010s youtube era",
  },
  {
    file: "assets/photos/old-youtube.jpg",
    caption: "please rate this video 5 stars!",
  },
  {
    file: "assets/photos/youtubers.jpg",
    caption: "the people we grew up watching",
  },
  {
    file: "assets/photos/grew-up-with-this.jpg",
    caption: "so glad i grew up with this",
  },
  {
    file: "assets/photos/keemstar-vs-leafy.jpg",
    caption: "peak youtube drama",
  },
  {
    file: "assets/photos/dank-memes.jpg",
    caption: "dank memes. illuminati confirmed",
  },
  {
    file: "assets/photos/new-2016.jpg",
    caption: "let's make 2026 the new 2016",
  },
  {
    file: "assets/photos/average-day-2016.jpg",
    caption: "an average day in 2016",
  },
  {
    file: "assets/photos/2016-memes.jpg",
    caption: "the whole year in one page",
  },
  {
    file: "assets/photos/early-2010s-starter-pack.jpg",
    caption: "fireboy and watergirl after school",
  },
  {
    file: "assets/photos/internet-2007-starter-pack.jpg",
    caption: "on the internet since 2007",
  },
  {
    file: "assets/photos/windows-games.jpg",
    caption: "purble place on the family computer",
  },
  {
    file: "assets/photos/ipod-home-screen.jpg",
    caption: "759 unread emails and zero worries",
  },
  {
    file: "assets/photos/arcade-games.jpg",
    caption: "so many games, so little time",
  },
  {
    file: "assets/photos/minecraft-kids.jpg",
    caption: "2010-2015 kids remember",
  },
  {
    file: "assets/photos/feel-old-minecraft.jpg",
    caption: "pictures that will make you feel old",
  },
];

let currentPhoto = 0;
let galleryOpen = false;

// show the current photo with a little "drop onto the table" animation
function showPhoto() {
  // fade the old one out
  polaroid.style.opacity = 0;
  polaroid.style.transform = "translateY(20px) scale(0.95)";

  setTimeout(function () {
    galleryPhoto.src = galleryPhotos[currentPhoto].file;
    galleryCaption.textContent = galleryPhotos[currentPhoto].caption;
    photoCount.textContent = currentPhoto + 1 + " / " + galleryPhotos.length;

    // random tilt between -4 and 4 degrees, like a real polaroid on a table
    const tilt = Math.random() * 8 - 4;
    polaroid.style.transform = "rotate(" + tilt + "deg)";
    polaroid.style.opacity = 1;
  }, 250);
}

function showNextPhoto() {
  currentPhoto = currentPhoto + 1;
  if (currentPhoto >= galleryPhotos.length) {
    currentPhoto = 0; // back to the first one
  }
  showPhoto();
}

function showPrevPhoto() {
  currentPhoto = currentPhoto - 1;
  if (currentPhoto < 0) {
    currentPhoto = galleryPhotos.length - 1; // go to the last one
  }
  showPhoto();
}

function openGallery() {
  currentPhoto = 0; // always start with the first photo
  galleryOpen = true;
  gallery.classList.add("open");
  showPhoto();
}

function closeGallery() {
  galleryOpen = false;
  gallery.classList.remove("open");

  // now show the photos memory like normal
  showMemory(document.getElementById("photos"));
}

// buttons
prevPhoto.addEventListener("click", showPrevPhoto);
nextPhoto.addEventListener("click", showNextPhoto);
closeGalleryButton.addEventListener("click", closeGallery);

// arrow keys and Escape also work
document.addEventListener("keydown", function (event) {
  if (!galleryOpen) {
    return;
  }
  if (event.key === "ArrowRight") {
    showNextPhoto();
  }
  if (event.key === "ArrowLeft") {
    showPrevPhoto();
  }
  if (event.key === "Escape") {
    closeGallery();
  }
});
