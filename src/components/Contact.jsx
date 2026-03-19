import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Phone, Send, MapPin } from 'lucide-react'

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'aprajitadeep04@gmail.com',
    href: 'mailto:aprajitadeep04@gmail.com',
    color: 'from-violet-500 to-purple-600',
    border: 'border-violet-500/30',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Aprajita-15',
    href: 'https://github.com/Aprajita-15',
    color: 'from-slate-500 to-gray-600',
    border: 'border-slate-500/30',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/aprajita123',
    href: 'https://linkedin.com/in/aprajita123',
    color: 'from-blue-500 to-blue-700',
    border: 'border-blue-500/30',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 8102487118',
    href: 'tel:+918102487118',
    color: 'from-emerald-500 to-teal-600',
    border: 'border-emerald-500/30',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="orb w-96 h-96 bg-violet-600/12 -bottom-20 right-0" />
      <div className="orb w-64 h-64 bg-cyan-500/10 top-10 left-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-violet-400 tracking-widest uppercase">Let's Talk</span>
          <h2 className="section-heading text-white mt-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-white/50 font-body mt-4 max-w-xl mx-auto">
            Open to internships, full-time roles, and interesting collaborations.
            Don't hesitate to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">

          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contacts.map((c, i) => {
              const Icon = c.icon
              return (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`glass glass-hover border ${c.border} p-5 rounded-2xl flex flex-col gap-3 transition-all duration-300 group`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon size={17} className="text-white" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-white/35 uppercase tracking-wider mb-0.5">{c.label}</p>
                    <p className="text-white/80 text-sm font-body break-all">{c.value}</p>
                  </div>
                </motion.a>
              )
            })}
          </div>

          {/* Quick message CTA block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass border border-violet-500/20 p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-md">
                <Send size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-xl">Quick Connect</h3>
                <p className="text-white/40 text-xs font-mono">Usually responds within 24h</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-violet-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/70 text-sm font-body">Punjab, India</p>
                  <p className="text-white/35 text-xs font-mono">Lovely Professional University</p>
                </div>
              </div>

              <div className="p-4 bg-white/3 rounded-xl border border-white/8">
                <p className="text-white/50 text-sm font-body leading-relaxed">
                  Currently pursuing B.Tech in Computer Science (Aug 2023 – Present).
                  Open to remote opportunities, internships, and collaborative projects.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="mailto:aprajitadeep04@gmail.com"
                className="btn-primary text-white text-sm text-center inline-flex items-center justify-center gap-2"
              >
                <Mail size={14} />
                Email Me
              </a>
              <a
                href="https://linkedin.com/in/aprajita123"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-white text-sm text-center inline-flex items-center justify-center gap-2"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
