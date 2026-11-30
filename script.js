/* ======================================
   NETHRA — INTERACTIVE EXPERIENCE
====================================== */

/* 0. INITIAL PAGE ENTRANCE */
window.addEventListener("DOMContentLoaded", () => {
    requestAnimationFrame(() => document.body.classList.add("page-ready"));
});

/* 1. CUSTOM CURSOR */
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

const finePointer = window.matchMedia("(pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (finePointer && dot && ring) {
    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    });

    function animateCursor() {
        ringX += (mouseX - ringX) * 0.13;
        ringY += (mouseY - ringY) * 0.13;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll("button, a").forEach((element) => {
        element.addEventListener("mouseenter", () => ring.classList.add("active"));
        element.addEventListener("mouseleave", () => ring.classList.remove("active"));
    });
}

/* 2. CARD ELEMENTS */
const deck = document.getElementById("cardDeck");
const cards = [...document.querySelectorAll(".deck-card")];
const controls = document.getElementById("deckControls");
const counter = document.getElementById("cardCounter");
const previousButton = document.getElementById("previousCard");
const nextButton = document.getElementById("nextCard");
const closeButton = document.getElementById("closeDeck");
let activeIndex = -1;

/* 3. 3D CARD TILT AND SPOTLIGHT */
if (finePointer && !reduceMotion) {
    cards.forEach((card) => {
        const cover = card.querySelector(".card-cover");
        if (!cover) return;

        cover.addEventListener("mousemove", (e) => {
            if (card.classList.contains("active")) return;
            const rect = cover.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 7;
            const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 7;
            cover.style.setProperty("--mx", `${x}px`);
            cover.style.setProperty("--my", `${y}px`);
            cover.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        cover.addEventListener("mouseleave", () => {
            cover.style.transform = "none";
            cover.style.setProperty("--mx", "50%");
            cover.style.setProperty("--my", "50%");
        });
    });
}

/* 4. GRAPHIC BURST */
function createBurst(card) {
    if (reduceMotion || !card) return;
    const symbols = ["✳", "✦", "✧", "★", "＋", "✴"];
    const colors = ["#F04438", "#4267F5", "#C6A45D", "#ADB5C4"];

    for (let i = 0; i < symbols.length; i++) {
        const spark = document.createElement("span");
        spark.className = "card-spark";
        spark.textContent = symbols[i];
        const angle = (Math.PI * 2 * i) / symbols.length;
        spark.style.setProperty("--dx", `${Math.cos(angle) * 75}px`);
        spark.style.setProperty("--dy", `${Math.sin(angle) * 75}px`);
        spark.style.color = colors[i % colors.length];
        card.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove(), { once: true });
    }
}

/* 5. OPEN CARD */
function openCard(index, direction = "next") {
    if (!cards.length || !deck || !controls || !counter) return;
    activeIndex = (index + cards.length) % cards.length;

    cards.forEach((card, i) => {
        const selected = i === activeIndex;
        card.classList.toggle("active", selected);
        const cover = card.querySelector(".card-cover");
        if (cover) {
            cover.setAttribute("aria-expanded", String(selected));
            cover.style.transform = "none";
        }
    });

    deck.classList.remove("sweep-next", "sweep-prev");
    deck.classList.add("has-active");
    controls.classList.add("opened");
    counter.textContent = `CARD ${activeIndex + 1} / 03`;

    if (!reduceMotion) {
        void deck.offsetWidth;
        deck.classList.add(direction === "prev" ? "sweep-prev" : "sweep-next");
    }
    createBurst(cards[activeIndex]);
}

/* 6. CLOSE DECK */
function closeDeck() {
    activeIndex = -1;
    cards.forEach((card) => {
        card.classList.remove("active");
        const cover = card.querySelector(".card-cover");
        if (cover) cover.setAttribute("aria-expanded", "false");
        card.querySelectorAll(".card-spark").forEach((spark) => spark.remove());
    });

    if (deck) deck.classList.remove("has-active", "sweep-next", "sweep-prev");
    if (controls) controls.classList.remove("opened");
    if (counter) counter.textContent = "SELECT A CARD / 01 — 03";
}

/* 7. CLICK TO OPEN OR CLOSE */
cards.forEach((card, index) => {
    const button = card.querySelector(".card-cover");
    if (!button) return;
    button.addEventListener("click", () => {
        if (activeIndex === index) {
            closeDeck();
        } else {
            const direction = activeIndex !== -1 && index < activeIndex ? "prev" : "next";
            openCard(index, direction);
        }
    });
});

/* 8. NEXT / PREVIOUS / CLOSE CONTROLS */
if (nextButton) {
    nextButton.addEventListener("click", () => openCard(activeIndex === -1 ? 0 : activeIndex + 1, "next"));
}
if (previousButton) {
    previousButton.addEventListener("click", () => openCard(activeIndex === -1 ? cards.length - 1 : activeIndex - 1, "prev"));
}
if (closeButton) closeButton.addEventListener("click", closeDeck);

/* 9. MOBILE SWIPE */
if (deck) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchMoved = false;

    deck.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse") return;
        touchStartX = e.clientX;
        touchStartY = e.clientY;
        touchMoved = false;
    });

    deck.addEventListener("pointerup", (e) => {
        if (e.pointerType === "mouse") return;
        const diffX = e.clientX - touchStartX;
        const diffY = e.clientY - touchStartY;
        if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY)) {
            touchMoved = true;
            if (activeIndex === -1) openCard(diffX < 0 ? 0 : cards.length - 1);
            else if (diffX < 0) openCard(activeIndex + 1, "next");
            else openCard(activeIndex - 1, "prev");
        }
    });

    deck.addEventListener("click", (e) => {
        if (touchMoved) {
            e.preventDefault();
            e.stopPropagation();
            touchMoved = false;
        }
    }, true);
}

