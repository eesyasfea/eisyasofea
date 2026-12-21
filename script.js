/* =========================================
   THE PERSONAL EDITION
   SHARED JAVASCRIPT
========================================= */

function initFooter() {

    /* 01. DATE CREATED */

    const createdDate = "1 December 2026";

    document.querySelectorAll(".date-created").forEach(function (element) {
        element.textContent = createdDate;
    });


    /* 02. AUTOMATIC LAST UPDATED */

    const lastModified = new Date(document.lastModified);

    const formattedDate = lastModified.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.querySelectorAll(".last-updated").forEach(function (element) {
        element.textContent = formattedDate;
    });


    /* 03. SMOOTH BACK TO TOP */

    document.querySelectorAll(".cf-back-top").forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
             });

        });

    });

}

document.addEventListener("DOMContentLoaded", initFooter);
document.addEventListener("page:loaded", initFooter);

/* 04. INTERACTIVE HOBBIES */

function showHobby(id, isHover = false) {

    const selected = document.getElementById(id);

    if (!selected) return;

    const isOpen = selected.classList.contains("active");

    document.querySelectorAll(".hobby-content")
        .forEach(function (content) {
            content.classList.remove("active");
        });

    if (isHover || !isOpen) {
        selected.classList.add("active");
    }

}

/* =========================================
   SIBLING PROFILE INFORMATION
========================================= */

const siblingProfiles = {

    ikmal: {
        name: "Muhammad Ikmal",
        role: "The Eldest / Older Brother",
        age: "22 years old",
        occupation: "Sports Management Student",
        image: "images/ikmal.jpeg"
    },

    sofea: {
        name: "Eisya Sofea",
        role: "The Middle / Middle Sister",
        age: "20 years old",
        occupation: "Information Management Student",
        image: "images/sofea.jpeg"
    },

    irham: {
        name: "Muhammad Irham",
        role: "The Youngest / Younger Brother",
        age: "17 years old",
        occupation: "SPM Student",
        image: "images/irham.jpeg"
    }

};


/* OPEN PROFILE */

function openSibling(person) {

    const profile = siblingProfiles[person];

    document.getElementById("popupName").textContent =
        profile.name;

    document.getElementById("popupRole").textContent =
        profile.role;

    document.getElementById("popupAge").textContent =
        profile.age;

    document.getElementById("popupImage").src =
        profile.image;

    document.getElementById("popupImage").alt =
        profile.name;

    document.getElementById("popupOccupation").textContent =
        profile.occupation;

    document.getElementById("siblingPopup").showModal();

}

/* CLOSE PROFILE */

function closeSibling() {

    document.getElementById("siblingPopup").close();

}


/* CLOSE WHEN CLICKING OUTSIDE */

document.addEventListener("click", function(event) {

    const popup = document.getElementById("siblingPopup");

    if (popup && event.target === popup) {

        const rect = popup.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            popup.close();
        }

    }

});


/* =========================================
   DISPLAY SETTINGS & ACCESSIBILITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const root = document.documentElement;

    /* CREATE SETTINGS PANEL AUTOMATICALLY */

    const displayTools = document.createElement("div");

    displayTools.innerHTML = `
        <button
            type="button"
            class="display-toggle"
            id="displayToggle"
            aria-label="Open display settings"
            aria-expanded="false"
            aria-controls="displayPanel">

            <i class="fa-solid fa-gear" aria-hidden="true"></i>

        </button>

        <div class="display-panel" id="displayPanel">

            <div class="display-panel-header">

                <h3>Make it yours.</h3>

                <button
                    type="button"
                    class="display-close"
                    id="displayClose"
                    aria-label="Close settings">
                    &times;
                </button>

            </div>

            <div class="display-group">

                <p class="display-label">01 / APPEARANCE</p>

                <div class="display-options">

                    <button type="button" id="lightMode">
                        <i class="fa-solid fa-sun"></i>
                        Light
                    </button>

                    <button type="button" id="darkMode">
                        <i class="fa-solid fa-moon"></i>
                        Dark
                    </button>

                    <button type="button" id="coffeeMode">
    <i class="fa-solid fa-mug-hot"></i>
    Coffee
</button>

                </div>

            </div>

            <div class="display-group">

                <p class="display-label">02 / TEXT SIZE</p>

                <div class="display-options">

                    <button type="button" id="fontDecrease"
                        aria-label="Decrease text size">A−</button>

                    <button type="button" id="fontReset"
                        aria-label="Reset text size">A</button>

                    <button type="button" id="fontIncrease"
                        aria-label="Increase text size">A+</button>

                </div>

                <p class="display-note" id="fontStatus">
                    Default text size
                </p>

            </div>

            <div class="display-group">

                <p class="display-label">03 / STARDUST ANIMATION</p>

                <div class="display-options">

                    <button type="button" id="animationOn">
                        <i class="fa-solid fa-play"></i> ON
                    </button>

                    <button type="button" id="animationOff">
                        <i class="fa-solid fa-pause"></i> OFF
                    </button>

                </div>

            </div>

            <button type="button"
                class="display-reset"
                id="resetDisplay">

                <i class="fa-solid fa-rotate-left"></i>
                Reset Settings

            </button>

            <p class="display-note">
                A little comfort goes a long way. ♡
            </p>

        </div>
    `;

    document.body.appendChild(displayTools);


    /* SETTINGS ELEMENTS */

    const panel = document.getElementById("displayPanel");
    const toggle = document.getElementById("displayToggle");

    const lightButton = document.getElementById("lightMode");
