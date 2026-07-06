import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import type { Project } from '../components/ProjectCard'
import ProjectPopup from '../components/ProjectPopup'

const categories = ['All', 'Full Stack', 'Frontend', 'Backend']

const projectData: Project[] = [
  {
    id: 1,
    title: 'webuy',
    description: 'Full-stack dynamic laptop buyback and recycling platform live on webuytech.in.',
    longDescription: 'webuy is a modern, responsive, and dynamic Full-Stack Laptop Buyback Platform designed to evaluate the residual value of used and corporate laptops dynamically based on hardware health, configuration, and cosmetic condition. Implements pricing setting rules and pickup logs, hosted live on webuytech.in.',
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Hostinger'],
    category: 'Full Stack',
    image: '/webuy_screenshot.png',
    demoUrl: 'https://webuytech.in',
    githubUrl: 'https://github.com/Shrijeetsd',
    features: [
      'Dynamic Valuation Engine calculating instant buyback price quotes.',
      'Onboarding Wizard guide step process to record hardware grading.',
      'Unified admin Configuration Panel managing settings grids.'
    ],
    icon: 'laptop'
  },
  {
    id: 2,
    title: 'Shop.link',
    description: 'SaaS platform turning Google Sheets into stores with WhatsApp checkout.',
    longDescription: 'Shop.link is a SaaS-based e-commerce platform that allows merchants to convert any Google Sheet into a fully functional online store. It integrates a WhatsApp-based checkout flow, supports custom subdomains, and features real-time database synchronization.',
    tags: ['Next.js', 'React.js', 'Google Sheets API', 'MongoDB Atlas', 'Vercel'],
    category: 'Full Stack',
    image: '/shoplink_screenshot.png',
    demoUrl: 'https://github.com/Shrijeetsd/Shop.link',
    githubUrl: 'https://github.com/Shrijeetsd/Shop.link',
    features: [
      'Turns Google Sheets rows into active catalog collections.',
      'Saves order data and passes summaries directly to WhatsApp APIs.',
      'Supports custom subdomains and fast cloud hosting deployment.'
    ],
    icon: 'shopping-bag'
  },
  {
    id: 3,
    title: 'Hospital Management System',
    description: 'Clinical database portal built on Angular, Spring Boot, and MySQL.',
    longDescription: 'A complete hospital database and clinical tracking site. Built with Angular templates on the frontend, Spring Boot server paths on the backend, and MySQL queries to store medical staff and user appointment bookings securely.',
    tags: ['Angular', 'Spring Boot', 'Java', 'MySQL', 'REST APIs'],
    category: 'Full Stack',
    image: '/hospital_screenshot.png',
    demoUrl: 'https://github.com/Shrijeetsd/Hospital-Mangt.-System-Angular-Java',
    githubUrl: 'https://github.com/Shrijeetsd/Hospital-Mangt.-System-Angular-Java',
    features: [
      'Modular Angular pages to handle reception desks and patient charts.',
      'Robust Java backend architecture managing user authentication details.',
      'Connected and querying relational MySQL databases.'
    ],
    icon: 'activity'
  },
  {
    id: 4,
    title: 'Dentee Dental Clinic',
    description: 'A dental hospital portal for doctor slots and patient tracking.',
    longDescription: 'Dentee is a patient care tracker designed for dental practices. It maps doctor appointment rosters, logs visitor symptoms, and offers custom doctor calendar controls built on TypeScript.',
    tags: ['TypeScript', 'React.js', 'Node.js', 'Tailwind CSS'],
    category: 'Frontend',
    image: '/dentee_screenshot.png',
    demoUrl: 'https://github.com/Shrijeetsd/Dentee--Dental-Clinic-Hospital',
    githubUrl: 'https://github.com/Shrijeetsd/Dentee--Dental-Clinic-Hospital',
    features: [
      'Interactive appointments booking widgets.',
      'Clean data mapping panels styled using Tailwind CSS layers.',
      'TypeScript validation enforcing database integrity rules.'
    ],
    icon: 'calendar'
  },
  {
    id: 5,
    title: 'Max Impact NGO',
    description: 'A corporate web platform for managing non-profit organization drives.',
    longDescription: 'Max-Impact-NGO is a sleek, responsive landing and portal platform for managing charity drives, community events, and user donation details.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Git'],
    category: 'Frontend',
    image: '/maximpact_screenshot.png',
    demoUrl: 'https://github.com/Shrijeetsd/Max-Impact-NGO',
    githubUrl: 'https://github.com/Shrijeetsd/Max-Impact-NGO',
    features: [
      'Designed responsive UI layouts with modern frontend standards.',
      'Sleek landing sections showing non-profit organization achievements.',
      'Integrated interactive donation grids and contact forms.'
    ],
    icon: 'heart'
  },
  {
    id: 6,
    title: 'Cosmetic Shop',
    description: 'An online e-commerce store portal for cosmetics and beauty items.',
    longDescription: 'A Java web store implementation that handles shopping cart checkouts, inventory stock controls, and order dispatch pipelines.',
    tags: ['Java', 'Servlet', 'JSP', 'MySQL', 'JDBC'],
    category: 'Backend',
    image: 'from-amber-600 via-orange-950 to-neutral-950',
    demoUrl: 'https://github.com/Shrijeetsd/Cosmetic-shop',
    githubUrl: 'https://github.com/Shrijeetsd/Cosmetic-shop',
    features: [
      'Java Servlet pipelines handling product checkouts and transactions.',
      'Relational database connections storing orders and stock data.',
      'Custom styled product listing catalogs and user pages.'
    ],
    icon: 'sparkles'
  }
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects = projectData.filter((project) => {
    if (activeFilter === 'All') return true
    return project.category === activeFilter
  })

  return (
    <section
      id="projects"
      className="relative w-full py-24 sm:py-32 px-6 md:px-12 bg-bg-primary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Header content section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
              [ 04 // ENGINEERED SOLUTIONS ]
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              Featured Projects
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded" />
          </div>

          {/* Filter Categories buttons bar */}
          <div className="flex flex-wrap gap-2 bg-white/2 border border-white/5 p-1 rounded-xl backdrop-blur-sm z-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`relative px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-none
                  ${activeFilter === cat ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}
                `}
              >
                {activeFilter === cat && (
                  <motion.span
                    layoutId="activeFilterPill"
                    className="absolute inset-0 bg-white/10 rounded-lg -z-10 border border-white/5 shadow-inner"
                    transition={{ type: 'spring', damping: 20, stiffness: 220 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Layout grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  onOpenDetails={setSelectedProject}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Details Popup Modal */}
      <ProjectPopup
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
