
/* =====================================
   BLACKWAVE - MAIN STYLES
===================================== */

:root {
    --background: #0b0a12;
    --sidebar: #100e19;
    --card: #171422;
    --card-hover: #211b32;
    --purple: #a78bfa;
    --purple-light: #c4b5fd;
    --text: #f5f3ff;
    --muted: #9690a8;
    --border: #292337;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: var(--background);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
}

button,
input {
    font: inherit;
}

button {
    cursor: pointer;
    border: none;
}


/* =====================================
   LOADING SCREEN
===================================== */

.loading-screen {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: #0b0a12;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    transition: opacity 0.7s ease, visibility 0.7s ease;
}

.loading-screen.hide {
    opacity: 0;
    visibility: hidden;
}

.loading-screen img {
    width: 130px;
    height: 130px;
    object-fit: cover;
    object-position: center;
    border-radius: 50%;
    border: none;
    outline: none;
    box-shadow: none;
    animation: none;
}

.loading-screen h1 {
    font-family: 'Outfit', sans-serif;
    font-size: 34px;
    letter-spacing: 6px;
    margin-top: 22px;
}

.loading-screen p {
    color: var(--muted);
    font-size: 11px;
    letter-spacing: 4px;
    margin-top: 10px;
}

.loading-bar {
    width: 180px;
    height: 3px;
    background: #292337;
    border-radius: 20px;
    overflow: hidden;
    margin-top: 35px;
}

.loading-progress {
    height: 100%;
    width: 0;
    background: var(--purple);
    animation: loading 1.8s ease forwards;
}

@keyframes loading {
    to {
        width: 100%;
    }
}


/* =====================================
   MAIN LAYOUT
===================================== */

.app-container {
    display: flex;
    min-height: 100vh;
    padding-bottom: 105px;
}


/* =====================================
   SIDEBAR
===================================== */

.sidebar {
    width: 245px;
    background: var(--sidebar);
    padding: 28px 18px;
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--border);
    position: fixed;
    top: 0;
    bottom: 105px;
    left: 0;
    overflow-y: auto;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 42px;
    padding-left: 8px;
}

.brand img {
    width: 48px;
    height: 48px;
    object-fit: cover;
    object-position: center;
    border-radius: 50%;
    border: none;
    outline: none;
    box-shadow: none;
    animation: none;
}

.brand span {
    font-family: 'Outfit', sans-serif;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 2px;
}

.main-nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.nav-btn {
    background: transparent;
    color: var(--muted);
    text-align: left;
    padding: 13px 15px;
    border-radius: 10px;
    font-size: 15px;
    transition: 0.2s;
}

.nav-btn span {
    margin-right: 12px;
    font-size: 20px;
}

.nav-btn:hover,
.nav-btn.active {
    color: var(--text);
    background: var(--card-hover);
}

.sidebar-heading {
    margin: 40px 0 15px;
    padding-left: 10px;
}

.sidebar-heading h3 {
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--muted);
}

.sidebar-playlists {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.sidebar-playlist {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 8px;
    border-radius: 9px;
    color: var(--muted);
    cursor: pointer;
    transition: 0.2s;
    font-size: 13px;
}

.sidebar-playlist:hover {
    background: var(--card-hover);
    color: var(--text);
}

.sidebar-playlist img {
    width: 38px;
    height: 38px;
    border-radius: 7px;
    object-fit: cover;
}

.sidebar-footer {
    margin-top: auto;
    padding: 20px 8px 5px;
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--muted);
}

.status-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    background: var(--purple);
    border-radius: 50%;
    margin-right: 7px;
}


/* =====================================
   MAIN CONTENT
===================================== */

.main-content {
    margin-left: 245px;
    width: calc(100% - 245px);
    padding: 30px 42px 50px;
}

.page {
    display: none;
}

.page.active {
    display: block;
}

.topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 28px;
}

.welcome-text,
.section-subtitle {
    color: var(--purple);
    font-size: 10px;
    letter-spacing: 2.5px;
    font-weight: 700;
    margin-bottom: 7px;
}

.topbar h2 {
    font-family: 'Outfit', sans-serif;
    font-size: 25px;
    letter-spacing: 2px;
}


/* =====================================
   HERO SECTION
===================================== */

