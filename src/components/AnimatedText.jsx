import { motion } from 'framer-motion'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'

export default function AnimatedText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  splitBy = 'words',
}) {
  const MotionTag = motion[as] || motion.h2
  const tokens = splitBy === 'chars' ? text.split('') : text.split(' ')

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
    >
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-top"
        >
          <motion.span
            variants={{
              hidden: { y: '105%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration: 0.65,
                  delay: delay + idx * (splitBy === 'chars' ? 0.025 : 0.05),
                  ease: EASE_INDUSTRIAL,
                },
              },
            }}
            className="inline-block"
          >
            {token}
            {splitBy === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
