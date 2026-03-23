import { motion } from 'framer-motion'

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative z-10 w-full max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 space-y-6"
        >
          <div className="inline-block px-4 py-2 rounded-full surface-lowest border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium tracking-wide mb-2 pointer-events-none">
            ABOUT ME
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-on-surface)]">
            Engineering Code &amp; <br />
            <span className="text-gradient">Architecting the Future.</span>
          </h2>
          <div className="space-y-4 text-[var(--color-on-surface-variant)] leading-relaxed text-lg">
            <p>
              I am Amrinder Singh, a highly driven Full-Stack Engineer and 3rd-year B.Tech CSE student at Lovely Professional University. I specialize in bridging the gap between sophisticated aesthetics and deep technical implementations.
            </p>
            <p>
              As a <strong>Master of UI</strong> and a <strong>Backend Expert</strong>, I command the MERN stack with unparalleled precision—architecting real-time auction systems, collaborative AI whiteboards, and highly optimized scalable architectures.
            </p>
            <p className="border-l-4 border-[var(--color-secondary)] pl-4 italic bg-[var(--color-surface-low)] py-2 pr-2 rounded-r-lg">
              "My strength lies in my relentless <strong>Problem Solving</strong> ability—having solved over <strong>200+ DSA problems</strong>, captured 6/6 flags in cybersecurity hackathons, and holding a <strong>4-Star rating</strong> on HackerRank in C++."
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 w-full lg:pl-10"
        >
          <div className="relative w-full aspect-square md:aspect-[4/5] lg:aspect-[3/4] rounded-[2.5rem] overflow-hidden glass border border-[rgba(76,67,84,0.3)] shadow-[0_0_60px_rgba(138,43,226,0.15)] group">
            <img 
              src="/images/profile.png" 
              alt="Amrinder Singh Profile" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            {/* Dark gradient overlay mapping flawlessly to the dark tech theme */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#02040f] via-[rgba(2,4,15,0.05)] to-transparent opacity-90" />
            <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(138,43,226,0.2)] pointer-events-none mix-blend-screen" />
            
            <div className="absolute bottom-8 left-8 right-8 text-left">
               <h3 className="text-3xl lg:text-4xl font-bold font-display text-[var(--color-on-surface)] group-hover:text-[var(--color-primary)] transition-colors drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                 Amrinder Singh
               </h3>
               <div className="h-1 w-12 bg-[var(--color-primary)] rounded-full mt-4 mb-3" />
               <p className="text-[var(--color-secondary)] font-bold text-sm tracking-[0.2em] uppercase drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                 Visionary Developer
               </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
