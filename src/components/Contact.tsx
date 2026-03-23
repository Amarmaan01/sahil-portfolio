import { motion } from 'framer-motion'
import { Send, Code, Users, Mail, Phone } from 'lucide-react'

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative z-10 w-full max-w-4xl mx-auto mb-20">
      <div className="glass rounded-3xl p-8 md:p-12 border border-[var(--color-primary)]/20 shadow-[0_0_40px_rgba(138,43,226,0.05)] text-center sm:text-left">
        
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-on-surface)]">
              Let's <span className="text-gradient">Connect</span>
            </h2>
            <p className="text-[var(--color-on-surface-variant)] text-lg leading-relaxed">
              Ready to construct master-level architectures? I'm open to discussing new projects, roles, and creative ideas. Let's build the future together.
            </p>

            <div className="flex flex-col gap-4 mt-8">
              <a href="mailto:amrindersingh.asm@gmail.com" className="flex items-center gap-4 text-[var(--color-on-surface)] hover:text-[var(--color-primary)] transition-colors group">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface-high)] flex items-center justify-center group-hover:bg-[var(--color-primary)]/20 transition-colors">
                  <Mail size={18} />
                </div>
                <span className="font-medium">amrindersingh.asm@gmail.com</span>
              </a>
              <a href="tel:+918288877178" className="flex items-center gap-4 text-[var(--color-on-surface)] hover:text-[var(--color-secondary)] transition-colors group">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface-high)] flex items-center justify-center group-hover:bg-[var(--color-secondary)]/20 transition-colors">
                  <Phone size={18} />
                </div>
                <span className="font-medium">+91-8288877178</span>
              </a>
              <a href="https://github.com/Amarmaan01" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-[var(--color-on-surface)] hover:text-[var(--color-secondary)] transition-colors group">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface-high)] flex items-center justify-center group-hover:bg-[var(--color-secondary)]/20 transition-colors">
                  <Code size={18} />
                </div>
                <span className="font-medium">github.com/Amarmaan01</span>
              </a>
              <a href="https://www.linkedin.com/in/Amrinder2002" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-[var(--color-on-surface)] hover:text-[var(--color-primary)] transition-colors group">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface-high)] flex items-center justify-center group-hover:bg-[var(--color-primary)]/20 transition-colors">
                  <Users size={18} />
                </div>
                <span className="font-medium">linkedin.com/in/Amrinder2002</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-[var(--color-surface-lowest)] border border-[rgba(76,67,84,0.3)] text-[var(--color-on-surface)] px-4 py-4 rounded-xl focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all placeholder:text-[var(--color-on-surface-variant)]/50"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-[var(--color-surface-lowest)] border border-[rgba(76,67,84,0.3)] text-[var(--color-on-surface)] px-4 py-4 rounded-xl focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all placeholder:text-[var(--color-on-surface-variant)]/50"
                />
              </div>
              <div>
                <textarea 
                  placeholder="Your Message" 
                  rows={4}
                  className="w-full bg-[var(--color-surface-lowest)] border border-[rgba(76,67,84,0.3)] text-[var(--color-on-surface)] px-4 py-4 rounded-xl focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] transition-all resize-none placeholder:text-[var(--color-on-surface-variant)]/50"
                />
              </div>
              <button className="w-full bg-gradient-signature text-[#2C0051] font-bold px-6 py-4 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                <Send size={18} /> Send Message
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
      
      <div className="text-center mt-12 text-sm text-[var(--color-on-surface-variant)]">
        <p>© {new Date().getFullYear()} Amrinder Singh. Constructed with zero-compromise precision.</p>
      </div>
    </section>
  )
}
