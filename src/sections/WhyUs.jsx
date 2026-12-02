import { useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import { TrussGraphic } from '../components/EngineeringGraphics'
import SectionReveal from '../components/SectionReveal'
import { WHY_EBI_PILLARS } from '../data/companyData'

export default function WhyUs() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section
      id="why-ebi"
      className="relative overflow-hidden border-t border-white/10 bg-[#141414] py-24 sm:py-28 lg:py-36"
    >
      {/* Subtle Custom Engineering Truss Watermark Graphic */}
      <div className="pointer-events-none absolute right-0 bottom-8 hidden w-[460px] opacity-15 lg:block">
        <TrussGraphic className="h-auto w-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionReveal
              index="05"
              eyebrow="WHY EBI ENGINEERING"
              title="Strength earned through discipline, not claims."
              description="Our reputation is anchored in everyday fabrication habits—solid welds, accurate dimensions, practical engineering judgement, and materials built for service life."
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_INDUSTRIAL }}
            className="border border-white/10 bg-[#0A0A0A] p-5 lg:col-span-4"
          >
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#FF6A00]">
              GUIDING PRINCIPLE
            </span>
            <p className="mt-2 font-display text-lg font-semibold text-[#F5F5F5]">
              Crafting Steel. Building Strength.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A1A1]">
              Committed to structural reliability and clean workmanship without compromises.
            </p>
          </motion.div>
        </div>

        {/* Six Core Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_EBI_PILLARS.map((pillar, idx) => {
            const isActive = activeIdx === idx

            return (
              <motion.div
                key={pillar.code}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE_INDUSTRIAL }}
                className={`group relative flex cursor-pointer flex-col justify-between p-7 transition-colors duration-300 sm:p-9 ${
                  isActive ? 'bg-[#1C1C1C]' : 'bg-[#0A0A0A] hover:bg-[#1C1C1C]'
                }`}
              >
                <span
                  className={`absolute top-0 left-0 h-[2px] w-full origin-left bg-[#FF6A00] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-tech text-xs tracking-[0.22em] ${
                        isActive ? 'text-[#FF6A00]' : 'text-[#8A8A8A] group-hover:text-[#FF6A00]'
                      }`}
                    >
                      {pillar.code}
                    </span>
                    <span
                      className={`h-2 w-2 transition-colors ${
                        isActive ? 'bg-[#FF6A00]' : 'bg-white/15 group-hover:bg-[#FF6A00]'
                      }`}
                    />
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-bold text-[#F5F5F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                    EBI STANDARD // 0{idx + 1}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
