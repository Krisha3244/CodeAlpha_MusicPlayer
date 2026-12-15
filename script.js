
// ==========================================
// BLACKWAVE MUSIC PLAYER
// ==========================================


// ==========================================
// PLAYLIST DATA
// ==========================================

const playlists = [

    {
        name: "Chill",
        cover: "Album Covers/Chill.jpg",
        songs: [
            {
                title: "Sapphire",
                artist: "Ed Sheeran",
                src: "Songs/Sapphire.mp3",
                cover: "Song Covers/Sapphire.jpg"
            }
        ]
    },

    {
        name: "Happy Vibes",
        cover: "Album Covers/Happy Vibes.jpg",
        songs: [
            {
                title: "Love You Zindagi",
                artist: "Amit Trivedi & Jasleen Royal",
                src: "Songs/Love You Zindagi.mp3",
                cover: "Song Covers/Love You Zindagi.jpg"
            }
        ]
    },

    {
        name: "Party",
        cover: "Album Covers/Party.jpg",
        songs: [
            {
                title: "Abhi Toh Party Shuru Hui Hai",
                artist: "Badshah & Aastha Gill",
                src: "Songs/Abhi Toh Party Shuru Hui Hai.mp3",
                cover: "Song Covers/Abhi Toh Party Shuru Hui Hai.jpg"
            }
        ]
    },

    {
        name: "Pop",
        cover: "Album Covers/Pop.jpg",
        songs: [
            {
                title: "Gangnam Style",
                artist: "PSY",
                src: "Songs/GANGNAM STYLE.mp3",
                cover: "Song Covers/Gangnam Style.jpg"
            }
        ]
    },

    {
        name: "Romantic",
        cover: "Album Covers/romantic.jpg",
        songs: [
            {
                title: "Sahiba",
                artist: "Aditya Rikhari",
                src: "Songs/Sahiba.mp3",
                cover: "Song Covers/Sahiba.jpg"
            }
        ]
    }

];


// ==========================================
// HTML ELEMENTS
// ==========================================

const audio = document.getElementById("audio");

const loadingScreen = document.getElementById("loadingScreen");

const sidebarPlaylists = document.getElementById("sidebarPlaylists");
const playlistGrid = document.getElementById("playlistGrid");

const homeTracks = document.getElementById("homeTracks");
const playlistTracks = document.getElementById("playlistTracks");
const searchResults = document.getElementById("searchResults");

const currentCover = document.getElementById("currentCover");
const currentTitle = document.getElementById("currentTitle");
const currentArtist = document.getElementById("currentArtist");

const playPauseBtn = document.getElementById("playPauseBtn");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");

const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volumeBar = document.getElementById("volumeBar");

const playlistTitle = document.getElementById("playlistTitle");
const playlistCover = document.getElementById("playlistCover");
const playlistSongCount = document.getElementById("playlistSongCount");

const searchInput = document.getElementById("searchInput");


// Expanded player elements

const expandedPlayer = document.getElementById("expandedPlayer");

const closeExpandedPlayer =
    document.getElementById("closeExpandedPlayer");

const expandedCover = document.getElementById("expandedCover");
const expandedTitle = document.getElementById("expandedTitle");
const expandedArtist = document.getElementById("expandedArtist");

const expandedPlaylistName =
    document.getElementById("expandedPlaylistName");

const visualizer = document.getElementById("visualizer");

const expandedPlayPauseBtn =
    document.getElementById("expandedPlayPauseBtn");

const expandedPreviousBtn =
    document.getElementById("expandedPreviousBtn");

const expandedNextBtn =
    document.getElementById("expandedNextBtn");

const expandedShuffleBtn =
    document.getElementById("expandedShuffleBtn");

const expandedRepeatBtn =
    document.getElementById("expandedRepeatBtn");

const expandedProgressBar =
    document.getElementById("expandedProgressBar");

const expandedCurrentTime =
    document.getElementById("expandedCurrentTime");

const expandedDuration =
    document.getElementById("expandedDuration");

