import { useRef, useEffect } from 'react'
import type { ReactElement } from 'react'
import { gsap } from 'gsap'

interface MagneticProps {
  children: ReactElement
  range?: number
  strength?: number
}

export default function Magnetic({ children, range = 60, strength = 0.35 }: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const distanceX = e.clientX - centerX
      const distanceY = e.clientY - centerY
      
      // Calculate hypotenuse to find overall distance
      const distance = Math.hypot(distanceX, distanceY)
      
      if (distance < range) {
        // Pull element closer to mouse proportional to strength
        gsap.to(element, {
          x: distanceX * strength,
          y: distanceY * strength,
          duration: 0.3,
          ease: 'power2.out'
        })
      } else {
        // Let it spring back if mouse goes past range limit
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.3)'
        })
      }
    }

    const handleMouseLeave = () => {
      // Spring back to center
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.3)'
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [range, strength])

  return (
    <div ref={containerRef} className="magnetic-btn inline-block">
      {children}
    </div>
  )
}
