
import InfiniteMarquee from '../components/InfiniteMarquee'
import SpotlightCard from '../components/SpotlightCard'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'Shree did an incredible job building our telemetry analyzer platform. The speed and smoothness of the user interface is absolutely outstanding!',
    name: 'Sarah Connor',
    role: 'CEO',
    company: 'FutureTech'
  },
  {
    quote: 'A highly talented developer who bridges the gap between complex Figma layouts and optimized React components seamlessly. Highly recommended!',
    name: 'Alex Mercer',
    role: 'Lead Designer',
    company: 'PixelLab'
  },
  {
    quote: 'The database schema indexing Shree designed reduced our transaction timeouts by 50%. A phenomenal full stack engineer with great communication.',
    name: 'David Miller',
    role: 'CTO',
    company: 'CloudScale Solutions'
  },
  {
    quote: 'Extremely thorough and attentive to creative animations. He helped design our marketing pages, and the user response has been phenomenal.',
    name: 'Emma Watson',
    role: 'Creative Director',
    company: 'DesignArc'
  },
  {
    quote: 'Delivered production-grade Docker environments and clean APIs weeks ahead of our deployment schedule. A truly reliable partner.',
    name: 'Marcus Aurelius',
    role: 'VP of Engineering',
    company: 'Optima Global'
  }
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-secondary/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
            [ 07 // CLIENT RECOMMENDATIONS ]
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
            Testimonials
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
        </div>

        {/* Infinite horizontal scroll wrapper */}
        <div className="w-full flex flex-col gap-4 mt-8">
          <InfiniteMarquee direction="left" speed={30}>
            {testimonials.map((t, idx) => (
              <div key={idx} className="w-[300px] sm:w-[400px] h-full">
                <SpotlightCard className="p-6 sm:p-8 flex flex-col justify-between h-full bg-white/2 border border-white/5">
                  <div className="flex flex-col gap-4">
                    <Quote className="w-8 h-8 text-accent/20 rotate-180" />
                    <p className="text-xs sm:text-sm text-text-secondary italic leading-relaxed font-sans">
                      "{t.quote}"
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-0.5 mt-6 pt-4 border-t border-white/5">
                    <span className="text-sm font-bold text-text-primary">{t.name}</span>
                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider">
                      {t.role} @ {t.company}
                    </span>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </InfiniteMarquee>
        </div>
      </div>
    </section>
  )
}
