
/* =========================================
   BLACKWAVE MUSIC PLAYER
========================================= */


/* 1. LOADING SCREEN */

window.addEventListener("load", () => {
    setTimeout(() => {
        const loadingScreen = document.getElementById("loadingScreen");

        if (loadingScreen) {
            loadingScreen.classList.add("hide");
        }
    }, 1800);
});


/* 2. PRE-ADDED PLAYLISTS */

const defaultPlaylists = [

    {
        id: "playlist1",
        name: "Chill",
        description: "Relax and enjoy your favourite melodies.",
        cover: "Album Covers/Chill.jpg",
        songs: [
            {
                id: "song1",
                title: "Sapphire",
                artist: "Ed Sheeran",
                src: "Songs/Sapphire.mp3",
                cover: "Song Covers/Sapphire.jpg"
            },
            {
                id: "song2",
                title: "Zoobi Doobi",
                artist: "Sonu Nigam & Shreya Ghoshal",
                src: "Songs/Zoobi Doobi.mp3",
                cover: "Song Covers/Zoobi Doobi.jpg"
            }
        ]
    },

    {
        id: "playlist2",
        name: "Happy Vibes",
        description: "A little happiness in every song.",
        cover: "Album Covers/Happy Vibes.jpg",
        songs: [
            {
                id: "song3",
                title: "Love You Zindagi",
                artist: "Amit Trivedi & Jasleen Royal",
                src: "Songs/Love You Zindagi.mp3",
                cover: "Song Covers/Love You Zindagi.jpg"
            },
            {
                id: "song4",
                title: "Kalyani",
                artist: "Unknown Artist",
                src: "Songs/KALYANI.mp3",
                cover: "Song Covers/Kalyani.jpg"
            }
        ]
    },

    {
        id: "playlist3",
        name: "Party",
        description: "Turn up the volume and enjoy!",
        cover: "Album Covers/Party.jpg",
        songs: [
            {
                id: "song5",
                title: "Abhi Toh Party Shuru Hui Hai",
                artist: "Badshah & Aastha Gill",
                src: "Songs/Abhi Toh Party Shuru Hui Hai.mp3",
                cover: "Song Covers/Abhi Toh Party Shuru Hui Hai.jpg"
            },
            {
                id: "song6",
                title: "BadTameez Dil",
                artist: "Benny Dayal",
                src: "Songs/BadTameez Dil.mp3",
                cover: "Song Covers/BadTameez Dil.jpg"
            }
        ]
    },

    {
        id: "playlist4",
        name: "Pop",
        description: "Catchy beats and unforgettable tunes.",
        cover: "Album Covers/Pop.jpg",
        songs: [
            {
                id: "song7",
                title: "Chaleya",
                artist: "Arijit Singh & Shilpa Rao",
                src: "Songs/Chaleya.mp3",
                cover: "Song Covers/Chaleya.jpg"
            },
            {
                id: "song8",
                title: "Gangnam Style",
                artist: "PSY",
                src: "Songs/GANGNAM STYLE.mp3",
                cover: "Song Covers/Gangnam Style.jpg"
            }
        ]
    },

    {
        id: "playlist5",
        name: "Romantic",
        description: "For all the beautiful moments.",
        cover: "Album Covers/romantic.jpg",
        songs: [
            {
                id: "song9",
                title: "Sahiba",
                artist: "Unknown Artist",
                src: "Songs/Sahiba.mp3",
                cover: "Song Covers/Sahiba.jpg"
            },
            {
                id: "song10",
                title: "Tere Pyaar Mein",
                artist: "Arijit Singh",
                src: "Songs/Tere Pyaar Mein.mp3",
                cover: "Song Covers/Tere Pyaar Mein.jpg"
            }
        ]
    }

];


/* 3. PLAYER ELEMENTS */

const audio = document.getElementById("audio");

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


/* 4. PLAYER STATE */

let playlists = defaultPlaylists.map(playlist => ({
    ...playlist,
    songs: playlist.songs.map(song => ({ ...song }))
}));

let selectedPlaylistId = "playlist1";
let currentSong = null;
let currentQueue = [];
let currentIndex = -1;

let isShuffle = false;
let isRepeat = false;

audio.volume = 0.8;


/* 5. HELPER FUNCTIONS */

