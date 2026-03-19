import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'

/*
  ── HOW TO ADD YOUR CERTIFICATE LINKS ──
  1. Upload your certificate PDF/image to Google Drive
  2. Right-click → Share → "Anyone with the link" → Copy link
  3. Paste the link in the `link` field below for the matching certificate
*/
const certificates = [
  {
    title: 'Mastering Data Structures and Algorithms',
    issuer: 'Board Infinity',
    date: 'Jul 2025',
    // 👇 Replace with your actual Google Drive link
    link: 'https://drive.google.com/file/d/1RAi4FatFPBiQI_KkmyTqq1VL41CV_Srl/view?usp=sharing',
    color: 'from-violet-500 to-purple-600',
    border: 'border-violet-500/25',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    glow: 'hover:shadow-violet-500/20',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL – IIT Kharagpur',
    date: 'Apr 2025',
    link: 'https://drive.google.com/file/d/1SOmdbIFFQ-k6PvAc5pkg2OKh3Nc6UBia/view?usp=drive_link',
    color: 'from-cyan-500 to-blue-600',
    border: 'border-cyan-500/25',
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    glow: 'hover:shadow-cyan-500/20',
  },
  {
    title: 'C++ Developer Internship',
    issuer: 'CodSoft',
    date: 'Aug 2024',
    link: 'https://drive.google.com/file/d/1a1NXAUpgxrk2r_HbFCQVNa041L7G-O_C/view?usp=drive_link',
    color: 'from-emerald-500 to-teal-600',
    border: 'border-emerald-500/25',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    glow: 'hover:shadow-emerald-500/20',
  },
  {
    title: 'The Eight Crafts of Writing: The Map of Storytelling',
    issuer: 'Udemy',
    date: 'Oct 2023',
    link: 'https://drive.google.com/file/d/1XZX29EgadWaQojIyI7bfA53uqEjY6fZ6/view?usp=drive_link',
    color: 'from-amber-500 to-orange-600',
    border: 'border-amber-500/25',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    glow: 'hover:shadow-amber-500/20',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-24 overflow-hidden">
      <div className="orb w-80 h-80 bg-purple-600/10 top-20 right-0" />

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
            Credentials
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mt-2">
            Certificates &amp; <span className="gradient-text">Training</span>
          </h2>
          <p className="text-white/50 font-body mt-4 max-w-xl mx-auto">
            Continuous learning through structured courses and real-world internships.
          </p>
        </motion.div>

        {/* ── Certificate Cards ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 gap-5"
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`glass glass-hover border ${cert.border} ${cert.glow}
                          p-6 rounded-2xl flex flex-col gap-4 shadow-md
                          hover:shadow-xl transition-all duration-400`}
            >
              {/* Top: icon + text */}
              <div className="flex items-start gap-4">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} shadow-md flex-shrink-0`}
                >
                  <Award size={20} className="text-white" />
                </motion.div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-base text-white leading-snug mb-2">
                    {cert.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${cert.badge}`}>
                      {cert.issuer}
                    </span>
                    <span className="text-white/35 font-mono text-xs">{cert.date}</span>
                  </div>
                </div>
              </div>

              {/* View Certificate Button — opens in new tab */}
              <motion.a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                className="inline-flex items-center gap-2 text-sm font-medium
                           text-white/45 hover:text-violet-300 transition-colors duration-200 group w-fit"
              >
                <ExternalLink
                  size={13}
                  className="group-hover:scale-110 group-hover:text-violet-400 transition-transform duration-200"
                />
                View Certificate
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