.hero-section {
    min-height: 310px;
    background: linear-gradient(115deg, #211832, #171322 65%, #28203d);
    border: 1px solid #302542;
    border-radius: 22px;
    padding: 42px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    overflow: hidden;
    position: relative;
}

.hero-content {
    max-width: 520px;
    z-index: 1;
}

.hero-content h1 {
    font-family: 'Outfit', sans-serif;
    font-size: clamp(42px, 5vw, 65px);
    line-height: 1.05;
    margin: 15px 0;
}

.hero-content h1 span {
    color: var(--purple-light);
}

.hero-description {
    color: #b0a9c1;
    line-height: 1.7;
    max-width: 390px;
    font-size: 14px;
}

.hero-image {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px;
}

.hero-logo {
    width: 170px;
    height: 170px;
    object-fit: cover;
    object-position: center;
    border: none;
    outline: none;
    border-radius: 50%;
    box-shadow: none;
    display: block;
    transform: none;
    animation: none;
}

.hero-logo:hover {
    transform: none;
}

.primary-btn {
    background: var(--purple);
    color: #171122;
    padding: 13px 23px;
    border-radius: 30px;
    font-weight: 700;
    margin-top: 23px;
    transition: 0.2s;
}

.primary-btn:hover {
    background: var(--purple-light);
    transform: translateY(-2px);
}


/* =====================================
   SECTIONS AND PLAYLISTS
===================================== */

.section-block {
    margin-top: 45px;
}

.section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.section-heading h2 {
    font-family: 'Outfit', sans-serif;
    font-size: 25px;
}

.playlist-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
    gap: 18px;
}

.playlist-card {
    background: var(--card);
    padding: 15px;
    border-radius: 15px;
    cursor: pointer;
    transition: 0.25s;
    border: 1px solid transparent;
}

.playlist-card:hover {
    background: var(--card-hover);
    border-color: #49395f;
    transform: translateY(-4px);
}

.playlist-card img {
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 10px;
    display: block;
}

.playlist-card h3 {
    font-family: 'Outfit', sans-serif;
    font-size: 16px;
    margin-top: 13px;
}

.playlist-card p {
    color: var(--muted);
    font-size: 12px;
    margin-top: 5px;
}


/* =====================================
   TRACK LIST
===================================== */

