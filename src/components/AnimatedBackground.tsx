import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // 1. Mouse Tracking for Parallax Reaction
  useEffect(() => {
    let animationFrameId: number
    const handleMouseMove = (e: MouseEvent) => {
      animationFrameId = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY })
      })
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove)
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('mousemove', handleMouseMove)
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  // 2. High-Density Connected Node Canvas Engine
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    canvas.width = width
    canvas.height = height

    class Node {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      alpha: number
      baseColor: string

      constructor(w: number, h: number) {
        this.x = Math.random() * w
        this.y = Math.random() * h
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.size = Math.random() * 1.5 + 0.5
        this.alpha = Math.random() * 0.5 + 0.2
        this.baseColor = Math.random() > 0.5 ? '0, 212, 255' : '138, 43, 226'
      }

      update(w: number, h: number) {
        this.x += this.vx
        this.y += this.vy
        
        if (this.x < 0) this.x = w
        if (this.x > w) this.x = 0
        if (this.y < 0) this.y = h
        if (this.y > h) this.y = 0
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.baseColor}, ${this.alpha})`
        ctx.shadowBlur = 5
        ctx.shadowColor = `rgba(${this.baseColor}, 0.8)`
        ctx.fill()
        ctx.shadowBlur = 0 // Reset
      }
    }

    const nodes: Node[] = []
    const nodeCount = Math.floor((width * height) / 12000) // Much higher density for a rich web

    for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node(width, height))
    }

    let animationId: number

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      
      // Update and Draw
      nodes.forEach((n) => {
        n.update(width, height)
        n.draw(ctx)
      })

      // Draw Intense Web Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 130) {
             ctx.beginPath()
             ctx.moveTo(nodes[i].x, nodes[i].y)
             ctx.lineTo(nodes[j].x, nodes[j].y)
             // Gradient line based on distance
             const opacity = 0.2 * (1 - dist / 130)
             ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`
             ctx.lineWidth = 0.6
             ctx.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(render)
    }

    render()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Parallax calculations
  const px = (typeof window !== 'undefined') ? (mousePosition.x / window.innerWidth - 0.5) * 50 : 0
  const py = (typeof window !== 'undefined') ? (mousePosition.y / window.innerHeight - 0.5) * 50 : 0

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-[#020205] perspective-1000">
      
      {/* 1. Deep Space Floor Grid (Perspective 3D) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] transform rotateX-[60deg] scale-[2] origin-bottom opacity-60 z-0" />

      {/* 2. Deep Base Environment & Extreme Cinematic Vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_250px_rgba(0,0,0,1)] z-40 pointer-events-none mix-blend-multiply" />

      {/* 3. Extremely Rich Aurora Atmosphere (Volumetric Mist) */}
      <div className="absolute inset-0 z-0 opacity-60 mix-blend-screen">
        <motion.div
          className="absolute -top-[20%] -left-[10%] w-[100vw] h-[90vh] blur-[150px] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(46,16,101,0.8)_0%,transparent_70%)]"
          animate={{ scale: [1, 1.1, 0.9, 1], opacity: [0.6, 0.8, 0.6] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute top-[10%] -right-[15%] w-[110vw] h-[100vh] blur-[160px] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(8,51,68,0.8)_0%,transparent_70%)]"
          animate={{ x: [0, -30, 20, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -bottom-[20%] left-[20%] w-[120vw] h-[80vh] blur-[180px] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(14,116,144,0.6)_0%,transparent_70%)]"
          animate={{ x: [0, 40, -30, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* 4. Strong Powered Focal Point (Right Card / React Core) */}
      <div className="absolute top-[20%] right-[5%] w-[500px] h-[500px] bg-[rgba(0,212,255,0.15)] blur-[120px] rounded-full mix-blend-screen z-10 animate-pulse transition-all" />
      <div className="absolute top-[32%] right-[10%] w-[250px] h-[250px] bg-[rgba(0,212,255,0.30)] blur-[80px] rounded-full mix-blend-screen z-10 drop-shadow-[0_0_100px_rgba(0,212,255,1)]" />

      {/* Soft Text Focal Point (Left Card) */}
      <div className="absolute top-[15%] left-[5%] w-[450px] h-[450px] bg-[rgba(138,43,226,0.18)] blur-[130px] rounded-full mix-blend-screen z-10" />

      {/* 5. Animated Energy Light Beams (Volumetric Shafts passing through space) */}
      <div className="absolute inset-0 mix-blend-screen opacity-50 z-10 pointer-events-none">
        <motion.div 
            className="absolute top-[-30%] left-[15%] w-[40vw] h-[160vh] blur-[80px] transform origin-top rotate-[35deg] bg-gradient-to-b from-[rgba(0,212,255,0.15)] via-[rgba(138,43,226,0.05)] to-transparent"
            animate={{ rotate: [35, 38, 32, 35], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div 
            className="absolute top-[-20%] right-[20%] w-[35vw] h-[150vh] blur-[90px] transform origin-top -rotate-[28deg] bg-gradient-to-b from-[rgba(138,43,226,0.15)] via-[rgba(0,212,255,0.05)] to-transparent"
            animate={{ rotate: [-28, -25, -31, -28], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* 6. High-Density Connected Node Web (Canvas Layer) */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[15] mix-blend-screen opacity-80 pointer-events-none" />

      {/* 7. Massive Orbital Ring System & Energy Trails */}
      <style>{`
        @keyframes dash-forward { to { stroke-dashoffset: -2000; } }
        @keyframes dash-backward { to { stroke-dashoffset: 2000; } }
        @keyframes spin-slow { 100% { transform: rotate(360deg); } }
      `}</style>
      <svg className="absolute inset-0 w-full h-full z-[16] mix-blend-screen pointer-events-none" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="orbit1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#8a2be2" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="orbit2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8a2be2" stopOpacity="0" />
            <stop offset="50%" stopColor="#00d4ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#8a2be2" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Deep background solid orbits */}
        <path d="M -200 800 C 600 1200, 1400 200, 2200 400" stroke="url(#orbit1)" strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M -100 200 C 500 -100, 1200 900, 2100 700" stroke="url(#orbit2)" strokeWidth="1.5" fill="none" opacity="0.5" className="drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]" />
        <path d="M 400 1200 C 800 600, 1200 400, 2000 -100" stroke="url(#orbit1)" strokeWidth="0.5" fill="none" opacity="0.3" />

        {/* Thick Animated Energy Trails cutting across */}
        <path d="M -200 800 C 600 1200, 1400 200, 2200 400" stroke="#00d4ff" strokeWidth="3" fill="none" strokeDasharray="30 200" opacity="0.9" className="animate-[dash-forward_20s_linear_infinite] drop-shadow-[0_0_10px_rgba(0,212,255,1)]" />
        <path d="M -100 200 C 500 -100, 1200 900, 2100 700" stroke="#8a2be2" strokeWidth="4" fill="none" strokeDasharray="50 300" opacity="0.9" className="animate-[dash-backward_25s_linear_infinite] drop-shadow-[0_0_10px_rgba(138,43,226,1)]" />
      </svg>

      {/* 8. Floating Geometric Edge Clusters (Abstract Shards & Wireframes) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
         {/* Top Right Hexagon Cluster */}
         <motion.svg className="absolute top-[10%] right-[3%] w-48 h-48 opacity-40 mix-blend-screen" viewBox="0 0 100 100"
            animate={{ rotate: 360, y: [0, -30, 0] }}
            transition={{ rotate: { duration: 50, repeat: Infinity, ease: "linear" }, y: { duration: 15, repeat: Infinity, ease: "easeInOut" } }}
         >
            <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke="#00d4ff" strokeWidth="0.5" />
            <polygon points="50,15 80,32 80,68 50,85 20,68 20,32" fill="none" stroke="#8a2be2" strokeWidth="0.8" strokeDasharray="4 4" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="#00d4ff" strokeWidth="0.2" />
            <line x1="5" y1="27.5" x2="95" y2="72.5" stroke="#00d4ff" strokeWidth="0.2" />
            <line x1="5" y1="72.5" x2="95" y2="27.5" stroke="#00d4ff" strokeWidth="0.2" />
         </motion.svg>

         {/* Bottom Left Circle Tech Overlay */}
         <motion.svg className="absolute bottom-[10%] left-[2%] w-64 h-64 opacity-30 mix-blend-screen" viewBox="0 0 100 100"
            animate={{ rotate: -360, x: [0, 20, 0] }}
            transition={{ rotate: { duration: 60, repeat: Infinity, ease: "linear" }, x: { duration: 20, repeat: Infinity, ease: "easeInOut" } }}
         >
            <circle cx="50" cy="50" r="45" fill="none" stroke="#8a2be2" strokeWidth="0.5" strokeDasharray="4 12" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#00d4ff" strokeWidth="1" strokeDasharray="20 10" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="#8a2be2" strokeWidth="0.5" />
            <path d="M 50 5 L 50 15 M 50 85 L 50 95 M 5 50 L 15 50 M 85 50 L 95 50" stroke="#00d4ff" strokeWidth="1" />
         </motion.svg>
      </div>

      {/* 9. Holographic Interface Planes (Ghost UI Elements) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {/* Floating tech panel right midground */}
        <motion.div 
            className="absolute top-[40%] right-[3%] w-[350px] h-[200px] border border-[rgba(0,212,255,0.15)] bg-[rgba(0,212,255,0.02)] backdrop-blur-[2px] rounded-xl transform-gpu"
            style={{ rotateX: 30, rotateY: -45, rotateZ: 5, transformStyle: 'preserve-3d' }}
            animate={{ y: [0, -15, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        >
            <div className="absolute top-4 left-4 w-12 h-[2px] bg-[rgba(0,212,255,0.4)]" />
            <div className="absolute top-8 left-4 w-32 h-[1px] bg-[rgba(0,212,255,0.2)]" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-2 border-[rgba(0,212,255,0.2)] rounded-full border-t-[rgba(0,212,255,0.8)] animate-spin" />
            {/* Ghost data bars */}
            <div className="absolute bottom-8 left-4 flex gap-2 items-end h-12 opacity-50">
               <div className="w-1 h-8 bg-[#00d4ff]" />
               <div className="w-1 h-12 bg-[#8a2be2]" />
               <div className="w-1 h-6 bg-[#00d4ff]" />
               <div className="w-1 h-10 bg-[#8a2be2]" />
            </div>
        </motion.div>

        {/* Massive tech framing overlay top-left */}
        <motion.div 
            className="absolute top-[5%] left-[2%] w-[600px] h-[300px] border-l-2 border-t-2 border-[rgba(138,43,226,0.2)] rounded-tl-3xl transform-gpu opacity-40"
            style={{ rotateX: 45, rotateY: 30, rotateZ: -10, transformStyle: 'preserve-3d' }}
        >
            <div className="absolute top-0 left-10 w-[1px] h-[150px] bg-[rgba(138,43,226,0.3)]" />
            <div className="absolute top-10 left-0 w-[200px] h-[1px] bg-[rgba(138,43,226,0.3)]" />
            <div className="absolute top-12 left-12 w-4 h-4 rounded-full bg-[rgba(138,43,226,0.4)] animate-pulse" />
        </motion.div>
      </div>

      {/* Extreme Mouse Parallax Integration Glow */}
      <motion.div
        className="fixed w-[40vw] h-[40vw] rounded-full blur-[160px] mix-blend-screen pointer-events-none opacity-[0.25] bg-gradient-to-r from-[rgba(0,212,255,0.15)] to-[rgba(138,43,226,0.15)] z-[25]"
        animate={{
          x: mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth * 0.2 : 200),
          y: mousePosition.y - (typeof window !== 'undefined' ? window.innerWidth * 0.2 : 200),
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.8 }}
        style={{ top: 0, left: 0 }}
      />
      
      {/* 10. Texture Layer (Cinematic Film Grain) */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay z-[50] pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
      />
    </div>
  )
}
