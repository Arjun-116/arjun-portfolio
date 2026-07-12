import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FiAward, FiUsers, FiFlag, FiTrendingUp } from 'react-icons/fi'
import { achievements } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

const ICONS = [FiAward, FiUsers, FiFlag, FiTrendingUp]

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref} className="font-display font-bold text-2xl text-gradient">
      {val}{suffix}
    </span>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Achievements" title="Milestones along the way" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((a, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <span
                  className="mx-auto mb-4 grid place-items-center h-11 w-11 rounded-xl text-white"
                  style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-purple))' }}
                >
                  <Icon size={18} />
                </span>
                <h3 className="font-display font-semibold mb-2">{a.title}</h3>
                <p className="text-xs text-(--color-text-dim) leading-relaxed">{a.detail}</p>
              </motion.div>
            )
          })}
        </div>

        <div className="grid grid-cols-3 gap-4 mt-10 max-w-md mx-auto text-center">
          <div className="glass rounded-2xl py-5">
            <Counter to={4} />
            <p className="text-xs text-(--color-text-dim) mt-1">Achievements</p>
          </div>
          <div className="glass rounded-2xl py-5">
            <Counter to={2} />
            <p className="text-xs text-(--color-text-dim) mt-1">Projects Shipped</p>
          </div>
          <div className="glass rounded-2xl py-5">
            <Counter to={1} />
            <p className="text-xs text-(--color-text-dim) mt-1">Internship</p>
          </div>
        </div>
      </div>
    </section>
  )
}
