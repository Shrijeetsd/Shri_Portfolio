import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mail, MapPin, CheckCircle } from 'lucide-react'
import Magnetic from '../components/Magnetic'
import SpotlightCard from '../components/SpotlightCard'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formState.name || !formState.email || !formState.message) return

    setIsSubmitting(true)
    
    try {
      const response = await fetch('https://formspree.io/f/xykqagre', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formState)
      })

      if (response.ok) {
        setSubmitted(true)
        setFormState({ name: '', email: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Formspree error response:', errorData);
        const errorMsg = errorData.error || (errorData.errors && errorData.errors.map((err: any) => err.message).join(', ')) || 'Please check your form settings.';
        alert(`Oops! There was a problem submitting your form: ${errorMsg}`)
      }
    } catch (err: any) {
      console.error('Formspree submit exception:', err);
      alert(`Oops! There was a problem submitting your form: ${err.message || 'Please try again.'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-primary overflow-hidden"
    >
      {/* Decorative floating sphere glow */}
      <div className="absolute bottom-10 left-10 w-[40vw] h-[40vw] rounded-full bg-indigo-950/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
            [ 08 // COLLABORATION PATHWAY ]
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
        </div>

        {/* Split Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 p-8 rounded-2xl glass-effect bg-white/2 border border-white/5">
            <div className="flex flex-col gap-6">
              <h3 className="font-display text-2xl font-bold text-text-primary">Let's build something epic together</h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans">
                Have a project scope in mind or just looking to say hello? Fill out the form or drop me a line directly. I am always open to consulting engagements, engineering contracts, and creative collaborations.
              </p>
            </div>

            {/* Info details */}
            <div className="flex flex-col gap-5 mt-6 sm:mt-0">
              <div className="flex items-center gap-4 text-xs sm:text-sm">
                <div className="p-3 rounded-lg bg-white/3 border border-white/5 text-accent">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-text-secondary">Email</span>
                  <a href="mailto:shrijitdesai8459@gmail.com" className="text-text-primary hover:text-accent font-semibold transition-colors cursor-none">
                    shrijitdesai8459@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs sm:text-sm">
                <div className="p-3 rounded-lg bg-white/3 border border-white/5 text-accent">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-text-secondary">Phone</span>
                  <a href="tel:+918459318217" className="text-text-primary hover:text-accent font-semibold transition-colors cursor-none">
                    +91 84593 18217
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs sm:text-sm">
                <div className="p-3 rounded-lg bg-white/3 border border-white/5 text-accent">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-text-secondary">Location</span>
                  <span className="text-text-primary font-semibold">Pune, Maharashtra</span>
                </div>
              </div>
            </div>

            {/* Footer socials */}
            <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-6 sm:mt-0">
              {[
                { icon: (props: React.SVGProps<SVGSVGElement>) => (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                ), url: 'https://github.com', name: 'GitHub' },
                { icon: (props: React.SVGProps<SVGSVGElement>) => (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                ), url: 'https://linkedin.com', name: 'LinkedIn' },
                { icon: (props: React.SVGProps<SVGSVGElement>) => (
                  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                ), url: 'https://www.instagram.com/shrijit_07?igsh=MTJ0ZGZoNG1iNzdnbA%3D%3D&utm_source=qr', name: 'Instagram' }
              ].map((s) => {
                const Icon = s.icon
                return (
                  <Magnetic key={s.name} strength={0.3}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-text-primary/3 hover:bg-text-primary/10 text-text-secondary hover:text-text-primary transition-all cursor-none border border-text-primary/5"
                      aria-label={`${s.name} Profile`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  </Magnetic>
                )
              })}
            </div>
          </div>

          {/* Right panel: Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-8 h-full bg-white/1 border border-white/5">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 h-full justify-between">
                <div className="flex flex-col gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="form-name" className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                      Full Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full bg-bg-secondary border border-text-primary/10 focus:border-accent rounded-xl px-4 py-3 text-xs sm:text-sm text-text-primary placeholder-text-secondary/40 focus:outline-none transition-all cursor-none"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="form-email" className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                      Email Address
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="hello@domain.com"
                      className="w-full bg-bg-secondary border border-text-primary/10 focus:border-accent rounded-xl px-4 py-3 text-xs sm:text-sm text-text-primary placeholder-text-secondary/40 focus:outline-none transition-all cursor-none"
                    />
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-2 relative">
                    <label htmlFor="form-message" className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                      Project Details
                    </label>
                    <textarea
                      id="form-message"
                      name="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-bg-secondary border border-text-primary/10 focus:border-accent rounded-xl px-4 py-3 text-xs sm:text-sm text-text-primary placeholder-text-secondary/40 focus:outline-none resize-none transition-all cursor-none"
                    />
                  </div>
                </div>

                {/* Status / Submit button */}
                <div className="flex items-center justify-between gap-4 mt-6 pt-4 border-t border-white/5">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="flex items-center gap-2 text-emerald-400 text-xs sm:text-sm font-semibold"
                      >
                        <CheckCircle className="w-5 h-5 shrink-0" />
                        Message sent successfully!
                      </motion.div>
                    ) : (
                      <div className="text-[9px] sm:text-[10px] font-mono text-text-secondary leading-tight max-w-[200px]">
                        By sending, you agree to connect directly via email.
                      </div>
                    )}
                  </AnimatePresence>

                  <Magnetic strength={0.15}>
                    <button
                      type="submit"
                      disabled={isSubmitting || submitted}
                      className={`px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-none
                        ${submitted ? 'bg-emerald-600/30 text-emerald-400 border border-emerald-500/20' : 'bg-gradient-to-r from-accent to-purple-600 text-white hover:scale-105 shadow-[0_0_15px_rgba(99,102,241,0.25)]'}
                        disabled:opacity-50 disabled:pointer-events-none
                      `}
                      data-cursor-text="SEND"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  )
}
