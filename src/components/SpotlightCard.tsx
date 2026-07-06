import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
}

export default function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    
    const rect = cardRef.current.getBoundingClientRect()
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-2xl glass-effect p-6 transition-all duration-300 ${className}`}
    >
      {/* Background Spotlight Layer */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-screen"
          style={{
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(79, 157, 255, 0.08), transparent 80%)`
          }}
        />
      )}

      {/* Border Spotlight Layer */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            border: '1px solid transparent',
            backgroundImage: `radial-gradient(120px circle at ${coords.x}px ${coords.y}px, rgba(79, 157, 255, 0.4), transparent 60%)`,
            backgroundOrigin: 'border-box',
            backgroundClip: 'border-box',
            mask: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)',
            maskComposite: 'exclude',
            WebkitMask: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)',
            WebkitMaskComposite: 'xor',
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
