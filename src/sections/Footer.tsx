import { ArrowUp } from 'lucide-react'
import Magnetic from '../components/Magnetic'

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative w-full border-t border-white/5 bg-bg-primary py-12 px-6 md:px-12 overflow-hidden">
      {/* Subtle bottom glowing aura */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[100px] bg-accent/3 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Branding block */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-text-primary/5 border border-text-primary/10 flex items-center justify-center font-mono font-bold text-xs text-text-primary selection:bg-transparent">
            S
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xs uppercase tracking-widest text-text-primary leading-tight">
              Shree Desai
            </span>
            <span className="font-mono text-[9px] text-text-secondary uppercase tracking-widest">
              Creative Developer
            </span>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="text-center sm:text-left order-3 sm:order-2">
          <p className="text-[10px] sm:text-xs font-mono text-text-secondary leading-relaxed">
            &copy; {new Date().getFullYear()} Shree Desai. All Rights Reserved. Crafted with React 19 & Tailwind CSS v4.
          </p>
        </div>

        {/* Back to top anchor */}
        <div className="order-2 sm:order-3">
          <Magnetic strength={0.3}>
            <button
              onClick={handleScrollToTop}
              className="p-3 rounded-full glass-effect bg-white/2 hover:bg-white/10 hover:text-accent transition-all cursor-none border border-white/5 flex items-center justify-center"
              aria-label="Scroll back to top"
              data-cursor-text="UP"
            >
              <ArrowUp className="w-4 h-4 animate-bounce" />
            </button>
          </Magnetic>
        </div>

      </div>
    </footer>
  )
}