const darkButton = document.getElementById("darkMode");
const coffeeButton = document.getElementById("coffeeMode");

    const onButton = document.getElementById("animationOn");
    const offButton = document.getElementById("animationOff");


    /* SAFE LOCAL STORAGE */

    function readSetting(key, fallback) {
        try {
            return localStorage.getItem(key) || fallback;
        } catch (error) {
            return fallback;
        }
    }

    function saveSetting(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            // Settings still work for the current page.
        }
    }


    /* LOAD SAVED PREFERENCES */

    let currentTheme = readSetting("sofeaTheme", "light");

    let fontScale = Number(
        readSetting("sofeaFontScale", "1")
    );

    if (!Number.isFinite(fontScale)) {
        fontScale = 1;
    }

    fontScale = Math.min(1.4, Math.max(0.9, fontScale));

    let currentMotion = readSetting(
        "sofeaMotion",
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "off"
            : "on"
    );


    /* OPEN AND CLOSE PANEL */

    function openPanel() {
        panel.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
    }

    function closePanel() {
        panel.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {

        if (panel.classList.contains("is-open")) {
            closePanel();
        } else {
            openPanel();
        }

    });

    document.getElementById("displayClose")
        .addEventListener("click", closePanel);

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            panel.classList.contains("is-open")) {

            closePanel();
            toggle.focus();

        }

    });


    /* =========================================
   LIGHT, DARK & COFFEE MODE
========================================= */

function applyTheme(theme) {

    currentTheme = theme;

    root.setAttribute("data-theme", theme);

    lightButton.classList.toggle(
        "active", theme === "light"
    );

    darkButton.classList.toggle(
        "active", theme === "dark"
    );

    coffeeButton.classList.toggle(
        "active", theme === "coffee"
    );

    lightButton.setAttribute(
        "aria-pressed", theme === "light"
    );

    darkButton.setAttribute(
        "aria-pressed", theme === "dark"
    );

    coffeeButton.setAttribute(
        "aria-pressed", theme === "coffee"
    );

    saveSetting("sofeaTheme", theme);

}

lightButton.addEventListener("click", function () {
    applyTheme("light");
});

darkButton.addEventListener("click", function () {
    applyTheme("dark");
});

coffeeButton.addEventListener("click", function () {
    applyTheme("coffee");
});


    /* ADJUSTABLE TEXT SIZE */
/* ADJUSTABLE TEXT SIZE - AJAX COMPATIBLE */

function collectOriginalSizes() {

    const textElements = document.querySelectorAll(
        ".website-wrapper p, " +
        ".website-wrapper li, " +
        ".website-wrapper td, " +
        ".website-wrapper th, " +
        ".website-wrapper blockquote"
    );

    return Array.from(textElements).map(
        function (element) {

            return {
                element: element,
                size: parseFloat(
                    getComputedStyle(element).fontSize
                ),
                original: element.style.fontSize
            };

        }
    );

}

let originalSizes = collectOriginalSizes();


/* UPDATE FONT SIZE AFTER AJAX NAVIGATION */

document.addEventListener("page:loaded", function () {

    originalSizes = collectOriginalSizes();

    applyFontSize();

});
   
    function applyFontSize() {

        originalSizes.forEach(function (item) {

            if (fontScale === 1) {

                item.element.style.fontSize = item.original;

            } else {

                item.element.style.fontSize =
                    (item.size * fontScale) + "px";

            }

        });

        document.getElementById("fontStatus").textContent =
            Math.round(fontScale * 100) + "% text size";

        saveSetting("sofeaFontScale", fontScale);

    }

    document.getElementById("fontIncrease")
        .addEventListener("click", function () {

            fontScale = Math.min(
                1.4,
                Math.round((fontScale + 0.1) * 10) / 10
            );

            applyFontSize();

        });

    document.getElementById("fontDecrease")
        .addEventListener("click", function () {

            fontScale = Math.max(
                0.9,
                Math.round((fontScale - 0.1) * 10) / 10
            );

            applyFontSize();

        });

    document.getElementById("fontReset")
        .addEventListener("click", function () {

            fontScale = 1;
            applyFontSize();

        });


    /* STARDUST ANIMATION ON / OFF */

    function applyMotion(motion) {

        currentMotion = motion;

        root.setAttribute("data-motion", motion);

        onButton.classList.toggle(
            "active", motion === "on"
        );

        offButton.classList.toggle(
            "active", motion === "off"
        );

        onButton.setAttribute(
            "aria-pressed", motion === "on"
        );

        offButton.setAttribute(
            "aria-pressed", motion === "off"
        );

        saveSetting("sofeaMotion", motion);

    }

    onButton.addEventListener("click", function () {
        applyMotion("on");
    });

    offButton.addEventListener("click", function () {
        applyMotion("off");
    });


    /* RESET ALL SETTINGS */

    document.getElementById("resetDisplay")
        .addEventListener("click", function () {

            applyTheme("light");

            fontScale = 1;
            applyFontSize();

            applyMotion(
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "off" : "on"
            );

        });


    /* APPLY SAVED SETTINGS ON PAGE LOAD */

    applyTheme(currentTheme);
    applyFontSize();
    applyMotion(currentMotion);

});

