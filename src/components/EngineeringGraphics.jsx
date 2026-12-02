import { motion } from 'framer-motion'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'

export function WeldingGraphic({ className = 'w-full h-32', active = false }) {
  return (
    <svg viewBox="0 0 260 120" fill="none" className={className} aria-hidden="true">
      {/* Base steel plates */}
      <rect x="16" y="84" width="108" height="14" stroke="#8A8A8A" strokeOpacity="0.45" strokeWidth="1.2" fill="#141414" />
      <rect x="136" y="84" width="108" height="14" stroke="#8A8A8A" strokeOpacity="0.45" strokeWidth="1.2" fill="#141414" />

      {/* Animated weld seam */}
      <motion.path
        d="M24 84 L124 84 L136 84 L236 84"
        stroke="#FF6A00"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0.25 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE_INDUSTRIAL }}
      />

      {/* Torch electrode angled toward weld joint */}
      <path d="M168 18 L142 62 L134 62 L156 14 Z" fill="#1C1C1C" stroke="#F5F5F5" strokeOpacity="0.65" strokeWidth="1.2" />
      <path d="M138 62 L130 78" stroke="#FF6A00" strokeWidth="2" />

      {/* Glowing arc pulse */}
      <motion.circle
        cx="130"
        cy="82"
        r={active ? 9 : 6}
        fill="#FF6A00"
        animate={{ opacity: [0.35, 0.95, 0.35], scale: [0.85, 1.25, 0.85] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="130" cy="82" r="2.5" fill="#F5F5F5" />

      {/* Animated welding spark lines */}
      {[
        { d: 'M130 82 L106 54', delay: 0 },
        { d: 'M130 82 L152 50', delay: 0.2 },
        { d: 'M130 82 L94 70', delay: 0.35 },
        { d: 'M130 82 L166 66', delay: 0.12 },
        { d: 'M130 82 L116 42', delay: 0.45 },
      ].map((spark, i) => (
        <motion.path
          key={i}
          d={spark.d}
          stroke="#FF6A00"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{
            duration: 1.25,
            delay: spark.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </svg>
  )
}

export function GrillGraphic({ className = 'w-full h-32' }) {
  const verticalBars = [42, 68, 94, 120, 146, 172, 198, 224]

  return (
    <svg viewBox="0 0 260 120" fill="none" className={className} aria-hidden="true">
      {/* Outer Architectural Steel Frame */}
      <motion.rect
        x="22"
        y="16"
        width="216"
        height="88"
        stroke="#F5F5F5"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: EASE_INDUSTRIAL }}
      />

      {/* Horizontal Rails */}
      <motion.line
        x1="22"
        y1="38"
        x2="238"
        y2="38"
        stroke="#8A8A8A"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <motion.line
        x1="22"
        y1="82"
        x2="238"
        y2="82"
        stroke="#8A8A8A"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.25 }}
      />

      {/* Rhythmic Vertical Picket Bars */}
      {verticalBars.map((x, idx) => (
        <motion.line
          key={x}
          x1={x}
          y1="16"
          x2={x}
          y2="104"
          stroke={idx % 2 === 0 ? '#F5F5F5' : '#8A8A8A'}
          strokeOpacity={idx % 2 === 0 ? 0.55 : 0.4}
          strokeWidth="1.3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 + idx * 0.05 }}
        />
      ))}

      {/* Central Geometric Diamond Accent */}
      <motion.path
        d="M130 28 L166 60 L130 92 L94 60 Z"
        stroke="#FF6A00"
        strokeWidth="1.8"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.45, ease: EASE_INDUSTRIAL }}
      />
      <circle cx="130" cy="60" r="3" fill="#FF6A00" />
    </svg>
  )
}

