const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const audio = document.getElementById("celebrationAudio");
const emojiLayer = document.getElementById("emojiLayer");

/* ==============================
   8-BALL PHYSICS (NO BUTTON)
============================== */

let posX, posY;
let velocityX = 0;
let velocityY = 0;

const friction = 0.995;
const restitution = 0.92;
const maxSpeed = 18;

let animationFrame = null;

window.addEventListener("load", () => {
    const rect = noBtn.getBoundingClientRect();

    posX = rect.left;
    posY = rect.top;

    noBtn.style.position = "fixed";
    noBtn.style.left = posX + "px";
    noBtn.style.top = posY + "px";
    noBtn.style.margin = "0";
});

function animate() {

    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;

    const btnW = noBtn.offsetWidth;
    const btnH = noBtn.offsetHeight;

    posX += velocityX;
    posY += velocityY;

    velocityX *= friction;
    velocityY *= friction;

    // Left
    if (posX <= 0) {
        posX = 0;
        velocityX = -velocityX * restitution;
    }

    // Right
    if (posX >= width - btnW) {
        posX = width - btnW;
        velocityX = -velocityX * restitution;
    }

    // Top
    if (posY <= 0) {
        posY = 0;
        velocityY = -velocityY * restitution;
    }

    // Bottom
    if (posY >= height - btnH) {
        posY = height - btnH;
        velocityY = -velocityY * restitution;
    }

    noBtn.style.left = posX + "px";
    noBtn.style.top = posY + "px";

    if (Math.abs(velocityX) > 0.05 || Math.abs(velocityY) > 0.05) {
        animationFrame = requestAnimationFrame(animate);
    } else {
        animationFrame = null;
    }
}

noBtn.addEventListener("mouseenter", (e) => {

    const rect = noBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = centerX - e.clientX;
    const dy = centerY - e.clientY;

    velocityX = dx * 0.35;
    velocityY = dy * 0.35;

    velocityX = Math.max(-maxSpeed, Math.min(maxSpeed, velocityX));
    velocityY = Math.max(-maxSpeed, Math.min(maxSpeed, velocityY));

    if (!animationFrame) animate();
});

/* ==============================
   YES BUTTON EFFECTS
============================== */

let emojiInterval = null;
let audioUnlocked = false;

/* Unlock audio on first click */
document.addEventListener("click", () => {
    if (!audioUnlocked) {
        audio.play().then(() => {
            audio.pause();
            audio.currentTime = 0;
            audioUnlocked = true;
        }).catch(() => {});
    }
}, { once: true });

yesBtn.addEventListener("mouseenter", () => {

    yesBtn.classList.add("growing");
    startCelebration();

    if (audioUnlocked) {
        audio.currentTime = 0;
        audio.loop = true;
        audio.volume = 0.9;
        audio.play();
        
    }
});

yesBtn.addEventListener("mouseleave", () => {

    yesBtn.classList.remove("growing");
    stopCelebration();

    audio.pause();
    audio.currentTime = 0;
});
// Redirect when YES is clicked
yesBtn.addEventListener("click", () => {
    window.location.href = "love.html";
});

function startCelebration() {

    const emojis = ["💜", "💖", "✨", "💘", "🥰", "🎉"];

    emojiInterval = setInterval(() => {

        const emoji = document.createElement("div");
        emoji.className = "emoji";
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

        emoji.style.left = Math.random() * window.innerWidth + "px";
        emoji.style.animationDuration = (3 + Math.random() * 2) + "s";

        emojiLayer.appendChild(emoji);

        setTimeout(() => emoji.remove(), 5000);

    }, 250);
}

function stopCelebration() {
    clearInterval(emojiInterval);
}
