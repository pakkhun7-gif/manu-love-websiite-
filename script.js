// Music Toggle
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (musicBtn && music) {
    musicBtn.addEventListener("click", () => {
        if (music.paused) {
            music.play();
            musicBtn.innerHTML = "🎵";
        } else {
            music.pause();
            musicBtn.innerHTML = "🔇";
        }
    });
}

// Start Story Button
const startBtn = document.getElementById("startBtn");

if (startBtn) {
    startBtn.addEventListener("click", () => {

        startBtn.innerHTML = "Loading Your Story... ❤️";
        startBtn.disabled = true;

        setTimeout(() => {
            window.location.href = "story1.html";
        }, 1500);

    });
}