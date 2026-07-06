# 🕉️ Mantra Sadhana (మంత్ర సాధన)

A beautifully designed, mobile-first, and fully responsive web application for daily Hindu spiritual practice (Japam). The app allows devotees to read, chant, and track their mantra recitations with a highly immersive, aesthetically rich interface.

## ✨ Features

- **Mobile-First & Responsive:** Designed to look stunning on both mobile phones and desktop screens.
- **Deity-Based Navigation:** Mantras are elegantly categorized by Gods (Lord Shiva, Rama, Vishnu/Krishna, Ganesha, Hanuman, Goddess Gayatri).
- **Interactive Chant Counter:** A built-in counter allows users to track their recitations with interactive progress bars, haptic feedback, and predefined target goals (e.g., 11, 21, 108).
- **Bilingual Support:** Mantras and their benefits are presented in both Telugu and English.
- **Local Storage Persistence:** Progress is saved automatically on the device so users won't lose their chant count if they refresh or close the app.
- **Themed UI:** Each deity has a unique dynamic color theme (e.g., Red for Hanuman, Gold for Gayatri) that changes the UI's glow effects, buttons, and accents.

## 🛠️ Tech Stack

- **HTML5:** Semantic structure.
- **CSS3:** Vanilla CSS with custom variables, CSS Grid/Flexbox, and modern micro-animations (no external UI libraries required).
- **Vanilla JavaScript:** ES6+ logic driving the modular, data-driven architecture.

## 📂 Project Architecture

The app uses a modular, data-driven approach. The core HTML (`index.html`) acts as a thin shell, while JavaScript dynamically renders the content based on a "Single Source of Truth" configuration.

- `index.html` - The main application shell.
- `styles.css` - Global styles, animations, and deity-specific color themes.
- `js/data/gods.js` - Configuration array defining the available Deities/Categories.
- `js/data/mantras.js` - The central repository containing all mantra text, targets, benefits, and tips.
- `js/renderer.js` - Responsible for dynamically building the DOM elements from the data arrays.
- `js/godNav.js` - Handles the logic for selecting a Deity and transitioning between screens.
- `js/counter.js` - Manages the chanting logic, target selection, progress bar updates, and `localStorage` persistence.
- `js/nav.js` - Manages the horizontal scrolling navigation pills for selecting different mantras under a chosen deity.
- `js/app.js` - The entry point that boots the application and orchestrates the modules.
- `js/particles.js` - Adds ambient floating background particle effects.

## ➕ How to Add a New Mantra

Adding new content requires **zero changes to the HTML or CSS** (unless you want a brand-new color theme).

1. Open `js/data/mantras.js`.
2. Scroll to the bottom and add a new object to the `MANTRAS` array.
3. Make sure the `theme` property matches one of the IDs in `js/data/gods.js` (e.g., `'shiva'`, `'ganesha'`, `'hanuman'`).
4. Refresh the app. The new mantra will automatically appear under the correct Deity category with fully functioning counters and UI.

## ➕ How to Add a New Deity (God Category)

1. Open `js/data/gods.js`.
2. Add a new object to the `GODS` array with the required fields (id, name, icon, image, etc.).
3. Open `styles.css` and add theme variables for your new Deity's `id` (e.g., `.newgod-hero`, `.newgod-glow`, `.newgod-card`, `.newgod-badge`).
4. Add mantras to `js/data/mantras.js` and set their `theme` to match your new Deity's `id`.

## 🚀 Running Locally

Because this project uses pure Vanilla JS, HTML, and CSS without any build tools, you can run it instantly:

1. Open `index.html` in your favorite modern web browser.
2. For the best development experience, you can use a local web server (like VS Code's "Live Server" extension).

## 🙏 Credits & Philosophy
*సర్వే జనా సుఖినో భవంతు* - May all beings be happy and at peace.
# dailymantra
