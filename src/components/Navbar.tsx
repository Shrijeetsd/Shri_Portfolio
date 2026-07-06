import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react'
import Magnetic from './Magnetic'

const navLinks = [
  { name: 'Home', id: '#home' },
  { name: 'About', id: '#about' },
  { name: 'Projects', id: '#projects' },
  { name: 'Experience', id: '#experience' },
  { name: 'Skills', id: '#skills' },
  { name: 'Contact', id: '#contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('#home')
  const [navVisible, setNavVisible] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('light') ? 'light' : 'dark'
    }
    return 'dark'
  })

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    if (nextTheme === 'light') {
      document.documentElement.classList.add('light')
      localStorage.setItem('theme', 'light')
    } else {
      document.documentElement.classList.remove('light')
      localStorage.setItem('theme', 'dark')
    }
  }

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Determine if navbar should hide or show
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setNavVisible(false) // Scrolling down
      } else {
        setNavVisible(true) // Scrolling up
      }

      setScrolled(currentScrollY > 50)
      lastScrollY = currentScrollY
    }

    // Scroll spy for active section highlight
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // Center trigger range
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    // Observe sections
    const sections = ['home', 'about', 'projects', 'experience', 'skills', 'contact']
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const target = document.querySelector(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-4
          ${navVisible ? 'translate-y-0' : '-translate-y-full'}
          ${scrolled ? 'backdrop-blur-md bg-bg-primary/60 border-b border-text-primary/5 py-3' : 'bg-transparent py-5'}
        `}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 group cursor-none"
            aria-label="Portfolio Home"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-accent to-purple-500 flex items-center justify-center font-mono font-bold text-sm text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:scale-105 transition-transform">
              S
            </div>
            <span className="font-display font-semibold tracking-wider text-sm hidden sm:inline-block">
              SHREE<span className="text-accent font-bold">.</span>DEV
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/3 border border-white/5 rounded-full px-1.5 py-1 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.name}
                  href={link.id}
                  onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative px-4 py-1.5 text-xs uppercase tracking-wider font-semibold transition-colors duration-300 rounded-full cursor-none
                    ${isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}
                  `}
                >
                  {/* Sliding active pill indicator */}
                  {isActive && (
                    <span className="absolute inset-0 bg-text-primary/10 rounded-full -z-10 shadow-[0_0_15px_rgba(255,255,255,0.05)] border border-text-primary/10" />
                  )}
                  {link.name}
                </a>
              )
            })}
          </nav>

          {/* Call To Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-text-primary/10 glass-effect text-text-secondary hover:text-text-primary hover:border-text-primary/20 transition-all cursor-none"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Magnetic strength={0.25}>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-effect text-xs uppercase font-bold tracking-widest px-5 py-2.5 rounded-full hover:bg-text-primary hover:text-bg-primary hover:border-transparent transition-all flex items-center gap-1.5 cursor-none"
                data-cursor-text="RESUME"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu & Theme Toggle Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-text-primary/10 glass-effect text-text-primary hover:bg-text-primary/5 cursor-none"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              className="p-2 rounded-lg text-text-primary hover:bg-text-primary/5 cursor-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 bg-bg-primary/95 backdrop-blur-lg flex flex-col justify-center items-center gap-8 px-6 transition-all duration-500 ease-in-out md:hidden
          ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
        `}
      >
        <div className="flex flex-col gap-6 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.id}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`text-2xl font-display font-medium tracking-wide uppercase transition-colors
                ${activeSection === link.id ? 'text-accent' : 'text-text-secondary hover:text-text-primary'}
              `}
            >
              {link.name}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setMobileMenuOpen(false)
            }}
            className="mt-4 px-8 py-3 bg-gradient-to-r from-accent to-purple-600 rounded-full font-bold uppercase tracking-wider text-sm text-center shadow-[0_4px_15px_rgba(99,102,241,0.4)] text-white"
          >
            Download Resume
          </a>
        </div>
      </div>
    </>
  )
}
