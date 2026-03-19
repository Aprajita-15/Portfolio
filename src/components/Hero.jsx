import { motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'
// 👇 Step 1: Copy your photo to src/assets/profile.jpg then uncomment:
 import profileImg from '../assets/profile.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-violet-600/20 top-10 -left-20" />
      <div className="orb w-80 h-80 bg-cyan-500/15 bottom-10 right-0" />
      <div className="orb w-60 h-60 bg-purple-800/25 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT: Text Content ── */}
          <div className="order-2 lg:order-1">
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-violet-500/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-violet-300 tracking-wider">
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-4"
            >
              <span className="text-white">Hi, I'm</span><br />
              <span className="gradient-text">Aprajita</span><br />
              <span className="text-white">Deep</span>
            </motion.h1>

            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-12 bg-gradient-to-r from-violet-500 to-transparent" />
              <span className="font-display font-semibold text-lg text-violet-300 tracking-wide">
                Full Stack Developer
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={3}
              className="text-white/60 font-body text-base md:text-lg leading-relaxed mb-10 max-w-lg"
            >
              Passionate MERN stack developer with a strong foundation in DSA.
              I craft scalable web applications — from intuitive UIs to robust
              backend systems — with a focus on clean code and real-world impact.
            </motion.p>

            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={4}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a href="#projects" className="btn-primary text-white inline-flex items-center gap-2">
                View Projects
                <ArrowDown size={16} className="animate-bounce" />
              </a>

      
              <a
                href="https://drive.google.com/file/d/1iG4f0zvBflP7LV8Gel4dEgLL8zBlaKar/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-white inline-flex items-center gap-2"
              >
                <Download size={16} />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={5}
              className="flex items-center gap-4"
            >
              {[
                { icon: Github,   href: 'https://github.com/Aprajita-15',      label: 'GitHub'   },
                { icon: Linkedin, href: 'https://linkedin.com/in/aprajita123', label: 'LinkedIn' },
                { icon: Mail,     href: 'mailto:aprajitadeep04@gmail.com',     label: 'Email'    },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 glass glass-hover rounded-xl text-white/60 hover:text-violet-300
                             hover:border-violet-500/40 transition-all duration-300 hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              ))}
              <span className="text-white/20 font-mono text-xs ml-2">// Let's connect</span>
            </motion.div>
          </div>

          {/* ── RIGHT: Profile Image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow ring behind image */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-purple-600 to-cyan-500
                              animate-pulse-glow blur-sm scale-105" />

              {/* Rotating dashed orbit ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-full border-2 border-dashed border-violet-500/30"
              />

              <div
               className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden
                           border-2 border-violet-500/50 animate-float shadow-2xl shadow-violet-500/30"
              >
                {/* ↓ Replace this block with <img> once you have your photo */}
                <img
              src={profileImg}
                alt="Aprajita Deep"
               className="w-full h-full object-cover object-[50%_30%]"
/>
              </div>

              {/* Floating info badge — top right */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute -right-6 top-8 glass px-4 py-2 rounded-xl
                           border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
              >
                {/* <p className="text-xs font-mono text-cyan-400">B.Tech CSE</p>
                <p className="text-xs text-white/50">LPU • 7.67 CGPA</p> */}
              </motion.div>

              {/* Floating info badge — bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
                className="absolute -left-8 bottom-12 glass px-4 py-2 rounded-xl
                           border border-violet-500/30 shadow-lg shadow-violet-500/10"
              >
                {/* <p className="text-xs font-mono text-violet-400">200+ Problems</p>
                <p className="text-xs text-white/50">LeetCode & CodeChef</p> */}
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
