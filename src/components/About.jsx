import { motion } from 'framer-motion'
import { GraduationCap, Code2, Rocket, BookOpen } from 'lucide-react'

// ── Education data from CV ──
const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    period: 'Aug 2023 – Present',
    score: 'CGPA: 7.67',
    scoreColor: 'text-violet-400',
    border: 'border-violet-500/40',
    dot: 'bg-gradient-to-br from-violet-500 to-purple-600',
    icon: GraduationCap,
  },
  {
    degree: 'Intermediate (Class XII)',
    institution: 'Bhagwat Vidya Peeth School',
    location: 'Chhapra, Bihar',
    period: 'Apr 2021 – Apr 2022',
    score: '85.8%',
    scoreColor: 'text-cyan-400',
    border: 'border-cyan-500/40',
    dot: 'bg-gradient-to-br from-cyan-500 to-blue-600',
    icon: BookOpen,
  },
  {
    degree: 'Matriculation (Class X)',
    institution: 'Bhagwat Vidya Peeth School',
    location: 'Chhapra, Bihar',
    period: 'Jun 2019 – Apr 2020',
    score: '89%',
    scoreColor: 'text-emerald-400',
    border: 'border-emerald-500/40',
    dot: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    icon: BookOpen,
  },
]

// ── Quick-facts about me ──
const traits = [
  { icon: Code2,   label: 'MERN Stack',        sub: 'Full Stack Development'   },
  { icon: Rocket,  label: '200+ DSA Problems',  sub: 'LeetCode & CodeChef'      },
  { icon: GraduationCap, label: 'LPU – B.Tech', sub: 'CSE, CGPA 7.67'          },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background orbs */}
      <div className="orb w-80 h-80 bg-violet-600/10 top-10 -left-20" />
      <div className="orb w-64 h-64 bg-cyan-500/8 bottom-10 right-10" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-violet-400 tracking-widest uppercase">Who I am</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mt-2">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* ── LEFT: Introduction + Trait Cards ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.p variants={itemVariants}
              className="text-white/65 font-body text-lg leading-relaxed mb-6"
            >
              I'm <span className="text-white font-semibold">Aprajita Deep</span>, a passionate
              Full Stack Developer currently pursuing B.Tech in Computer Science at{' '}
              <span className="text-violet-300">Lovely Professional University</span>.
            </motion.p>

            <motion.p variants={itemVariants}
              className="text-white/55 font-body text-base leading-relaxed mb-10"
            >
              I specialise in the <span className="text-cyan-300">MERN stack</span> — building
              everything from secure authentication systems and RESTful APIs to clean,
              responsive user interfaces. With 200+ DSA problems solved and hands-on
              internship experience, I combine strong algorithmic thinking with
              real-world engineering to ship impactful products.
            </motion.p>

            {/* Trait Cards */}
            <motion.div variants={containerVariants} className="grid gap-4">
              {traits.map(({ icon: Icon, label, sub }) => (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  whileHover={{ x: 6, scale: 1.01 }}
                  className="glass glass-hover border border-white/10 p-4 rounded-xl
                             flex items-center gap-4 transition-all duration-300"
                >
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500
                                  shadow-md flex-shrink-0">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-white text-sm">{label}</p>
                    <p className="text-white/40 font-mono text-xs">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Education Timeline ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-display font-bold text-xl text-white mb-8 flex items-center gap-2">
              <GraduationCap size={20} className="text-violet-400" />
              Education
            </h3>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/60 via-cyan-500/40 to-transparent" />

              <div className="space-y-6">
                {education.map((edu, i) => {
                  const Icon = edu.icon
                  return (
                    <motion.div
                      key={edu.degree}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ x: 4 }}
                      className="relative pl-12"
                    >
                      {/* Timeline dot */}
                      <div className={`absolute left-0 top-4 w-8 h-8 rounded-full ${edu.dot}
                                      flex items-center justify-center shadow-md z-10`}>
                        <Icon size={14} className="text-white" />
                      </div>

                      {/* Card */}
                      <div className={`glass glass-hover border ${edu.border} p-5 rounded-2xl
                                      transition-all duration-300`}>
                        <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
                          <h4 className="font-display font-bold text-white text-sm leading-snug">
                            {edu.degree}
                          </h4>
                          <span className={`font-mono font-bold text-sm ${edu.scoreColor} flex-shrink-0`}>
                            {edu.score}
                          </span>
                        </div>
                        <p className="text-white/60 font-body text-sm">{edu.institution}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-white/30 font-mono text-xs">{edu.location}</span>
                          <span className="text-white/30 font-mono text-xs">{edu.period}</span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
