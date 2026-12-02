import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'

export default function LoadingScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!visible) {
      onComplete?.()
      return undefined
    }

    const timer = setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 1150)

    return () => clearTimeout(timer)
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: EASE_INDUSTRIAL } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] px-6"
          aria-hidden="true"
        >
          <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-35" />

          <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
            {/* Animated SVG Structural Monogram */}
            <svg viewBox="0 0 80 80" className="h-16 w-16" fill="none">
              <motion.rect
                x="4"
                y="4"
                width="72"
                height="72"
                stroke="#3A3A3A"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: EASE_INDUSTRIAL }}
              />
              <motion.path
                d="M20 22H54V30H29V36H48V44H29V50H54V58H20V22Z"
                stroke="#F5F5F5"
                strokeWidth="2"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE_INDUSTRIAL }}
                fill="#F5F5F5"
              />
              <motion.rect
                x="55"
                y="22"
                width="6"
                height="8"
                fill="#FF6A00"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.55 }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="mt-6 font-display text-sm font-semibold tracking-[0.28em] text-[#F5F5F5]"
            >
              EBI ENGINEERING PVT. LTD.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="mt-1.5 font-mono-tech text-[10px] tracking-[0.24em] text-[#8A8A8A]"
            >
              CRAFTING STEEL. BUILDING STRENGTH.
            </motion.p>

            {/* Steel Progress Bar */}
            <div className="mt-7 h-[2px] w-full overflow-hidden bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: EASE_INDUSTRIAL }}
                className="h-full origin-left bg-[#FF6A00]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