const expandedVolumeBar =
    document.getElementById("expandedVolumeBar");


// ==========================================
// PLAYER VARIABLES
// ==========================================

let currentSong = null;
let currentIndex = 0;

let isShuffle = false;
let isRepeat = false;

let currentPlaylist = null;


// Get all songs

const allSongs = playlists.flatMap(playlist => playlist.songs);


// ==========================================
// LOADING SCREEN
// ==========================================

window.addEventListener("load", () => {

    setTimeout(() => {
        loadingScreen.classList.add("hide");
    }, 1900);

});


// ==========================================
// FIND SONG PLAYLIST
// ==========================================

function getSongPlaylist(song) {

    return playlists.find(playlist =>
        playlist.songs.some(item => item.src === song.src)
    );

}


// ==========================================
// RENDER PLAYLISTS
// ==========================================

function renderPlaylists() {

    playlistGrid.innerHTML = "";
    sidebarPlaylists.innerHTML = "";

    playlists.forEach((playlist, index) => {

        // Main playlist card

        const card = document.createElement("div");

        card.className = "playlist-card";

        card.innerHTML = `
            <img src="${playlist.cover}" alt="${playlist.name}">
            <h3>${playlist.name}</h3>
            <p>${playlist.songs.length} Song</p>
        `;

        card.addEventListener("click", () => {
            openPlaylist(index);
        });

        playlistGrid.appendChild(card);


        // Sidebar playlist

        const sidebarItem = document.createElement("div");

        sidebarItem.className = "sidebar-playlist";

        sidebarItem.innerHTML = `
            <img src="${playlist.cover}" alt="${playlist.name}">
            <span>${playlist.name}</span>
        `;

        sidebarItem.addEventListener("click", () => {
            openPlaylist(index);
        });

        sidebarPlaylists.appendChild(sidebarItem);

    });

}


// ==========================================
// RENDER HOME SONGS
// ==========================================

function renderHomeTracks() {

    homeTracks.innerHTML = "";

    allSongs.forEach(song => {

        const track = document.createElement("div");

        track.className = "track clickable-track";

        track.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">

            <div class="track-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <button class="track-play">▶</button>
        `;

        track.addEventListener("click", () => {
            playSong(song);
        });

        homeTracks.appendChild(track);

    });

}


// ==========================================
// OPEN PLAYLIST
// ==========================================

function openPlaylist(index) {

    currentPlaylist = playlists[index];

    playlistTitle.textContent = currentPlaylist.name;

    playlistCover.src = currentPlaylist.cover;

    playlistSongCount.textContent =
        currentPlaylist.songs.length + " Song";

    renderPlaylistTracks();

    showPage("playlistPage");

}


// ==========================================
// RENDER PLAYLIST SONGS
// ==========================================

function renderPlaylistTracks() {

    playlistTracks.innerHTML = "";

    currentPlaylist.songs.forEach(song => {

        const track = document.createElement("div");

        track.className = "track clickable-track";

        track.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">

            <div class="track-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <button class="track-play">▶</button>
        `;

        track.addEventListener("click", () => {
            playSong(song);
        });

        playlistTracks.appendChild(track);

    });

}


// ==========================================
// PLAY SONG
// ==========================================

function playSong(song) {

    currentSong = song;

    currentIndex = allSongs.findIndex(
        item => item.src === song.src
    );

    audio.src = song.src;

    // Bottom player details

    currentCover.src = song.cover;
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;

    // Expanded player details

    expandedCover.src = song.cover;
    expandedTitle.textContent = song.title;
    expandedArtist.textContent = song.artist;

    const playlist = getSongPlaylist(song);

    expandedPlaylistName.textContent =
        playlist ? playlist.name : "BLACKWAVE";

    // Reset progress

    progressBar.value = 0;
    expandedProgressBar.value = 0;

    currentTime.textContent = "0:00";
    expandedCurrentTime.textContent = "0:00";

    duration.textContent = "0:00";
    expandedDuration.textContent = "0:00";

    // Start playing

    audio.play()
        .then(() => {
            updatePlayButtons();
        })
        .catch(error => {
            console.error("Unable to play audio:", error);
            updatePlayButtons();
            alert("Unable to play this song. Please check the audio file path and format.");
        });

}


