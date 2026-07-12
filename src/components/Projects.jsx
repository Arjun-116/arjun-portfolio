import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Projects" title="Things I've built" subtitle="A couple of projects where I took an idea all the way from raw data or a rough concept to a working product." />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl p-6 flex flex-col"
            >
              <div
                className="h-36 rounded-xl mb-5 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, color-mix(in srgb, var(--color-blue) 25%, transparent), color-mix(in srgb, var(--color-purple) 25%, transparent))' }}
              >
                <span className="absolute inset-0 grid place-items-center font-display font-bold text-2xl text-(--color-text)/80">
                  {p.title}
                </span>
              </div>

              <h3 className="font-display font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-(--color-text-dim) leading-relaxed mb-4 flex-1">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-(--color-border) text-(--color-text-dim)"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium glass hover:-translate-y-0.5 transition-transform"
                >
                  <FiGithub /> Code
                </a>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-white hover:-translate-y-0.5 transition-transform"
                  style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-purple))' }}
                >
                  <FiExternalLink /> Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
