let songs = [
    {
        name: "song1.mp3",
        title: "Dreams",
        artist: "DJ Night"
    },
    {
        name: "song2.mp3",
        title: "Into The Light",
        artist: "Sky Wave"
    },
    {
        name: "song3.mp3",
        title: "Energy",
        artist: "BeatX"
    }
];

let index = 0;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("song-title");
const artist = document.getElementById("song-artist");

const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volumeSlider = document.getElementById("volume");

function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.name;
}
loadSong(songs[index]);

function playSong() {
    audio.play();
    playBtn.textContent = "⏸";
}

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
    if (audio.paused) playSong();
    else pauseSong();
});

function nextSong() {
    index = (index + 1) % songs.length;
    loadSong(songs[index]);
    playSong();
}

function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(songs[index]);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

audio.addEventListener("timeupdate", (e) => {
    const { currentTime, duration } = e.srcElement;

    let progressPercent = (currentTime / duration) * 100;
    progress.style.width = progressPercent + "%";

    let min = Math.floor(currentTime / 60);
    let sec = Math.floor(currentTime % 60);
    currentTimeEl.textContent = `${min}:${sec < 10 ? "0"+sec : sec}`;

    if (duration) {
        let dmin = Math.floor(duration / 60);
        let dsec = Math.floor(duration % 60);
        durationEl.textContent = `${dmin}:${dsec < 10 ? "0"+dsec : dsec}`;
    }
});

progressContainer.addEventListener("click", (e) => {
    let width = progressContainer.clientWidth;
    let clickX = e.offsetX;
    let duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
});

volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;
});

audio.addEventListener("ended", nextSong);

const playlistEl = document.getElementById("playlist");

songs.forEach((song, i) => {
    let li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.onclick = () => {
        index = i;
        loadSong(songs[index]);
        playSong();
    };
    playlistEl.appendChild(li);
});
