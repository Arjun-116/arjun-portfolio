import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight, FiMail } from 'react-icons/fi'
import { useTypingEffect } from '../hooks/useTypingEffect.js'
import { profile } from '../data/content.js'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const typed = useTypingEffect(profile.roles)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative min-h-screen flex items-center section-pad pt-32">
      <div className="mx-auto max-w-6xl px-6 w-full grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="font-mono text-sm text-(--color-blue) mb-4 flex items-center gap-2"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-(--color-blue) animate-pulse" />
            {profile.tagline}
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] mb-5"
          >
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div variants={item} className="h-8 mb-6">
            <span className="font-mono text-lg sm:text-xl text-(--color-text-dim)">
              {typed}
              <span className="inline-block w-[2px] h-5 bg-(--color-blue) ml-1 align-middle animate-pulse" />
            </span>
          </motion.div>

          <motion.p variants={item} className="text-(--color-text-dim) max-w-xl mb-8 leading-relaxed">
            I build data-driven applications end to end — from cleaning a messy
            dataset to shipping a model behind a real interface.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3">
            <a
              href={profile.resumeUrl}
              download
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-medium text-sm shadow-lg shadow-blue-500/20 transition-transform hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-purple))' }}
            >
              <FiDownload className="transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm glass hover:-translate-y-0.5 transition-transform"
            >
              View Projects <FiArrowRight />
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-(--color-text-dim) hover:text-(--color-text) transition-colors"
            >
              <FiMail /> Contact Me
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto"
        >
          <div
            className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-40"
            style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-purple))' }}
          />
          <div className="relative glass rounded-[2rem] p-3 w-64 sm:w-80">
            <div className="aspect-square rounded-[1.5rem] overflow-hidden bg-(--color-surface) grid place-items-center">
              <span className="font-display font-bold text-6xl text-gradient">AS</span>
            </div>
            <motion.div
              className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-2 font-mono text-xs"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              model.fit()
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-2 font-mono text-xs"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              accuracy: 94%
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-(--color-text-dim)"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs font-mono">scroll</span>
        <div className="h-8 w-5 rounded-full border border-(--color-border) flex justify-center pt-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-(--color-blue)" />
        </div>
      </motion.div>
    </section>
  )
}
