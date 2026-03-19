import { motion } from 'framer-motion'
import { Code, Star, Trophy, Zap } from 'lucide-react'

const achievements = [
  {
    icon: Code,
    stat: '200+',
    label: 'Problems Solved',
    detail: 'LeetCode & CodeChef — sharpening problem-solving skills consistently.',
    date: 'Nov 2025',
    color: 'from-violet-500 to-purple-600',
    border: 'border-violet-500/30',
    glow: 'shadow-violet-500/15',
    statColor: 'gradient-text',
  },
  {
    icon: Trophy,
    stat: '100',
    label: 'Days Badge',
    detail: 'Earned the 100-day streak badge on LeetCode in C++ for consistent daily performance.',
    date: 'Oct 2025',
    color: 'from-amber-500 to-orange-500',
    border: 'border-amber-500/30',
    glow: 'shadow-amber-500/15',
    statColor: 'text-amber-400',
  },
  {
    icon: Star,
    stat: '5 ★',
    label: 'HackerRank C++',
    detail: 'Achieved 5-star C++ badge on HackerRank, demonstrating strong OOP and core programming.',
    date: 'Jun 2024',
    color: 'from-cyan-500 to-teal-500',
    border: 'border-cyan-500/30',
    glow: 'shadow-cyan-500/15',
    statColor: 'text-cyan-400',
  },
  {
    icon: Zap,
    stat: '7.67',
    label: 'CGPA at LPU',
    detail: 'Maintaining strong academic performance while building real-world projects and internships.',
    date: 'Ongoing',
    color: 'from-emerald-500 to-green-500',
    border: 'border-emerald-500/30',
    glow: 'shadow-emerald-500/15',
    statColor: 'text-emerald-400',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 overflow-hidden">
      <div className="orb w-72 h-72 bg-amber-600/8 bottom-10 left-10" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-violet-400 tracking-widest uppercase">Milestones</span>
          <h2 className="section-heading text-white mt-2">
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-white/50 font-body mt-4 max-w-xl mx-auto">
            Consistent wins that reflect dedication to craft and continuous growth.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`glass glass-hover border ${item.border} p-6 rounded-2xl shadow-md ${item.glow} hover:shadow-lg transition-all duration-400 flex flex-col`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md mb-5`}>
                  <Icon size={20} className="text-white" />
                </div>

                <div className={`font-display font-extrabold text-4xl mb-1 ${item.statColor}`}>
                  {item.stat}
                </div>
                <div className="font-display font-semibold text-white mb-3">{item.label}</div>
                <p className="text-white/45 font-body text-sm leading-relaxed flex-1">{item.detail}</p>

                <div className="mt-4 pt-4 border-t border-white/8">
                  <span className="font-mono text-xs text-white/25">{item.date}</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Internship Training callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 glass border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-5"
        >
          <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-md">
            <Zap size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-bold text-white mb-1">
              DSA Training — Board Infinity × LPU
            </h3>
            <p className="text-white/50 font-body text-sm">
              Intensive DSA training (Jun–Jul 2025): arrays, linked lists, stacks, queues, trees, graphs.
              Solved 20+ hands-on problems including 3–4 hard-level challenges in C++.
            </p>
          </div>
          <span className="font-mono text-xs text-violet-400 whitespace-nowrap">Jun – Jul 2025</span>
        </motion.div>
      </div>
    </section>
  )
}
