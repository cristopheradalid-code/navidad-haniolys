const stars = document.getElementById("stars");
const shootingStars = document.getElementById("shooting-stars");
const fallingStars = document.getElementById("falling-stars");
const galaxy = document.getElementById("galaxy");
const envelope = document.getElementById("envelope");
const envelopeSection = document.getElementById("envelope-section");
const music = document.getElementById("music");
const letterSection = document.getElementById("letter-section");
const typed = document.getElementById("typed-text");
const gallery = document.getElementById("gallery");
const photos = document.querySelectorAll(".photo");
const hearts = document.getElementById("hearts");
const petals = document.getElementById("petals");
const particles = document.getElementById("particles");
const proposal = document.getElementById("proposal");
const noBtn = document.getElementById("no");
const yes = document.getElementById("yes");
const yes2 = document.getElementById("yes2");
const celebration = document.getElementById("celebration");
const confetti = document.getElementById("confetti");
const loveRain = document.getElementById("love-rain");
const loader = document.getElementById("loader");

for (let i = 0; i < 180; i++) {
    const star = document.createElement("span");
    const size = Math.random() * 2.4 + 1;

    star.className = "star";
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 5 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";
    stars.appendChild(star);
}

function launchShootingStar() {
    const star = document.createElement("span");
    star.className = "shooting-star";
    star.style.top = Math.random() * 55 + "%";
    star.style.left = 55 + Math.random() * 45 + "%";
    star.style.animationDuration = (1.6 + Math.random() * 1.2) + "s";
    shootingStars.appendChild(star);
    setTimeout(() => star.remove(), 3200);
}

setInterval(launchShootingStar, 2000);

function launchFallingStar() {
    const star = document.createElement("span");
    const duration = 4 + Math.random() * 4;
    star.className = "falling-star";
    star.style.left = Math.random() * 100 + "%";
    star.style.animationDuration = duration + "s";
    fallingStars.appendChild(star);
    setTimeout(() => star.remove(), duration * 1000);
}

setInterval(launchFallingStar, 350);

document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    galaxy.style.transform = `translate(${x}px, ${y}px)`;
});

window.addEventListener("deviceorientation", (e) => {
    if (e.gamma == null && e.beta == null) return;
    const x = (e.gamma || 0) * 0.8;
    const y = (e.beta || 0) * 0.4;
    galaxy.style.transform = `translate(${x}px, ${y}px)`;
});

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("hide");
        setTimeout(() => {
            loader.style.display = "none";
        }, 700);
    }, 900);
});

let opened = false;

envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    envelope.classList.add("open");
    envelopeSection.classList.add("opening");

    if (typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission === "function") {
        DeviceOrientationEvent.requestPermission().catch(() => {});
    }

    music.volume = 0;
    const playPromise = music.play();
    if (playPromise) {
        playPromise.then(fadeMusic).catch(() => {});
    }

    setTimeout(() => {
        envelope.classList.add("hide");
        envelopeSection.classList.add("hide");
    }, 2800);

    setTimeout(() => {
        letterSection.style.display = "flex";
        setTimeout(typeWriter, 500);
    }, 3000);
});

function fadeMusic() {
    const fade = setInterval(() => {
        const next = Math.min(1, +(music.volume + 0.02).toFixed(2));
        music.volume = next;
        if (next >= 1) clearInterval(fade);
    }, 120);
}

const pages = [
    `Mi amor... ❤️

Si estás leyendo esto...

Es porque quería regalarte algo diferente.

No algo que se pudiera comprar...

Sino algo que naciera desde mi corazón.`,

    `Desde que llegaste a mi vida...

Todo cambió.

Los días se hicieron más bonitos.

Las sonrisas más sinceras.

Y cada momento contigo se convirtió en un recuerdo inolvidable.`,

    `Gracias por cada risa.

Gracias por cada abrazo.

Gracias por estar aquí.

No imaginas lo feliz que me haces.`,

    `Y hoy...

Quiero hacerte una pregunta muy especial...

Porque quiero seguir escribiendo esta historia contigo...

❤️`
];

let currentPage = 0;
let currentChar = 0;
let typing = false;

function typeWriter() {
    if (typing) return;
    typing = true;
    typed.textContent = "";
    writeCharacter();
}

function writeCharacter() {
    const message = pages[currentPage];

    if (currentChar < message.length) {
        typed.textContent = message.substring(0, currentChar + 1);
        const cursor = document.createElement("span");
        cursor.className = "cursor";
        typed.appendChild(cursor);
        currentChar++;
        setTimeout(writeCharacter, 38);
    } else {
        typing = false;
        typed.textContent = message;

        if (currentPage < pages.length - 1) {
            createContinueButton();
        } else {
            setTimeout(showPhotos, 1400);
        }
    }
}

