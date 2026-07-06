import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import SpotlightCard from '../components/SpotlightCard'

const experiences = [
  {
    role: 'Software Developer (Internship)',
    company: 'Lemoncaps Products & Tech Solutions Pvt. Ltd.',
    period: 'Dec 2024 – Dec 2025',
    location: 'Remote / Pune, India',
    description: 'Designed and developed full-stack web applications using React.js and Node.js / Spring Boot. Built RESTful APIs and integrated frontends with backend services for seamless data flow.',
    achievements: [
      'Implemented authentication, authorization, and secure data handling to protect sensitive information.',
      'Worked on real-world projects, including Healthcare & Hospital Management systems.',
      'Optimized UI performance and improved user experience through efficient coding practices.',
      'Used Git for version control and followed clean code principles for scalability.'
    ]
  },
  {
    role: 'Full-Stack Developer (Internship)',
    company: 'Innovation Soft Solutions',
    period: 'Jan 2024 – Aug 2024',
    location: 'Remote, India',
    description: 'Developed robust web applications using Java, Spring Boot, and Hibernate for backend logic. Built responsive and interactive User Interfaces (UI) using HTML, CSS, JavaScript, and Angular.',
    achievements: [
      'Integrated frontend components with backend REST APIs to ensure seamless data synchronization.',
      'Managed database connectivity and performed complex queries using MySQL for efficient data handling.',
      'Collaborated with the team on debugging, testing, and performance optimization to improve app stability.'
    ]
  }
]

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Track scroll progress of the container to animate the vertical timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end center']
  })

  // Smooth out scroll progression values
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <section
      id="experience"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-secondary/40 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-16">
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
            [ 03 // CAREER ROADMAP ]
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
            Work Experience
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
        </div>

        {/* Timeline wrapper container */}
        <div ref={containerRef} className="relative mt-8 pl-4 sm:pl-10 flex flex-col gap-12">
          {/* Animated Connecting Timeline Connector Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-[19px] sm:left-[27px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-accent via-purple-500 to-pink-500 origin-top z-0"
          />
          {/* Static gray backing guide line */}
          <div className="absolute left-[19px] sm:left-[27px] top-4 bottom-4 w-[2px] bg-white/5 z-0" />

          {/* Timeline Nodes */}
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role + index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="relative z-10 flex flex-col sm:flex-row gap-6 items-start"
            >
              {/* Custom Icon Bullet point tracker */}
              <div className="absolute left-[-20px] sm:left-[-38px] w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-bg-primary border border-white/10 flex items-center justify-center text-accent shadow-[0_0_10px_rgba(79,157,255,0.2)]">
                <Briefcase className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </div>

              {/* Glass Card content */}
              <div className="w-full">
                <SpotlightCard className="p-6 md:p-8 flex flex-col gap-4">
                  {/* Title & Metadata header */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-text-primary leading-tight">
                        {exp.role}
                      </h3>
                      <span className="text-sm font-semibold text-accent/90">{exp.company}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description paragraph */}
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans">
                    {exp.description}
                  </p>

                  {/* Bullet accomplishments */}
                  <div className="flex flex-col gap-2 mt-2">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-accent font-bold">Accomplishments</span>
                    <ul className="list-disc pl-4 flex flex-col gap-1 text-xs text-text-secondary leading-relaxed">
                      {exp.achievements.map((item, id) => (
                        <li key={id}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
