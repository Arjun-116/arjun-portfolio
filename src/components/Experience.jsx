import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { experience } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="relative pl-8">
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px"
            style={{ background: 'linear-gradient(var(--color-blue), var(--color-purple))' }}
          />
          {experience.map((exp, i) => (
            <motion.div
              key={exp.org}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-8 last:mb-0"
            >
              <span
                className="absolute -left-8 top-1.5 h-3.5 w-3.5 rounded-full ring-4"
                style={{
                  background: 'var(--color-blue)',
                  '--tw-ring-color': 'color-mix(in srgb, var(--color-blue) 25%, transparent)',
                }}
              />
              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-display font-semibold text-lg">{exp.role}</h3>
                    <p className="text-(--color-blue) text-sm font-medium">{exp.org}</p>
                  </div>
                  <span className="font-mono text-xs text-(--color-text-dim) px-3 py-1 rounded-full bg-white/[0.04] border border-(--color-border)">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2 mb-4">
                  {exp.points.map((pt, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-(--color-text-dim) leading-relaxed">
                      <span className="text-(--color-purple) mt-1">▸</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href={exp.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-(--color-blue) hover:gap-3 transition-all"
                >
                  <FiAward /> View certificate
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
