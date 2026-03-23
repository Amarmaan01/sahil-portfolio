import { motion } from 'framer-motion'
import { Terminal, Code, Cpu, Database, Cloud } from 'lucide-react'

// Redesigned structured skills data
const skillCategories = [
  {
    title: "Languages & Core",
    icon: <Code size={20} className="text-[var(--color-primary)]" />,
    skills: [
      { name: "JavaScript", desc: "Dynamic Logic & scripting" },
      { name: "TypeScript", desc: "Strictly typed large-scale logic" },
      { name: "Python", desc: "Machine Learning & scripting" },
      { name: "C++", desc: "Performance & DSA (4-Star)" }
    ]
  },
  {
    title: "Frontend Elegance",
    icon: <Terminal size={20} className="text-[#00D4FF]" />,
    skills: [
      { name: "React.js", desc: "Component architecture & UI" },
      { name: "Next.js", desc: "SSR & optimized loading" },
      { name: "Tailwind CSS", desc: "Pixel-perfect atomic styling" },
      { name: "Framer Motion", desc: "Complex element animations" }
    ]
  },
  {
    title: "Backend Muscle",
    icon: <Database size={20} className="text-[#ffb873]" />,
    skills: [
      { name: "Node.js", desc: "Asynchronous runtime" },
      { name: "Express", desc: "RESTful API engineering" },
      { name: "MongoDB", desc: "NoSQL scalable storage" },
      { name: "Socket.IO", desc: "Real-time bi-directional comms" }
    ]
  },
  {
    title: "Architecture & DevOps",
    icon: <Cloud size={20} className="text-[#ff8a8a]" />,
    skills: [
      { name: "Docker", desc: "Containerized deployments" },
      { name: "AWS", desc: "Cloud infrastructure hosting" },
      { name: "Git", desc: "VCS & CI/CD workflows" },
      { name: "Networking", desc: "Protocol optimization & security" }
    ]
  }
]

export const TechStack = () => {
  return (
    <section id="skills" className="py-32 px-6 relative z-10 w-full max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <div className="inline-block px-4 py-2 rounded-full surface-lowest border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium tracking-wide mb-4 pointer-events-none">
          ARSENAL
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-on-surface)]">
          Technical <span className="text-gradient">Expertise</span>
        </h2>
        <p className="text-[var(--color-on-surface-variant)] mt-4 max-w-2xl mx-auto">
          Not just syntax—I leverage these tools functionally to construct scalable backends and immersive frontend experiences.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIdx * 0.15, duration: 0.6, ease: "easeOut" }}
            className="group relative glass rounded-3xl p-8 border border-[var(--color-surface-highest)] hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-surface-high)]/60 transition-all duration-500 shadow-2xl hover:shadow-[0_0_40px_rgba(138,43,226,0.1)]"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-surface-lowest)] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
                {category.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-[var(--color-on-surface)]">
                {category.title}
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.skills.map((skill, idx) => (
                <motion.div 
                  key={skill.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIdx * 0.15 + idx * 0.1 }}
                  className="bg-[var(--color-surface-lowest)] border border-[rgba(76,67,84,0.2)] rounded-2xl p-4 hover:border-[var(--color-secondary)]/50 hover:bg-[var(--color-surface-highest)] transition-all cursor-default"
                >
                  <p className="font-bold text-[var(--color-on-surface)] text-lg mb-1">{skill.name}</p>
                  <p className="text-xs text-[var(--color-on-surface-variant)] leading-tight">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
