# Personal Portfolio: Architecture & UX/UI System Design

This document details the creative engineering implementation of Shree's premium, Awwwards-inspired personal portfolio website.

---

## Technical Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (native build-time compiler)
- **Animations:** GSAP (entrance timelines, word reveals, magnetic actions) + Framer Motion (glare reflection, spring tilt, layout reflows, modal popups)
- **Scroll Physics:** Lenis Smooth Scroll
- **Interactive Background:** React Three Fiber (Three.js) canvas running a custom 60fps float particle system and glass Physical materials.

---

## Design Tokens

### Color Palette
- **Background (Primary):** `#050505` (Deep space darkness)
- **Background (Secondary):** `#0B0B0B` (Slight light cards backup)
- **Interactive Glass:** `rgba(255, 255, 255, 0.03)` with `backdrop-filter: blur(16px)`
- **Primary Text:** `#FFFFFF`
- **Secondary Text:** `#A0A0A0` (Dampened gray for readability hierarchy)
- **Accent Highlight:** `#4F9DFF` (Futuristic glowing blue)
- **Gradient Halos:** Indigo, Purple, Cyan combinations

### Typography
- **Headings (Display):** `Outfit` (Bold geometric curves)
- **Body copy (Sans):** `Plus Jakarta Sans` (Highly readable humanistic type)
- **Technical notes (Mono):** `Space Grotesk` (Monospace structural numbers)

---

## Interaction Systems

### 1. Cinematic Entrance Loader
Blocks input while a GSAP timeline increments a count from `000%` to `100%` alongside an SVG path drawing of a monogram logo. When completed, the curtain splits using an animated CSS `clip-path` polygon.

### 2. Custom Dual-Ring Cursor
Features an outer elastic ring (`framer-motion` springs), an inner focal dot, and an interactive particle trail drawn on a dedicated full-screen background `<canvas>`. Tracks targets matching `a` and `button` tags to scale and display custom labels (e.g. `VIEW`).

### 3. Canvas Parallax Backdrop
Renders a lightweight WebGL canvas using React Three Fiber. If WebGL is unavailable or on low-end devices, fallback styles default to static glowing CSS gradients to ensure 60fps smoothness.