// ==========================================
// PLAY AND PAUSE BUTTONS
// ==========================================

function updatePlayButtons() {

    const symbol = audio.paused ? "▶" : "Ⅱ";

    playPauseBtn.textContent = symbol;
    expandedPlayPauseBtn.textContent = symbol;

    visualizer.classList.toggle("playing", !audio.paused);

}


function togglePlayPause() {

    if (!currentSong) {

        playSong(allSongs[0]);

        return;

    }

    if (audio.paused) {

        audio.play()
            .then(() => {
                updatePlayButtons();
            })
            .catch(error => {
                console.error("Playback error:", error);
            });

    } else {

        audio.pause();

        updatePlayButtons();

    }

}


playPauseBtn.addEventListener("click", togglePlayPause);

expandedPlayPauseBtn.addEventListener(
    "click",
    togglePlayPause
);


// ==========================================
// NEXT SONG
// ==========================================

function nextSong() {

    if (allSongs.length === 0) return;

    if (isShuffle && allSongs.length > 1) {

        let randomIndex;

        do {

            randomIndex =
                Math.floor(Math.random() * allSongs.length);

        } while (randomIndex === currentIndex);

        currentIndex = randomIndex;

    } else {

        currentIndex++;

        if (currentIndex >= allSongs.length) {
            currentIndex = 0;
        }

    }

    playSong(allSongs[currentIndex]);

}


// ==========================================
// PREVIOUS SONG
// ==========================================

function previousSong() {

    if (!currentSong) {

        playSong(allSongs[0]);

        return;

    }

    if (audio.currentTime > 3) {

        audio.currentTime = 0;

        return;

    }

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = allSongs.length - 1;
    }

    playSong(allSongs[currentIndex]);

}


// Both players use the same functions

nextBtn.addEventListener("click", nextSong);
expandedNextBtn.addEventListener("click", nextSong);

previousBtn.addEventListener("click", previousSong);
expandedPreviousBtn.addEventListener("click", previousSong);


// ==========================================
// SHUFFLE
// ==========================================

function toggleShuffle() {

    isShuffle = !isShuffle;

    shuffleBtn.classList.toggle("active", isShuffle);
    expandedShuffleBtn.classList.toggle("active", isShuffle);

}

shuffleBtn.addEventListener("click", toggleShuffle);

expandedShuffleBtn.addEventListener(
    "click",
    toggleShuffle
);


// ==========================================
// REPEAT
// ==========================================

function toggleRepeat() {

    isRepeat = !isRepeat;

    repeatBtn.classList.toggle("active", isRepeat);
    expandedRepeatBtn.classList.toggle("active", isRepeat);

}

repeatBtn.addEventListener("click", toggleRepeat);

expandedRepeatBtn.addEventListener(
    "click",
    toggleRepeat
);


// ==========================================
// SONG ENDED
// ==========================================

audio.addEventListener("ended", () => {

    if (isRepeat) {

        audio.currentTime = 0;

        audio.play();

    } else {

        nextSong();

    }

});


// ==========================================
// AUDIO PLAY AND PAUSE EVENTS
// ==========================================

audio.addEventListener("play", updatePlayButtons);

audio.addEventListener("pause", updatePlayButtons);


// ==========================================
// FORMAT TIME
// ==========================================

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = Math.floor(seconds % 60);

    return minutes + ":" +
        String(remainingSeconds).padStart(2, "0");

}


// ==========================================
// UPDATE BOTH PROGRESS BARS
// ==========================================

function updateProgress() {

    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
        return;
    }

    const progress =
        (audio.currentTime / audio.duration) * 100;

    const current = formatTime(audio.currentTime);
    const total = formatTime(audio.duration);

    progressBar.value = progress;
    expandedProgressBar.value = progress;

    currentTime.textContent = current;
    expandedCurrentTime.textContent = current;

    duration.textContent = total;
    expandedDuration.textContent = total;

}