function createId() {
    return "id-" + Date.now() + "-" +
        Math.floor(Math.random() * 10000);
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return mins + ":" + String(secs).padStart(2, "0");
}

function getPlaylist(id) {
    return playlists.find(playlist => playlist.id === id);
}

function getSelectedPlaylist() {
    return getPlaylist(selectedPlaylistId);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function findSongPlaylist(songId) {
    return playlists.find(playlist =>
        playlist.songs.some(song => song.id === songId)
    );
}

function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    const page = document.getElementById(pageName + "Page");

    if (page) page.classList.add("active-page");

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });
}


/* 6. RENDER SIDEBAR */

function renderSidebar() {
    sidebarPlaylists.innerHTML = playlists.map(playlist => `
        <button class="sidebar-playlist
            ${selectedPlaylistId === playlist.id ? "selected" : ""}"
            data-open-playlist="${playlist.id}">

            <img src="${escapeHTML(playlist.cover)}" alt="">
            <span>${escapeHTML(playlist.name)}</span>

        </button>
    `).join("");
}


/* 7. RENDER PLAYLIST CARDS ON HOME */

function renderPlaylistCards() {
    if (playlists.length === 0) {
        playlistGrid.innerHTML = `
            <div class="empty-state">
                Create your first playlist to get started.
            </div>
        `;
        return;
    }

    playlistGrid.innerHTML = playlists.map(playlist => `
        <div class="playlist-card"
             data-open-playlist="${playlist.id}">

            <img src="${escapeHTML(playlist.cover)}"
                 alt="${escapeHTML(playlist.name)}">

            <h3>${escapeHTML(playlist.name)}</h3>

            <p>${playlist.songs.length} songs</p>

        </div>
    `).join("");
}


/* 8. RENDER SONG ROWS */

