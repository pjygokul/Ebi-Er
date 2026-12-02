import { motion } from 'framer-motion'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'

export default function SectionReveal({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  badge,
}) {
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: EASE_INDUSTRIAL }}
        className={`mb-5 flex flex-wrap items-center gap-3 ${isCenter ? 'justify-center' : ''}`}
      >
        {index && (
          <span className="font-mono-tech text-xs tracking-[0.22em] text-[#FF6A00]">
            {index}
          </span>
        )}
        <span className="h-px w-8 bg-[#FF6A00]" aria-hidden="true" />
        <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#A1A1A1]">
          {eyebrow}
        </span>
        {badge && (
          <span className="border border-white/10 bg-[#1C1C1C] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1A1]">
            {badge}
          </span>
        )}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, delay: 0.08, ease: EASE_INDUSTRIAL }}
        className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE_INDUSTRIAL }}
          className="mt-5 text-base leading-relaxed text-[#A1A1A1] sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}