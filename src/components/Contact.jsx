import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiMapPin, FiSend } from 'react-icons/fi'
import { profile } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

const SOCIALS = [
  { icon: FiMail, label: 'Email', href: `mailto:${profile.email}`, value: profile.email },
  { icon: FiGithub, label: 'GitHub', href: profile.github, value: 'github.com/arjunsuresh' },
  { icon: FiLinkedin, label: 'LinkedIn', href: profile.linkedin, value: 'linkedin.com/in/arjunsuresh' },
  { icon: FiMapPin, label: 'Location', href: null, value: profile.location },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Wire this up to your form backend of choice (Formspree, EmailJS, etc.)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Contact" title="Let's talk" subtitle="Open to internships, collaborations, and interesting problems. I usually reply within a day." />

        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            {SOCIALS.map((s) => {
              const Content = (
                <div className="glass rounded-2xl p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
                  <span
                    className="grid place-items-center h-10 w-10 rounded-xl text-white shrink-0"
                    style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-purple))' }}
                  >
                    <s.icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-(--color-text-dim)">{s.label}</p>
                    <p className="text-sm font-medium truncate">{s.value}</p>
                  </div>
                </div>
              )
              return s.href ? (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {Content}
                </a>
              ) : (
                <div key={s.label}>{Content}</div>
              )
            })}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-(--color-text-dim) mb-1.5 block">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl bg-white/[0.04] border border-(--color-border) px-4 py-2.5 text-sm outline-none focus:border-(--color-blue) transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs text-(--color-text-dim) mb-1.5 block">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl bg-white/[0.04] border border-(--color-border) px-4 py-2.5 text-sm outline-none focus:border-(--color-blue) transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-(--color-text-dim) mb-1.5 block">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl bg-white/[0.04] border border-(--color-border) px-4 py-2.5 text-sm outline-none focus:border-(--color-blue) transition-colors resize-none"
                placeholder="What would you like to talk about?"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-white font-medium text-sm"
              style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-purple))' }}
            >
              <FiSend size={14} /> {sent ? 'Message sent!' : 'Send message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
