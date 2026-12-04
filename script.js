document.addEventListener("DOMContentLoaded", () => {

    const config = window.SITE_CONFIG || {};
    const $ = (id) => document.getElementById(id);
    const setText = (id, text) => { const el = $(id); if (el) el.textContent = text || ""; };

    // ============================================================
    //  RENDER CONTENT FROM config.js
    // ============================================================

    // Hand-placed scrapbook layouts, applied to photos in order (they repeat if you add more).
    const PHOTO_LAYOUTS = [
        { frame: "w-64 h-72 md:w-80 md:h-96 rotate-3 z-10 self-start md:ml-10", tape: "w-20 h-6 -top-3 left-1/2 -translate-x-1/2 -rotate-2" },
        { frame: "w-72 h-80 md:w-96 md:h-[450px] -rotate-3 z-20 shadow-xl border-b-[12px] border-gray-900", tape: "w-24 h-8 -top-4 left-1/2 -translate-x-1/2 rotate-1" },
        { frame: "w-60 h-64 md:w-72 md:h-80 rotate-6 z-10 self-start md:ml-20 mt-10", tape: "w-16 h-5 -top-2 left-1/2 -translate-x-1/2 -rotate-3" },
        { frame: "w-64 h-80 md:w-80 md:h-96 -rotate-[4deg] z-20 self-end md:mr-10", tape: "w-20 h-6 -top-3 left-1/2 -translate-x-1/2 rotate-2" },
        { frame: "w-72 h-72 md:w-80 md:h-80 rotate-2 z-10 self-center border-b-8 border-gray-900 mt-10", tape: "w-24 h-6 -top-3 left-1/4 -rotate-1" },
        { frame: "w-56 h-64 md:w-64 md:h-72 -rotate-6 z-30 self-start md:ml-16 mt-10", tape: "w-16 h-5 -top-2 left-1/2 -translate-x-1/2 rotate-[4deg]" },
        { frame: "w-64 h-[350px] md:w-80 md:h-[400px] rotate-6 z-20 self-end md:mr-12 mt-10 shadow-lg", tape: "w-24 h-6 -top-3 left-1/2 -translate-x-1/2 -rotate-2" },
        { frame: "w-72 h-80 md:w-96 md:h-[450px] -rotate-2 z-10 self-start md:ml-8 mt-10 border-b-[10px] border-red-900", tape: "w-20 h-6 -bottom-3 left-1/2 -translate-x-1/2 rotate-2" },
        { frame: "w-80 h-96 md:w-[500px] md:h-[600px] rotate-2 z-30 self-center mt-12 shadow-2xl", tape: "w-32 h-8 -top-4 left-1/2 -translate-x-1/2 -rotate-1" },
        { frame: "w-60 h-72 md:w-72 md:h-80 -rotate-6 z-20 self-end md:mr-20 mt-10", tape: "w-16 h-5 -top-2 left-1/2 -translate-x-1/2 rotate-3" },
        { frame: "w-64 h-80 md:w-80 md:h-[400px] rotate-[4deg] z-10 self-start md:ml-12 mt-[-20px]", tape: "w-20 h-6 -top-3 left-1/4 rotate-1" },
        { frame: "w-72 h-72 md:w-[400px] md:h-[400px] -rotate-2 z-30 self-center mt-12 border-b-8 border-gray-900", tape: "w-24 h-8 -top-4 left-1/2 -translate-x-1/2 rotate-2" },
        { frame: "w-56 h-64 md:w-64 md:h-72 rotate-6 z-20 self-start md:ml-20 mt-10", tape: "w-16 h-5 -top-2 left-1/2 -translate-x-1/2 -rotate-[4deg]" },
        { frame: "w-80 h-96 md:w-96 md:h-[500px] -rotate-[4deg] z-30 self-end md:mr-10 mt-[-50px] shadow-2xl border-b-[14px] border-black", tape: "w-24 h-6 -top-3 left-1/2 -translate-x-1/2 rotate-1" }
    ];

    // An <img> that turns into a "your photo here" placeholder if the file is missing.
    function makeImage(src, alt, extraClass) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = alt || "";
        if (extraClass) img.className = extraClass;
        img.addEventListener("error", () => {
            const ph = document.createElement("div");
            ph.className = "photo-placeholder";
            const label = document.createElement("span");
            label.textContent = "Your photo here";
            const path = document.createElement("small");
            path.textContent = src;
            ph.append(label, path);
            img.replaceWith(ph);
        }, { once: true });
        return img;
    }

    function fillImageSlot(slotId, src, alt) {
        const slot = $(slotId);
        if (!slot) return;
        slot.innerHTML = "";
        slot.appendChild(makeImage(src, alt, "w-full h-full object-cover"));
    }

    function buildCollage(items) {
        const collage = $("collage");
        let photoIndex = 0;
        let noteIndex = 0;

        (items || []).forEach((item) => {
            if (item.photo) {
                const layout = PHOTO_LAYOUTS[photoIndex % PHOTO_LAYOUTS.length];
                photoIndex++;
                const frame = document.createElement("div");
                frame.className = "polaroid " + layout.frame;
                const tape = document.createElement("div");
                tape.className = "tape " + layout.tape;
                frame.append(tape, makeImage(item.photo, item.alt));
                collage.appendChild(frame);
            } else if (item.note) {
                const alignRight = item.align ? item.align === "right" : noteIndex % 2 === 0;
                noteIndex++;
                if (item.style === "quote") {
                    const row = document.createElement("div");
                    row.className = "w-full flex items-center px-4 md:px-16 z-30 mt-[-20px] " + (alignRight ? "justify-end" : "justify-start");
                    const card = document.createElement("div");
                    card.className = "paper-cutout px-6 py-3 rounded-sm shadow-md " + (alignRight ? "rotate-2" : "-rotate-3");
                    const p = document.createElement("p");
                    p.className = "serif-cutout text-md md:text-xl tracking-wide font-semibold text-gray-900";
                    p.textContent = item.note;
                    card.appendChild(p);
                    row.appendChild(card);
                    collage.appendChild(row);
                } else {
                    const card = document.createElement("div");
                    card.className = "paper-cutout p-3 md:p-4 z-30 mt-[-20px] " +
                        (alignRight ? "-rotate-6 self-end mr-4 md:mr-20" : "rotate-[4deg] self-start ml-4 md:ml-20");
                    const h = document.createElement("h2");
                    h.className = "handwriting text-3xl md:text-5xl m-0 " + (noteIndex % 2 ? "text-red-800" : "text-gray-800");
                    h.textContent = item.note;
                    card.appendChild(h);
                    collage.appendChild(card);
                }
            }
        });
    }

    function renderContent() {
        document.title = config.pageTitle || document.title;

        const intro = config.intro || {};
        setText("intro-chapter", intro.chapter);
        setText("intro-heading", intro.heading);
        setText("intro-body", intro.body);
        setText("unlock-btn", intro.button || "Continue");

        buildCollage(config.collage);

        const special = config.specialMoment;
        if (special) {
            fillImageSlot("special-image", special.image, special.alt);
            setText("special-caption", special.caption);
            setText("special-date", special.date);
        } else {
            $("special-moment").remove();
        }

        const letter = config.letter || {};
        setText("letter-greeting", letter.greeting);
        const letterBody = $("letter-body");
        (letter.paragraphs || []).forEach((text) => {
            const p = document.createElement("p");
            p.textContent = text;
            letterBody.appendChild(p);
        });
        setText("letter-signoff", letter.signoff);
        setText("letter-signature", letter.signature);

        const gifts = config.gifts || {};
        setText("gifts-heading", gifts.heading);
        const mirror = gifts.mirror || {};
        setText("mirror-prompt", mirror.prompt);
        setText("mirror-button", mirror.button);
        if (gifts.flowers) {
            fillImageSlot("flowers-image", gifts.flowers.image, gifts.flowers.caption);
            setText("flowers-caption", gifts.flowers.caption);
        } else {
            $("flowers-gift").remove();
        }
        const reasonsCfg = gifts.reasons || {};
        setText("reasons-title", reasonsCfg.title);
        setText("reason-text", reasonsCfg.prompt);

        const finale = config.finale || {};
        setText("finale-prompt", finale.prompt);
        setText("finale-hold-label", finale.holdLabel);
        setText("counter-label", finale.counterLabel);
        setText("finale-heading", finale.heading);
        setText("finale-message", finale.message);
    }

    renderContent();

    // ============================================================
    //  INTERACTIONS
    // ============================================================

    const unlockBtn = $('unlock-btn');
    const body = $('main-body');
    const voidSection = $('void-section');
    const aestheticWorld = $('aesthetic-world');
    const magicOverlay = $('magic-overlay');
    const sunflowers = document.querySelectorAll('.sunflower-bloom');
    const heartsContainer = $('hearts-container');
    const mirrorGift = $('mirror-gift');
    const reasonsGift = $('reasons-gift');

    // --- AUDIO ---
    let bgMusic = null;
    if (config.music) {
        bgMusic = new Audio(config.music);
        bgMusic.loop = true;
        bgMusic.volume = 0.8;
        bgMusic.load();
    }

    function startMusic() {
        if (!bgMusic) return;
        const playPromise = bgMusic.play();
        if (playPromise === undefined) return;
        playPromise.catch((error) => {
            // Only ask for a tap when the browser blocked autoplay (not when the file is missing).
            if (error.name !== "NotAllowedError") return;
            const prompt = document.createElement('div');
            prompt.innerHTML = "<p class='text-sm uppercase tracking-widest text-red-800 font-bold'>🎵 Tap anywhere to start music</p>";
            prompt.className = "fixed inset-0 z-[100] flex items-center justify-center bg-white/50 backdrop-blur-sm cursor-pointer";
            document.body.appendChild(prompt);
            prompt.addEventListener('click', () => {
                bgMusic.play().catch(() => {});
                prompt.remove();
            });
        });
    }

    // --- 1. TRANSITION FROM BLANK TO AESTHETIC ---
    function triggerUnlock() {
        if (unlockBtn.classList.contains('locked')) return;
        unlockBtn.classList.add('locked');

        startMusic();

        unlockBtn.innerText = "Hold on...";
        unlockBtn.classList.add('opacity-0', 'pointer-events-none');
        magicOverlay.classList.add('animate-flash');

        setTimeout(() => {
            sunflowers.forEach(f => f.classList.add('animate-bloom'));
        }, 200);

        setTimeout(() => {
            voidSection.classList.add('hidden');
            body.classList.add('theme-aesthetic');
            aestheticWorld.classList.remove('hidden');
            heartsContainer.classList.remove('hidden');

            startHeartRain();

            setTimeout(() => {
                aestheticWorld.classList.remove('opacity-0');
                window.scrollTo({ top: 150, behavior: 'smooth' });
            }, 100);

        }, 1400);

        setTimeout(() => { magicOverlay.remove(); }, 6000);
    }

    unlockBtn.addEventListener('click', triggerUnlock);
    unlockBtn.addEventListener('touchstart', triggerUnlock, { passive: true });

    // --- 2. FALLING HEARTS ---
    function startHeartRain() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart-particle');
            heart.innerHTML = '❤';

            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 1.5 + 0.5) + 'rem';
            const duration = Math.random() * 5 + 8;
            heart.style.animationDuration = duration + 's';

            heartsContainer.appendChild(heart);
            setTimeout(() => { heart.remove(); }, duration * 1000);
        }, 400);
    }

    // --- 3. CAMERA (MAGIC MIRROR) ---
    let cameraActive = false;
    mirrorGift.addEventListener('click', async () => {
        if (cameraActive) return;
        const mirrorText = $('mirror-text');
        const video = $('camera-stream');

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
            video.srcObject = stream;

            mirrorText.classList.add('hidden');
            video.classList.remove('hidden');
            mirrorGift.classList.remove('bg-[#fdfbf7]', 'cursor-pointer');
            mirrorGift.classList.add('p-2');
            cameraActive = true;
        } catch (err) {
            mirrorText.innerHTML = "";
            const p = document.createElement('p');
            p.className = "handwriting text-3xl text-red-800";
            p.textContent = (config.gifts && config.gifts.mirror && config.gifts.mirror.cameraBlocked) || "Your camera is blocked.";
            mirrorText.appendChild(p);
        }
    });

    // --- 4. REASONS JAR ---
    const reasons = (config.gifts && config.gifts.reasons && config.gifts.reasons.list) || [];
    reasonsGift.addEventListener('click', () => {
        if (!reasons.length) return;
        const textEl = $('reason-text');
        textEl.style.opacity = 0;
        setTimeout(() => {
            const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
            textEl.innerText = `"${randomReason}"`;
            textEl.style.opacity = 1;
        }, 300);
    });

    // --- 5. COUNT-UP TIMER ---
    const startDate = new Date((config.finale && config.finale.startDate) || Date.now()).getTime();

    function updateTimer() {
        const difference = Date.now() - startDate;
        if (isNaN(difference) || difference < 0) return;

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        const years = Math.floor(days / 365);
        const months = Math.floor((days % 365) / 30);
        const remainingDays = Math.floor((days % 365) % 30);

        $("t-years").innerText = years;
        $("t-months").innerText = months;
        $("t-days").innerText = remainingDays;
        $("t-hours").innerText = hours;
        $("t-minutes").innerText = minutes;
        $("t-seconds").innerText = seconds;
    }

    updateTimer();
    setInterval(updateTimer, 1000);

    // --- 6. PRESS AND HOLD (UNLOCKS TIMER & FINAL MESSAGE) ---
    const fingerprintBtn = $('fingerprint-btn');
    const progressRing = $('progress-ring');
    const unlockedFuture = $('unlocked-future');
    const fingerprintContainer = $('fingerprint-container');

    let holdTimer;
    let isHolding = false;

    function startHold(e) {
        if (e.type === 'touchstart') e.preventDefault(); // Prevents selection/magnifier on mobile
        if (isHolding) return;
        isHolding = true;

        fingerprintBtn.classList.replace('text-gray-400', 'text-red-700');
        fingerprintBtn.classList.add('scale-110');

        progressRing.style.transitionDuration = '3000ms';
        progressRing.classList.remove('opacity-0');
        progressRing.style.transform = 'rotate(270deg)';

        holdTimer = setTimeout(unlockFinale, 3000);
    }

    function cancelHold() {
        if (!isHolding) return;
        isHolding = false;
        clearTimeout(holdTimer);

        fingerprintBtn.classList.replace('text-red-700', 'text-gray-400');
        fingerprintBtn.classList.remove('scale-110');

        progressRing.style.transitionDuration = '200ms';
        progressRing.style.transform = 'rotate(-90deg)';
        progressRing.classList.add('opacity-0');
    }

    function unlockFinale() {
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);

        fingerprintContainer.classList.add('hidden');
        unlockedFuture.classList.remove('hidden');
        unlockedFuture.classList.add('flex');

        setTimeout(() => {
            unlockedFuture.classList.remove('opacity-0');
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }, 100);
    }

    fingerprintBtn.addEventListener('mousedown', startHold);
    fingerprintBtn.addEventListener('touchstart', startHold, { passive: false });

    window.addEventListener('mouseup', cancelHold);
    window.addEventListener('touchend', cancelHold);
});
