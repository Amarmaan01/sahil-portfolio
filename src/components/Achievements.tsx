import { motion } from 'framer-motion'
import { Trophy, Flame, Target, GitMerge } from 'lucide-react'

const achievements = [
  {
    icon: <Flame size={32} className="text-[#ffb873]" />,
    title: "100+ DSA Problems",
    description: "Mastered core data structures and algorithms, establishing extreme problem-solving efficiency.",
    stat: "200+"
  },
  {
    icon: <Target size={32} className="text-[#00D4FF]" />,
    title: "LeetCode 30-Day Streak",
    description: "Consistent daily problem solving, maintaining algorithmic sharpness and code optimization habits.",
    stat: "30 Days"
  },
  {
    icon: <GitMerge size={32} className="text-[#8A2BE2]" />,
    title: "GitHub Endurance",
    description: "Relentless shipping of code. Building microservices, AI apps, and open-source contributions daily.",
    stat: "50+ Commits"
  },
  {
    icon: <Trophy size={32} className="text-[#FFD700]" />,
    title: "HackerRank & CTF",
    description: "4-Star C++ Coder & 2-Star Java. Captured 6/6 Flags in elite Cybersecurity Hackathon.",
    stat: "Top Tier"
  }
]

export const Achievements = () => {
  return (
    <section className="py-24 px-6 relative z-10 w-full max-w-7xl mx-auto border-t border-b border-[var(--color-surface-highest)] bg-[var(--color-surface-low)]/30 my-16">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-block px-4 py-2 rounded-full surface-lowest border border-[var(--color-secondary)]/20 text-[var(--color-secondary)] text-sm font-medium tracking-wide mb-4 pointer-events-none">
          PERFORMANCE & STREAKS
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-on-surface)]">
          Unrelenting <span className="text-gradient">Consistency.</span>
        </h2>
        <p className="text-[var(--color-on-surface-variant)] mt-4 max-w-2xl mx-auto text-lg">
          My dedication verified through data. Building skills with extreme persistence and daily technical challenges.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass rounded-3xl p-8 flex flex-col items-center text-center gap-6 border border-[rgba(76,67,84,0.1)] hover:border-[var(--color-primary)]/50 hover:bg-[var(--color-surface-high)] transition-all group"
          >
            <div className="w-20 h-20 rounded-2xl bg-[var(--color-surface-highest)] flex items-center justify-center group-hover:scale-110 group-hover:glow-primary transition-all duration-300">
              {item.icon}
            </div>
            
            <div className="space-y-2">
              <h3 className="text-4xl font-display font-bold text-[var(--color-on-surface)] group-hover:text-[var(--color-primary)] transition-colors">
                {item.stat}
              </h3>
              <p className="text-xl font-bold text-[var(--color-on-surface-variant)]">{item.title}</p>
            </div>
            
            <p className="text-sm text-[var(--color-on-surface-variant)] leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