/* =========================================
   BIODATA FADE TEXT - AJAX COMPATIBLE
========================================= */

function initBiodataAnimation() {

    const text = document.getElementById("sofeaTypingText");

    if (!text) return;

    const messages = [
        "I take way too many photos.",
        "Somehow always craving bread.",
        "I need another concert, actually.",
        "My camera roll is a mess.",
        "Always down for a spontaneous trip."
    ];

    let index = 0;
    let timer;

    const root = document.documentElement;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function updateAnimation() {

        clearInterval(timer);

        text.textContent = messages[index];

        if (
            root.getAttribute("data-motion") === "off" ||
            reducedMotion.matches
        ) {
            return;
        }

        timer = setInterval(function () {

            index = (index + 1) % messages.length;

            text.textContent = messages[index];

        }, 4000);

    }

    const observer = new MutationObserver(updateAnimation);

    observer.observe(root, {
        attributes: true,
        attributeFilter: ["data-motion"]
    });

    reducedMotion.addEventListener(
        "change", updateAnimation
    );

    updateAnimation();


    /* CLEANUP BEFORE CHANGING PAGE */

    document.addEventListener("page:before", function () {

        clearInterval(timer);

        observer.disconnect();

        reducedMotion.removeEventListener(
            "change", updateAnimation
        );

    }, { once: true });

}

/* INITIALIZE ANIMATION */

document.addEventListener(
    "DOMContentLoaded", initBiodataAnimation
);

document.addEventListener(
    "page:loaded", initBiodataAnimation
);


/* =========================================
   MODERN SEARCH CARDS — HOMEPAGE ONLY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const searchButton = document.querySelector(".nav-search-btn");

    const pages = [
        {
            name: "Home",
            description: "Introduction & personal playlist",
            icon: "fa-house",
            url: "portfolio.html",
            keywords: "welcome music song playlist video"
        },
        {
            name: "Biodata",
            description: "Get to know me",
            icon: "fa-user",
            url: "biodata.html",
            keywords: "personal hobbies coffee bread guitar"
        },
        {
            name: "Family",
            description: "Meet my favourite people",
            icon: "fa-users",
            url: "family.html",
            keywords: "parents siblings brother mother father"
        },
        {
            name: "Education",
            description: "My academic journey",
            icon: "fa-graduation-cap",
            url: "education.html",
            keywords: "school uitm diploma information management"
        },
        {
            name: "Experience",
            description: "Internship & achievements",
            icon: "fa-briefcase",
            url: "experience.html",
            keywords: "internship bernama audit sulam mcmc certificate"
        },
                {
            name: "Gallery",
            description: "A collection of memories",
            icon: "fa-images",
            url: "gallery.html",
            keywords: "photos photography memories contact email"
        },
        {
            name: "Reflection",
            description: "Behind the website & lessons learned",
            icon: "fa-book-open",
            url: "reflection.html",
            keywords: "reflection coding website development skills challenges lessons credits acknowledgement"
        }
    ];

    const popup = document.createElement("dialog");

    popup.id = "modernSearchPopup";
    popup.className = "modern-search-popup";
    popup.setAttribute("aria-labelledby", "modernSearchTitle");

    popup.innerHTML = `

        <div class="modern-search-header">

            <div class="modern-search-heading">

                <span class="modern-search-label">
                    THE PERSONAL EDITION / SEARCH
                </span>

                <button type="button"
                        id="modernSearchClose"
                        aria-label="Close search">
                    &times;
                </button>

            </div>

            <h2 id="modernSearchTitle">
                Explore my <i>website.</i>
            </h2>

            <p>What are you looking for?</p>

            <div class="modern-search-input">

                <i class="fa-solid fa-magnifying-glass"></i>

                <input type="search"
                       id="modernSearchInput"
                       placeholder="Search here..."
                       aria-label="Search website"
                       autocomplete="off">

            </div>

        </div>

        <div class="modern-search-body">

            <div class="modern-search-status"
                 id="modernSearchStatus"
                 aria-live="polite">
                QUICK ACCESS
            </div>

            <div class="modern-search-grid"
                 id="modernSearchResults">
            </div>

            <div class="modern-search-footer">
                SEVEN CHAPTERS · ONE PERSONAL JOURNEY
            </div>

        </div>

    `;

    document.body.appendChild(popup);

    const input = document.getElementById("modernSearchInput");
    const results = document.getElementById("modernSearchResults");
    const status = document.getElementById("modernSearchStatus");

    function showResults() {

        const keyword = input.value.toLowerCase().trim();

        const matches = pages.filter(function (page) {

            return (
                page.name + " " +
                page.description + " " +
                page.keywords
            ).toLowerCase().includes(keyword);

        });

        status.textContent = keyword
            ? matches.length + " RESULT(S) FOUND"
            : "QUICK ACCESS";

        results.innerHTML = "";

        if (matches.length === 0) {

            results.innerHTML = `
                <div class="modern-search-empty">
                    <h3>No results found.</h3>
                    <p>Try another keyword.</p>
                </div>
            `;

            return;
        }

        matches.forEach(function (page) {

            const card = document.createElement("a");

            card.className = "modern-search-card";
            card.href = page.url;

            card.innerHTML = `

                <div class="modern-card-icons">

                    <i class="fa-solid ${page.icon}"></i>

                    <span>↗</span>

                </div>

                <h3>${page.name}</h3>

                <p>${page.description}</p>

            `;

            results.appendChild(card);

        });

    }

    /* OPEN SEARCH */

    window.openWebsiteSearch = function () {

        if (popup.open) return;

        input.value = "";

        showResults();

        popup.showModal();

        input.focus();

    };

    /* CLOSE SEARCH */

    document.getElementById("modernSearchClose")
        .addEventListener("click", function () {
            popup.close();
        });

    /* LIVE SEARCH */

    input.addEventListener("input", showResults);

    /* ENTER TO OPEN RESULT */

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            const firstCard = results.querySelector(
                ".modern-search-card"
            );

            if (firstCard) firstCard.click();

        }

    });

    /* CLICK OUTSIDE TO CLOSE */

    popup.addEventListener("click", function (event) {

        if (event.target !== popup) return;

        const rect = popup.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            popup.close();
        }

    });

});

