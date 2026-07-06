import { motion, AnimatePresence } from 'framer-motion'
import { X, ShieldCheck } from 'lucide-react'
import type { Project } from './ProjectCard'

interface ProjectPopupProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectPopup({ project, onClose }: ProjectPopupProps) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-none"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-3xl glass-effect bg-bg-secondary/90 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-text-primary/10 z-10 my-8 max-h-[85vh] flex flex-col"
          >
            {/* Top Header bar with custom Close button */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-text-primary/5 bg-text-primary/2">
              <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                Project File // {project.category}
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-text-primary/5 hover:bg-text-primary/10 border border-text-primary/5 hover:border-text-primary/15 transition-all text-text-secondary hover:text-text-primary cursor-none"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable contents */}
            <div className="overflow-y-auto p-6 sm:p-8 flex flex-col gap-6 scrollbar-thin">
              {/* Media Visual Placeholder Frame */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-bg-primary border border-text-primary/5">
                {project.image.startsWith('/') ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-85"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-tr ${project.image} opacity-85`} />
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2 className="font-display font-extrabold text-3xl tracking-wide text-text-primary glow-text select-none">
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* Grid content split layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Core description (Left column, spanning 2 grid cells) */}
                <div className="md:col-span-2 flex flex-col gap-4">
                  <h3 className="font-display text-xl font-bold text-text-primary">Overview</h3>
                  <p className="text-sm text-text-secondary leading-relaxed font-sans">
                    {project.longDescription}
                  </p>
                  
                  {/* Features list */}
                  <div className="flex flex-col gap-2 mt-2">
                    <h4 className="font-display text-sm font-bold text-text-primary uppercase tracking-wider">Key Architecture Features</h4>
                    <ul className="flex flex-col gap-1.5">
                      {project.features.map((feat, index) => (
                        <li key={index} className="text-xs text-text-secondary flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech stack details & Links (Right column) */}
                <div className="flex flex-col gap-5 p-4 rounded-xl bg-text-primary/3 border border-text-primary/5 h-fit">
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-widest text-text-secondary mb-2 font-bold">Tech Stack</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded bg-text-primary/5 text-text-primary border border-text-primary/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>


                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
