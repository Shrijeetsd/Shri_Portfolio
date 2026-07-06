import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Laptop, ShoppingBag, Activity, Calendar, Heart, Sparkles, Code } from 'lucide-react'

export interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  tags: string[]
  category: string
  image: string
  demoUrl: string
  githubUrl: string
  features: string[]
  icon: string
}

const getProjectIcon = (iconName: string) => {
  switch (iconName) {
    case 'laptop':
      return Laptop
    case 'shopping-bag':
      return ShoppingBag
    case 'activity':
      return Activity
    case 'calendar':
      return Calendar
    case 'heart':
      return Heart
    case 'sparkles':
      return Sparkles
    default:
      return Code
  }
}

interface ProjectCardProps {
  project: Project
  onOpenDetails: (project: Project) => void
}

export default function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Motion values for tilt effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth springs for tilt rotation
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { damping: 20, stiffness: 200 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { damping: 20, stiffness: 200 })

  // Glare/reflection follow mouse
  const glareX = useTransform(x, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(y, [-0.5, 0.5], ['0%', '100%'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    
    // Relative coordinates between -0.5 and 0.5
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5
    
    x.set(relativeX)
    y.set(relativeY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isMobile ? 0 : rotateX,
        rotateY: isMobile ? 0 : rotateY,
        transformStyle: isMobile ? 'flat' as any : 'preserve-3d',
      }}
      className="group relative rounded-2xl glass-effect p-4 bg-white/2 hover:bg-white/5 border border-white/5 hover:border-accent/30 transition-colors duration-500 cursor-none flex flex-col justify-between h-full"
      onClick={() => onOpenDetails(project)}
      data-cursor-text="VIEW"
    >
      {/* 3D Inner Content */}
      <div style={{ transform: isMobile ? 'none' : 'translateZ(20px)' }} className="flex flex-col gap-4">
        {/* Project Image Frame */}
        <div className="relative aspect-video rounded-xl overflow-hidden bg-bg-secondary border border-white/5">
          {/* Subtle background cover (image or gradient) */}
          {project.image.startsWith('/') ? (
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-tr ${project.image} opacity-70 group-hover:scale-105 transition-transform duration-700 ease-out`} />
          )}
          
          {/* Overlay Tech Name display inside the frame */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/35 lg:bg-black/45 backdrop-blur-none lg:backdrop-blur-xs lg:group-hover:backdrop-blur-none transition-all duration-500">
            {(() => {
              const IconComponent = getProjectIcon(project.icon)
              return (
                <div className="w-8 h-8 rounded-lg bg-text-primary/5 border border-text-primary/10 flex items-center justify-center text-text-primary/80 group-hover:text-accent group-hover:border-accent/40 transition-all duration-300 shadow-lg">
                  <IconComponent className="w-4 h-4" />
                </div>
              )
            })()}
            <span className="font-display font-extrabold text-xl tracking-wider text-text-primary/90 selection:bg-transparent group-hover:scale-105 transition-transform duration-300">
              {project.title}
            </span>
          </div>

          {/* Glare Reflection overlay */}
          {!isMobile && (
            <motion.div
              className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_var(--glare-x)_var(--glare-y),rgba(255,255,255,0.12),transparent_50%)]"
              style={{
                // Setup custom parameters mapped to motion values
                ['--glare-x' as any]: glareX,
                ['--glare-y' as any]: glareY,
              }}
            />
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-2 mt-2">
          {/* Tag Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-0.5 rounded-full bg-text-primary/5 text-text-secondary border border-text-primary/5">
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="font-display text-lg font-bold text-text-primary group-hover:text-accent transition-colors mt-1">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer / CTA Actions */}
      <div style={{ transform: 'translateZ(10px)' }} className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
        <span className="text-[10px] font-mono tracking-widest text-accent uppercase font-bold group-hover:underline">
          Explore Project &rarr;
        </span>
      </div>
    </motion.div>
  )
}
