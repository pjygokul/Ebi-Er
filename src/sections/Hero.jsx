import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import { HERO_CONTENT } from '../data/companyData'
import MagneticButton from '../components/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

function HeroSparkCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let animId = 0
    const sparks = []
    const isMobile = window.innerWidth < 768
    const sparkCount = isMobile ? 16 : 32

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const createSpark = (randomY = false) => ({
      x: canvas.width * (0.45 + Math.random() * 0.45),
      y: randomY ? Math.random() * canvas.height : canvas.height * (0.35 + Math.random() * 0.45),
      vx: -0.6 - Math.random() * 1.8,
      vy: (Math.random() - 0.35) * 1.2,
      size: 1 + Math.random() * 1.8,
      alpha: 0.25 + Math.random() * 0.65,
      decay: 0.004 + Math.random() * 0.007,
    })

    for (let i = 0; i < sparkCount; i += 1) {
      sparks.push(createSpark(true))
    }

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < sparks.length; i += 1) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.018
        s.alpha -= s.decay

        if (s.alpha <= 0 || s.x < 0 || s.y > canvas.height) {
          sparks[i] = createSpark(false)
          continue
        }

        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x - s.vx * 3.5, s.y - s.vy * 3.5)
        ctx.strokeStyle = `rgba(255, 106, 0, ${s.alpha})`
        ctx.lineWidth = s.size
        ctx.stroke()
      }

      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  )
}

export default function Hero({ onNavigate }) {
  const sectionRef = useRef(null)
  const bgParallaxRef = useRef(null)
  const imageMaskRef = useRef(null)
  const floatLineRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      if (imageMaskRef.current) {
        gsap.fromTo(
          imageMaskRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.12 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1.03,
            duration: 1.35,
            ease: 'power3.out',
          },
        )
      }

      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (floatLineRef.current) {
        gsap.to(floatLineRef.current, {
          y: -18,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0A0A0A] pt-20"
    >
      {/* Background Cinematic Visual with Mask & Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={bgParallaxRef} className="absolute inset-0 will-change-transform">
          <div ref={imageMaskRef} className="h-full w-full">
            <img
              src={HERO_CONTENT.heroImage}
              alt={HERO_CONTENT.heroImageAlt}
              className="h-full w-full object-cover object-center opacity-55 contrast-110"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Cinematic Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/75" />

        {/* Subtle Moving Ember Glow */}
        <motion.div
          animate={{ opacity: [0.16, 0.28, 0.16], x: [0, 30, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#FF6A00]/20 blur-[130px]"
        />

        {/* Animated Engineering Blueprint Grid */}
        <div className="bg-engineering-grid animate-grid-drift absolute inset-0 opacity-45" />

        {/* Welding Spark Particle Canvas */}
        <HeroSparkCanvas />
      </div>

      {/* Floating Technical Blueprint Frame */}
      <div className="pointer-events-none absolute inset-x-0 top-24 bottom-10 mx-auto hidden max-w-7xl px-10 lg:block">
        <div className="relative h-full w-full border-x border-white/[0.06]">
          <span className="absolute -top-2 -left-1.5 font-mono-tech text-xs text-[#FF6A00]">+</span>
          <span className="absolute -top-2 -right-1.5 font-mono-tech text-xs text-[#8A8A8A]">+</span>
          <span className="absolute -bottom-2 -left-1.5 font-mono-tech text-xs text-[#8A8A8A]">+</span>
          <span className="absolute -bottom-2 -right-1.5 font-mono-tech text-xs text-[#FF6A00]">+</span>

          <div
            ref={floatLineRef}
            className="absolute top-1/3 right-6 hidden flex-col items-end gap-2 xl:flex"
          >
            <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#8A8A8A]">
              STRUCTURAL // GRADE
            </span>
            <div className="flex flex-col items-end gap-1.5">
              <span className="h-px w-8 bg-white/25" />
              <span className="h-px w-4 bg-white/15" />
              <span className="h-px w-11 bg-[#FF6A00]" />
              <span className="h-px w-5 bg-white/15" />
            </div>
            <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#8A8A8A]">
              10.3797° N • 78.8208° E
            </span>
          </div>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-14">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_INDUSTRIAL }}
            className="mb-7 inline-flex items-center gap-3 border border-white/10 bg-[#141414]/85 px-4 py-2 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 bg-[#FF6A00]" />
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#F5F5F5]/90 sm:text-xs">
              {HERO_CONTENT.eyebrow}
            </span>
          </motion.div>

          {/* Oversized Animated Headline */}
          <h1 className="font-display text-5xl font-bold leading-[0.94] tracking-[-0.035em] sm:text-7xl md:text-8xl lg:text-[6.1rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.25, ease: EASE_INDUSTRIAL }}
                className="text-steel-gradient block"
              >
                {HERO_CONTENT.headlineTop}
              </motion.span>
            </span>

            <span className="mt-1 block overflow-hidden">
              <motion.span
                initial={{ y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.38, ease: EASE_INDUSTRIAL }}
                className="block text-[#F5F5F5]"
              >
                BUILDING{' '}
                <span className="relative inline-block">
                  STRENGTH
                  <span className="text-[#FF6A00]">.</span>
                </span>
              </motion.span>
            </span>
          </h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.54, ease: EASE_INDUSTRIAL }}
            className="mt-7 max-w-2xl border-l-2 border-[#FF6A00] pl-5 text-base leading-relaxed text-[#A1A1A1] sm:text-xl"
          >
            {HERO_CONTENT.supportingText}
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.68, ease: EASE_INDUSTRIAL }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton
              onClick={() => onNavigate('expertise')}
              className="steel-shimmer group relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden bg-[#FF6A00] px-7 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#ff7f24]"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 border border-white/25 bg-[#141414]/80 px-7 py-4 font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#F5F5F5] backdrop-blur-sm transition-colors hover:border-[#FF6A00] hover:bg-[#1C1C1C]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <span className="h-1.5 w-1.5 bg-[#FF6A00] transition-transform duration-300 group-hover:scale-125" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-label="Scroll to About EBI Engineering"
          className="group flex cursor-pointer flex-col items-center gap-2.5 text-[#A1A1A1] transition-colors hover:text-[#F5F5F5]"
        >
          <span className="font-mono-tech text-[10px] tracking-[0.28em]">SCROLL</span>
          <div className="flex h-9 w-5 items-start justify-center border border-white/20 p-1">
            <motion.span
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1 bg-[#FF6A00]"
            />
          </div>
          <ArrowDown className="h-3.5 w-3.5 text-[#8A8A8A] transition-transform group-hover:translate-y-0.5 group-hover:text-[#FF6A00]" />
        </button>
      </motion.div>
    </section>
  )
}
