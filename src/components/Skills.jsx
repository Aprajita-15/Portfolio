import { motion } from 'framer-motion'
import { Code2, Layers, Wrench, Brain, Heart } from 'lucide-react'

// ── Skill data from CV ──
const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    color: 'from-violet-500 to-purple-600',
    border: 'border-violet-500/30',
    shadow: 'hover:shadow-violet-500/20',
    tagBg: 'bg-violet-500/15 border-violet-500/30 text-violet-300',
    skills: ['C', 'C++', 'JavaScript', 'Python', 'Java'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: Layers,
    color: 'from-cyan-500 to-blue-600',
    border: 'border-cyan-500/30',
    shadow: 'hover:shadow-cyan-500/20',
    tagBg: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
    skills: ['ReactJS', 'NodeJS', 'Express', 'HTML & CSS', 'TailwindCSS', 'Bootstrap', 'Laravel'],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-pink-500 to-rose-600',
    border: 'border-pink-500/30',
    shadow: 'hover:shadow-pink-500/20',
    tagBg: 'bg-pink-500/15 border-pink-500/30 text-pink-300',
    skills: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Figma', 'Postman', 'VS Code'],
  },
  {
    title: 'CS Fundamentals',
    icon: Brain,
    color: 'from-emerald-500 to-green-600',
    border: 'border-emerald-500/30',
    shadow: 'hover:shadow-emerald-500/20',
    tagBg: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
    skills: ['DBMS', 'Operating Systems', 'Computer Networks', 'SQL', 'OOPs', 'DSA'],
  },
  {
    title: 'Soft Skills',
    icon: Heart,
    color: 'from-amber-500 to-orange-500',
    border: 'border-amber-500/30',
    shadow: 'hover:shadow-amber-500/20',
    tagBg: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
    skills: ['Leadership', 'Problem-Solving', 'Time Management', 'Adaptability', 'Quick Learner'],
  },
]

// ── Stagger variants ──
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

function SkillCard({ category }) {
  const Icon = category.icon

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`glass glass-hover border ${category.border} p-6 rounded-2xl
                  shadow-lg ${category.shadow} hover:shadow-xl transition-all duration-400`}
    >
      {/* Card Header */}
      <div className="flex items-center gap-3 mb-5">
        <motion.div
          whileHover={{ rotate: 15, scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className={`p-2.5 rounded-xl bg-gradient-to-br ${category.color} shadow-md`}
        >
          <Icon size={18} className="text-white" />
        </motion.div>
        <h3 className="font-display font-bold text-base text-white">{category.title}</h3>
      </div>

      {/* Skill Tags */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ scale: 1.1, y: -2 }}
            className={`px-3 py-1.5 rounded-full text-xs font-mono font-medium
                        border cursor-default transition-all duration-200 ${category.tagBg}`}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="orb w-72 h-72 bg-violet-600/10 top-0 right-20" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-violet-400 tracking-widest uppercase">
            What I know
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mt-2">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-white/50 font-body mt-4 max-w-xl mx-auto">
            A diverse toolkit spanning languages, frameworks, and core computer science fundamentals.
          </p>
        </motion.div>

        {/* ── Top Row: 3 main categories ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-3 gap-6 mb-6"
        >
          {skillCategories.slice(0, 3).map((cat) => (
            <SkillCard key={cat.title} category={cat} />
          ))}
        </motion.div>

        {/* ── Bottom Row: 2 secondary categories ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-2 gap-6"
        >
          {skillCategories.slice(3).map((cat) => (
            <SkillCard key={cat.title} category={cat} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