audio.addEventListener("timeupdate", updateProgress);

audio.addEventListener("loadedmetadata", updateProgress);


// ==========================================
// SEEK MUSIC FROM EITHER PLAYER
// ==========================================

function seekMusic(value) {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        audio.currentTime =
            (Number(value) / 100) * audio.duration;

    }

}


progressBar.addEventListener("input", () => {
    seekMusic(progressBar.value);
    expandedProgressBar.value = progressBar.value;
});

expandedProgressBar.addEventListener("input", () => {
    seekMusic(expandedProgressBar.value);
    progressBar.value = expandedProgressBar.value;
});


// ==========================================
// VOLUME CONTROL
// ==========================================

audio.volume = 0.7;

function changeVolume(value) {

    audio.volume = Number(value);

    volumeBar.value = value;
    expandedVolumeBar.value = value;

}

volumeBar.addEventListener("input", () => {
    changeVolume(volumeBar.value);
});

expandedVolumeBar.addEventListener("input", () => {
    changeVolume(expandedVolumeBar.value);
});


// ==========================================
// EXPANDED PLAYER OPEN
// ==========================================

currentCover.addEventListener("click", () => {

    if (!currentSong) {

        alert("Please select a song first.");

        return;

    }

    expandedPlayer.classList.add("active");

});


// ==========================================
// EXPANDED PLAYER CLOSE
// ==========================================

function closeExpanded() {

    expandedPlayer.classList.remove("active");

}

closeExpandedPlayer.addEventListener("click", closeExpanded);


// ==========================================
// ESCAPE KEY CLOSE
// ==========================================

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        expandedPlayer.classList.contains("active")
    ) {

        closeExpanded();

    }

});


// ==========================================
// SEARCH MUSIC
// ==========================================

searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (searchText === "") return;

    const filteredSongs = allSongs.filter(song => {

        const playlist = getSongPlaylist(song);

        return (
            song.title.toLowerCase().includes(searchText) ||
            song.artist.toLowerCase().includes(searchText) ||
            (playlist && playlist.name.toLowerCase().includes(searchText))
        );

    });


    if (filteredSongs.length === 0) {

        searchResults.innerHTML =
            "<p style='color:#9690a8;padding:15px;'>No songs found.</p>";

        return;

    }


    filteredSongs.forEach(song => {

        const track = document.createElement("div");

        track.className = "track clickable-track";

        track.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">

            <div class="track-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <button class="track-play">▶</button>
        `;

        track.addEventListener("click", () => {
            playSong(song);
        });

        searchResults.appendChild(track);

    });

});


// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.remove("active");
    });

    if (pageId === "homePage") {

        document.getElementById("homeBtn").classList.add("active");

    }

    if (pageId === "searchPage") {

        document.getElementById("searchBtn").classList.add("active");

    }

}


// Home button

document.getElementById("homeBtn").addEventListener("click", () => {

    showPage("homePage");

});


// Search button

document.getElementById("searchBtn").addEventListener("click", () => {

    showPage("searchPage");

    searchInput.focus();

});


// Back to home

document.getElementById("backHomeBtn").addEventListener("click", () => {

    showPage("homePage");

});


// ==========================================
// HERO PLAY BUTTON
// ==========================================

document.getElementById("heroPlayBtn").addEventListener("click", () => {

    if (!currentSong) {

        playSong(allSongs[0]);

    } else if (audio.paused) {

        togglePlayPause();

    } else {

        audio.currentTime = 0;

    }

});


// ==========================================
// PLAYLIST PLAY BUTTON
// ==========================================

document.getElementById("playlistPlayBtn").addEventListener("click", () => {

    if (currentPlaylist && currentPlaylist.songs.length > 0) {

        playSong(currentPlaylist.songs[0]);

    }

});


// ==========================================
// INITIALIZE PLAYER
// ==========================================

renderPlaylists();

renderHomeTracks();

showPage("homePage");

updatePlayButtons();

changeVolume(0.7);
