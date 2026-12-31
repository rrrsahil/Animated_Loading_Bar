# 📊 Animated Loading Bar — Interactive Progress Studio

A modern, responsive, dark-mode **Animated Loading Bar** web application built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Font Awesome 6**, featuring 5 animation styles, 4 gradient themes, live speed & label controls, keyboard shortcuts, and one-click HTML/CSS snippet export.

---

## 🌐 Live Demo

🚀 **Visit Website:** [Animated Loading Bar](https://your-live-demo-link.com)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Controls & Keyboard Shortcuts](#-controls--keyboard-shortcuts)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Run Locally](#-run-locally)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)
- [License](#-license)
- [Author](#-author)

---

## 📌 Overview

**Animated Loading Bar** is an interactive frontend studio for previewing, customizing, and exporting CSS & JavaScript progress bars.

It pairs a smooth `requestAnimationFrame` progress engine with hardware-accelerated CSS animations, ARIA progressbar semantics, `prefers-reduced-motion` accessibility support, and a clean dark-mode interface that adapts seamlessly across desktop, tablet, and mobile viewports.

---

## ✨ Features

- 🎨 **5 Animation Styles:** Switch instantaneously between **Smooth** (shimmer sweep), **Pulse** (bi-directional indeterminate), **Striped** (barber-pole), **Blocks** (segmented steps), and **Neon** (cyber glow with leading beacon).
- 🌈 **4 Gradient Color Themes:** Choose from **Indigo**, **Emerald**, **Sunset**, and **Cyan** palettes powered by CSS custom properties.
- ⚡ **Live Playback & Speed Controls:** Play/Pause, Restart, Complete, quick-jump percentage chips (`0%`, `25%`, `50%`, `75%`, `100%`), and an adjustable `0.5x`–`3.0x` speed slider.
- ✏️ **Custom Status Message:** Edit the loading label in real time with safe DOM text rendering.
- 📋 **Live Code Snippet Export:** Generates clean HTML and CSS for the active style, theme, and speed with one-click clipboard copy and toast feedback.
- ⌨️ **Keyboard Shortcuts & Modal:** Navigate and control playback without leaving the keyboard.
- ♿ **Accessible & Motion-Aware:** Includes `role="progressbar"`, `aria-valuenow`, `aria-live` status updates, focus-visible outlines, and `@media (prefers-reduced-motion: reduce)` support.
- 🎯 **Custom SVG Favicon & Font Awesome 6:** Crisp vector iconography across the header, controls, status badges, and browser tab (`assets/favicon.svg`).

---

## 📸 Screenshots

### Desktop Studio View
![Animated Loading Bar Desktop UI](screenshot/ui.png)

### Mobile Responsive View
![Animated Loading Bar Mobile UI](screenshot/mobile.png)

---

## 🎮 Controls & Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` | Play / Pause (or Replay when at 100%) |
| `R` | Restart progress from `0%` |
| `1` – `5` | Switch animation style (`Smooth`, `Pulse`, `Striped`, `Blocks`, `Neon`) |
| `C` | Copy generated HTML & CSS snippet |
| `Esc` | Close the Keyboard Shortcuts modal |

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic structure, ARIA progressbar attributes, and modal dialog |
| **CSS3** | Grid/Flexbox responsive layout, custom properties, keyframe animations, and reduced-motion support |
| **Vanilla JavaScript (ES6+)** | `requestAnimationFrame` progress engine, state management, keyboard shortcuts, and Clipboard API |
| **Font Awesome 6** | Crisp UI icons for playback, themes, styles, and navigation |
| **SVG** | Custom gradient loading-bar browser favicon (`assets/favicon.svg`) |

---

## 📂 Project Structure

```text
Animated_Loading_Bar/
│
├── index.html                  # Main HTML5 application template
├── LICENSE                     # MIT License
├── README.md                   # Project documentation
│
├── assets/
│   ├── favicon.svg             # Custom neon gradient SVG favicon
│   ├── css/
│   │   └── style.css           # Responsive dark-mode studio styles & animations
│   └── js/
│       └── script.js           # Interactive progress engine, shortcuts & code export
│
└── screenshot/
    ├── ui.png                  # Desktop UI screenshot
    └── mobile.png              # Mobile responsive UI screenshot
```

---

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/rrrsahil/Animated_Loading_Bar.git
cd Animated_Loading_Bar
```

### 2. Open in browser

You can open `index.html` directly in any modern browser, or serve it with a lightweight local server:

```bash
python -m http.server 5500
```

Then visit `http://127.0.0.1:5500` in your browser.

---

## 🌐 Deployment

This is a zero-build static web project and can be deployed in seconds:

- **GitHub Pages:** Push to `main`, go to **Settings → Pages**, and select the `main` branch (`/ (root)`).
- **Netlify / Vercel:** Drag and drop the project folder or connect the GitHub repository with no build command required.

---

## 🔮 Future Improvements

- Add custom color picker inputs for user-defined start/end gradient stops.
- Support exporting pure Tailwind CSS utility snippets alongside vanilla CSS.
- Add a multi-step task queue simulator with stage-by-stage status messages.
- Include light/dark preview stage background toggle for testing contrast on light UIs.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Alok Pandit**

- GitHub: [@rrrsahil](https://github.com/rrrsahil)

---

If you find this project useful, consider giving it a ⭐ on GitHub!
