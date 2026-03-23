import { motion } from 'framer-motion'
import { Code, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: "Real Time Online Auction Platform",
    description: "Architected a full-stack auction platform using MERN Stack with JWT Authentication and Role-Based Access Control. Integrated Socket.IO for real-time bidding, live countdowns, and outbid notifications. Implemented an escrow-based secure payment release using Razorpay.",
    tags: ["React", "Node.js", "MongoDB", "Express", "Socket.IO", "Razorpay"],
    github: "https://github.com/Amarmaan01/auction-system",
    link: "",
    image: "/images/auctionsystempreview.png"
  },
  {
    title: "Collaborative Whiteboard AI",
    description: "An AI-powered collaborative whiteboard enabling users to join rooms, draw, take notes, and work together in real-time. Features include AI-generated summaries, video playback, live chat, and dynamic stickers to boost team productivity.",
    tags: ["React", "AI Integration", "WebSockets", "Live Chat", "Frontend"],
    github: "",
    link: "https://collabboard-frontend-eta.vercel.app/",
    image: "/images/colabboardaipreview.png"
  },
  {
    title: "Hobby Hub – Connect & Create",
    description: "A community-driven platform where users can join hobby-based clubs and participate in curated activities. Revamped the user UX and navigation flows, successfully elevating monthly active users by 32% through enhanced engagement loops.",
    tags: ["React", "Node.js", "MongoDB", "Express", "UX Design"],
    github: "https://github.com/Amarmaan01/HobbyHub",
    link: "",
    image: "/images/hobbyhubpreview.png"
  },
  {
    title: "Habit-Flow",
    description: "An intelligent habit tracker that monitors progress, provides highly customized summaries, and dynamically motivates users. Designed to keep users on the right track with persistent reminders and beautiful data visualizations.",
    tags: ["React", "Node.js", "MongoDB", "Tracking"],
    github: "https://github.com/Amarmaan01/Habit-Flow",
    link: "",
    image: "/images/habitflowpreview.png"
  }
]

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative z-10 w-full max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="inline-block px-4 py-2 rounded-full surface-lowest border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm font-medium tracking-wide mb-4 pointer-events-none">
          PORTFOLIO
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-on-surface)]">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-[var(--color-on-surface-variant)] mt-4 max-w-2xl text-lg">
          A selection of my best architectural work, demonstrating expertise in AI integration, real-time WebSockets, and complex backend logic.
        </p>
      </motion.div>

      <div className="flex flex-col gap-12">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`group relative glass p-8 rounded-3xl flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center hover:bg-[var(--color-surface-high)] border border-[var(--color-surface-highest)] hover:border-[var(--color-primary)] transition-all duration-300`}
          >
            {/* Visual representation / Mock Image area */}
            <div className="w-full md:w-1/2 aspect-video rounded-xl bg-[var(--color-surface-highest)] overflow-hidden relative shadow-lg group-hover:shadow-[0_0_30px_rgba(138,43,226,0.15)] transition-shadow">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 800 450" fill="%232A2A2A"><text x="50%" y="50%" fill="%23CFC2D7" font-family="sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle">Preview Unavailable</text></svg>'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/10 to-[var(--color-secondary)]/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="w-full md:w-1/2 space-y-6">
              <h3 className="text-3xl font-bold font-display text-[var(--color-on-surface)] group-hover:text-[var(--color-secondary)] transition-colors">
                {project.title}
              </h3>
              
              <div className="p-5 rounded-xl bg-[var(--color-surface-low)] border border-[rgba(76,67,84,0.15)] text-[var(--color-on-surface-variant)] leading-relaxed shadow-inner font-medium">
                {project.description}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-sm font-bold text-[var(--color-secondary)] hover:text-[#3CD7FF] bg-[var(--color-surface-high)] px-3 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-4 border-t border-[rgba(76,67,84,0.2)]">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[var(--color-on-surface)] hover:text-[var(--color-primary)] transition-colors">
                    <Code size={20} />
                    <span className="font-bold">Source Code</span>
                  </a>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[var(--color-on-surface)] hover:text-[var(--color-secondary)] transition-colors">
                    <ExternalLink size={20} />
                    <span className="font-bold">Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