/* =========================================
   INTERACTIVE APPRECIATION BUTTON
========================================= */

function toggleLove() {

    const button = document.getElementById("loveButton");
    const icon = document.getElementById("loveIcon");
    const text = document.getElementById("loveText");
    const message = document.getElementById("loveMessage");

    const isLoved = button.classList.toggle("loved");

    button.setAttribute("aria-pressed", isLoved);

    if (isLoved) {

        icon.className = "fa-solid fa-heart";
        text.textContent = "Loved it!";
        message.textContent = "Thanks for stopping by ♡";

        createLoveCelebration();

    } else {

        icon.className = "fa-regular fa-heart";
        text.textContent = "Leave some love";
        message.textContent = "WARM REGARDS, SOFEA.";

        document.querySelector(".love-celebration")?.remove();

    }

}


/* FULL SCREEN LOVE & STARDUST */

function createLoveCelebration() {

    if (
        document.documentElement.dataset.motion === "off" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    document.querySelector(".love-celebration")?.remove();

    const container = document.createElement("div");

    container.className = "love-celebration";
    container.setAttribute("aria-hidden", "true");

    document.body.appendChild(container);

    const icons = [
        "fa-heart",
        "fa-crown",
        "fa-star",
        "fa-heart",
        "fa-star"
    ];

    const colors = [
        "#743943",
        "#c98e9b",
        "#e8ccc7",
        "#d4b45f",
        "#b88646"
    ];

    const total = window.innerWidth < 600 ? 30 : 60;

    for (let i = 0; i < total; i++) {

        const particle = document.createElement("i");

        particle.className =
            "fa-solid " +
            icons[i % icons.length] +
            " love-particle";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 100 + "%";

        particle.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        particle.style.fontSize =
            (10 + Math.random() * 22) + "px";

        particle.style.animationDuration =
            (1.8 + Math.random() * 1.2) + "s";

        particle.style.animationDelay =
            Math.random() * 0.7 + "s";

        particle.style.setProperty(
            "--drift",
            (Math.random() * 200 - 100) + "px"
        );

        particle.style.setProperty(
            "--rotation",
            (Math.random() * 180 - 90) + "deg"
        );

        container.appendChild(particle);

    }

    setTimeout(function () {
        container.remove();
    }, 3800);

}

/* =========================================
   HOVER SOUND EFFECT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const hoverSound = new Audio("audio/clicksound.mp3");

    hoverSound.volume = 0.15;
    hoverSound.load();

    let soundEnabled = false;

    // Enable audio after first interaction
    document.addEventListener("click", function () {

        soundEnabled = true;

    }, { once: true });

    // HOVER SOUND FOR ALL AJAX PAGES

    document.addEventListener("mouseover", function (event) {

        if (event.target.closest(".ref-story-image")) return;

        const element = event.target.closest(".hover-sound");


        if (!element || !soundEnabled) return;

        if (element.contains(event.relatedTarget)) return;

        hoverSound.pause();

        hoverSound.currentTime = 0;

        hoverSound.play().catch(function (error) {

            console.log("Audio error:", error);

        });

    });

});

/* =========================================
   SOFEA'S PERSISTENT VINYL JUKEBOX
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const songs = [
        {
            title: "XXL",
            artist: "LANY",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/33/e1/7833e11b-ca2d-e613-5745-dfc59c10d6fd/mzaf_15830899977916952520.plus.aac.p.m4a"
        },
        {
            title: "Thru These Tears",
            artist: "LANY",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4c/c4/a9/4cc4a9ec-293d-5ed9-2ece-040bde2f00dc/mzaf_14831857344515887724.plus.aac.p.m4a"
        },
        {
            title: "Stuck",
            artist: "LANY",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d9/9c/91/d99c915f-59d9-6402-2029-64fe57ad5b0f/mzaf_12972358617901165397.plus.aac.p.m4a"
        },
        {
            title: "Dress",
            artist: "Taylor Swift",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f9/b9/a0/f9b9a02c-ab34-fc11-38c9-03123fce5af3/mzaf_11239960203526844288.plus.aac.p.m4a"
        },
        {
            title: "Mine",
            artist: "Taylor Swift",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e3/f4/eb/e3f4ebaf-1eb9-7c78-9091-6dcb2780e764/mzaf_17143006541407607590.plus.aac.p.m4a"
        },
        {
            title: "Favorite Girl",
            artist: "Justin Bieber",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/79/83/79/79837923-9876-8887-7365-26536920170d/mzaf_18435071683897839895.plus.aac.p.m4a"
        },
        {
            title: "Lonely",
            artist: "Akon",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/54/0d/86540d69-0859-a791-5257-6a2784f81095/mzaf_1649354300942287070.plus.aac.p.m4a"
        },
        {
            title: "Wonderwall",
            artist: "Oasis",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ab/16/93/ab16933c-6203-3db9-9da9-513ff1c8496d/mzaf_16993612140334549994.plus.aac.p.m4a"
        },
        {
            title: "Playing with Fire",
            artist: "BLACKPINK",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/74/e3/b6/74e3b647-3986-866c-e59a-9bcd21335c43/mzaf_10027951624406715481.plus.aac.p.m4a"
        },
        {
            title: "Obsesi",
            artist: "Hujan",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e3/97/16/e397162f-c5b8-f14f-82ac-0ec7f13fab1d/mzaf_510897253102970288.plus.aac.p.m4a"
        },
        {
            title: "Kembara",
            artist: "Hujan",
            src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/70/f0/f070f037-0ffc-3652-ae27-9c4644e9b485/mzaf_2611777767574523239.plus.aac.p.m4a"
        }
    ];

    /* SOFEA'S RECOMMENDED SONG */

const recommendedSong = {
    title: "Pagi Yang Gelap",
    artist: "Hujan",
    src: "audio/favourite-song.mp3"
};

    /* CREATE JUKEBOX AUTOMATICALLY */

    const player = document.createElement("div");

    player.id = "persistentJukebox";

    player.innerHTML = `

        <button id="jbToggle"
                type="button"
                aria-label="Open jukebox"
                aria-expanded="false">
            <i class="fa-solid fa-record-vinyl"></i>
        </button>

        <section id="miniJukebox">

            <div class="jb-header">

                <span>✦ SOFEA'S JUKEBOX</span>

                <span id="jbStatus">○ STANDBY</span>

                <button id="jbMinimize"
                        type="button"
                        aria-label="Minimize jukebox">
                    <i class="fa-solid fa-minus"></i>
                </button>

            </div>

            <div class="jb-main">

                <div class="jb-turntable">

                    <div class="jb-vinyl">
                        <div class="jb-record-label">
                            ♫
                        </div>
                    </div>

                    <div class="jb-arm"></div>
                    <div class="jb-power"></div>

                </div>

                <div class="jb-information">

                    <span class="jb-caption">
                        NOW ON THE RECORD
                    </span>

                    <h3 id="jbTitle"></h3>

                    <p id="jbArtist"></p>

                    <input type="range"
                           id="jbProgress"
                           min="0"
                           max="100"
                           value="0"
                           aria-label="Song progress">

                    <div class="jb-controls">

                        <button id="jbPrevious"
                                type="button"
                                aria-label="Previous song">
                            <i class="fa-solid fa-backward-step"></i>
                        </button>

                        <button id="jbPlay"
                                type="button"
                                aria-label="Play or pause">
                            <i class="fa-solid fa-play"></i>
                        </button>

                        <button id="jbNext"
                                type="button"
                                aria-label="Next song">
                            <i class="fa-solid fa-forward-step"></i>
                        </button>

                    </div>

                </div>

            </div>

            <!-- SOFEA'S PICK FOR YOU -->

<div class="jb-recommendation">

    <div class="jb-recommendation-info">

        <span class="jb-recommendation-label">
            ✦ SOFEA'S PICK FOR YOU
        </span>

        <p>
            ${recommendedSong.title} — ${recommendedSong.artist}
        </p>

    </div>

    <button type="button"
            id="jbRecommendedPlay"
            aria-label="Play recommended song">

        <i class="fa-solid fa-play"></i>

    </button>

</div>

            <details class="jb-playlist">

                <summary>
                    THE PLAYLIST · ${songs.length} TRACKS
                </summary>

                <div id="jbTracklist"></div>

            </details>

            <audio id="jbAudio" preload="none"></audio>

        </section>

    `;

    document.body.appendChild(player);

    /* JUKEBOX ELEMENTS */

    const box = document.getElementById("miniJukebox");
    const toggle = document.getElementById("jbToggle");
    const audio = document.getElementById("jbAudio");
    const title = document.getElementById("jbTitle");
    const artist = document.getElementById("jbArtist");
    const status = document.getElementById("jbStatus");
    const play = document.getElementById("jbPlay");
    const progress = document.getElementById("jbProgress");
    const tracklist = document.getElementById("jbTracklist");

    let current = 0;
let isRecommended = false;

const recommendedPlay =
    document.getElementById("jbRecommendedPlay");

    audio.volume = 0.5;

    /* OPEN AND MINIMIZE */

    function openPlayer(open) {
        box.classList.toggle("jb-open", open);
        toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function () {
        openPlayer(!box.classList.contains("jb-open"));
    });

    document.getElementById("jbMinimize")
        .addEventListener("click", function () {
            openPlayer(false);
        });

    /* PLAYLIST */

    songs.forEach(function (song, index) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "jb-track";

        button.innerHTML = `
            ${String(index + 1).padStart(2, "0")}
            — ${song.title}
            <small>${song.artist}</small>
        `;

        button.addEventListener("click", function () {
            loadSong(index);
            playSong();
        });

        tracklist.appendChild(button);

    });

    /* LOAD SONG */

    function loadSong(index) {

        audio.pause();

        isRecommended = false;
updateRecommendedButton();

        current = index;

        audio.src = songs[current].src;

        title.textContent = songs[current].title;
        artist.textContent = songs[current].artist;

        progress.value = 0;

        tracklist.querySelectorAll(".jb-track")
            .forEach(function (button, i) {

                button.classList.toggle(
                    "active", i === current
                );

            });

    }

    function playSong() {

        audio.play().catch(function (error) {

            status.textContent = "AUDIO ERROR";

            console.log(error);

        });

    }

