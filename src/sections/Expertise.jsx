import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import {
  GrillGraphic,
  SteelGraphic,
  TrussGraphic,
  WeldingGraphic,
} from '../components/EngineeringGraphics'
import SectionReveal from '../components/SectionReveal'
import { EXPERTISE_ITEMS } from '../data/companyData'

function renderEngineeringGraphic(type, active) {
  switch (type) {
    case 'welding':
      return <WeldingGraphic className="h-24 w-full" active={active} />
    case 'grill':
      return <GrillGraphic className="h-24 w-full" />
    case 'steel':
      return <SteelGraphic className="h-24 w-full" />
    case 'truss':
      return <TrussGraphic className="h-24 w-full" />
    default:
      return null
  }
}

export default function Expertise({ onSelectService }) {
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') setSelectedItem(null)
    }
    if (selectedItem) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleEsc)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEsc)
    }
  }, [selectedItem])

  return (
    <section
      id="expertise"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-24 sm:py-28 lg:py-36"
    >
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionReveal
            index="02"
            eyebrow="OUR EXPERTISE"
            title="Specialized steel fabrication built for strength."
            description="Four core engineering and metalwork disciplines executed with structural integrity, clean craftsmanship, and practical reliability."
          />

          <div className="hidden border border-white/10 bg-[#141414] px-4 py-2.5 lg:block">
            <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A1A1A1]">
              SELECT A DISCIPLINE TO INSPECT SPECS
            </span>
          </div>
        </div>

        {/* Custom Interactive 2x2 Architectural Expertise Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERTISE_ITEMS.map((item, idx) => {
            const isHovered = hoveredId === item.id

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_INDUSTRIAL }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex min-h-[430px] flex-col justify-between overflow-hidden border border-white/10 bg-[#141414] transition-all duration-500 hover:-translate-y-1 hover:border-[#FF6A00]/65"
              >
                {/* Background Fabrication Image with Smooth Zoom */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-22 transition-all duration-700 group-hover:scale-108 group-hover:opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/82 to-[#141414]/65" />
                </div>

                {/* Animated Top Orange Accent Line */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#FF6A00] transition-transform duration-500 group-hover:scale-x-100" />

                {/* Card Header: Number + Spec Tag */}
                <div className="relative z-10 flex items-start justify-between p-6 sm:p-8">
                  <span className="font-display text-5xl font-bold leading-none tracking-tight text-white/15 transition-colors duration-300 group-hover:text-[#FF6A00]">
                    {item.number}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    <span className="border border-white/10 bg-[#0A0A0A]/80 px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#A1A1A1]">
                      {item.specCode}
                    </span>
                  </div>
                </div>

                {/* Custom Animated SVG Engineering Graphic */}
                <div className="relative z-10 mx-6 border border-white/[0.07] bg-[#0A0A0A]/75 px-4 py-3 backdrop-blur-[2px] transition-colors duration-300 group-hover:border-[#FF6A00]/35 sm:mx-8">
                  {renderEngineeringGraphic(item.graphicType, isHovered)}
                </div>

                {/* Card Body & Interactive Trigger */}
                <div className="relative z-10 p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-[#F5F5F5] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {item.applications.slice(0, 2).map((app) => (
                        <span
                          key={app}
                          className="border border-white/10 bg-[#1C1C1C]/80 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] text-[#F5F5F5]/85"
                        >
                          {app}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      data-cursor="INSPECT"
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex cursor-pointer items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#FF6A00] transition-colors hover:text-[#ff8c38]"
                    >
                      <span>View Specs</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Expertise Technical Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE_INDUSTRIAL }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="expertise-modal-title"
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#141414] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono-tech text-xs tracking-[0.22em] text-[#FF6A00]">
                    {selectedItem.number} // {selectedItem.specCode}
                  </span>
                  <h3
                    id="expertise-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl"
                  >
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close service specifications"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-[#1C1C1C] text-[#F5F5F5] hover:border-[#FF6A00] hover:text-[#FF6A00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="aspect-[16/10] overflow-hidden border border-white/10 bg-[#0A0A0A]">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-center border border-white/10 bg-[#0A0A0A] p-4">
                  {renderEngineeringGraphic(selectedItem.graphicType, true)}
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#F5F5F5]">
                {selectedItem.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                {selectedItem.details}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8A8A8A]">
                  Typical Fabrication Applications
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedItem.applications.map((app) => (
                    <span
                      key={app}
                      className="border border-white/10 bg-[#0A0A0A] px-3 py-1.5 font-mono-tech text-xs text-[#F5F5F5]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="cursor-pointer border border-white/15 px-5 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A1A1] hover:text-[#F5F5F5]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const serviceTitle = selectedItem.title
                    setSelectedItem(null)
                    onSelectService(serviceTitle)
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#FF6A00] px-6 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] hover:bg-[#ff7f24]"
                >
                  <span>Request Fabrication Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
