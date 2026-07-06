import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SpotlightCard from '../components/SpotlightCard'

// Helper component for counting up numbers smoothly when scrolled into view
function StatCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const end = value
    const totalMiliseconds = duration * 1000
    const incrementTime = 30 // Update every 30ms
    const totalSteps = totalMiliseconds / incrementTime
    const stepValue = end / totalSteps

    const timer = setInterval(() => {
      start += stepValue
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, incrementTime)

    return () => clearInterval(timer)
  }, [inView, value, duration])

  return <span ref={ref}>{count}</span>
}

export default function About() {
  const cardContainerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(cardContainerRef, { once: true, margin: '-150px' })

  return (
    <section
      id="about"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-secondary/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Section Heading */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
            [ 01 // WHO IS SHRIJEET ]
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: 3D Interactive Media Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-72 h-96 sm:w-80 sm:h-[420px] rounded-2xl p-1 bg-gradient-to-tr from-accent/20 to-purple-500/20 shadow-2xl overflow-hidden group select-none cursor-none"
              data-cursor-text="ABOUT"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent z-0" />
              {/* Inner glass pane with absolute background cover image */}
              <div className="w-full h-full rounded-2xl overflow-hidden border border-white/5 relative z-10">
                <img
                  src="/about_profile.jpg"
                  alt="Shree Profile"
                  className="absolute inset-0 w-full h-full object-cover filter brightness-95 group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                
                {/* Bottom glassmorphic info panel overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col text-left">
                  <h3 className="font-display text-lg font-bold text-text-primary">Shree</h3>
                </div>
              </div>

              {/* Hover Tilt glow accent overlay */}
              <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(79,157,255,0.15),transparent_60%) opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          </div>

          {/* Right: Info and Statistics */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col gap-6"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-text-primary leading-snug">
                Architecting digital platforms with flawless UX design and modern backend stability.
              </h3>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
                I am a results-driven Full Stack Developer with professional engineering experience at Lemoncaps Products & Tech Solutions. I am proficient in building scalable backend architectures and dynamic frontends using Next.js, React.js, Node.js, and Java.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed font-sans">
                My core expertise lies in developing clean, efficient code while managing complex RESTful APIs, databases, and server-side logic. I am passionate about optimizing application performance and collaborating with cross-functional teams to deliver high-quality web solutions.
              </p>
            </motion.div>

            {/* Statistics Cards */}
            <div
              ref={cardContainerRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4"
            >
              {[
                { label: 'Years Experience', val: 1, suffix: '+' },
                { label: 'Projects Done', val: 10, suffix: '+' },
                { label: 'Happy Clients', val: 15, suffix: '+' },
                { label: 'Technologies', val: 12, suffix: '+' }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: idx * 0.15, ease: 'easeOut' }}
                >
                  <SpotlightCard className="p-5 flex flex-col items-center justify-center text-center h-full">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">
                      <StatCounter value={stat.val} />
                      {stat.suffix}
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-text-secondary mt-2 leading-tight">
                      {stat.label}
                    </span>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
