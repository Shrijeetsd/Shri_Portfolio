import type { ReactNode } from 'react'

interface InfiniteMarqueeProps {
  children: ReactNode[]
  direction?: 'left' | 'right'
  speed?: number // duration in seconds
  pauseOnHover?: boolean
}

export default function InfiniteMarquee({
  children,
  direction = 'left',
  speed = 35,
  pauseOnHover = true
}: InfiniteMarqueeProps) {
  const marqueeClass = direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'

  return (
    <div className="relative flex overflow-hidden w-full select-none [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] py-4">
      <div
        className={`flex min-w-full shrink-0 gap-6 items-stretch ${marqueeClass}
          ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}
        `}
        style={{ animationDuration: `${speed}s` }}
      >
        {/* Render primary list */}
        {children.map((child, idx) => (
          <div key={`marquee-1-${idx}`} className="flex shrink-0">
            {child}
          </div>
        ))}
        {/* Render duplicate list for seamless looping */}
        {children.map((child, idx) => (
          <div key={`marquee-2-${idx}`} className="flex shrink-0">
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}
