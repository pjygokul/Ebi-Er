import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import SectionReveal from '../components/SectionReveal'
import { ABOUT_CONTENT } from '../data/companyData'

gsap.registerPlugin(ScrollTrigger)

export default function About({ onNavigate }) {
  const visualRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.12 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: visualRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      }
    }, visualRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#141414] py-24 sm:py-28 lg:py-36"
    >
      <div className="bg-blueprint-micro pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Split: Editorial Introduction */}
          <div className="lg:col-span-6">
            <SectionReveal
              index={ABOUT_CONTENT.index}
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.heading}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE_INDUSTRIAL }}
              className="mt-8 space-y-5 text-base leading-relaxed text-[#A1A1A1] sm:text-lg"
            >
              <p className="text-lg font-medium leading-relaxed text-[#F5F5F5] sm:text-xl">
                {ABOUT_CONTENT.paragraphs[0]}
              </p>
              <p>{ABOUT_CONTENT.paragraphs[1]}</p>
            </motion.div>

            {/* Six Craftsmanship & Engineering Focus Tags */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-y border-white/10 py-7 sm:grid-cols-2">
              {ABOUT_CONTENT.qualities.map((quality, idx) => (
                <motion.div
                  key={quality.code}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="flex items-center gap-3 border border-white/5 bg-[#0A0A0A]/65 px-4 py-3"
                >
                  <span className="font-mono-tech text-[11px] text-[#FF6A00]">{quality.code}</span>
                  <span className="text-sm font-medium text-[#F5F5F5]">{quality.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-9"
            >
              <button
                type="button"
                onClick={() => onNavigate('expertise')}
                className="group inline-flex cursor-pointer items-center gap-3 border border-[#FF6A00] bg-[#FF6A00]/10 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-all duration-300 hover:bg-[#FF6A00] hover:text-[#0A0A0A]"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>

          {/* Right Split: Industrial Photograph + Animated Engineering Graphic Overlay */}
          <motion.div
            ref={visualRef}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EASE_INDUSTRIAL }}
            className="relative lg:col-span-6"
          >
            <div className="relative border border-white/10 bg-[#0A0A0A] p-3 sm:p-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1C1C1C]">
                <img
                  ref={imgRef}
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-[#0A0A0A]/25" />

                {/* Custom SVG Blueprint Overlay Corner */}
                <svg
                  viewBox="0 0 180 90"
                  className="pointer-events-none absolute right-4 bottom-4 h-16 w-36 opacity-85"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M8 78 H172 M22 78 L58 22 H122 L158 78 M58 22 L90 78 L122 22"
                    stroke="#FF6A00"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: EASE_INDUSTRIAL }}
                  />
                </svg>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A1A1A1]">
                  EBI ENGINEERING PVT. LTD. // FABRICATION PRECISION
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF6A00]">
                  PUDUKKOTTAI, TN
                </span>
              </div>
            </div>

            {/* Secondary Floating Detail Inset */}
            <div className="mt-4 grid grid-cols-2 gap-4 sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 sm:w-72">
              <div className="border border-white/15 bg-[#1C1C1C] p-3 shadow-2xl">
                <div className="aspect-[16/10] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={ABOUT_CONTENT.detailImage}
                    alt="Precision steel calibration and alignment detail"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#F5F5F5]">
                  TOLERANCE DISCIPLINE
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
