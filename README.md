<p align="center">
  <a href="https://contatocaiomenin.netlify.app">
    <img src="https://github.com/ApenasCaio/Christmas-Tree-3D/raw/main/assets/menin-logo.png" alt="Menin Logo" width="100%"/>
  </a>
</p>

---

# Personal Project — Wheel Spinner 🎡
### Vue 3 • Vite • Pinia • Tailwind CSS 4

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-completed-green">
  <img alt="Type" src="https://img.shields.io/badge/type-personal-blue">
</p>

---

## ℹ️ Project Overview

### 📝 Summary
This project is a modern, responsive **Single Page Application (SPA)** that allows users to create custom wheels for giveaways or decision-making. It features high-fidelity canvas rendering, realistic physics, and immersive visual/audio effects.

### 🎯 Purpose
Personal project developed to master **Vue 3 (Composition API)**, state management with **Pinia**, and complex browser APIs like **HTML5 Canvas** (for 2D graphics) and **Web Audio API** (for procedural sound generation).

### ✨ Keywords
Vue.js, Vite, Pinia, Tailwind CSS, Canvas API, Web Audio API, Physics Simulation, Dark Mode

---

### 🕹️ Implemented Features
- **Dynamic Canvas Rendering:** Slices are generated on-the-fly based on the user's input list.
- **Physics-Based Engine:** Simulation of inertia, friction, and "anti-manipulation" logic for fair results.
- **Real-Time Controls:** Add/Remove items via textarea or sidebar with immediate visual updates.
- **Procedural Audio:** Realistic "clack" sounds generated via `AudioContext` as the wheel hits the peg.
- **Visual Polish:** RGB LED lights around the wheel (exclusive to Dark Mode) and confetti celebrations.
- **Smart Theming:** Global Dark/Light mode support with persistence via `localStorage`.
- **Responsive Layout:** Optimized interface for both desktop (compact view) and mobile (touch-friendly).
- **Persistence:** Items and settings are saved automatically between sessions.

---

### ⚡️ Technologies & Versions
- **Vue 3** — version **3.5.32**
- **Vite** — version **8.0.10**
- **Pinia** — version **3.0.4**
- **Tailwind CSS** — version **4.2.4**
- **HTML5 Canvas API** — for high-performance rendering.
- **Web Audio API** — for real-time sound effects.

---

### 🔧 Development Environment
- Editor: Visual Studio Code
- Browser: OperaGX / Chrome / Firefox (modern support for Canvas/Audio)
- Package Manager: npm

---

### 🎓 Technical Notes
- **Wheel Physics**
  - Uses `requestAnimationFrame` for smooth 60fps animations.
  - Implements `easeOutCubic` for natural deceleration.
  - Target selection is pre-calculated but animated realistically.
- **Theming System**
  - Uses CSS Variables (`--bg-color`, `--text-color`) for seamless transitions.
  - Tailwind v4 custom variants for fine-tuned dark mode control.
- **Audio System**
  - Uses an oscillator and gain nodes to simulate a mechanical click without needing external `.mp3` files.

---

### 🚀 How to Run
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

---

## 📂 Repository Structure

```
roleta/
├── src/
│   ├── components/       # WheelCanvas, Navbar, ControlsPanel, etc.
│   ├── stores/           # Pinia wheelStore
│   ├── composables/      # Physics and math logic
│   ├── utils/            # Colors and random helpers
│   └── views/            # Main Home page
├── public/               # Favicons and static assets
├── index.html            # Entry point
└── package.json          # Dependencies and scripts
```

---

## 📋 License
Feel free to use this project for learning and experimentation.
