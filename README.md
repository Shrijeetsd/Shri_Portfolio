# 🌟 Shree Desai | Software Developer Portfolio

A premium, interactive, and responsive portfolio website designed to showcase projects, achievements, work experience, and services. Built with a modern, high-contrast dark theme (Electric Indigo & Royal Purple) and a cozy, editorial warm cream light theme.

---

## ✨ Features

- **Dynamic Theme Swapping**: Fully class-based dark/light mode toggle with a warm cream/linen light theme.
- **Interactive Global Backdrop**: 
  - Dynamic 2D canvas light beams that move across the screen.
  - Interactive ThreeJS particle field and floatable glassmorphic 3D geometries.
  - Interactive mouse spotlight aura that changes color automatically based on the active theme.
- **Smooth Experiences**: Integrated with Lenis smooth scrolling and GSAP timeline animations for elegant entry reveals.
- **Responsive Layout**: Designed for all device resolutions (Mobile, Tablet, Desktop).
- **Featured Subpages**:
  - **About Me**: Interactive stat counters and cards.
  - **Projects**: Category filter buttons and interactive popup details.
  - **Skills**: Detailed category list matching modern stack classifications.
  - **Experience**: Clean timeline tracing work history.
  - **Contact Form**: Functional state validation for contact submissions.

---

## 🛠️ Tech Stack

- **Framework**: [React.js](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) + [GSAP](https://gsap.com/)
- **3D/Graphics**: [Three.js](https://threejs.org/) + [@react-three/fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) + [@react-three/drei](https://github.com/pmndrs/drei)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)

---

## 🚀 Local Installation & Run

Follow these instructions to run the project locally on your machine:

### Prerequisite
Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Build for Production
To build static production assets:
```bash
npm run build
```
Production assets will be outputted to the `dist/` directory.

---

## 🎨 Theme Colors & Configuration
Theme values are mapped dynamically using CSS variables inside `src/index.css`:
- **Dark Mode (Electric Indigo & Royal Purple)**: Warm espresso details, deep space background, vibrant indigo-purple highlights.
- **Light Mode (Warm Cream / Linen)**: Soft cream background (`#f7f2e8`), warm ivory secondary cards, dark espresso text, and cozy amber-bronze accents.
