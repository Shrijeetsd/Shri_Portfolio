import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Mail, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import Magnetic from '../components/Magnetic'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const title1Ref = useRef<HTMLHeadingElement>(null)
  const title2Ref = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const socialsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initial reveal timelines with GSAP after loader exits
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.8 })

      // Animate title 1 split chars
      if (title1Ref.current) {
        const chars = title1Ref.current.querySelectorAll('.char-reveal-char')
        tl.to(chars, {
          y: '0%',
          stagger: 0.02,
          duration: 1.0,
          ease: 'power4.out'
        })
      }

      // Animate title 2 split chars
      if (title2Ref.current) {
        const chars = title2Ref.current.querySelectorAll('.char-reveal-char')
        tl.to(chars, {
          y: '0%',
          stagger: 0.02,
          duration: 1.0,
          ease: 'power4.out'
        }, '-=0.6')
      }

      // Fade in subtitle
      tl.fromTo(subtitleRef.current, 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )

      // Animate buttons
      if (buttonsRef.current) {
        tl.fromTo(buttonsRef.current.children, 
          { opacity: 0, scale: 0.8, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(1.7)' },
          '-=0.6'
        )
      }

      // Animate socials & indicator
      if (socialsRef.current) {
        tl.fromTo(socialsRef.current.children, 
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
          '-=0.4'
        )
      }

      tl.fromTo('.scroll-indicator',
        { opacity: 0, y: -10 },
        { opacity: 0.6, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.2'
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Text helper to wrap words in overflow containers for mask reveals
  const splitText = (text: string) => {
    return text.split('').map((char, index) => {
      if (char === ' ') {
        return <span key={index} className="inline-block">&nbsp;</span>
      }
      return (
        <span key={index} className="char-reveal-container">
          <span className="char-reveal-char inline-block translate-y-full">{char}</span>
        </span>
      )
    })
  }

  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-12 pt-28 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-6 items-center">
        {/* Left Typography Block */}
        <div className="lg:col-span-3 flex flex-col gap-6 text-center lg:text-left z-10">
          <div className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-accent font-bold selection:bg-transparent">
            [ creative developer portfolio ]
          </div>
          
          <div className="flex flex-col gap-1.5">
            <h1
              ref={title1Ref}
              className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05]"
            >
              {splitText("Hii, I'm Shree.")}
            </h1>
            <h2
              ref={title2Ref}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-text-primary via-text-primary/80 to-text-primary/40"
            >
              {splitText("Full Stack Developer")}
            </h2>
          </div>

          <div
            ref={subtitleRef}
            className="text-text-secondary text-sm sm:text-base md:text-lg max-w-xl leading-relaxed opacity-0 flex flex-col gap-3 text-center lg:text-left mx-auto lg:mx-0"
          >
            <div>
              <span className="text-text-primary font-semibold">Building the Future of Your Business.</span><br />
              Delivering tailor-made web applications that solve complex problems and maximize value.
            </div>
            <div>
              <span className="text-text-primary font-semibold">Complete Technical Execution.</span><br />
              From dynamic frontend design to robust backend deployment, keeping your tech seamless.
            </div>
          </div>

          {/* Action CTA Buttons */}
          <div
            ref={buttonsRef}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-4"
          >
            <Magnetic strength={0.2}>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-accent to-purple-600 text-white font-bold text-xs uppercase tracking-widest hover:scale-105 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all cursor-none"
                data-cursor-text="GO!"
              >
                View Projects
              </a>
            </Magnetic>

            <Magnetic strength={0.25}>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-effect hover:bg-text-primary/5 border border-text-primary/10 hover:border-text-primary/20 px-8 py-3.5 rounded-full text-text-primary font-bold text-xs uppercase tracking-widest transition-all cursor-none"
                data-cursor-text="GET PDF"
              >
                Download Resume
              </a>
            </Magnetic>

            <Magnetic strength={0.25}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="glass-effect hover:bg-text-primary/5 border border-text-primary/10 hover:border-text-primary/20 px-8 py-3.5 rounded-full text-text-primary font-bold text-xs uppercase tracking-widest transition-all cursor-none"
              >
                Contact Me
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right 3D Media Placeholder Block */}
        <div className="lg:col-span-2 flex justify-center items-center relative z-10 select-none">
          {/* Animated gradient ring wrapper */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center">
            {/* Spinning Gradient Rings */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/20 animate-spin-slow" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-accent via-purple-500 to-pink-500 opacity-20 blur-xl animate-pulse-slow" />
            <div className="absolute inset-[-4px] rounded-full bg-gradient-to-tr from-accent/50 via-purple-500/50 to-pink-500/50 opacity-60 animate-spin-slow duration-[35s]" />
            
            {/* Glassmorphic Picture frame displaying the Profile image */}
            <div className="absolute inset-3 rounded-full overflow-hidden glass-effect bg-bg-secondary/80 flex items-center justify-center p-2 border border-white/5">
              <img
                src="/profile.jpg"
                alt="Shree Profile"
                className="w-full h-full object-cover rounded-full filter brightness-95 contrast-105"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Social quick access bar */}
      <div
        ref={socialsRef}
        className="absolute bottom-10 left-6 md:left-12 flex items-center gap-5 z-20"
      >
        <Magnetic strength={0.3}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-text-primary transition-colors cursor-none p-1.5"
            aria-label="GitHub Profile"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
          </a>
        </Magnetic>
        <Magnetic strength={0.3}>
          <a
            href="https://www.instagram.com/shrijit_07?igsh=MTJ0ZGZoNG1iNzdnbA%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-text-primary transition-colors cursor-none p-1.5"
            aria-label="Instagram Profile"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
          </a>
        </Magnetic>

        <Magnetic strength={0.3}>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-text-primary transition-colors cursor-none p-1.5"
            aria-label="LinkedIn Profile"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
        </Magnetic>

        <Magnetic strength={0.3}>
          <a
            href="mailto:contact@shree.dev"
            className="text-text-secondary hover:text-text-primary transition-colors cursor-none p-1.5"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </Magnetic>
      </div>

      {/* Interactive mouse scroll down hint */}
      <button
        onClick={handleScrollDown}
        className="scroll-indicator absolute bottom-8 flex flex-col items-center gap-2 cursor-none select-none text-text-secondary/60 hover:text-text-primary transition-colors duration-300 opacity-0 z-20 group"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.25em]">Scroll to reveal</span>
        <div className="w-6 h-10 rounded-full border border-text-primary/20 flex justify-center p-1 group-hover:border-accent/50 transition-colors">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1 h-2 rounded-full bg-accent"
          />
        </div>
        <ArrowDown className="w-3.5 h-3.5 group-hover:text-accent transition-colors" />
      </button>
    </section>
  )
}