export function SteelGraphic({ className = 'w-full h-32' }) {
  return (
    <svg viewBox="0 0 260 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="steelBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F5F5" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#8A8A8A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F5F5F5" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="sheenSweep" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6A00" stopOpacity="0" />
          <stop offset="50%" stopColor="#F5F5F5" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Architectural Stainless Tubular & Section Profile */}
      <motion.path
        d="M36 28 H156 L176 48 V92 H56 L36 72 V28 Z"
        stroke="url(#steelBeamGrad)"
        strokeWidth="1.5"
        fill="#141414"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: EASE_INDUSTRIAL }}
      />

      {/* Inner Precision Flange Lines */}
      <motion.path
        d="M56 28 V72 H176 M36 28 L56 48 H176 M56 72 L36 92"
        stroke="#8A8A8A"
        strokeOpacity="0.45"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25 }}
      />

      {/* Precision Stainless Railing Tubes */}
      <motion.line
        x1="188"
        y1="30"
        x2="236"
        y2="30"
        stroke="#F5F5F5"
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.35 }}
      />
      <motion.line
        x1="188"
        y1="52"
        x2="236"
        y2="52"
        stroke="#8A8A8A"
        strokeWidth="1.8"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.45 }}
      />
      <motion.line
        x1="188"
        y1="74"
        x2="236"
        y2="74"
        stroke="#FF6A00"
        strokeWidth="1.8"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.55 }}
      />

      {/* Animated Specular Reflection Sweep */}
      <motion.rect
        x="42"
        y="34"
        width="54"
        height="4"
        fill="url(#sheenSweep)"
        animate={{ x: [42, 118, 42] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export function TrussGraphic({ className = 'w-full h-32' }) {
  const nodes = [
    [22, 92],
    [76, 92],
    [130, 92],
    [184, 92],
    [238, 92],
    [49, 44],
    [103, 30],
    [157, 30],
    [211, 44],
  ]

  return (
    <svg viewBox="0 0 260 120" fill="none" className={className} aria-hidden="true">
      {/* Bottom Chord */}
      <motion.path
        d="M22 92 H238"
        stroke="#F5F5F5"
        strokeOpacity="0.8"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE_INDUSTRIAL }}
      />

      {/* Top Pitched Chord */}
      <motion.path
        d="M22 92 L49 44 L103 30 L157 30 L211 44 L238 92"
        stroke="#FF6A00"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, delay: 0.2, ease: EASE_INDUSTRIAL }}
      />

      {/* Internal Warren Web Bracing */}
      <motion.path
        d="M49 44 L76 92 L103 30 L130 92 L157 30 L184 92 L211 44"
        stroke="#8A8A8A"
        strokeWidth="1.4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.4, ease: EASE_INDUSTRIAL }}
      />

      {/* Gusset Nodes */}
      {nodes.map(([cx, cy], idx) => (
        <motion.circle
          key={idx}
          cx={cx}
          cy={cy}
          r="2.6"
          fill={cy < 50 ? '#FF6A00' : '#F5F5F5'}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.5 + idx * 0.04 }}
        />
      ))}
    </svg>
  )
}

export function FooterSteelLineGraphic() {
  return (
    <svg
      viewBox="0 0 1200 44"
      fill="none"
      className="w-full h-9 text-white/15"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.line
        x1="0"
        y1="22"
        x2="1200"
        y2="22"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: EASE_INDUSTRIAL }}
      />
      <motion.path
        d="M120 22 L156 8 H420 L456 22 M744 22 L780 36 H1044 L1080 22"
        stroke="#FF6A00"
        strokeOpacity="0.65"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: 0.15, ease: EASE_INDUSTRIAL }}
      />
      <circle cx="156" cy="8" r="2.5" fill="#FF6A00" />
      <circle cx="420" cy="8" r="2.5" fill="#F5F5F5" fillOpacity="0.7" />
      <circle cx="780" cy="36" r="2.5" fill="#F5F5F5" fillOpacity="0.7" />
      <circle cx="1044" cy="36" r="2.5" fill="#FF6A00" />
    </svg>
  )
}