/* 10. KEYBOARD NAVIGATION */
document.addEventListener("keydown", (e) => {
    if (activeIndex === -1) return;
    if (e.key === "Escape") closeDeck();
    if (e.key === "ArrowRight") openCard(activeIndex + 1, "next");
    if (e.key === "ArrowLeft") openCard(activeIndex - 1, "prev");
});

/* 11. QUOTE: WORDS GENTLY SCATTER AWAY FROM THE POINTER */
const quote = document.getElementById("scatterQuote");
if (quote && finePointer && !reduceMotion) {
    const originalText = quote.textContent;
    quote.textContent = "";
    const pieces = originalText.match(/\S+|\s+/g) || [];
    const wordElements = [];

    pieces.forEach((piece) => {
        if (/^\s+$/.test(piece)) {
            quote.appendChild(document.createTextNode(piece));
        } else {
            const word = document.createElement("span");
            word.className = "scatter-word";
            word.textContent = piece;
            word.setAttribute("aria-hidden", "true");
            quote.appendChild(word);
            wordElements.push(word);
        }
    });

    let quoteFrame = null;
    quote.addEventListener("pointermove", (e) => {
        if (quoteFrame) cancelAnimationFrame(quoteFrame);
        const pointerX = e.clientX;
        const pointerY = e.clientY;

        quoteFrame = requestAnimationFrame(() => {
            wordElements.forEach((word) => {
                const rect = word.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                let dx = centerX - pointerX;
                let dy = centerY - pointerY;
                const distance = Math.hypot(dx, dy);
                const radius = 105;

                if (distance < radius) {
                    if (distance < 1) { dx = 1; dy = -1; }
                    const strength = (1 - distance / radius) * 22;
                    const length = Math.hypot(dx, dy) || 1;
                    const moveX = (dx / length) * strength;
                    const moveY = (dy / length) * strength;
                    const rotate = (dx / length) * 5;
                    word.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) rotate(${rotate}deg)`;
                    word.classList.add("is-scattered");
                } else {
                    word.style.transform = "translate3d(0,0,0) rotate(0deg)";
                    word.classList.remove("is-scattered");
                }
            });
        });
    });

    quote.addEventListener("pointerleave", () => {
        if (quoteFrame) cancelAnimationFrame(quoteFrame);
        wordElements.forEach((word) => {
            word.style.transform = "translate3d(0,0,0) rotate(0deg)";
            word.classList.remove("is-scattered");
        });
    });
}


/* 12. BUTTON- AND KEYBOARD-DRIVEN PROFILE CUBE (NEVER SCROLL-DRIVEN) */
(() => {
    const cube = document.getElementById('aboutCube');
    if (!cube) return;
    const prev = document.getElementById('cubePrev');
    const next = document.getElementById('cubeNext');
    const counter = document.getElementById('cubeFaceCounter');
    const backdrop = document.getElementById('cubeDetailBackdrop');
    const close = document.getElementById('cubeDetailClose');
    const title = document.getElementById('cubeDetailTitle');
    const kicker = document.getElementById('cubeDetailKicker');
    const content = document.getElementById('cubeDetailContent');
    const faces = [
        {key:'education',label:'EDUCATION',kicker:'01 / THE FOUNDATION',title:'Education & Current Role',html:'<p><strong>Full Stack Development Intern</strong><br>EdBytes</p><p><strong>B.E. Computer Science and Engineering</strong><br>Sri Shakthi College of Engineering and Technology, Coimbatore.</p><p><strong>Higher Secondary — 84%</strong><br>National Model Matric Higher Secondary School, Coimbatore.</p><p><strong>Secondary — 90.6%</strong><br>National Model Matric Higher Secondary School, Coimbatore.</p>'},
        {key:'skills',label:'SKILLS',kicker:'02 / THE TOOLKIT',title:'Things I work with & explore',html:'<p>A growing toolkit across design, development and problem-solving, with a current focus on deepening my knowledge in UI/UX design. I am interested in developing websites that feel personal, thoughtful and genuinely useful, and I am always open to learning new things and exploring unfamiliar technologies.</p><div><span class="detail-chip">HTML</span><span class="detail-chip">CSS</span><span class="detail-chip">JAVASCRIPT</span><span class="detail-chip">UI / UX</span><span class="detail-chip">FIGMA</span><span class="detail-chip">RESPONSIVE DESIGN</span><span class="detail-chip">JAVA</span><span class="detail-chip">SQL</span></div>'},
        {key:'interests',label:'INTERESTS',kicker:'03 / THE CURIOSITY',title:'Things I get lost in',html:'<p>Developing websites that feel personal and useful, visual storytelling, learning more about UI/UX workflows, typography, and thoughtful digital interfaces.</p><p>I am driven by curiosity, constantly experimenting with code and design, and always eager to learn new tools to build meaningful solutions.</p>'},
        {key:'projects',label:'PROJECTS',kicker:'04 / THE WORK',title:'Featured Project',html:'<p><strong>VoiceLink – Multilingual Communication Platform</strong><br><em>(Student Prototype)</em> A web-based communication platform designed to help people communicate across language barriers through bi-directional speech-to-text and text-to-speech translation. Includes emergency assistance features that operate even when offline and a dedicated set of fallback emergency texts for critical communication without an internet connection.</p><p>More personal and useful web experiments are always taking shape.</p>'}
    ];
    let index = 0;
    let opened = false;
    const angle = [35, -55, -145, -235];
    function render() {
        cube.style.transform = `translateZ(0) rotateX(-19deg) rotateY(${angle[index]}deg)`;
        if (counter) counter.innerHTML = `0${index+1} / 04 <i>${faces[index].label}</i>`;
    }
    function move(step) { if (opened) return; index = (index + step + faces.length) % faces.length; render(); }
    function openDetail(key) {
        const item = faces.find(face => face.key === key);
        if (!item || !backdrop) return;
        title.textContent = item.title; kicker.textContent = item.kicker; content.innerHTML = item.html;
        backdrop.classList.add('is-open'); backdrop.setAttribute('aria-hidden','false');
        document.body.classList.add('cube-modal-open'); opened = true;
        window.setTimeout(() => close && close.focus(), 80);
    }
    function closeDetail() {
        if (!backdrop || !opened) return;
        backdrop.classList.remove('is-open'); backdrop.setAttribute('aria-hidden','true');
        document.body.classList.remove('cube-modal-open'); opened = false;
        const active = cube.querySelector(`[data-face="${faces[index].key}"]`);
        if (active) active.focus();
    }
    prev?.addEventListener('click', () => move(-1));
    next?.addEventListener('click', () => move(1));
    cube.querySelectorAll('[data-face]').forEach(button => button.addEventListener('click', () => {
        const found = faces.findIndex(face => face.key === button.dataset.face);
        if (found >= 0) { index = found; render(); openDetail(button.dataset.face); }
    }));
    close?.addEventListener('click', closeDetail);
    backdrop?.addEventListener('click', event => { if (event.target === backdrop) closeDetail(); });
    document.addEventListener('keydown', event => {
        if (opened) { if (event.key === 'Escape') closeDetail(); return; }
        const section = document.getElementById('about');
        const activeTag = document.activeElement?.tagName;
        if (!section || ['INPUT','TEXTAREA','SELECT'].includes(activeTag)) return;
        const rect = section.getBoundingClientRect();
        const sectionIsVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (!sectionIsVisible) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    });
    render();
})();
