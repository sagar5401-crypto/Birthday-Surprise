# 🐝 Birthday Bee — Premium Birthday Surprise Website

A luxury, royal, cinematic birthday surprise website with a beautiful honey bee theme.
Dark gold elegance. Emotional. Unforgettable.

---

## ✨ Features

- **Flying bee animations** — hero bee, parade bees, swarm effects
- **Bee cursor** — custom bee follows your mouse
- **Floating particles** — golden ambient particles throughout
- **Confetti burst** — colorful confetti on celebration
- **Fireworks** — canvas-based fireworks display
- **Background music** — Web Audio API ambient melody (no file needed)
- **Smooth scroll reveal** — sections animate in as you scroll
- **Typing animation** — cinematic title reveal
- **Parallax** — welcome section parallax on scroll
- **Interactive gallery** — lightbox with keyboard navigation
- **Gift box reveal** — click to open a magical message
- **Birthday timeline** — elegant animated story timeline
- **Hover sparkles** — interactive sparkle effects on cards
- **Loading screen** — premium loading experience
- **Mobile responsive** — beautiful on all screen sizes
- **Dark gold luxury theme** — sophisticated royal palette
- **Glassmorphism cards** — frosted glass UI elements

---

## 📁 Folder Structure

```
birthday-bee/
│
├── index.html          ← Main website (all sections)
├── style.css           ← All styles, animations, responsive design
├── script.js           ← All interactions, music, fireworks, confetti
│
├── assets/
│   ├── images/         ← Add your photos here (photo1.jpg, photo2.jpg…)
│   └── music.mp3       ← Optional: add a real music file here
│
└── README.md           ← This file
```

---

## ✏️ How to Edit Text

Open `script.js` and find the `CONFIG` object at the top:

```js
const CONFIG = {
  // 1. The special gift box message
  giftMessage: `Your custom message here.<br><br>More text.`,

  // 2. Rotating wishes (Section 3)
  wishes: ["You matter.", "You are loved.", ...],

  // 3. Wish cards grid
  wishCards: [
    { emoji: "🌟", text: "Your card text here." },
    ...
  ],

  // 4. Gallery captions
  galleryItems: [
    { src: null, caption: "Your caption here." },
    ...
  ],

  // 5. Timeline entries
  timeline: [
    { year: "2001", icon: "🌅", title: "Born", desc: "Your description." },
    ...
  ]
};
```

---

## 🖼️ How to Replace Gallery Images

1. Add your photos to `assets/images/` folder.
2. In `script.js` → `CONFIG.galleryItems`, set `src`:

```js
galleryItems: [
  { src: "assets/images/photo1.jpg", caption: "Summer 2022." },
  { src: "assets/images/photo2.jpg", caption: "Best day ever." },
  // src: null = shows a decorative bee placeholder
]
```

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

---

## 🎵 How to Change Music

**Option A — Use the built-in Web Audio synthesizer (default)**
No file needed. The ambient melody plays automatically when the user clicks the Music button.

**Option B — Use a real MP3 file**
1. Add your file to `assets/music.mp3`
2. In `script.js`, replace the `startMusic()` / `stopMusic()` functions with:

```js
const audio = document.getElementById('bg-music');

function startMusic() {
  musicPlaying = true;
  audio.play().catch(() => {});
}

function stopMusic() {
  musicPlaying = false;
  audio.pause();
  audio.currentTime = 0;
}
```

Recommended: soft piano, ambient, or nature sounds. Volume should be low.

---

## 🎨 How to Change Colors

Open `style.css` and find the `:root` block at the top:

```css
:root {
  --gold:       #f5c518;   /* Main gold */
  --gold-light: #ffd966;   /* Lighter gold */
  --gold-pale:  #ffe8a0;   /* Pale gold highlights */
  --gold-dark:  #b8860b;   /* Deep gold */
  --black:      #080808;   /* Background */
  --dark:       #0e0e0e;   /* Cards */
  --cream:      #fff8e7;   /* Text */
}
```

**Example alternative theme — Rose Gold:**
```css
--gold:       #e8b4a0;
--gold-light: #f0c8b8;
--gold-dark:  #c4856e;
```

**Example alternative theme — Silver:**
```css
--gold:       #c0c0c0;
--gold-light: #e0e0e0;
--gold-dark:  #888888;
```

---

## 🚀 How to Deploy

### GitHub Pages (Free)

1. Create a GitHub account at [github.com](https://github.com)
2. Create a new **public** repository
3. Upload all files (`index.html`, `style.css`, `script.js`, `assets/`)
4. Go to **Settings → Pages**
5. Under **Source**, select `main` branch → `/ (root)`
6. Click **Save**
7. Your site will be live at `https://yourusername.github.io/repository-name`

---

### Netlify (Free, Fastest)

1. Go to [netlify.com](https://netlify.com) → Sign up free
2. Click **"Add new site" → "Deploy manually"**
3. Drag and drop the entire `birthday-bee` folder into the upload area
4. Your site is live instantly at a random URL like `https://random-name.netlify.app`
5. (Optional) Go to **Site settings → Change site name** to customise the URL

---

### Vercel (Free)

1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. Push your files to a GitHub repository (see above)
3. Click **"New Project"** → Import your repository
4. Leave all settings as default
5. Click **Deploy**
6. Live at `https://your-project.vercel.app`

---

## 📱 Mobile Support

The website is fully responsive:
- Gallery grid adapts to 2 columns on small screens
- Timeline switches to left-aligned single column
- Typography scales fluidly with `clamp()`
- Touch-friendly tap targets
- Lightbox supports swipe (left/right nav buttons)

---

## 🧩 Project Overview

| Section | Description |
|---------|-------------|
| Loading | Premium bee loading animation |
| Welcome | Grand hero screen with flying bee |
| Reveal | Cinematic "Happy Birthday" reveal |
| Wishes | Rotating emotional messages |
| Gallery | Photo gallery with lightbox |
| Gift | Animated gift box → special message |
| Timeline | Birthday story / memories |
| Celebration | Fireworks + confetti explosion |
| Finale | Grand royal closing scene |

---

## 💛 Made with Love

This website was crafted to feel like a luxury birthday gift.
Every animation, transition, and detail was designed to make someone smile.

*Happy Birthday. The world is brighter because of you.* 🐝
