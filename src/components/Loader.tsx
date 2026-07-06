import { useEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [percent, setPercent] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<SVGSVGElement>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Ticking percentage animation
    const obj = { value: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        // Exit animation
        gsap.timeline({
          onComplete: onComplete
        })
        .to(counterRef.current, {
          opacity: 0,
          y: -50,
          duration: 0.6,
          ease: 'power3.inOut'
        })
        .to(logoRef.current, {
          scale: 0.8,
          opacity: 0,
          y: -50,
          duration: 0.6,
          ease: 'power3.inOut'
        }, '-=0.4')
        .to(textRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.4
        }, '-=0.5')
        .to(containerRef.current, {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
          duration: 1.2,
          ease: 'power4.inOut'
        }, '-=0.2')
      }
    })

    // Simulate load percentage counting
    tl.to(obj, {
      value: 100,
      duration: 3.2,
      ease: 'power2.out',
      onUpdate: () => {
        setPercent(Math.floor(obj.value))
      }
    })

    // Animate SVG Logo stroke
    gsap.fromTo(
      '.loader-svg-path',
      { strokeDashoffset: 500 },
      { strokeDashoffset: 0, duration: 2.8, ease: 'power2.inOut' }
    )

    // Pulse glow effect on logo
    gsap.to(logoRef.current, {
      filter: 'drop-shadow(0 0 15px rgba(79, 157, 255, 0.6))',
      duration: 1.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    })

    return () => {
      tl.kill()
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-bg-primary text-text-primary select-none overflow-hidden"
      role="dialog"
      aria-label="Loading portfolio"
    >
      <div className="relative flex flex-col items-center gap-8">
        {/* Animated Custom Monogram Logo */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg
            ref={logoRef}
            className="w-24 h-24 overflow-visible"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer Hexagon frame */}
            <polygon
              className="loader-svg-path"
              points="50,5 90,25 90,75 50,95 10,75 10,25"
              stroke="#6366f1"
              strokeWidth="2"
              strokeDasharray="500"
              strokeLinecap="round"
            />
            {/* Monogram "S" for Shree */}
            <path
              className="loader-svg-path"
              d="M 35,35 
                 C 35,22  65,22  65,35 
                 C 65,48  35,52  35,65 
                 C 35,78  65,78  65,65"
              stroke="#ffffff"
              strokeWidth="4"
              strokeDasharray="500"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Loading details */}
        <div className="flex flex-col items-center gap-2">
          {/* Ticking Percentage */}
          <div
            ref={counterRef}
            className="font-mono text-4xl sm:text-5xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500 selection:bg-transparent"
          >
            {percent.toString().padStart(3, '0')}%
          </div>
          
          <div
            ref={textRef}
            className="text-xs uppercase tracking-[0.3em] text-text-secondary animate-pulse"
          >
            Initializing Experience
          </div>
        </div>
      </div>

      {/* Decorative futuristic lines */}
      <div className="absolute bottom-10 left-10 right-10 flex justify-between text-[10px] font-mono tracking-widest text-text-secondary/30">
        <div>SYS_LOAD: SECURE</div>
        <div>AGENCY_PORTFOLIO_V4.0</div>
      </div>
    </div>
  )
}
