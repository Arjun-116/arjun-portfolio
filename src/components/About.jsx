import { motion } from 'framer-motion'
import { about } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="About Me" title="A bit about how I work" />

        <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-(--color-text-dim) leading-relaxed">
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass rounded-2xl p-6 space-y-5"
          >
            {about.highlights.map((h) => (
              <div key={h.label} className="flex flex-col gap-0.5">
                <span className="font-mono text-xs uppercase tracking-wider text-(--color-text-dim)">
                  {h.label}
                </span>
                <span className="font-medium">{h.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