function createContinueButton() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "next-page";
    button.textContent = "Continuar ❤️";
    button.addEventListener("click", nextPage);
    typed.appendChild(document.createElement("br"));
    typed.appendChild(document.createElement("br"));
    typed.appendChild(button);
}

function nextPage() {
    if (typing || currentPage >= pages.length - 1) return;
    currentPage++;
    currentChar = 0;
    typeWriter();
}

let photosStarted = false;
let effectsStarted = false;
let proposalShown = false;
let celebrating = false;

function showPhotos() {
    if (photosStarted) return;
    photosStarted = true;

    letterSection.style.display = "none";
    envelopeSection.style.display = "none";
    gallery.style.display = "block";
    startEffects();

    photos.forEach((photo, index) => {
        setTimeout(() => {
            photo.classList.add("show");
            if (index === photos.length - 1) {
                setTimeout(showProposal, 2200);
            }
        }, index * 900);
    });
}

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 20) + "px";
    heart.style.animationDuration = (6 + Math.random() * 5) + "s";
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 11000);
}

function createPetal() {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.textContent = "🌹";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (8 + Math.random() * 4) + "s";
    petals.appendChild(petal);
    setTimeout(() => petal.remove(), 12000);
}

function createSpark() {
    const spark = document.createElement("div");
    spark.className = "spark";
    spark.style.left = Math.random() * 100 + "vw";
    spark.style.top = Math.random() * 100 + "vh";
    particles.appendChild(spark);
    setTimeout(() => spark.remove(), 3000);
}

function startEffects() {
    if (effectsStarted) return;
    effectsStarted = true;
    setInterval(createHeart, 450);
    setInterval(createPetal, 900);
    setInterval(createSpark, 180);
}

function showProposal() {
    if (proposalShown) return;
    proposalShown = true;
    proposal.style.display = "flex";
}

function moveNoButton() {
    const maxX = Math.max(12, window.innerWidth - noBtn.offsetWidth - 12);
    const maxY = Math.max(12, window.innerHeight - noBtn.offsetHeight - 12);
    noBtn.style.position = "fixed";
    noBtn.style.zIndex = "80";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
});
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
}, { passive: false });

yes.addEventListener("click", startCelebration);
yes2.addEventListener("click", startCelebration);

function createConfetti() {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = `hsl(${Math.random() * 360}, 100%, 62%)`;
    piece.style.animationDuration = (3 + Math.random() * 3) + "s";
    confetti.appendChild(piece);
    setTimeout(() => piece.remove(), 6000);
}

function createBigHeart() {
    const heart = document.createElement("div");
    heart.className = "big-heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 2) + "s";
    loveRain.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

function startCelebration() {
    if (celebrating) return;
    celebrating = true;

    proposal.style.display = "none";
    noBtn.style.display = "none";
    celebration.style.display = "block";

    for (let i = 0; i < 160; i++) {
        setTimeout(createConfetti, i * 24);
    }

    for (let i = 0; i < 50; i++) {
        setTimeout(createBigHeart, i * 140);
    }

    launchFireworks();
}

function launchFireworks() {
    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");
    const sparks = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();

    function burst() {
        const x = canvas.width * (0.15 + Math.random() * 0.7);
        const y = canvas.height * (0.12 + Math.random() * 0.45);
        const hue = Math.random() * 360;

        for (let i = 0; i < 48; i++) {
            const angle = (Math.PI * 2 * i) / 48 + Math.random() * 0.15;
            const speed = 1.1 + Math.random() * 3;
            sparks.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                hue
            });
        }
    }

    let bursts = 0;
    const burstTimer = setInterval(() => {
        burst();
        bursts++;
        if (bursts >= 10) clearInterval(burstTimer);
    }, 420);

    const started = performance.now();

    function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = sparks.length - 1; i >= 0; i--) {
            const spark = sparks[i];
            spark.x += spark.vx;
            spark.y += spark.vy;
            spark.vy += 0.028;
            spark.life -= 0.012;

            if (spark.life <= 0) {
                sparks.splice(i, 1);
                continue;
            }

            ctx.globalAlpha = spark.life;
            ctx.fillStyle = `hsl(${spark.hue}, 100%, 64%)`;
            ctx.beginPath();
            ctx.arc(spark.x, spark.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalAlpha = 1;

        if (now - started < 6800) {
            requestAnimationFrame(frame);
        } else {
            showFinalScreen();
        }
    }

    requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
}

function showFinalScreen() {
    celebration.style.display = "none";
    gallery.style.display = "none";
    document.getElementById("final-screen").style.display = "flex";
}
