import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  const [cursorType, setCursorType] = useState<'default' | 'hover' | 'text'>('default')
  const [cursorText, setCursorText] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  
  const mousePos = useRef({ x: 0, y: 0 })
  const cursorPos = useRef({ x: 0, y: 0 })
  const trailPoints = useRef<{ x: number; y: number; age: number; maxAge: number }[]>([])

  useEffect(() => {
    // Enable custom cursor styles class on body
    document.body.classList.add('custom-cursor-active')

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      setIsVisible(true)
      
      // Spawn trail particles
      if (canvasRef.current) {
        trailPoints.current.push({
          x: e.clientX,
          y: e.clientY,
          age: 0,
          maxAge: 35 // lifetime in frames
        })
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false)
    }

    const onMouseEnter = () => {
      setIsVisible(true)
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    // Canvas particle trail loop
    let animationFrameId: number
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
    }
    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()

    const updateTrail = () => {
      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        // Filter out dead particles
        trailPoints.current = trailPoints.current.filter(p => p.age < p.maxAge)
        
        // Draw each point
        trailPoints.current.forEach(p => {
          p.age++
          const progress = p.age / p.maxAge
          const alpha = 1 - progress
          const radius = (1 - progress) * 3
          
          ctx.beginPath()
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
          // Gradient glowing trail color
          ctx.fillStyle = `rgba(79, 157, 255, ${alpha * 0.4})`
          ctx.fill()
        })
      }

      // Smooth lag interpolation for the outer cursor ring
      const ease = 0.22 // dampening factor
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * ease
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * ease

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`
      }

      animationFrameId = requestAnimationFrame(updateTrail)
    }
    
    updateTrail()

    // Selectable dynamic event listeners for cursor modifications
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const interactive = target.closest('a, button, [role="button"], .interactive-target')
      
      if (interactive) {
        const text = interactive.getAttribute('data-cursor-text')
        if (text) {
          setCursorType('text')
          setCursorText(text)
        } else {
          setCursorType('hover')
        }
      } else {
        setCursorType('default')
      }
    }

    document.addEventListener('mouseover', handleMouseOver)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      window.removeEventListener('resize', resizeCanvas)
      document.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Background Canvas for Particle Trail */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-9998 mix-blend-screen hidden lg:block"
      />
      
      {/* Outer Spring Ring */}
      <div
        ref={cursorRef}
        className={`fixed left-0 top-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-accent pointer-events-none z-9999 mix-blend-difference transition-[width,height,margin-left,margin-top,background-color,border-color] duration-300 ease-out hidden lg:flex items-center justify-center overflow-hidden
          ${cursorType === 'hover' ? 'w-14 h-14 -ml-7 -mt-7 bg-accent/10 border-accent scale-110' : ''}
          ${cursorType === 'text' ? 'w-20 h-20 -ml-10 -mt-10 bg-white border-white scale-100' : ''}
        `}
      >
        {cursorType === 'text' && (
          <span className="text-[10px] uppercase font-bold tracking-wider text-black select-none animate-fade-in">
            {cursorText}
          </span>
        )}
      </div>

      {/* Inner Point */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-white pointer-events-none z-9999 mix-blend-difference hidden lg:block transition-opacity duration-300
          ${cursorType === 'text' ? 'opacity-0' : 'opacity-100'}
        `}
      />
    </>
  )
}
