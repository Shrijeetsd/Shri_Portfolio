import { useState, useEffect } from 'react'
import { ReactLenis } from 'lenis/react'
import { motion, useScroll, useSpring } from 'framer-motion'

// Components
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import InteractiveBackground from './components/InteractiveBackground'
import Navbar from './components/Navbar'

// Sections
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
  }, [])

  // Track global document scroll progress for the top indicator bar
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <>
      {/* Custom Cursor System */}
      <CustomCursor />

      {/* Cinematic Loader screen */}
      {isLoading && (
        <Loader onComplete={() => setIsLoading(false)} />
      )}

      {/* Main content viewport wrapper under Lenis smooth scroll */}
      <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
        <div className="relative min-h-screen bg-bg-primary text-text-primary selection:bg-accent/25 selection:text-white">
          
          {/* Top Scroll progress bar */}
          {!isLoading && (
            <motion.div
              style={{ scaleX }}
              className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent via-purple-500 to-pink-500 origin-left z-9999"
              aria-hidden="true"
            />
          )}

          {/* Interactive Particle and Glass Shapes Canvas Backdrop */}
          <InteractiveBackground />

          {/* Core Shell Navigation bar */}
          {!isLoading && <Navbar />}

          {/* Ordered page sections */}
          <main className="relative z-10 flex flex-col w-full">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Services />
            <Achievements />
            <Contact />
          </main>

          {/* Footer content */}
          <Footer />

        </div>
      </ReactLenis>
    </>
  )
}
