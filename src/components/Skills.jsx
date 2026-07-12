import { motion } from 'framer-motion'
import {
  FiCode, FiPackage, FiGlobe, FiTool,
} from 'react-icons/fi'
import { skills } from '../data/content.js'
import SectionHeading from './SectionHeading.jsx'

const GROUP_ICON = {
  Languages: FiCode,
  Libraries: FiPackage,
  Web: FiGlobe,
  Tools: FiTool,
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Skills" title="Tools I reach for" />

        <div className="grid sm:grid-cols-2 gap-6">
          {Object.entries(skills).map(([group, list], gi) => {
            const Icon = GROUP_ICON[group] || FiCode
            return (
              <motion.div
                key={group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="grid place-items-center h-8 w-8 rounded-lg text-white"
                    style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-purple))' }}
                  >
                    <Icon size={15} />
                  </span>
                  <h3 className="font-display font-semibold">{group}</h3>
                </div>

                <motion.div
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                  className="flex flex-wrap gap-2"
                >
                  {list.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={item}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/[0.04] border border-(--color-border) hover:border-(--color-blue) transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