.track-list {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.track {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 10px 13px;
    border-radius: 10px;
    transition: background 0.2s ease;
}

.clickable-track {
    cursor: pointer;
}

.clickable-track:hover {
    background: var(--card-hover);
}

.track img {
    width: 52px;
    height: 52px;
    object-fit: cover;
    border-radius: 8px;
    flex-shrink: 0;
}

.track-info {
    flex: 1;
    min-width: 0;
    cursor: pointer;
}

.track-info h4 {
    font-size: 14px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.track-info p {
    font-size: 12px;
    color: var(--muted);
    margin-top: 5px;
}

.track-play {
    color: var(--purple-light);
    background: transparent;
    font-size: 19px;
    padding: 8px;
    pointer-events: none;
}


/* =====================================
   PLAYLIST PAGE
===================================== */

.back-btn {
    background: transparent;
    color: var(--muted);
    margin-bottom: 25px;
    font-size: 14px;
}

.back-btn:hover {
    color: var(--text);
}

.playlist-header {
    display: flex;
    align-items: end;
    gap: 25px;
    padding: 25px;
    border-radius: 18px;
    background: linear-gradient(120deg, #28203b, #171321);
    margin-bottom: 30px;
}

.playlist-header img {
    width: 190px;
    height: 190px;
    object-fit: cover;
    border-radius: 12px;
}

.playlist-header h1 {
    font-family: 'Outfit', sans-serif;
    font-size: 38px;
    margin: 8px 0;
}

.playlist-header p:not(.section-subtitle) {
    color: var(--muted);
    font-size: 13px;
}


/* =====================================
   SEARCH PAGE
===================================== */

.search-header {
    margin: 20px 0 30px;
}

.search-header h1 {
    font-family: 'Outfit', sans-serif;
    font-size: 38px;
    margin-bottom: 22px;
}

.search-header input {
    width: 100%;
    max-width: 550px;
    padding: 15px 20px;
    border-radius: 30px;
    border: 1px solid var(--border);
    background: var(--card);
    color: var(--text);
    outline: none;
    font-size: 14px;
}

.search-header input:focus {
    border-color: var(--purple);
}

.search-header input::placeholder {
    color: var(--muted);
}


/* =====================================
   BOTTOM MUSIC PLAYER
===================================== */

.music-player {
    height: 105px;
    background: #100e18;
    border-top: 1px solid var(--border);
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 100;
    display: grid;
    grid-template-columns: 1fr 1.5fr 1fr;
    align-items: center;
    padding: 12px 25px;
    gap: 20px;
}

.now-playing {
    display: flex;
    align-items: center;
    gap: 13px;
    min-width: 0;
}

.now-playing img {
    width: 58px;
    height: 58px;
    border-radius: 8px;
    object-fit: cover;
    flex-shrink: 0;
    cursor: pointer;
    transition: transform 0.2s;
}

.now-playing img:hover {
    transform: scale(1.06);
}

.current-song-info {
    min-width: 0;
}

.current-song-info h4 {
    font-size: 13px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.current-song-info p {
    color: var(--muted);
    font-size: 11px;
    margin-top: 5px;
}

.player-controls {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}

.control-buttons {
    display: flex;
    align-items: center;
    gap: 20px;
}

.control-buttons button {
    background: transparent;
    color: var(--muted);
    font-size: 17px;
    transition: 0.2s;
}

.control-buttons button:hover,
.control-buttons button.active {
    color: var(--purple-light);
}

.control-buttons .play-button {
    width: 36px;
    height: 36px;
    background: var(--purple);
    color: #171122;
    border-radius: 50%;
    font-size: 15px;
}

.progress-container {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    max-width: 470px;
}

.progress-container span {
    font-size: 10px;
    color: var(--muted);
    min-width: 30px;
}

.progress-container input,
.volume-container input {
    accent-color: var(--purple);
    cursor: pointer;
}

.progress-container input {
    width: 100%;
}

.volume-container {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
    color: var(--muted);
}

.volume-container input {
    width: 100px;
}


/* =====================================
   EXPANDED SONG DETAILS PLAYER
===================================== */

.expanded-player {
    position: fixed;
    inset: 0;
    z-index: 500;
    background:
        radial-gradient(ellipse at 50% 15%, #35264e 0%, transparent 50%),
        linear-gradient(145deg, #171222, #090810 75%);
    display: flex;
    flex-direction: column;
    padding: 25px 5%;
    opacity: 0;
    visibility: hidden;
    transform: translateY(20px);
    transition: opacity 0.35s ease,
                visibility 0.35s ease,
                transform 0.35s ease;
    overflow-y: auto;
}

.expanded-player.active {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.expanded-topbar {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
}

.close-expanded-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #ffffff12;
    color: var(--text);
    font-size: 25px;
    transition: 0.2s;
}

.close-expanded-btn:hover {
    background: #ffffff25;
    transform: translateY(2px);
}

.expanded-heading {
    text-align: center;
}

.expanded-heading p {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 3px;
}

.expanded-heading span {
    display: block;
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 2px;
    margin-top: 6px;
}

.expanded-menu-icon {
    text-align: right;
    color: var(--purple-light);
    font-size: 26px;
}

.expanded-content {
    width: 100%;
    max-width: 1000px;
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 75px;
    padding: 35px 0;
}

.expanded-artwork {
    display: flex;
    justify-content: center;
    align-items: center;
}

.expanded-artwork img {
    width: min(100%, 390px);
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 18px;
    box-shadow: 0 25px 80px #00000080;
    transition: transform 0.3s ease;
}

.expanded-player.active .expanded-artwork img {
    animation: artworkAppear 0.5s ease;
}

@keyframes artworkAppear {
    from {
        opacity: 0.5;
        transform: scale(0.95);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

.expanded-song-info {
    width: 100%;
    max-width: 430px;
}

.expanded-label {
    color: var(--purple);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 3px;
    margin-bottom: 14px;
}

.expanded-song-text h1 {
    font-family: 'Outfit', sans-serif;
    font-size: clamp(30px, 4vw, 48px);
    line-height: 1.1;
    overflow-wrap: anywhere;
}

.expanded-song-text > p:last-child {
    color: var(--muted);
    font-size: 15px;
    margin-top: 12px;
}


/* AUDIO VISUALIZER */

.visualizer {
    height: 55px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    margin: 35px 0 25px;
    padding: 0 15px;
    border-radius: 10px;
    background: #ffffff08;
}

.visualizer span {
    width: 5px;
    height: 9px;
    border-radius: 10px;
    background: linear-gradient(to top, #8b5cf6, #d8b4fe);
    animation: visualizer 0.8s ease-in-out infinite alternate;
    animation-play-state: paused;
}

.visualizer span:nth-child(3n) {
    animation-duration: 0.55s;
}

.visualizer span:nth-child(3n + 1) {
    animation-duration: 0.95s;
}

.visualizer span:nth-child(4n) {
    animation-delay: 0.2s;
}

@keyframes visualizer {
    from {
        height: 7px;
    }

    to {
        height: 42px;
    }
}

.visualizer.playing span {
    animation-play-state: running;
}


/* EXPANDED PROGRESS */

.expanded-progress {
    width: 100%;
}

.expanded-progress input {
    width: 100%;
    accent-color: var(--purple);
    cursor: pointer;
}

.expanded-time {
    display: flex;
    justify-content: space-between;
    color: var(--muted);
    font-size: 11px;
    margin-top: 9px;
}


/* EXPANDED CONTROLS */

.expanded-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-top: 25px;
}

.expanded-controls button {
    background: transparent;
    color: var(--muted);
    font-size: 22px;
    transition: 0.2s;
}

.expanded-controls button:hover,
.expanded-controls button.active {
    color: var(--purple-light);
}

.expanded-controls .expanded-play-btn {
    width: 62px;
    height: 62px;
    background: var(--purple);
    color: #171122;
    font-size: 24px;
    border-radius: 50%;
}

.expanded-controls .expanded-play-btn:hover {
    background: var(--purple-light);
    transform: scale(1.05);
}


/* EXPANDED VOLUME */

.expanded-volume {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    color: var(--muted);
    margin-top: 30px;
}

.expanded-volume input {
    width: 150px;
    accent-color: var(--purple);
    cursor: pointer;
}


/* EXPANDED FOOTER */

.expanded-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    padding-top: 20px;
    border-top: 1px solid #ffffff12;
    color: var(--muted);
    font-size: 10px;
    letter-spacing: 2px;
}


/* =====================================
   RESPONSIVE DESIGN
===================================== */

@media (max-width: 900px) {

    .sidebar {
        width: 200px;
    }

    .main-content {
        margin-left: 200px;
        width: calc(100% - 200px);
        padding: 25px;
    }

    .music-player {
        grid-template-columns: 1fr 1.5fr;
    }

    .volume-container {
        display: none;
    }

    .expanded-content {
        gap: 35px;
    }

    .expanded-artwork img {
        width: min(100%, 310px);
    }

}


@media (max-width: 600px) {

    .sidebar {
        width: 65px;
        padding: 20px 8px;
        align-items: center;
    }

    .brand {
        padding: 0;
        margin-bottom: 35px;
    }

    .brand img {
        width: 43px;
        height: 43px;
    }

    .brand span,
    .sidebar-heading,
    .sidebar-playlist span,
    .sidebar-footer {
        display: none;
    }

    .nav-btn {
        font-size: 0;
        width: 45px;
        height: 45px;
        text-align: center;
        padding: 0;
    }

    .nav-btn span {
        margin: 0;
        font-size: 20px;
    }

    .sidebar-playlists {
        width: 100%;
        align-items: center;
    }

    .sidebar-playlist {
        padding: 5px;
    }

    .sidebar-playlist img {
        width: 35px;
        height: 35px;
    }

    .main-content {
        margin-left: 65px;
        width: calc(100% - 65px);
        padding: 20px 14px;
    }

    .hero-section {
        padding: 25px;
        min-height: 280px;
    }

    .hero-image {
        display: none;
    }

    .hero-content h1 {
        font-size: 45px;
    }

    .playlist-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
    }

    .playlist-card {
        padding: 10px;
    }

    .playlist-header {
        align-items: flex-start;
        flex-direction: column;
    }

    .playlist-header img {
        width: 130px;
        height: 130px;
    }

    .playlist-header h1 {
        font-size: 28px;
    }

    .music-player {
        height: 90px;
        padding: 10px;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
    }

    .now-playing img {
        width: 45px;
        height: 45px;
    }

    .control-buttons {
        gap: 10px;
    }

    .control-buttons button {
        font-size: 14px;
    }

    .control-buttons .play-button {
        width: 32px;
        height: 32px;
    }

    .progress-container {
        display: none;
    }

    .app-container {
        padding-bottom: 90px;
    }


    /* EXPANDED PLAYER MOBILE */

    .expanded-player {
        padding: 18px 20px;
    }

    .expanded-topbar {
        grid-template-columns: 1fr 2fr 1fr;
    }

    .expanded-content {
        grid-template-columns: 1fr;
        gap: 25px;
        padding: 25px 0;
    }

    .expanded-artwork img {
        width: min(75vw, 290px);
    }

    .expanded-song-info {
        max-width: 100%;
    }

    .expanded-song-text {
        text-align: center;
    }

    .expanded-song-text h1 {
        font-size: 30px;
    }

    .visualizer {
        margin: 20px 0;
    }

    .expanded-controls {
        margin-top: 18px;
        gap: 10px;
    }

    .expanded-controls button {
        font-size: 18px;
    }

    .expanded-controls .expanded-play-btn {
        width: 53px;
        height: 53px;
        font-size: 21px;
    }

    .expanded-volume {
        margin-top: 20px;
    }

    .expanded-footer {
        font-size: 8px;
    }

}
