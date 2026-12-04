# Love Letter Template 💌

A single-page, scrapbook-style love letter website. No build step and no dependencies: just HTML, CSS and JavaScript.

**What it does**

1. **Opening screen.** A blank black page with a short message and a button.
2. **Reveal.** A flash of light and blooming sunflowers, music starts, and hearts begin to fall.
3. **Scrapbook collage.** Polaroid-style photos with tape, plus handwritten notes and quotes.
4. **Special moment card.** For example, a star map of a night that matters to you both.
5. **Handwritten letter** on lined paper.
6. **Little gifts:**
   - a "magic mirror" that opens the front camera
   - a flowers card
   - a jar of reasons that shows a random one on each tap
7. **Press-and-hold finale.** Holding a fingerprint button unlocks a live "time together" counter and a closing message.

## Make it yours

Everything personal lives in **`config.js`**. Open it and edit:

| Section | What to change |
| --- | --- |
| `pageTitle` | Browser tab title |
| `music` | Path to an mp3 (or `null` for no music) |
| `intro` | Text on the opening black screen |
| `collage` | Your photos and notes, in order |
| `specialMoment` | The image, caption and date for the special card (or `null` to hide it) |
| `letter` | Greeting, paragraphs, sign-off and your name |
| `gifts` | Mirror text, flowers image and caption, and your list of reasons |
| `finale` | The hold prompt, the counter start date and the closing message |

### Adding photos

Put your images in `assets/photos/` and list them in `config.collage`:

```js
collage: [
    { photo: "assets/photos/beach.jpg", alt: "Us at the beach" },
    { note: "My favourite person ⤵", style: "handwritten" },
    { photo: "assets/photos/dinner.jpg", alt: "First dinner" },
    { note: "\"You're my whole world.\"", style: "quote" },
    // ...
]
```

Photos are placed in a hand-arranged scrapbook layout automatically, and the layout repeats if you add more than 14. A missing image shows a striped "Your photo here" placeholder, so you can preview the site before adding anything.

Tip: square or portrait photos look best. Keep each under about 1 MB so the page loads quickly on phones.

### Adding music

Drop an mp3 into `assets/` (for example `assets/song.mp3`) and set `music: "assets/song.mp3"`. The music starts when the opening button is pressed. If the browser blocks autoplay, a "tap to start music" prompt appears.

## Preview locally

Open `index.html` in a browser. The camera gift only works over `https://` or `http://localhost`, so to test it, run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish it for free with GitHub Pages

1. Click **Use this template**, or fork this repo.
2. Edit `config.js` and add your photos and song.
3. Go to **Settings → Pages**, set the source to the `main` branch and the `/ (root)` folder, then save.
4. Share the link: `https://<your-username>.github.io/<repo-name>/`

> ⚠️ A public repo means your photos and letter are public too. Make the repo private if you want them private. Private repos need a paid GitHub plan to use Pages, or you can deploy to Netlify or Vercel instead.

## Credits

Built with [Tailwind CSS](https://tailwindcss.com) (via CDN) and the Google Fonts Caveat, Playfair Display and Special Elite.
