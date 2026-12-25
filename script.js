
// ========================================
// FOR HER - INTERACTIVE ROMANTIC WEBSITE
// ========================================

// BACKGROUND MUSIC
const music = document.getElementById("backgroundMusic");

// PETALS
const petalsContainer = document.getElementById("petals");
const gardenPetals = document.getElementById("gardenPetals");

// NAVIGATION BUTTONS
const openLetterBtn = document.getElementById("openLetter");
const toMemoriesBtn = document.getElementById("toMemories");
const toSurpriseBtn = document.getElementById("toSurprise");

const screens = document.querySelectorAll(".screen");

// ========================================
// SCREEN NAVIGATION
// ========================================

function showScreen(screenId) {
    screens.forEach((screen) => {
        screen.classList.add("hidden");
    });

    const targetScreen = document.getElementById(screenId);

    if (targetScreen) {
        targetScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

// ========================================
// WELCOME PAGE AND MUSIC
// ========================================

if (openLetterBtn) {
    openLetterBtn.addEventListener("click", async () => {
        const playPromise = music ? music.play() : null;

        showScreen("letter");

        if (playPromise) {
            try {
                await playPromise;
                console.log("Photograph is now playing! 💜");
            } catch (error) {
                console.warn(
                    "Music could not start. Check your MP3 file.",
                    error
                );
            }
        }
    });
}

// ========================================
// MEMORIES PAGE
// ========================================

if (toMemoriesBtn) {
    toMemoriesBtn.addEventListener("click", () => {
        showScreen("memories");
    });
}

// ========================================
// FINAL SURPRISE - BLOOMING GARDEN
// ========================================

const tulipButtons = document.querySelectorAll(".tulip-item");

const flowerMessage = document.getElementById("flowerMessage");
const flowerTitle = document.getElementById("flowerTitle");
const flowerText = document.getElementById("flowerText");
const messageCounter = document.getElementById("messageCounter");

const bloomCount = document.getElementById("bloomCount");
const progressFill = document.getElementById("progressFill");

const gardenIntro = document.getElementById("gardenIntro");
const tulipGarden = document.getElementById("tulipGarden");
const gardenProgress = document.getElementById("gardenProgress");
const gardenEnding = document.getElementById("gardenEnding");

// NEW FINAL MESSAGE BUTTON
const finalMessageButton = document.getElementById("finalMessageButton");
const openFinalMessageBtn = document.getElementById("openFinalMessage");

// Five personal messages for Happy
const flowerMessages = [
    {
        title: "Why I Love You",
        text: "I love you because you make even the simplest moments feel special. Your smile, your laugh, and the little things you do will always mean so much to me."
    },
    {
        title: "What I Appreciate About You",
        text: "Thank you for your patience, understanding, and for staying by my side. I appreciate you more than words could ever explain."
    },
    {
        title: "A Promise From Me",
        text: "I promise to keep choosing you, to support your dreams, to listen to you, and to keep loving you through every season of life."
    },
    {
        title: "My Favorite Memory",
        text: "After all these years, every moment with you is something I treasure. Even our simplest memories become special because I get to share them with you."
    },
    {
        title: "My Wish For Us",
        text: "I hope we continue growing together, reaching our dreams, making memories, and finding new reasons to fall in love with each other every day."
    }
];

let bloomedFlowers = new Set();

// ========================================
// UPDATE GARDEN PROGRESS
// ========================================

function updateGardenProgress() {
    const totalBloomed = bloomedFlowers.size;
    const percentage = (totalBloomed / 5) * 100;

    if (bloomCount) {
        bloomCount.textContent = totalBloomed;
    }

    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }

    // Show final button only after all five flowers bloom
    if (finalMessageButton) {
        if (totalBloomed === 5) {
            finalMessageButton.classList.remove("hidden");
        } else {
            finalMessageButton.classList.add("hidden");
        }
    }
}

// ========================================
// SHOW SELECTED FLOWER MESSAGE
// ========================================

function revealFlowerMessage(index) {
    const message = flowerMessages[index];

    if (
        !message ||
        !flowerMessage ||
        !flowerTitle ||
        !flowerText
    ) {
        return;
    }

    flowerTitle.textContent = message.title;
    flowerText.textContent = message.text;

    if (messageCounter) {
        messageCounter.textContent =
            `A little secret • Flower ${index + 1} of 5`;
    }

    flowerMessage.classList.remove("hidden");

    flowerMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// ========================================
// HANDLE TULIP CLICKS
// ========================================

tulipButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const index = Number(button.dataset.flower);

        if (!Number.isInteger(index) || !flowerMessages[index]) {
            return;
        }

        // Count each flower only once
        if (!bloomedFlowers.has(index)) {
            bloomedFlowers.add(index);
            button.classList.add("bloomed");

            updateGardenProgress();
        }

        // Display its romantic message
        revealFlowerMessage(index);
    });
});