/* RECOMMENDED SONG CONTROLS */

function updateRecommendedButton() {

    const playing = isRecommended && !audio.paused;

    recommendedPlay.innerHTML = playing
        ? '<i class="fa-solid fa-pause"></i>'
        : '<i class="fa-solid fa-play"></i>';

    recommendedPlay.setAttribute(
        "aria-label",
        playing
            ? "Pause recommended song"
            : "Play recommended song"
    );

}

recommendedPlay.addEventListener("click", function () {

    if (isRecommended) {

        if (audio.paused) {
            playSong();
        } else {
            audio.pause();
        }

        return;

    }

    audio.pause();

    isRecommended = true;

    audio.src = recommendedSong.src;

    title.textContent = recommendedSong.title;
    artist.textContent = recommendedSong.artist;

    progress.value = 0;

    tracklist.querySelectorAll(".jb-track")
        .forEach(function (button) {
            button.classList.remove("active");
        });

    playSong();

});

audio.addEventListener("playing", updateRecommendedButton);
audio.addEventListener("pause", updateRecommendedButton);
audio.addEventListener("ended", updateRecommendedButton);
audio.addEventListener("error", updateRecommendedButton);

    /* PLAY / PAUSE */

    play.addEventListener("click", function () {

        if (audio.paused) {
            playSong();
        } else {
            audio.pause();
        }

    });

    audio.addEventListener("playing", function () {

        box.classList.add("is-playing");
        toggle.classList.add("is-playing");

        play.innerHTML =
            '<i class="fa-solid fa-pause"></i>';

        status.textContent = "● PLAYING";

    });

    audio.addEventListener("pause", function () {

        box.classList.remove("is-playing");
        toggle.classList.remove("is-playing");

        play.innerHTML =
            '<i class="fa-solid fa-play"></i>';

        status.textContent = "○ PAUSED";

    });

    audio.addEventListener("error", function () {

        box.classList.remove("is-playing");
        toggle.classList.remove("is-playing");

        play.innerHTML =
            '<i class="fa-solid fa-play"></i>';

        status.textContent = "AUDIO ERROR";

    });

    /* NEXT / PREVIOUS */

    function nextSong() {

        loadSong((current + 1) % songs.length);

        playSong();

    }

    document.getElementById("jbNext")
        .addEventListener("click", nextSong);

    document.getElementById("jbPrevious")
        .addEventListener("click", function () {

            loadSong(
                (current - 1 + songs.length)
                % songs.length
            );

            playSong();

        });

    audio.addEventListener("ended", nextSong);

    /* SONG PROGRESS */

    audio.addEventListener("timeupdate", function () {

        if (audio.duration) {

            progress.value =
                audio.currentTime / audio.duration * 100;

        }

    });

    progress.addEventListener("input", function () {

        if (audio.duration) {

            audio.currentTime =
                progress.value / 100 * audio.duration;

        }

    });

    loadSong(0);

});

