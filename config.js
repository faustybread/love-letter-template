// ============================================================
//  EDIT THIS FILE TO MAKE THE SITE YOURS
//  Everything personal (names, text, photos, dates, music)
//  lives here. You should not need to touch index.html or script.js.
// ============================================================

window.SITE_CONFIG = {
    // Browser tab title
    pageTitle: "For You",

    // Background music that starts when the first button is pressed.
    // Put an mp3 in assets/ and point to it, or set to null for no music.
    music: "assets/song.mp3",

    // --- 1. Opening screen (black, before the reveal) ---
    intro: {
        chapter: "Chapter 1: Before You",
        heading: "Everything was grey.",
        body: "Before you, my life looked exactly like this screen. Blank. Colorless. Quiet.",
        button: "And then, there was you."
    },

    // --- 2. Scrapbook collage ---
    // An ordered list of photos and notes. Add, remove or reorder freely.
    //   { photo: "path/to/image.jpg", alt: "description" }
    //   { note: "text", style: "handwritten" }   -> big handwritten label
    //   { note: "text", style: "quote" }         -> typed quote on a paper strip
    // Photos get a hand-placed scrapbook layout automatically.
    // Any photo that is missing shows a "your photo here" placeholder.
    collage: [
        { photo: "assets/photos/photo1.jpg", alt: "Us" },
        { note: "My favourite person ⤵", style: "handwritten" },
        { photo: "assets/photos/photo2.jpg", alt: "Us" },
        { photo: "assets/photos/photo3.jpg", alt: "Us" },
        { note: "\"You're my whole world.\"", style: "quote" },
        { photo: "assets/photos/photo4.jpg", alt: "Us" },
        { photo: "assets/photos/photo5.jpg", alt: "Us" },
        { photo: "assets/photos/photo6.jpg", alt: "Us" },
        { note: "Irreplaceable.", style: "handwritten" },
        { photo: "assets/photos/photo7.jpg", alt: "Us" },
        { photo: "assets/photos/photo8.jpg", alt: "Us" },
        { photo: "assets/photos/photo9.jpg", alt: "Us" },
        { note: "\"You're my everything.\"", style: "quote" },
        { photo: "assets/photos/photo10.jpg", alt: "Us" },
        { photo: "assets/photos/photo11.jpg", alt: "Us" },
        { photo: "assets/photos/photo12.jpg", alt: "Us" },
        { photo: "assets/photos/photo13.jpg", alt: "Us" },
        { photo: "assets/photos/photo14.jpg", alt: "Us" }
    ],

    // --- 3. Special moment card (e.g. a star map of a meaningful night) ---
    // Set to null to hide it.
    specialMoment: {
        image: "assets/photos/special.jpg",
        alt: "Star map",
        caption: "The sky on the night it all began.",
        date: "January 1, 2026"
    },

    // --- 4. The handwritten letter ---
    letter: {
        greeting: "My love,",
        paragraphs: [
            "Write the first paragraph of your letter here. Say what you have been meaning to say.",
            "Add as many paragraphs as you like. Each string in this list becomes its own paragraph.",
            "End with something from the heart."
        ],
        signoff: "Forever yours,",
        signature: "Your Name"
    },

    // --- 5. Little gifts ---
    gifts: {
        heading: "A Few Little Gifts For You...",

        // Opens the front camera so they see themselves.
        mirror: {
            prompt: "Open this letter to see the most beautiful person in the world.",
            button: "Tap to Open",
            cameraBlocked: "Your camera is blocked, but trust me, you are gorgeous."
        },

        // A picture card. Set to null to hide it.
        flowers: {
            image: "assets/photos/flowers.jpg",
            caption: "Flowers for you."
        },

        // Tap to pull a random reason.
        reasons: {
            title: "Why I love you",
            prompt: "Tap here to pick a reason from the jar.",
            list: [
                "Because your smile completely changes my day.",
                "The way you look at me makes me feel like the most special person in the world.",
                "Because you make me want to be a better person.",
                "Because you are my safe place.",
                "Because every time my phone lights up with your name, my heart jumps.",
                "Add your own reasons here!"
            ]
        }
    },

    // --- 6. Press-and-hold finale ---
    finale: {
        prompt: "If you are ready to step into our future...",
        holdLabel: "Press and hold",
        // Counter counts up from this date (YYYY-MM-DDTHH:MM:SS, local time)
        startDate: "2026-01-01T00:00:00",
        counterLabel: "Time since you made me the luckiest person alive",
        heading: "Thank you.",
        message: "I promise to always be there for you, to support you, and to love you unconditionally. Here's to many more years of love, laughter, and happiness together, starting from this moment."
    }
};
