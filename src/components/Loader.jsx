import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-(--color-bg)"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              className="font-mono text-sm tracking-[0.3em] text-(--color-text-dim)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              INITIALIZING
            </motion.div>
            <div className="relative h-10 w-10">
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-transparent"
                style={{ borderTopColor: 'var(--color-blue)', borderRightColor: 'var(--color-purple)' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
