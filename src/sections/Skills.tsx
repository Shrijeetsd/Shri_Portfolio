import { motion } from 'framer-motion'
import SpotlightCard from '../components/SpotlightCard'
import { Cpu, Terminal, Database, GitBranch, Sparkles } from 'lucide-react'

// Define technology metadata
const techSkills = [
  { name: 'Next.js', category: 'Full-Stack', icon: Cpu, color: 'text-text-primary' },
  { name: 'React.js', category: 'Full-Stack', icon: Cpu, color: 'text-sky-400' },
  { name: 'Node.js', category: 'Full-Stack', icon: Terminal, color: 'text-green-500' },
  { name: 'Core Java', category: 'Full-Stack', icon: Terminal, color: 'text-red-500' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: Cpu, color: 'text-indigo-400' },
  { name: 'Angular', category: 'Frontend', icon: Cpu, color: 'text-rose-500' },
  { name: 'JavaScript', category: 'Frontend', icon: Terminal, color: 'text-yellow-400' },
  { name: 'MySQL', category: 'Databases', icon: Database, color: 'text-purple-500' },
  { name: 'MongoDB Atlas', category: 'Databases', icon: Database, color: 'text-emerald-500' },
  { name: 'REST APIs', category: 'Backend & APIs', icon: Database, color: 'text-neutral-300' },
  { name: 'Hibernate', category: 'Backend & APIs', icon: Database, color: 'text-amber-600' },
  { name: 'API Integration', category: 'Backend & APIs', icon: Database, color: 'text-pink-400' },
  { name: 'Git & GitHub', category: 'Tools', icon: GitBranch, color: 'text-orange-500' },
  { name: 'Postman', category: 'Tools', icon: Sparkles, color: 'text-orange-400' },
  { name: 'Vercel', category: 'Tools', icon: Sparkles, color: 'text-text-primary' }
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-primary overflow-hidden"
    >
      {/* Decorative background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[30vh] bg-accent/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        {/* Header section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
              [ 02 // TECHNICAL ABILITIES ]
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              Skills & Tech Stack
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
          </div>
          <p className="text-text-secondary text-sm max-w-md leading-relaxed">
            Proficient across diverse environments. Harnessing modern libraries, container nodes, and cloud infrastructures to craft lightweight high-speed software.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {techSkills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{
                  scale: 1.05,
                  rotate: 1.5,
                  y: -5,
                  transition: { type: 'spring', stiffness: 400, damping: 15 }
                }}
                className="cursor-none"
              >
                <SpotlightCard className="p-6 h-full flex flex-col justify-between items-start gap-4">
                  {/* Category metadata */}
                  <span className="font-mono text-[9px] uppercase tracking-widest text-text-secondary">
                    {skill.category}
                  </span>

                  {/* Core details: Icon & Name */}
                  <div className="flex flex-col gap-2 mt-2">
                    <Icon className={`w-8 h-8 ${skill.color} filter drop-shadow-[0_0_8px_rgba(255,255,255,0.05)]`} />
                    <h3 className="font-display text-base font-bold text-text-primary mt-1">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Glow circle overlay */}
                  <div className="w-8 h-8 rounded-full bg-white/2 absolute bottom-4 right-4 -z-10 group-hover:scale-150 group-hover:bg-accent/5 transition-all duration-500" />
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