/* =========================================
   DIGITAL CLOCK - AJAX COMPATIBLE
========================================= */

function updateClock() {

    const clock = document.getElementById("digitalClock");
    const clockDate = document.getElementById("clockDate");

    if (!clock || !clockDate) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-MY", {
        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    clockDate.textContent = now.toLocaleDateString("en-MY", {
        timeZone: "Asia/Kuala_Lumpur",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

document.addEventListener("DOMContentLoaded", function () {

    updateClock();

    setInterval(updateClock, 1000);

});

document.addEventListener("page:loaded", updateClock);


/* =========================================
   WELCOME NOTIFICATION - AJAX COMPATIBLE
========================================= */

let welcomeShown = false;

function initWelcome() {

    const toast = document.getElementById("welcomeToast");

    if (!toast || welcomeShown) return;

    welcomeShown = true;

    setTimeout(function () {

        toast.classList.add("show");

    }, 1000);

    setTimeout(function () {

        toast.classList.remove("show");

    }, 6500);

}

function closeWelcome() {

    const toast = document.getElementById("welcomeToast");

    if (toast) {

        toast.classList.remove("show");

    }

}

document.addEventListener("DOMContentLoaded", initWelcome);
document.addEventListener("page:loaded", initWelcome);

/* =========================================
   EXPERIENCE ACCORDION - AJAX COMPATIBLE
========================================= */

/* =========================================
   EXPERIENCE ACCORDION - HOVER & AJAX
========================================= */

/* =========================================
   EXPERIENCE — FIXED CHAPTER DIRECTORY
========================================= */

function initExperienceAccordion() {

    const items = Array.from(
        document.querySelectorAll(".cj-item")
    );

    if (!items.length) return;

    if (items[0].dataset.initialized === "true") return;

    /* CREATE CONTENT AREA BELOW CHAPTER 04 */

    const preview = document.createElement("div");

    preview.className = "cj-preview";

   const layout = document.createElement("div");
layout.className = "cj-split-layout";

const directory = document.createElement("div");
directory.className = "cj-directory";

items[0].before(layout);

layout.appendChild(directory);
layout.appendChild(preview);

items.forEach(function (item) {
    directory.appendChild(item);
});

    const panels = items.map(function (item) {

        const panel = item.querySelector(".cj-panel");

        item.dataset.initialized = "true";

        return panel;

    });

    /* DISPLAY SELECTED CHAPTER */

    function showChapter(index) {

        items.forEach(function (item, i) {

            item.open = i === index;

        });

        if (preview.firstElementChild === panels[index]) return;

        preview.replaceChildren(panels[index]);

    }

    /* HOVER AND CLICK */

    items.forEach(function (item, index) {

        const summary = item.querySelector(".cj-summary");

        summary.addEventListener("pointerenter", function (event) {

            if (event.pointerType === "mouse") {

                showChapter(index);

            }

        });

        summary.addEventListener("click", function (event) {

            event.preventDefault();

            showChapter(index);

        });

    });

    /* DEFAULT CHAPTER */

    showChapter(0);

}

document.addEventListener(
    "DOMContentLoaded", initExperienceAccordion
);

document.addEventListener(
    "page:loaded", initExperienceAccordion
);

/* =========================================
   GALLERY - AJAX COMPATIBLE
========================================= */

function initGallery() {

    const gallery = document.querySelector(".mg-moving-gallery");

    if (!gallery || gallery.dataset.initialized === "true") return;

    const tracks = document.querySelectorAll(".mg-track");

    const photos = Array.from(
        document.querySelectorAll(".mg-group .mg-photo")
    );

    const lightbox = document.getElementById("mg-lightbox");
    const fullImage = document.getElementById("mg-full-image");
    const caption = document.getElementById("mg-caption");
    const counter = document.getElementById("mg-counter");
    const toggleButton = document.getElementById("mg-toggle");
    const statusText = document.getElementById("mg-status-text");

    if (!lightbox || !photos.length) return;

    gallery.dataset.initialized = "true";

    let currentIndex = 0;

    let paused = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ASSIGN PHOTO INDEX */

    photos.forEach(function (photo, index) {

        photo.dataset.index = index;

    });


    /* DUPLICATE PHOTOS FOR INFINITE MOVEMENT */

    tracks.forEach(function (track) {

        const originalGroup = track.querySelector(".mg-group");

        const duplicateGroup = originalGroup.cloneNode(true);

        duplicateGroup.setAttribute("aria-hidden", "true");

        duplicateGroup.querySelectorAll("button").forEach(
            function (button) {

                button.tabIndex = -1;

            }
        );

        track.appendChild(duplicateGroup);

    });


    /* DISPLAY SELECTED PHOTO */

    function showPhoto(index) {

        currentIndex =
            (index + photos.length) % photos.length;

        const selectedPhoto = photos[currentIndex];

        const image = selectedPhoto.querySelector("img");

        fullImage.src = image.src;
        fullImage.alt = image.alt;

        caption.textContent =
            selectedPhoto.querySelector("span").textContent;

        counter.textContent =
            (currentIndex + 1) + " / " + photos.length;

    }


    /* OPEN LIGHTBOX */

    gallery.addEventListener("click", function (event) {

        const selected = event.target.closest(".mg-photo");

        if (!selected) return;

        showPhoto(Number(selected.dataset.index));

        lightbox.showModal();

        gallery.classList.add("mg-viewing");

    });


    /* CLOSE LIGHTBOX */

    lightbox.querySelector(".mg-close")
        .addEventListener("click", function () {

            lightbox.close();

        });


    lightbox.addEventListener("close", function () {

        gallery.classList.remove("mg-viewing");

    });


    /* PREVIOUS IMAGE */

    lightbox.querySelector(".mg-prev")
        .addEventListener("click", function () {

            showPhoto(currentIndex - 1);

        });


    /* NEXT IMAGE */

    lightbox.querySelector(".mg-next")
        .addEventListener("click", function () {

            showPhoto(currentIndex + 1);

        });


    /* CLOSE WHEN CLICKING OUTSIDE */

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });


    /* KEYBOARD CONTROLS */

    lightbox.addEventListener("keydown", function (event) {

        if (!lightbox.open) return;

        if (event.key === "ArrowRight") {

            showPhoto(currentIndex + 1);

        }

        if (event.key === "ArrowLeft") {

            showPhoto(currentIndex - 1);

        }

    });


    /* PAUSE AND PLAY GALLERY */

    function updateMotion() {

        gallery.classList.toggle("mg-paused", paused);

        toggleButton.setAttribute(
            "aria-pressed", String(paused)
        );

        if (paused) {

            toggleButton.textContent = "▶ Play Gallery";

            statusText.textContent = "GALLERY PAUSED";

        } else {

            toggleButton.textContent = "❚❚ Pause Gallery";

            statusText.textContent = "GALLERY IN MOTION";

        }

    }


    toggleButton.addEventListener("click", function () {

        paused = !paused;

        updateMotion();

    });

    updateMotion();

}


/* INITIALIZE GALLERY */

document.addEventListener(
    "DOMContentLoaded", initGallery
);

document.addEventListener(
    "page:loaded", initGallery
);

/* =========================================
   REFLECTION — INTERACTIVE SKILL TABS
========================================= */

const reflectionSkills = [

    {
        title: "Technical Skills",
        description: "Improving my understanding of HTML, CSS and JavaScript through practical experience."
    },

    {
        title: "Creative Thinking",
        description: "Turning simple ideas into meaningful designs that reflect my personality."
    },

    {
        title: "Problem Solving",
        description: "Learning how to identify coding errors and find solutions without giving up."
    },

    {
        title: "Time Management",
        description: "Learning to balance creativity, deadlines and other responsibilities."
    },

    {
        title: "Patience",
        description: "Understanding that not everything works perfectly on the first try."
    },

    {
        title: "Independent Learning",
        description: "Exploring new techniques, reading resources and learning through practice."
    }

];

document.addEventListener("pointerover", function (event) {

    const button = event.target.closest(
        ".ref-skill-card[data-skill]"
    );

    if (!button) return;

    const wrapper = button.closest(".ref-skills-wrapper");
    if (!wrapper) return;

    const index = Number(button.dataset.skill);
    const skill = reflectionSkills[index];

    if (!skill) return;

    wrapper.querySelectorAll(".ref-skill-card")
        .forEach(function (card) {
            card.classList.remove("active");
            card.setAttribute("aria-pressed", "false");
        });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    wrapper.querySelector("#refSkillNumber").textContent =
        `LESSON ${String(index + 1).padStart(2, "0")} / 06`;

    wrapper.querySelector("#refSkillTitle").textContent =
        skill.title;

    wrapper.querySelector("#refSkillDescription").textContent =
        skill.description;

});

/* =========================================
   AUTOMATIC PREVIOUS & NEXT PAGE NAVIGATION
========================================= */

function initChapterNavigation() {

    const chapters = [
        { file: "portfolio.html", name: "Home" },
        { file: "biodata.html", name: "Biodata" },
        { file: "family.html", name: "Family" },
        { file: "education.html", name: "Education" },
        { file: "experience.html", name: "Experience" },
        { file: "gallery.html", name: "Gallery" },
        { file: "reflection.html", name: "Reflection" }
    ];

    const currentFile =
        window.location.pathname.split("/").pop()
        || "portfolio.html";

    const currentIndex = chapters.findIndex(
        chapter => chapter.file === currentFile
    );

    const footer = document.querySelector(
        ".website-wrapper .compact-footer"
    );

    if (!footer || currentIndex === -1) return;

    /* PREVENT DUPLICATE NAVIGATION */

    document.querySelectorAll(".chapter-navigation")
        .forEach(element => element.remove());

    const previous = chapters[currentIndex - 1];

    const next = chapters[
        (currentIndex + 1) % chapters.length
    ];

    const isLast = currentIndex === chapters.length - 1;

    const navigation = document.createElement("nav");

    navigation.className = "chapter-navigation";

    navigation.setAttribute(
        "aria-label",
        "Chapter navigation"
    );

    navigation.innerHTML = `

        <div class="chapter-previous">

            ${previous ? `

                <a href="${previous.file}"
                   class="chapter-link">

                    <span class="chapter-arrow">
                        <i class="fa-solid fa-arrow-left"></i>
                    </span>

                    <div class="chapter-text">
                        <small>PREVIOUS PAGE</small>
                        <strong>${previous.name}</strong>
                    </div>

                </a>

            ` : ""}

        </div>

        <div class="chapter-progress">

            <span>
                ${String(currentIndex + 1).padStart(2, "0")}
                / 07
            </span>

            <div class="chapter-dots">

                ${chapters.map((chapter, index) => `

                    <span class="${
                        index === currentIndex ? "active" : ""
                    }"></span>

                `).join("")}

            </div>

        </div>

        <div class="chapter-next">

            <a href="${next.file}"
               class="chapter-link">

                <div class="chapter-text">
                    <small>
                        ${isLast ? "BACK TO" : "NEXT PAGE"}
                    </small>
                    <strong>${next.name}</strong>
                </div>

                <span class="chapter-arrow">
                    <i class="fa-solid fa-arrow-right"></i>
                </span>

            </a>

        </div>

    `;

    footer.before(navigation);

/* MOVE BACK TO TOP INTO CHAPTER NAVIGATION */

const backToTop = footer.querySelector(".cf-back-top");

const chapterProgress = navigation.querySelector(
    ".chapter-progress"
);

if (backToTop && chapterProgress) {

    chapterProgress.appendChild(backToTop);

}

}

/* INITIAL PAGE LOAD */

document.addEventListener(
    "DOMContentLoaded",
    initChapterNavigation
);

/* AJAX PAGE LOAD */

document.addEventListener(
    "page:loaded",
    initChapterNavigation
);