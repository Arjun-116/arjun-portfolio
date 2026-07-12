import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import { certificates } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function Certificates() {
  return (
    <section id="certificates" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Certificates" title="Credentials" />

        <div className="grid sm:grid-cols-2 gap-5">
          {certificates.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 flex items-center justify-between gap-4 group"
            >
              <div>
                <h3 className="font-display font-semibold text-sm mb-1">{c.title}</h3>
                <p className="text-xs text-(--color-text-dim)">{c.issuer}</p>
              </div>
              <FiExternalLink className="text-(--color-text-dim) group-hover:text-(--color-blue) transition-colors shrink-0" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
