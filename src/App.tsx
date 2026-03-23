import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Menu, X, ArrowDown, Cpu } from 'lucide-react'

// Sections
import { AnimatedBackground } from './components/AnimatedBackground'
import { About } from './components/About'
import { Achievements } from './components/Achievements'
import { TechStack } from './components/TechStack'
import { Projects } from './components/Projects'
import { Certificates } from './components/Certificates'
import { Education } from './components/Education'
import { Contact } from './components/Contact'

const HeroVisual = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, x: 30 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative w-full max-w-lg lg:max-w-xl mx-auto hidden md:block"
    >
      <div className="absolute inset-0 bg-[var(--color-primary)] blur-[120px] opacity-30 rounded-full" />
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="relative glass rounded-3xl border border-[rgba(138,43,226,0.3)] p-6 sm:p-8 shadow-[0_0_60px_rgba(138,43,226,0.15)] overflow-hidden"
      >
        {/* Mock MacOS buttons */}
        <div className="flex gap-2.5 mb-8">
          <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f]" />
        </div>
        
        {/* Mock Code Elements */}
        <div className="font-mono text-sm sm:text-base space-y-2.5 text-[var(--color-on-surface-variant)]">
          <p><span className="text-[#ff7b72]">const</span> <span className="text-[#79c0ff]">engineer</span> <span className="text-[#ff7b72]">=</span> {'{'}</p>
          <p className="pl-6"><span className="text-[var(--color-primary)]">name:</span> <span className="text-[#a5d6ff]">"Amrinder Singh"</span>,</p>
          <p className="pl-6"><span className="text-[var(--color-primary)]">titles:</span> [</p>
          <p className="pl-12"><span className="text-[#a5d6ff]">"Master of UI"</span>,</p>
          <p className="pl-12"><span className="text-[#a5d6ff]">"Backend Expert"</span></p>
          <p className="pl-6">],</p>
          <p className="pl-6"><span className="text-[var(--color-primary)]">isAvailable:</span> <span className="text-[#ff7b72]">true</span>,</p>
          <p className="pl-6"><span className="text-[#d2a8ff]">execute</span>() {'{'}</p>
          <p className="pl-12">this.<span className="text-[#d2a8ff]">buildMasterpieces</span>();</p>
          <p className="pl-6">{'}'}</p>
          <p>{'};'}</p>
          <p className="mt-6"><span className="text-[#79c0ff]">engineer</span>.<span className="text-[#d2a8ff]">execute</span>();</p>
          <p className="mt-2 animate-pulse">_</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

