document.addEventListener("DOMContentLoaded", () => {

    /* ================= FLOATING HEARTS ================= */

    const container = document.querySelector(".hearts-container");

    function createHeart() {
        if (!container) return;

        const heart = document.createElement("div");
        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = 6 + Math.random() * 5 + "s";
        heart.style.opacity = 0.4 + Math.random();

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 11000);
    }

    setInterval(createHeart, 500);


    /* ================= ELEMENTS ================= */

    const hero = document.querySelector(".hero");
    const birthdaySection = document.querySelector(".birthday-section");
    const memoriesSection = document.querySelector(".memories-section");
    const gallerySection = document.getElementById("gallerySection");
    const songSection = document.querySelector(".song-section");

    const surpriseBtn = document.querySelector(".surprise-btn");
    const openBtn = document.getElementById("openGallery");
    const galleryItems = document.querySelectorAll(".gallery-item");
    const songBtn = document.getElementById("songToggle");

    const birthdayAudio = document.getElementById("birthdayAudio");
    const tuHaiToAudio = document.getElementById("tuHaiToAudio");
    const birthdaySong = document.getElementById("birthdaySong");


    /* ================= INITIAL STATE ================= */

    if (birthdaySection) birthdaySection.style.display = "none";
    if (memoriesSection) memoriesSection.style.display = "none";
    if (gallerySection) gallerySection.classList.remove("show");
    if (songSection) songSection.style.display = "none";


    /* ================= SURPRISE FLOW ================= */

    if (surpriseBtn) {
        surpriseBtn.addEventListener("click", () => {

            if (hero) hero.style.display = "none";

            setTimeout(() => {
                if (birthdaySection) {
                    birthdaySection.style.display = "block";
                    birthdaySection.classList.add("fade-in");
                    birthdaySection.scrollIntoView({ behavior: "smooth" });
                }
            }, 300);

            setTimeout(() => {
                if (memoriesSection) {
                    memoriesSection.style.display = "flex";
                    memoriesSection.classList.add("fade-in");
                }
            }, 1200);

        });
    }


    /* ================= GALLERY FLOW ================= */

    if (openBtn) {
        openBtn.addEventListener("click", () => {

            if (!gallerySection) return;

            gallerySection.classList.add("show");
            gallerySection.scrollIntoView({ behavior: "smooth" });

            galleryItems.forEach(item => item.classList.remove("show"));

            galleryItems.forEach((item, index) => {
                setTimeout(() => item.classList.add("show"), index * 300);
            });

            const totalAnimationTime = galleryItems.length * 300 + 400;

            setTimeout(() => {
                if (songSection) {
                    songSection.style.display = "flex";
                    songSection.classList.add("fade-in");
                    songSection.scrollIntoView({ behavior: "smooth" });
                }
            }, totalAnimationTime);

        });
    }


    /* ================= AUDIO SYSTEM ================= */

    function stopAllAudio() {
        document.querySelectorAll("audio").forEach(a => {
            a.pause();
            a.currentTime = 0;
        });
    }

    function toggleAudio(audio, button, playText, pauseText) {

        if (!audio || !button) return;

        const wasPaused = audio.paused;

        stopAllAudio();

        if (wasPaused) {
            audio.play().catch(e => {
                console.log("Audio play failed:", e);
            });
            button.innerHTML = pauseText;
        } else {
            button.innerHTML = playText;
        }

        lucide.createIcons();
    }


    /* ================= BUTTON CONNECTIONS ================= */

    window.toggleBirthdaySong = function () {
        toggleAudio(
            birthdayAudio,
            surpriseBtn,
            "<i data-lucide='gift'></i> Click to Open Surprise",
            "<i data-lucide='music'></i> Happy Birthday Song Playing..."
        );
    };

    window.toggleTuHaiToSong = function () {
        toggleAudio(
            tuHaiToAudio,
            openBtn,
            "<i data-lucide='images'></i> View Our Memories",
            "<i data-lucide='music'></i> Tu Hai To Song Playing..."
        );
    };

    if (songBtn) {
        songBtn.addEventListener("click", () => {
            toggleAudio(
                birthdaySong,
                songBtn,
                "<i data-lucide='play'></i> Play Special Song",
                "<i data-lucide='pause'></i> Pause Song"
            );
        });
    }

});