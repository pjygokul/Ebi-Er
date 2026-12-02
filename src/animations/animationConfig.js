export const EASE_INDUSTRIAL = [0.22, 1, 0.36, 1]

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.22,
}

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_INDUSTRIAL,
    },
  }),
}

export const lineRevealVariant = {
  hidden: { y: '108%', opacity: 0 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.78,
      delay,
      ease: EASE_INDUSTRIAL,
    },
  }),
}

export const staggerContainerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
}

export const maskRevealVariant = {
  hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0.4 },
  visible: (delay = 0) => ({
    clipPath: 'inset(0 0 0% 0)',
    opacity: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: EASE_INDUSTRIAL,
    },
  }),
}