const Hero = () => (
  <section id="hero" className="min-h-[90vh] flex flex-col justify-center px-6 relative z-10 w-full max-w-7xl mx-auto pt-20">
    <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
      
      {/* Left side: Text Content inside a glass container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 glass p-8 md:p-12 rounded-[2rem] border border-[var(--color-primary)]/20 shadow-[0_0_40px_rgba(138,43,226,0.1)] relative"
      >
        <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50" />
        
        <h1 className="text-4xl leading-tight font-display font-medium text-[var(--color-on-surface)] md:text-5xl lg:text-6xl tracking-tight">
          Building Digital <br />
          <span className="text-gradient font-bold drop-shadow-lg leading-tight block pb-2 text-5xl md:text-6xl lg:text-7xl mt-2">Masterpieces.</span>
        </h1>
        
        <p className="text-lg text-[var(--color-on-surface-variant)] leading-relaxed mt-6">
          Hi, I'm <strong className="text-[var(--color-on-surface)]">Amrinder Singh</strong>. A visionary Full-Stack Engineer, <strong>Master of UI</strong>, and <strong>Backend Expert</strong>. I architect scalable MERN systems and infuse them with AI-driven capabilities to create unparalleled user experiences.
        </p>
        
        <div className="flex flex-wrap gap-4 pt-4 mt-8">
          <a href="#projects" className="bg-gradient-signature text-[#2C0051] font-bold px-8 py-3.5 rounded-xl flex items-center gap-2 hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(138,43,226,0.3)]">
            View Projects <ChevronRight size={18} />
          </a>
          <a href="#about" className="bg-[var(--color-surface-lowest)] text-white font-medium px-8 py-3.5 rounded-xl flex items-center gap-2 hover:bg-[var(--color-surface-highest)] transition-colors border border-[rgba(76,67,84,0.4)]">
            Read More <ArrowDown size={18} className="animate-bounce mt-1" />
          </a>
        </div>
      </motion.div>

      {/* Right side: Mock Code Editor Visual */}
      <div className="w-full lg:w-1/2">
        <HeroVisual />
      </div>

    </div>
  </section>
)

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const links = ['About', 'Skills', 'Projects', 'Certificates', 'Education']

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0, rootMargin: "-40% 0px -40% 0px" }
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 backdrop-blur-md bg-[rgba(13,13,13,0.7)] border-b border-[var(--color-surface-highest)]">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-signature flex items-center justify-center shadow-[0_0_20px_rgba(138,43,226,0.4)] group-hover:shadow-[0_0_30px_rgba(138,43,226,0.8)] transition-shadow duration-500 text-[#2C0051]">
            <Cpu size={22} className="group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl md:text-2xl text-[var(--color-on-surface)] tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] group-hover:text-white transition-colors duration-300">
              Amrinder
            </span>
            <span className="text-[9px] md:text-[10px] text-[var(--color-primary)] uppercase tracking-[0.25em] font-bold -mt-0.5 opacity-80 group-hover:opacity-100 group-hover:glow-primary transition-all duration-300">
              Digital Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map(link => {
            const sectionId = link.toLowerCase()
            const isActive = activeSection === sectionId
            return (
              <a 
                key={link} 
                href={`#${sectionId}`} 
                className={`text-sm font-medium transition-all relative py-2 ${isActive ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)]'}`}
              >
                {link}
                {isActive && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--color-primary)] shadow-[0_0_12px_rgba(138,43,226,1)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            )
          })}
          <a href="/amar_general_cv.pdf" target="_blank" className="text-sm font-bold bg-[var(--color-surface-lowest)] border border-[var(--color-secondary)]/30 text-[var(--color-secondary)] px-5 py-2 rounded-lg hover:bg-[var(--color-secondary)]/20 transition-all shadow-[0_0_15px_rgba(0,212,255,0.1)] ml-4">
            VIEW CV
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden text-[var(--color-on-surface)]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 flex flex-col items-center gap-6 py-8 border-t border-[rgba(76,67,84,0.15)] bg-[var(--color-background)] shadow-2xl"
          >
            {links.map(link => {
              const sectionId = link.toLowerCase()
              const isActive = activeSection === sectionId
              return (
                <a 
                  key={link} 
                  href={`#${sectionId}`} 
                  className={`font-medium text-xl transition-colors ${isActive ? 'text-[var(--color-primary)] font-bold' : 'text-[var(--color-on-surface-variant)]'}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                  {isActive && <span className="ml-2 text-[var(--color-primary)]">●</span>}
                </a>
              )
            })}
            <a href="/amar_general_cv.pdf" target="_blank" className="mt-4 text-base font-bold bg-[var(--color-surface-lowest)] border border-[var(--color-secondary)]/30 text-[var(--color-secondary)] px-8 py-3 rounded-lg flex items-center justify-center">
              VIEW CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-transparent selection:bg-[var(--color-primary)] selection:text-white overflow-x-hidden transition-colors duration-300">
      <AnimatedBackground />
      <Navbar />
      
      <main className="pb-20 flex flex-col gap-12 lg:gap-24 relative z-10 w-full overflow-hidden">
        <Hero />
        <About />
        <Achievements />
        <TechStack />
        <Projects />
        <Certificates />
        <Education />
        <Contact />
      </main>
    </div>
  )
}

export default App
