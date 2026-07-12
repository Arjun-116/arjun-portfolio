import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}
    >
      {eyebrow && (
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-(--color-blue) mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display font-bold text-3xl sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-(--color-text-dim) max-w-xl">{subtitle}</p>}
    </motion.div>
  )
}
