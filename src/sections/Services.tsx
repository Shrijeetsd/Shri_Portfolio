import { motion } from 'framer-motion'
import SpotlightCard from '../components/SpotlightCard'
import { Layout, Cpu, Layers, Sparkles, Paintbrush, Smartphone } from 'lucide-react'

const servicesData = [
  {
    title: 'Frontend Development',
    icon: Layout,
    description: 'Engineering lightning-fast, high-performance user interfaces using React, Next.js, and Vite. Implementing custom GSAP transitions, R3F WebGL viewports, and interactive layouts.',
    badge: 'UX // UI'
  },
  {
    title: 'Backend Development',
    icon: Cpu,
    description: 'Constructing robust server microservices and REST APIs with Node.js/Express and Spring Boot. Fine-tuning databases (MySQL, MongoDB) and optimizing caching networks.',
    badge: 'API // DB'
  },
  {
    title: 'Full Stack Development',
    icon: Layers,
    description: 'End-to-end software integration connecting modern client-side architectures with scalable cluster backends. Resolving state coordination, deployment Docker scripts, and server paths.',
    badge: 'SYSTEMS'
  },
  {
    title: 'AI Integration',
    icon: Sparkles,
    description: 'Embedding intelligence models (GPT, LLMs) inside operational workflows. Creating vector query indexes (Pinecone), document embedding streams, and automated agent scripts.',
    badge: 'AI // ML'
  },
  {
    title: 'UI Development',
    icon: Paintbrush,
    description: 'Bridging the design gap by building strict component assets, pixel-perfect layout nodes, fluid animations, and micro-interactions adhering to design design-sheets.',
    badge: 'CREATIVE'
  },
  {
    title: 'Responsive Websites',
    icon: Smartphone,
    description: 'Developing websites that render flawlessly across desktop, tablet, and mobile devices. Applying fluid grid layouts, flex systems, and performance lazy-loading routines.',
    badge: 'RESPONSIVE'
  }
]

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-secondary/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
            [ 05 // CAPABILITIES ]
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
            Services I Offer
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((svc, index) => {
            const Icon = svc.icon
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="cursor-none h-full"
              >
                <SpotlightCard className="p-8 h-full flex flex-col justify-between items-start gap-6 bg-white/2 hover:bg-white/4 border border-white/5 hover:border-accent/20 transition-all">
                  <div className="flex flex-col gap-4">
                    {/* Header: Category Badge and Icon */}
                    <div className="flex justify-between items-center w-full">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full font-bold">
                        {svc.badge}
                      </span>
                      <Icon className="w-6 h-6 text-text-primary/70 group-hover:text-accent transition-colors duration-300" />
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg font-bold text-text-primary mt-2">
                      {svc.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans">
                      {svc.description}
                    </p>
                  </div>

                  {/* Decorative bullet action */}
                  <span className="text-[10px] font-mono tracking-widest text-text-secondary hover:text-text-primary uppercase font-bold mt-4 transition-colors">
                    Explore Details &rarr;
                  </span>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