// ========================================
// OPEN FINAL ROMANTIC MESSAGE
// ========================================

if (openFinalMessageBtn) {
    openFinalMessageBtn.addEventListener("click", () => {
        // Safety check: all five tulips must be clicked
        if (bloomedFlowers.size !== 5) {
            return;
        }

        showGardenEnding();
    });
}

// ========================================
// SHOW FINAL GARDEN ENDING
// ========================================

function showGardenEnding() {
    if (bloomedFlowers.size !== 5) {
        return;
    }

    if (gardenIntro) gardenIntro.classList.add("hidden");
    if (tulipGarden) tulipGarden.classList.add("hidden");
    if (gardenProgress) gardenProgress.classList.add("hidden");
    if (flowerMessage) flowerMessage.classList.add("hidden");
    if (finalMessageButton) finalMessageButton.classList.add("hidden");

    if (gardenEnding) {
        gardenEnding.classList.remove("hidden");

        gardenEnding.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

// ========================================
// RESET GARDEN
// ========================================

function resetGarden() {
    bloomedFlowers.clear();

    tulipButtons.forEach((button) => {
        button.classList.remove("bloomed");
    });

    if (flowerMessage) flowerMessage.classList.add("hidden");
    if (gardenEnding) gardenEnding.classList.add("hidden");

    // Hide the final message button again
    if (finalMessageButton) {
        finalMessageButton.classList.add("hidden");
    }

    if (gardenIntro) gardenIntro.classList.remove("hidden");
    if (tulipGarden) tulipGarden.classList.remove("hidden");
    if (gardenProgress) gardenProgress.classList.remove("hidden");

    updateGardenProgress();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ========================================
// OPEN FINAL SURPRISE PAGE
// ========================================

if (toSurpriseBtn) {
    toSurpriseBtn.addEventListener("click", () => {
        resetGarden();
        showScreen("surprise");
    });
}
// ========================================
// FLOATING PETALS
// ========================================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createPetal(container, className) {
    if (!container || prefersReducedMotion) return;

    const petal = document.createElement("span");

    petal.classList.add(className);

    const symbols = ["✿", "❀", "✾", "❁", "♡"];

    petal.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = (12 + Math.random() * 15) + "px";
    petal.style.animationDuration = (7 + Math.random() * 6) + "s";

    container.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 14000);
}

// WELCOME PAGE PETALS
if (!prefersReducedMotion && petalsContainer) {
    setInterval(() => {
        createPetal(petalsContainer, "petal");
    }, 650);
}

// GARDEN PETALS
if (!prefersReducedMotion && gardenPetals) {
    setInterval(() => {
        const gardenScreen = document.getElementById("surprise");

        if (
            gardenScreen &&
            !gardenScreen.classList.contains("hidden")
        ) {
            createPetal(gardenPetals, "garden-petal");
        }
    }, 450);
}

// ========================================
// MUSIC ERROR HANDLING
// ========================================

if (music) {
    music.addEventListener("error", () => {
        console.error(
            "Unable to load Photograph. Check assets/music/photograph.mp3"
        );
    });
}

// ========================================
// INITIALIZE WEBSITE
// ========================================

showScreen("welcome");

console.log("ForHer website initialized successfully! 🌷💜");
