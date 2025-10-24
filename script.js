const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");
const cover = document.getElementById("cover");

const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

let isShuffle = false;
let isRepeat = false;


// Playlist data (update with your files + covers)
const songs = [
  { title: "Song One", artist: "Artist A", src: "./songs/song1.mp3", cover: "./covers/cover1.webp" },
  { title: "Song Two", artist: "Artist B", src: "./songs/song2.mp3", cover: "./covers/cover2.webp" },
  { title: "Song Three", artist: "Artist C", src: "./songs/song3.mp3", cover: "./covers/cover3.webp" }
];

let songIndex = 0;
let isPlaying = false;

// Load song
function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  cover.src = song.cover;
}

// Play song
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸️";
}

// Pause song
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️";
}

// Next song
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylistUI();
}

// Previous song
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylistUI();
}

// Update progress bar
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
}

// Format time mm:ss
function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// Set progress on click
function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

// Volume control
volumeControl.addEventListener("input", () => {
  audio.volume = volumeControl.value;
});

// Playlist UI
function buildPlaylist() {
  playlistEl.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    const img = document.createElement("img");
    img.src = song.cover;
    const text = document.createElement("span");
    text.textContent = song.title + " - " + song.artist;

    li.appendChild(img);
    li.appendChild(text);

    li.addEventListener("click", () => {
      songIndex = index;
      loadSong(songs[songIndex]);
      playSong();
      updatePlaylistUI();
    });

    playlistEl.appendChild(li);
  });
  updatePlaylistUI();
}

function updatePlaylistUI() {
  [...playlistEl.children].forEach((li, index) => {
    li.classList.toggle("active", index === songIndex);
  });
}

// Event listeners
playBtn.addEventListener("click", () => (isPlaying ? pauseSong() : playSong()));
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
progressContainer.addEventListener("click", setProgress);
audio.addEventListener("ended", nextSong); // autoplay next song

// Init
loadSong(songs[songIndex]);
buildPlaylist();


// Play song
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸️";
  cover.style.animationPlayState = "running";  // rotate
}

// Pause song
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️";
  cover.style.animationPlayState = "paused";  // stop rotating
}

function updatePlaylistUI() {
  [...playlistEl.children].forEach((li, index) => {
    li.classList.toggle("active", index === songIndex);

    // Remove any old equalizer
    const oldEq = li.querySelector(".equalizer");
    if (oldEq) oldEq.remove();

    // If current song, add equalizer
    if (index === songIndex && isPlaying) {
      const eq = document.createElement("div");
      eq.classList.add("equalizer");
      eq.innerHTML = "<span></span><span></span><span></span>";
      li.appendChild(eq);
    }
  });
}


function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸️";
  cover.style.animationPlayState = "running";
  updatePlaylistUI(); // show equalizer
}

function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️";
  cover.style.animationPlayState = "paused";
  updatePlaylistUI(); // remove equalizer
}

function updatePlaylistUI() {
  [...playlistEl.children].forEach((li, index) => {
    li.classList.toggle("active", index === songIndex);

    // Remove any old equalizer
    const oldEq = li.querySelector(".equalizer");
    if (oldEq) oldEq.remove();

    // If current song, add equalizer
    if (index === songIndex && isPlaying) {
      const eq = document.createElement("div");
      eq.classList.add("equalizer");
      eq.innerHTML = "<span></span><span></span><span></span>";
      li.appendChild(eq);

      // ✅ Auto-scroll into view smoothly
      li.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}


shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active", isShuffle);
});


repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active", isRepeat);
});

function nextSong() {
  if (isShuffle) {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * songs.length);
    } while (newIndex === songIndex && songs.length > 1);
    songIndex = newIndex;
  } else {
    songIndex = (songIndex + 1) % songs.length;
  }
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylistUI();
}

audio.addEventListener("ended", () => {
  if (isRepeat) {
    playSong(); // restart same song
  } else {
    nextSong(); // go to next or shuffle
  }
});



const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  // Change icon
  if (document.body.classList.contains("light-mode")) {
    themeToggle.textContent = "🌞"; // Sun for light mode
  } else {
    themeToggle.textContent = "🌙"; // Moon for dark mode
  }
});

const settingsBtn = document.getElementById("settings-btn");
const settingsPanel = document.getElementById("settings-panel");

const themeCheckbox = document.getElementById("setting-theme");
const shuffleCheckbox = document.getElementById("setting-shuffle");
const repeatCheckbox = document.getElementById("setting-repeat");
const autoplayCheckbox = document.getElementById("setting-autoplay");

// Toggle settings panel
settingsBtn.addEventListener("click", () => {
  settingsPanel.classList.toggle("hidden");
});

// ✅ Load saved settings
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌞";
    themeCheckbox.checked = true;
  }

  isShuffle = localStorage.getItem("shuffle") === "true";
  shuffleCheckbox.checked = isShuffle;
  shuffleBtn.classList.toggle("active", isShuffle);

  isRepeat = localStorage.getItem("repeat") === "true";
  repeatCheckbox.checked = isRepeat;
  repeatBtn.classList.toggle("active", isRepeat);

  autoplay = localStorage.getItem("autoplay") === "true";
  autoplayCheckbox.checked = autoplay;
});

// ✅ Save settings on change
themeCheckbox.addEventListener("change", () => {
  document.body.classList.toggle("light-mode", themeCheckbox.checked);
  themeToggle.textContent = themeCheckbox.checked ? "🌞" : "🌙";
  localStorage.setItem("theme", themeCheckbox.checked ? "light" : "dark");
});

shuffleCheckbox.addEventListener("change", () => {
  isShuffle = shuffleCheckbox.checked;
  shuffleBtn.classList.toggle("active", isShuffle);
  localStorage.setItem("shuffle", isShuffle);
});

repeatCheckbox.addEventListener("change", () => {
  isRepeat = repeatCheckbox.checked;
  repeatBtn.classList.toggle("active", isRepeat);
  localStorage.setItem("repeat", isRepeat);
});

autoplayCheckbox.addEventListener("change", () => {
  autoplay = autoplayCheckbox.checked;
  localStorage.setItem("autoplay", autoplay);
});

audio.addEventListener("ended", () => {
  if (isRepeat) {
    playSong();
  } else if (autoplay) {
    nextSong();
  }
});