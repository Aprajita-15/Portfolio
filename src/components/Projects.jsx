import { motion } from 'framer-motion'
// import { Github, ExternalLink, Cpu, Activity } from 'lucide-react'
import { Github, ExternalLink, Cpu, Activity, Cloud, Trash2 } from 'lucide-react'

const projects = [
  {
    title: 'CareHub',
    period: 'Oct 2025 – Dec 2025',
    description:
      'Architected a MERN-based OPD queue management system that optimizes patient flow across hospital departments, reducing wait times by ~35% for 200+ daily patients with real-time queue management.',
    highlights: [
      'JWT + bcrypt auth with role-based access (Admin / Doctor / Patient)',
      'Scalable RESTful APIs handling 100+ concurrent requests',
      'Live queue status updates and appointment scheduling',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt'],
    github: 'https://github.com/Aprajita-15/CodeOrbit',
    demo: '#',
    icon: Activity,
    color: 'from-cyan-500 to-blue-600',
    border: 'border-cyan-500/25',
    glow: 'hover:shadow-cyan-500/20',
    accent: 'text-cyan-400',
    tagColor: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300',
  },
  {
    title: 'Virtual Personal Trainer',
    period: 'Apr 2025 – Jun 2025',
    description:
      'Engineered an AI-powered virtual fitness platform guiding users through personalized workout plans, posture correction, and real-time performance evaluation with a 37% boost in user engagement.',
    highlights: [
      'AI recommendation system for workout plans and diet suggestions',
      'Progress tracking with calorie estimates and weekly performance summaries',
      '25% faster navigation via intuitive, responsive cross-device UI',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'TailwindCSS', 'DBMS'],
    github: 'https://github.com/Aprajita-15/newproject45',
    demo: '#',
    icon: Cpu,
    color: 'from-violet-500 to-purple-700',
    border: 'border-violet-500/25',
    glow: 'hover:shadow-violet-500/20',
    accent: 'text-violet-400',
    tagColor: 'bg-violet-500/10 border-violet-500/25 text-violet-300',
  },
]
const minorProjects = [
  {
    title: 'AI Weather Forecaster',
    period: 'Apr 2024 – Jun 2024',
    description: 'A web-based platform providing real-time weather predictions using machine learning and API integration. Delivers accurate forecasts including temperature, humidity, and precipitation from live data.',
    highlights: [
      'Real-time weather data via API integration',
      'ML-based forecasting for temperature, humidity and precipitation',
      'Responsive UI for seamless cross-device accessibility',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'ML', 'Weather API'],
    github: 'https://github.com/Aprajita-15/ProjectAI',
    demo: 'https://aprajita-15.github.io/ProjectAI/',
    icon: Cloud,
    color: 'from-sky-500 to-blue-500',
    border: 'border-sky-500/25',
    glow: 'hover:shadow-sky-500/20',
    tagColor: 'bg-sky-500/10 border-sky-500/25 text-sky-300',
  },
  {
    title: 'Garbage Collection Simulator',
    period: '2024',
    description: 'An interactive tool that visually demonstrates how garbage collection works in memory management. Simulates allocation and deallocation of memory objects using the Mark and Sweep algorithm.',
    highlights: [
      'Visual simulation of Mark and Sweep GC algorithm',
      'Memory object allocation and deallocation tracking',
      'Demonstrates core OS and memory management concepts',
    ],
    stack: ['C++', 'DSA', 'Memory Management', 'Algorithms'],
    github: 'https://github.com/Aprajita-15/Garbage-Collection-Simulation',
    demo: 'https://github.com/Aprajita-15/Garbage-Collection-Simulation',
    icon: Trash2,
    color: 'from-emerald-500 to-green-600',
    border: 'border-emerald-500/25',
    glow: 'hover:shadow-emerald-500/20',
    tagColor: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="orb w-96 h-96 bg-cyan-600/8 bottom-10 -left-20" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-violet-400 tracking-widest uppercase">What I've built</span>
          <h2 className="section-heading text-white mt-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/50 font-body mt-4 max-w-xl mx-auto">
            Production-grade applications solving real problems with modern technology stacks.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className={`glass ${project.glow} glass-hover border ${project.border} p-7 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-400 flex flex-col`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${project.color} shadow-md`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">{project.title}</h3>
                      <span className="font-mono text-xs text-white/35">{project.period}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/60 font-body text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-6 flex-1">
                  {project.highlights.map((h, hi) => (
                    <li key={hi} className="flex items-start gap-2 text-sm text-white/55">
                      <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-br ${project.color}`} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-xs font-mono border ${project.tagColor}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-white inline-flex items-center gap-2 text-sm flex-1 justify-center"
                  >
                    <Github size={15} />
                    Source Code
                  </a>
                  <a
                    href={project.demo}
                    className="btn-primary text-white inline-flex items-center gap-2 text-sm flex-1 justify-center"
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>

          <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 my-10"
        >
          <div className="flex-1 h-px bg-white/8" />
          <span className="font-mono text-xs text-white/30 tracking-widest uppercase px-4">More Projects</span>
          <div className="flex-1 h-px bg-white/8" />
        </motion.div>

        {/* Minor Projects */}
        <div className="grid lg:grid-cols-2 gap-6">
          {minorProjects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className={`glass ${project.glow} glass-hover border ${project.border} p-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-400 flex flex-col`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl bg-gradient-to-br ${project.color} shadow-md`}>
                      <Icon size={16} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white">{project.title}</h3>
                      <span className="font-mono text-xs text-white/35">{project.period}</span>
                    </div>
                  </div>
                </div>
                <p className="text-white/60 font-body text-xs leading-relaxed mb-4">
                  {project.description}
                </p>
                <ul className="space-y-1.5 mb-5 flex-1">
                  {project.highlights.map((h, hi) => (
                    <li key={hi} className="flex items-start gap-2 text-xs text-white/50">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-br ${project.color}`} />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.stack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-full text-xs font-mono border ${project.tagColor}`}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-white inline-flex items-center gap-2 text-xs flex-1 justify-center py-2"
                  >
                    <Github size={13} />
                    Source Code
                  </a>
                  
                    <a href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-white inline-flex items-center gap-2 text-xs flex-1 justify-center py-2"
                  >
                    <ExternalLink size={13} />
                    Live Demo
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>

        

        {/* GitHub CTA */}
        <motion.div
        
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Aprajita-15"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-white inline-flex items-center gap-2"
          >
            <Github size={16} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
