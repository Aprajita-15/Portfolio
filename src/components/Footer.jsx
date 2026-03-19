import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <p className="font-display font-bold text-lg gradient-text">Aprajita Deep</p>
          <p className="text-white/30 font-mono text-xs mt-0.5">Full Stack Developer · MERN · DSA</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-3"
        >
          {[
            { icon: Github, href: 'https://github.com/Aprajita-15', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/aprajita123', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:aprajitadeep04@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2.5 glass glass-hover rounded-xl text-white/40 hover:text-violet-300 transition-all duration-300 hover:scale-110"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-white/20 font-mono text-xs"
        >
          © {new Date().getFullYear()} Aprajita Deep. All rights reserved.
        </motion.p>
      </div>
    </footer>
  )
}
