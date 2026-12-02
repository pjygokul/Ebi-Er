import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress({ activeSection }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <>
      {/* Top Industrial Precision Scroll Line */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/[0.06]"
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left bg-gradient-to-r from-[#FF6A00] via-[#ff8c38] to-[#F5F5F5]"
        />
      </div>

      {/* Subtle Desktop Telemetry Coordinate Pill */}
      <div
        className="pointer-events-none fixed right-5 bottom-6 z-40 hidden items-center gap-2.5 border border-white/10 bg-[#141414]/85 px-3 py-1.5 backdrop-blur-md xl:flex"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 animate-pulse bg-[#FF6A00]" />
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A1A1A1]">
          SEC // {activeSection || 'HOME'}
        </span>
      </div>
    </>
  )
}