function renderTrackRows(songs, container, playlistId) {
    if (!songs || songs.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                No songs here yet. Add some music to get started!
            </div>
        `;
        return;
    }

    container.innerHTML = songs.map((song, index) => `
        <div class="track-row">

            <span class="track-number">${index + 1}</span>

            <div class="track-main">
                <img src="${escapeHTML(song.cover)}" alt="">

                <div class="track-name">
                    <strong>${escapeHTML(song.title)}</strong>
                    <span>${escapeHTML(song.artist)}</span>
                </div>
            </div>

            <span class="track-album">
                ${escapeHTML(song.album || "Local music")}
            </span>

            <span class="track-duration">
                ${song.duration || "—:—"}
            </span>

            <div class="track-actions">

                <button title="Play song"
                    data-play-song="${song.id}"
                    data-playlist-id="${playlistId}">
                    ▶
                </button>

                <button title="Change song cover"
                    data-change-cover="${song.id}"
                    data-playlist-id="${playlistId}">
                    ▧
                </button>

                <button title="Remove song"
                    data-remove-song="${song.id}"
                    data-playlist-id="${playlistId}">
                    ✕
                </button>

            </div>
        </div>
    `).join("");
}


/* 9. RENDER ALL SONGS ON HOME */

function renderHomeTracks() {
    const allSongs = [];

    playlists.forEach(playlist => {
        playlist.songs.forEach(song => {
            allSongs.push({
                ...song,
                playlistId: playlist.id
            });
        });
    });

    if (allSongs.length === 0) {
        homeTracks.innerHTML = `
            <div class="empty-state">
                Your music collection is empty.
            </div>
        `;
        return;
    }

    homeTracks.innerHTML = allSongs.map((song, index) => `
        <div class="track-row">

            <span class="track-number">${index + 1}</span>

            <div class="track-main">
                <img src="${escapeHTML(song.cover)}" alt="">

                <div class="track-name">
                    <strong>${escapeHTML(song.title)}</strong>
                    <span>${escapeHTML(song.artist)}</span>
                </div>
            </div>

            <span class="track-album">
                ${escapeHTML(getPlaylist(song.playlistId)?.name || "")}
            </span>

            <span class="track-duration">
                ${song.duration || "—:—"}
            </span>

            <div class="track-actions">
                <button title="Play song"
                    data-play-song="${song.id}"
                    data-playlist-id="${song.playlistId}">
                    ▶
                </button>
            </div>

        </div>
    `).join("");
}


/* 10. RENDER EVERYTHING */

function renderAll() {
    renderSidebar();
    renderPlaylistCards();
    renderHomeTracks();

    if (selectedPlaylistId) {
        renderPlaylistPage();
    }
}


/* 11. OPEN PLAYLIST */

function openPlaylist(playlistId) {
    const playlist = getPlaylist(playlistId);

    if (!playlist) return;

    selectedPlaylistId = playlistId;

    renderPlaylistPage();
    renderSidebar();

    showPage("playlist");
}


function renderPlaylistPage() {
    const playlist = getSelectedPlaylist();

    if (!playlist) return;

    document.getElementById("playlistCover").src = playlist.cover;

    document.getElementById("playlistTitle").textContent =
        playlist.name;

    document.getElementById("playlistDescription").textContent =
        playlist.description;

    document.getElementById("playlistSongCount").textContent =
        playlist.songs.length +
        (playlist.songs.length === 1 ? " song" : " songs");

    renderTrackRows(
        playlist.songs,
        playlistTracks,
        playlist.id
    );
}


/* 12. CREATE PLAYLIST */

function createPlaylist() {
    const name = prompt("Enter your playlist name:");

    if (!name || !name.trim()) return;

    const description =
        prompt("Enter a short description:") || "My personal playlist";

    const newPlaylist = {
        id: createId(),
        name: name.trim(),
        description: description.trim(),
        cover: "Album Covers/Chill.jpg",
        songs: []
    };

    playlists.push(newPlaylist);

    renderAll();
    openPlaylist(newPlaylist.id);
}


/* 13. ADD LOCAL SONGS */

document.getElementById("songUpload").addEventListener("change", function () {
    const playlist = getSelectedPlaylist();

    if (!playlist) {
        alert("Please open a playlist first.");
        this.value = "";
        return;
    }

    const files = Array.from(this.files);

    files.forEach(file => {
        if (!file.type.startsWith("audio/")) return;

        playlist.songs.push({
            id: createId(),
            title: file.name.replace(/\.[^/.]+$/, ""),
            artist: "Unknown Artist",
            src: URL.createObjectURL(file),
            cover: playlist.cover,
            duration: "",
            isLocalUpload: true
        });
    });

    renderAll();
    this.value = "";
});


/* 14. PLAY SONG */

function playSong(song, playlistId) {
    if (!song || !song.src) return;

    const playlist = getPlaylist(playlistId);

    if (!playlist) return;

    currentQueue = playlist.songs;
    currentIndex = currentQueue.findIndex(item =>
        item.id === song.id
    );

    currentSong = song;

    audio.src = song.src;
    audio.load();

    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    currentCover.src = song.cover || playlist.cover;

    progressBar.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    audio.play().then(() => {
        updatePlayButton();
    }).catch(() => {
        updatePlayButton();

        alert(
            "This audio file could not be played. Please check the file path or format."
        );
    });
}


/* 15. PLAY PLAYLIST */

function playPlaylist(playlistId) {
    const playlist = getPlaylist(playlistId);

    if (!playlist || playlist.songs.length === 0) {
        alert("This playlist has no songs yet. Add some songs first!");
        return;
    }

    currentQueue = playlist.songs;

    currentIndex = isShuffle && currentQueue.length > 1
        ? Math.floor(Math.random() * currentQueue.length)
        : 0;

    playSong(currentQueue[currentIndex], playlist.id);
}


/* 16. UPDATE PLAY BUTTON */

function updatePlayButton() {
    playPauseBtn.textContent = audio.paused ? "▶" : "Ⅱ";
}

playPauseBtn.addEventListener("click", () => {

    if (!currentSong) {
        const playlist = getSelectedPlaylist() ||
            playlists.find(item => item.songs.length > 0);

        if (playlist) playPlaylist(playlist.id);

        return;
    }

    if (audio.paused) {
        audio.play().then(updatePlayButton).catch(updatePlayButton);
    } else {
        audio.pause();
        updatePlayButton();
    }
});

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);


/* 17. NEXT SONG */

function nextSong() {
    if (currentQueue.length === 0) return;

    if (isShuffle && currentQueue.length > 1) {
        let randomIndex;

        do {
            randomIndex = Math.floor(
                Math.random() * currentQueue.length
            );
        } while (randomIndex === currentIndex);

        currentIndex = randomIndex;

    } else {
        currentIndex++;

        if (currentIndex >= currentQueue.length) {
            currentIndex = 0;
        }
    }

    const song = currentQueue[currentIndex];
    const playlist = findSongPlaylist(song.id);

    if (playlist) playSong(song, playlist.id);
}


/* 18. PREVIOUS SONG */

function previousSong() {
    if (currentQueue.length === 0) return;

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentQueue.length - 1;
    }

    const song = currentQueue[currentIndex];
    const playlist = findSongPlaylist(song.id);

    if (playlist) playSong(song, playlist.id);
}

nextBtn.addEventListener("click", nextSong);
previousBtn.addEventListener("click", previousSong);


/* 19. AUTOPLAY AND REPEAT */

audio.addEventListener("ended", () => {

    if (isRepeat && currentSong) {
        audio.currentTime = 0;
        audio.play().catch(updatePlayButton);
    } else {
        nextSong();
    }
});


/* 20. SHUFFLE AND REPEAT BUTTONS */

shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
});

repeatBtn.addEventListener("click", () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active", isRepeat);
});


/* 21. SONG PROGRESS */

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    if (!Number.isFinite(audio.duration) || audio.duration === 0) {
        return;
    }

    progressBar.value =
        (audio.currentTime / audio.duration) * 100;

    currentTime.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);
});

progressBar.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime =
            (progressBar.value / 100) * audio.duration;
    }
});


/* 22. VOLUME */

volumeBar.addEventListener("input", () => {
    audio.volume = Number(volumeBar.value);
});


/* 23. CHANGE PLAYLIST COVER */

document.getElementById("playlistCoverInput")
    .addEventListener("change", function () {

        const file = this.files[0];
        const playlist = getSelectedPlaylist();

        if (!file || !playlist) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            playlist.cover = reader.result;

            playlist.songs.forEach(song => {
                if (!song.customCover) {
                    song.cover = reader.result;
                }
            });

            if (
                currentSong &&
                playlist.songs.some(song => song.id === currentSong.id)
            ) {
                currentCover.src = currentSong.cover;
            }

            renderAll();
        };

        reader.readAsDataURL(file);
        this.value = "";
});


/* 24. CHANGE INDIVIDUAL SONG COVER */

function changeSongCover(songId, playlistId) {
    const playlist = getPlaylist(playlistId);

    const song = playlist?.songs.find(item =>
        item.id === songId
    );

    if (!song) return;

    const input = document.createElement("input");

    input.type = "file";
    input.accept = "image/*";

    input.addEventListener("change", () => {
        const file = input.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            song.cover = reader.result;
            song.customCover = true;

            if (currentSong && currentSong.id === song.id) {
                currentCover.src = reader.result;
            }

            renderAll();
        };

        reader.readAsDataURL(file);
    });

    input.click();
}


/* 25. REMOVE SONG */

function removeSong(songId, playlistId) {
    const playlist = getPlaylist(playlistId);

    if (!playlist) return;

    const songIndex = playlist.songs.findIndex(song =>
        song.id === songId
    );

    if (songIndex === -1) return;

    const song = playlist.songs[songIndex];

    if (!confirm(`Remove "${song.title}" from this playlist?`)) {
        return;
    }

    if (currentSong && currentSong.id === songId) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();

        currentSong = null;
        currentQueue = [];
        currentIndex = -1;

        currentTitle.textContent = "Choose a song";
        currentArtist.textContent = "BlackWave";
        currentCover.src = playlist.cover;

        progressBar.value = 0;
        currentTime.textContent = "0:00";
        duration.textContent = "0:00";

        updatePlayButton();
    }

    if (song.isLocalUpload && song.src.startsWith("blob:")) {
        URL.revokeObjectURL(song.src);
    }

    playlist.songs.splice(songIndex, 1);

    renderAll();
}


/* 26. SEARCH MUSIC */

function searchMusic(searchText) {
    const query = searchText.toLowerCase().trim();

    if (!query) {
        searchResults.innerHTML = `
            <div class="empty-state">
                Start typing to search your music.
            </div>
        `;
        return;
    }

    const matchingSongs = [];

    playlists.forEach(playlist => {
        playlist.songs.forEach(song => {

            const matches =
                song.title.toLowerCase().includes(query) ||
                song.artist.toLowerCase().includes(query) ||
                playlist.name.toLowerCase().includes(query);

            if (matches) {
                matchingSongs.push({
                    ...song,
                    playlistId: playlist.id
                });
            }
        });
    });

    const matchingPlaylists = playlists.filter(playlist =>
        playlist.name.toLowerCase().includes(query)
    );

    let html = "";

    if (matchingPlaylists.length > 0) {
        html += `<h3 class="search-result-heading">Playlists</h3>`;
        html += `<div class="search-playlist-grid">`;

        html += matchingPlaylists.map(playlist => `
            <div class="playlist-card"
                 data-open-playlist="${playlist.id}">

                <img src="${escapeHTML(playlist.cover)}" alt="">
                <h3>${escapeHTML(playlist.name)}</h3>
                <p>${playlist.songs.length} songs</p>

            </div>
        `).join("");

        html += `</div>`;
    }

    if (matchingSongs.length > 0) {
        html += `<h3 class="search-result-heading">Songs</h3>`;

        html += matchingSongs.map((song, index) => `
            <div class="track-row">

                <span class="track-number">${index + 1}</span>

                <div class="track-main">
                    <img src="${escapeHTML(song.cover)}" alt="">

                    <div class="track-name">
                        <strong>${escapeHTML(song.title)}</strong>
                        <span>${escapeHTML(song.artist)}</span>
                    </div>
                </div>

                <span class="track-album">
                    ${escapeHTML(getPlaylist(song.playlistId)?.name || "")}
                </span>

                <span class="track-duration">
                    ${song.duration || "—:—"}
                </span>

                <div class="track-actions">
                    <button
                        data-play-song="${song.id}"
                        data-playlist-id="${song.playlistId}">
                        ▶
                    </button>
                </div>

            </div>
        `).join("");
    }

    if (!html) {
        html = `
            <div class="empty-state">
                No matching songs or playlists found.
            </div>
        `;
    }

    searchResults.innerHTML = html;
}

document.getElementById("searchInput")
    .addEventListener("input", event => {
        searchMusic(event.target.value);
    });


/* 27. NAVIGATION */

document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);

        if (button.dataset.page === "search") {
            document.getElementById("searchInput").focus();
        }
    });
});


/* 28. HOME PLAY BUTTON */

document.getElementById("heroPlayBtn")
    .addEventListener("click", () => {

        const playlist = playlists.find(item =>
            item.songs.length > 0
        );

        if (playlist) {
            playPlaylist(playlist.id);
        } else {
            alert("Add some songs to start listening!");
        }
    });


/* 29. PLAYLIST PLAY BUTTON */

document.getElementById("playlistPlayBtn")
    .addEventListener("click", () => {

        if (selectedPlaylistId) {
            playPlaylist(selectedPlaylistId);
        }
    });


/* 30. CREATE PLAYLIST BUTTONS */

document.getElementById("createPlaylistBtn")
    .addEventListener("click", createPlaylist);

document.getElementById("homeCreateBtn")
    .addEventListener("click", createPlaylist);


/* 31. BACK AND FORWARD BUTTONS */

document.getElementById("backBtn")
    .addEventListener("click", () => {
        showPage("home");
    });

document.getElementById("forwardBtn")
    .addEventListener("click", () => {
        if (selectedPlaylistId) {
            openPlaylist(selectedPlaylistId);
        }
    });


/* 32. EVENT DELEGATION */

document.addEventListener("click", event => {

    // Open playlist
    const playlistTarget =
        event.target.closest("[data-open-playlist]");

    if (playlistTarget) {
        openPlaylist(playlistTarget.dataset.openPlaylist);
        return;
    }

    // Play song
    const playTarget =
        event.target.closest("[data-play-song]");

    if (playTarget) {
        const playlist = getPlaylist(
            playTarget.dataset.playlistId
        );

        const song = playlist?.songs.find(item =>
            item.id === playTarget.dataset.playSong
        );

        if (song) {
            playSong(song, playlist.id);
        }

        return;
    }

    // Change song cover
    const coverTarget =
        event.target.closest("[data-change-cover]");

    if (coverTarget) {
        changeSongCover(
            coverTarget.dataset.changeCover,
            coverTarget.dataset.playlistId
        );
        return;
    }

    // Remove song
    const removeTarget =
        event.target.closest("[data-remove-song]");

    if (removeTarget) {
        removeSong(
            removeTarget.dataset.removeSong,
            removeTarget.dataset.playlistId
        );
    }
});


/* 33. INITIALIZE BLACKWAVE */

renderAll();
showPage("home");
