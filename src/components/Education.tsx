import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, School } from 'lucide-react'

const education = [
  {
    institution: "Lovely Professional University",
    location: "Punjab, India",
    degree: "Bachelor of Technology - Computer Science and Engineering",
    score: "CGPA: 7.61",
    date: "Aug 2023 - Present",
    icon: <GraduationCap size={24} className="text-[var(--color-primary)]" />
  },
  {
    institution: "Shri Guru Gobind Singh School",
    location: "Fazilka, Punjab",
    degree: "Intermediate (Class XII)",
    score: "Percentage: 89%",
    date: "Mar 2022",
    icon: <BookOpen size={24} className="text-[var(--color-secondary)]" />
  },
  {
    institution: "Saints Public High School",
    location: "Fazilka, Punjab",
    degree: "Matriculation (Class X)",
    score: "Percentage: 95%",
    date: "Mar 2020",
    icon: <School size={24} className="text-[#ffb873]" />
  }
]

export const Education = () => {
  return (
    <section id="education" className="py-24 px-6 relative z-10 w-full max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 text-center md:text-left"
      >
        <div className="inline-block px-4 py-2 rounded-full surface-lowest border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium tracking-wide mb-4 pointer-events-none">
          ACADEMICS
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-on-surface)]">
          Education &amp; <span className="text-gradient">Background</span>
        </h2>
      </motion.div>

      <div className="relative border-l border-[var(--color-surface-highest)] ml-4 md:ml-8 gap-12 flex flex-col">
        {education.map((edu, idx) => (
          <motion.div 
            key={edu.degree}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            className="relative pl-10 md:pl-16 group"
          >
            {/* Timeline Node */}
            <div className="absolute left-[-20px] top-1 w-10 h-10 rounded-full bg-[var(--color-surface-low)] border-2 border-[var(--color-primary)]/30 flex items-center justify-center group-hover:border-[var(--color-primary)] group-hover:glow-primary transition-all duration-300 z-10">
              {edu.icon}
            </div>

            <div className="glass p-6 md:p-8 rounded-3xl border border-[rgba(76,67,84,0.15)] hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-surface-high)]/50 transition-all duration-300 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)]/5 blur-[80px] rounded-full pointer-events-none group-hover:bg-[var(--color-secondary)]/10 transition-colors" />
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4 relative z-10">
                <div>
                  <h3 className="text-2xl font-bold font-display text-[var(--color-on-surface)]">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-[var(--color-primary)] font-medium mt-1">
                    {edu.institution}
                  </p>
                </div>
                <div className="text-left md:text-right shrink-0">
                  <span className="inline-block px-3 py-1 rounded-md bg-[var(--color-surface-lowest)] text-[var(--color-secondary)] text-sm font-bold border border-[var(--color-secondary)]/20">
                    {edu.date}
                  </span>
                </div>
              </div>

              <div className="flex gap-4 mt-6 relative z-10">
                <span className="px-4 py-2 rounded-xl bg-[var(--color-surface-lowest)] text-[var(--color-on-surface-variant)] text-sm font-medium border border-[rgba(76,67,84,0.3)]">
                  {edu.location}
                </span>
                <span className="px-4 py-2 rounded-xl bg-gradient-signature text-[#2C0051] text-sm font-bold shadow-[0_0_15px_rgba(138,43,226,0.2)]">
                  {edu.score}
                </span>
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
