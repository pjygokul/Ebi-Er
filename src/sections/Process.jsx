import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import SectionReveal from '../components/SectionReveal'
import { PROCESS_STEPS } from '../data/companyData'

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const timelineRef = useRef(null)
  const desktopLineRef = useRef(null)
  const mobileLineRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'power2.out',
            duration: 1.2,
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
              once: true,
            },
          },
        )
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'power2.out',
            duration: 1.2,
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
              once: true,
            },
          },
        )
      }
    }, timelineRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="approach"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionReveal
          index="04"
          eyebrow="OUR APPROACH"
          title="A disciplined process from drawing to steel."
          description="Every fabrication requirement follows a clear sequence—ensuring dimensional accuracy, practical material selection, and dependable strength."
        />

        {/* Desktop Horizontal Timeline + Mobile Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-16">
          {/* Desktop Animated Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-px bg-white/10 lg:block"
          >
            <div
              ref={desktopLineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#FF6A00] via-[#FF6A00] to-[#8A8A8A]"
            />
          </div>

          {/* Mobile Animated Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-7 w-px bg-white/10 lg:hidden"
          >
            <div
              ref={mobileLineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#FF6A00] via-[#FF6A00] to-[#8A8A8A]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_INDUSTRIAL }}
                className="group relative pl-18 lg:pl-0"
              >
                {/* Timeline Node */}
                <div className="absolute top-0 left-0 flex h-14 w-14 items-center justify-center border border-white/15 bg-[#141414] transition-colors duration-300 group-hover:border-[#FF6A00] lg:relative">
                  <span className="font-mono-tech text-sm font-semibold tracking-[0.14em] text-[#FF6A00]">
                    {step.number}
                  </span>
                  <span className="absolute -right-1 -bottom-1 h-2 w-2 bg-[#FF6A00] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                {/* Step Content Card */}
                <div className="border border-white/10 bg-[#141414] p-6 transition-colors duration-300 group-hover:border-white/25 lg:mt-8">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8A8A8A]">
                    STAGE // {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
