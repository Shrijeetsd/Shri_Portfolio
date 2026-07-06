import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles, Trophy, GitCommit, GraduationCap, Code } from 'lucide-react'

// Reuse counting logic
function Counter({ value, duration = 2.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const end = value
    const totalMiliseconds = duration * 1000
    const incrementTime = 25
    const totalSteps = totalMiliseconds / incrementTime
    const stepValue = end / totalSteps

    const timer = setInterval(() => {
      start += stepValue
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.round(start))
      }
    }, incrementTime)

    return () => clearInterval(timer)
  }, [inView, value, duration])

  return <span ref={ref}>{count}</span>
}

const achievementsData = [
  { label: 'Completed Projects', val: 10, suffix: '+', icon: Code, color: 'from-indigo-500 to-purple-500' },
  { label: 'Years Experience', val: 1, suffix: '+', icon: Trophy, color: 'from-amber-500 to-orange-500' },
  { label: 'Technologies', val: 12, suffix: '+', icon: Sparkles, color: 'from-purple-500 to-pink-500' },
  { label: 'Git Commits (2025)', val: 350, suffix: '+', icon: GitCommit, color: 'from-emerald-500 to-teal-500' },
  { label: 'Certificates', val: 4, suffix: '+', icon: GraduationCap, color: 'from-violet-500 to-purple-500' }
]

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-primary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Header section */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
            [ 06 // HISTORICAL MILESTONES ]
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
            Key Achievements
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
        </div>

        {/* Achievements list cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {achievementsData.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative rounded-2xl glass-effect p-6 flex flex-col items-center text-center justify-between h-full bg-white/2 hover:bg-white/5 border border-white/5 transition-all duration-300"
              >
                {/* Floating glowing background aura */}
                <div className={`absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-tr ${item.color} opacity-10 blur-md pointer-events-none`} />

                <div className="flex flex-col items-center gap-4">
                  {/* Icon */}
                  <div className="p-3.5 rounded-xl bg-text-primary/3 border border-text-primary/5 text-text-primary/80">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Counter Value */}
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight glow-text select-none">
                    <Counter value={item.val} />
                    <span className="text-accent">{item.suffix}</span>
                  </div>
                </div>

                {/* Label */}
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-text-secondary mt-6 font-semibold">
                  {item.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
