import { motion } from 'framer-motion'
import { FileText, Download, ExternalLink } from 'lucide-react'

// Dummy certificates that point to the public/documents/ folder which the USER will populate
const certificates = [
  {
    title: "Cloud Computing Mastery",
    issuer: "NPTEL",
    path: "/documents/cloud-computing.pdf",
    date: "Nov 2025",
    description: "Deep dive into scalable cloud infrastructures, distributed systems, and modern deployment models."
  },
  {
    title: "ChatGPT-4 Prompt Engineering & Gen-AI",
    issuer: "Infosys",
    path: "/documents/infosys-chatgpt.pdf",
    date: "Aug 2025",
    description: "Advanced techniques in leveraging Large Language Models to architect robust, AI-powered applications."
  },
  {
    title: "Build Generative AI Apps",
    issuer: "Infosys",
    path: "/documents/infosys-ai.pdf",
    date: "Aug 2025",
    description: "Hands-on construction of Gen-AI solutions emphasizing intelligent logic and predictive modeling."
  },
  {
    title: "Network Communication Fundamentals",
    issuer: "Coursera",
    path: "/documents/coursera-network.pdf",
    date: "Dec 2024",
    description: "Core understanding of network protocols, ensuring deep backend architecture optimizations."
  },
  {
    title: "Elite Cyber Security Hackathon",
    issuer: "CTF Challenge",
    path: "/documents/achievement.pdf",
    date: "Mar 2024",
    description: "Showcased devastating problem-solving skills by securing 6 out of 6 flags in a high-pressure environment."
  }
]

export const Certificates = () => {
  return (
    <section id="certificates" className="py-24 px-6 relative z-10 w-full max-w-7xl mx-auto">
      
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-[var(--color-surface-highest)] pb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-2 rounded-full surface-lowest border border-[var(--color-secondary)]/20 text-[var(--color-secondary)] text-sm font-medium tracking-wide mb-4 pointer-events-none">
            CREDENTIALS
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-on-surface)]">
            Certificates &amp; <br /><span className="text-gradient">Resume</span>
          </h2>
        </motion.div>

        {/* CV Download / View Section CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-0 flex flex-col items-start md:items-end gap-4"
        >
          <p className="text-[var(--color-on-surface-variant)] text-right hidden md:block max-w-xs">
            Download my comprehensive CV outlining my complete work history.
          </p>
          <div className="flex gap-4">
            <a 
              href="/sahil_general_cv.pdf" 
              target="_blank" 
              className="bg-[var(--color-surface-highest)] border border-[var(--color-surface-highest)] text-[var(--color-on-surface)] px-6 py-3 rounded-lg flex items-center gap-2 hover:border-[var(--color-primary)] transition-all"
            >
              <ExternalLink size={18} /> View CV
            </a>
            <a 
              href="/sahil_general_cv.pdf" 
              download 
              className="bg-gradient-signature text-[#2C0051] font-bold px-6 py-3 rounded-lg flex items-center gap-2 hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(138,43,226,0.2)]"
            >
              <Download size={18} /> Download CV
            </a>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group glass p-6 rounded-2xl border border-[var(--color-surface-highest)] flex flex-col justify-between h-full hover:border-[var(--color-secondary)] transition-all"
          >
            <div>
              <div className="w-12 h-12 rounded-full bg-[var(--color-surface-high)] flex items-center justify-center text-[var(--color-secondary)] mb-6 group-hover:scale-110 transition-transform">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-on-surface)] leading-snug">
                {cert.title}
              </h3>
              <p className="text-[13px] font-semibold text-[var(--color-primary)] mt-2">
                {cert.issuer} • {cert.date}
              </p>
              {cert.description && (
                <p className="text-sm text-[var(--color-on-surface-variant)] leading-relaxed mt-4 italic border-l-2 border-[var(--color-surface-highest)] pl-3">
                  "{cert.description}"
                </p>
              )}
            </div>
            
            <div className="mt-8 flex gap-3 pt-4 border-t border-[rgba(76,67,84,0.1)]">
              <a 
                href={cert.path} 
                target="_blank"
                className="flex-1 text-center py-2 rounded-md bg-[var(--color-surface-low)] text-xs font-semibold text-[var(--color-on-surface)] hover:text-[var(--color-secondary)] transition-colors border border-transparent hover:border-[var(--color-secondary)]/30"
              >
                VIEW PDF
              </a>
              <a 
                href={cert.path} 
                download
                className="flex-1 text-center py-2 rounded-md bg-[var(--color-surface-lowest)] border border-[rgba(76,67,84,0.3)] text-xs font-semibold text-[var(--color-on-surface)] hover:bg-[var(--color-surface-highest)] transition-colors"
              >
                DOWNLOAD
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
