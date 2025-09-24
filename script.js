let currentStep = 1;

function nextStep(step) {
  document.getElementById(`step${currentStep}`).classList.remove('active');
  document.getElementById(`step${step}`).classList.add('active');
  currentStep = step;
}

// 🎞️ Slideshow
const photos = ["images/photo1.jpg", "images/photo2.jpg", "images/photo3.jpg"];
const captions = [
  "💕🌹 Happy Birthday to the love of my life! You make my world brighter 🌟💍🎁",
  "🥂🎂 To my love, my heartbeat, my everything 💕 Happy Birthday 🌸✨",
  "🌍✨ There are a million eyes in the world — I only want yours 💖👀"
];
let slideIndex = 0;

function nextSlide() {
  slideIndex = (slideIndex + 1) % photos.length;
  document.getElementById("slideImg").src = photos[slideIndex];
  document.getElementById("caption").innerText = captions[slideIndex];
}

// 🎂 Candle Blowout
setTimeout(() => {
  document.querySelectorAll(".flame").forEach(f => f.classList.add("blowout"));
  setTimeout(() => document.getElementById("startBtn").style.display = "inline-block", 2000);
}, 4000);

document.getElementById("startBtn").addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  music.muted = false;
  music.play();
});

// 🎇 Memories Showcase
const memorySections = [
  {
    title: "AI Version 🤖",
    photos: ["images/rphoto5.jpg", "images/rphoto1.jpg", "images/ai3.jpg", "images/ai4.jpg", "images/photo2.jpg","images/ai7.jpg"],
    quote: "Here’s your AI version. Believe me, it’s not even 1% as sweet as you.💡",
    theme: "#4cafef" // blue
  },
  {
    title: "Little Star 🌟",
    photos: ["images/rphoto4.jpg", "images/child2.jpg", "images/child3.jpg", "images/child4.jpg", "images/child5.jpg"],
    quote: "Back to the cutest one, the sweetest one. ✨",
    theme: "#ffb347" // orange
  },
  {
    title: "Red Elegance ❤️",
    photos: ["images/red1.jpg", "images/red2.jpg", "images/red3.jpg", "images/red4.jpg", "images/red5.jpg","images/red6.jpg"],
    quote: "The moment you stole every glance 🔥",
    theme: "#e91e63" // pink/red
  },
  {
    title: "Timeless Us 💞",
    photos: ["images/mem1.jpg", "images/mem2.jpg", "images/mem3.jpg", "images/mem4.jpg", "images/mem5.jpg"],
    quote: "Every smile, every tear, forever etched 💙 Lets add more to it ",
    theme: "#66bb6a" // green
  }
];

let currentMemoryIndex = 0;
let currentPageIndex = 0;

// 🎨 Apply theme colors
function applyTheme(color) {
  const showcase = document.querySelector(".memories-showcase");
  showcase.style.background = `linear-gradient(135deg, ${color}, #111)`;

  document.getElementById("memory-title").style.color = color;
  document.getElementById("memory-quote").style.color = color;

  document.getElementById("next-page").style.background = color;
  document.getElementById("next-memory").style.background = color;
  document.getElementById("return-btn").style.background = color;

  // Optional: also color flipbook borders
  document.querySelectorAll("#photo-book .page").forEach(p => {
    p.style.border = `2px solid ${color}`;
  });
}

// 📖 Render Flipbook
function renderBook(photos) {
  const book = document.getElementById("photo-book");
  book.innerHTML = "";
  currentPageIndex = 0;

  photos.forEach((photo, index) => {
    const page = document.createElement("div");
    page.className = "page";
    page.style.zIndex = photos.length - index;
    const img = document.createElement("img");
    img.src = photo;
    page.appendChild(img);
    book.appendChild(page);
  });
}

function nextPage() {
  const pages = document.querySelectorAll("#photo-book .page");
  if (currentPageIndex < pages.length) {
    pages[currentPageIndex].classList.add("flipped");
    currentPageIndex++;
  } else {
    // Reset if last page flipped
    pages.forEach(p => p.classList.remove("flipped"));
    currentPageIndex = 0;
  }
}

// ⏭️ Switch to next memory album
function nextMemory() {
  currentMemoryIndex = (currentMemoryIndex + 1) % memorySections.length;
  const section = memorySections[currentMemoryIndex];
  document.getElementById("memory-title").textContent = section.title;
  document.getElementById("memory-quote").textContent = `"${section.quote}"`;
  renderBook(section.photos);
  applyTheme(section.theme);
}

// 🚀 Start Memories from Finale
function goToMemories() {
  nextStep(6);
  const first = memorySections[0];
  document.getElementById("memory-title").textContent = first.title;
  document.getElementById("memory-quote").textContent = `"${first.quote}"`;
  renderBook(first.photos);
  applyTheme(first.theme);
}

function returnToFinale() {
  nextStep(5);
}

// 🔄 Replay from start
function replayJourney() {
  slideIndex = 0;
  document.getElementById("slideImg").src = photos[0];
  document.getElementById("caption").innerText = captions[0];
  nextStep(1);
}
let flipIndex = 0;
let flipInterval;

function autoFlipBook() {
  const pages = document.querySelectorAll(".page");

  // Reset pages when reaching the end
  if (flipIndex >= pages.length) {
    pages.forEach(p => p.classList.remove("flipped"));
    flipIndex = 0;
  }

  // Flip the current page
  pages[flipIndex].classList.add("flipped");
  flipIndex++;
}

// Start looping
function startBookLoop() {
  stopBookLoop(); // avoid multiple intervals
  flipInterval = setInterval(autoFlipBook, 2000); // flip every 2s
}

// Stop loop (optional control)
function stopBookLoop() {
  clearInterval(flipInterval);
}
function replayJourney() {
  slideIndex = 0;
  document.getElementById("slideImg").src = photos[0];
  document.getElementById("caption").innerText = captions[0];

  // Reset memories + stop auto flip
  currentMemoryIndex = 0;
  currentPageIndex = 0;
  flipIndex = 0;
  stopBookLoop();
  const pages = document.querySelectorAll("#photo-book .page");
  pages.forEach(p => p.classList.remove("flipped"));

  nextStep(1);
}
