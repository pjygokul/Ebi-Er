import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import SectionReveal from '../components/SectionReveal'
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/companyData'

export default function Portfolio({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedWork, setSelectedWork] = useState(null)

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory)

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') setSelectedWork(null)
    }
    if (selectedWork) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleEsc)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEsc)
    }
  }, [selectedWork])

  return (
    <section
      id="work"
      className="relative border-t border-white/10 bg-[#141414] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionReveal
          index="03"
          eyebrow="OUR WORK"
          badge="Illustrative Fabrication Showcase"
          title="Fabrication categories shaped by steel and craft."
          description="Illustrative photography highlighting the welding, iron grill, stainless steel, and truss structures EBI Engineering delivers. Easily replaceable with verified site photographs."
        />

        {/* Animated Category Filters */}
        <div
          className="mt-12 flex flex-wrap gap-2 border-b border-white/10 pb-6"
          role="tablist"
          aria-label="Filter fabrication showcase by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className="relative cursor-pointer px-4 py-2.5 font-mono-tech text-xs tracking-[0.15em] transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-[#FF6A00]"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    isActive
                      ? 'font-semibold text-[#0A0A0A]'
                      : 'text-[#A1A1A1] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category.toUpperCase()}
                </span>
              </button>
            )
          })}
        </div>

        {/* Editorial Masonry Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE_INDUSTRIAL }}
                className={`group relative overflow-hidden border border-white/10 bg-[#0A0A0A] ${
                  activeCategory === 'All'
                    ? item.aspectClass
                    : 'md:col-span-6 aspect-[16/10]'
                }`}
              >
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => setSelectedWork(item)}
                  className="relative block h-full w-full cursor-pointer text-left focus:outline-none"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-107"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-black/25 transition-opacity duration-300 group-hover:opacity-95" />

                  {/* Top Category Tag */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="border border-white/15 bg-[#0A0A0A]/85 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#FF6A00] backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A1A1A1] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {item.code}
                    </span>
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <span className="block font-mono-tech text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                      {item.subtitle}
                    </span>
                    <div className="mt-1.5 flex items-end justify-between gap-4">
                      <h3 className="font-display text-xl font-bold text-[#F5F5F5] transition-colors group-hover:text-[#FF6A00] sm:text-2xl">
                        {item.title}
                      </h3>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-[#141414]/90 text-[#F5F5F5] transition-all duration-300 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#0A0A0A]">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Portfolio Preview Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_INDUSTRIAL }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="portfolio-modal-title"
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#141414] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-[#FF6A00]">
                    {selectedWork.code} • {selectedWork.category.toUpperCase()}
                  </span>
                  <h3
                    id="portfolio-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]"
                  >
                    {selectedWork.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  aria-label="Close showcase preview"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-[#1C1C1C] text-[#F5F5F5] hover:border-[#FF6A00] hover:text-[#FF6A00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 aspect-[16/10] overflow-hidden border border-white/10 bg-[#0A0A0A]">
                <img
                  src={selectedWork.image}
                  alt={selectedWork.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                {selectedWork.description}
              </p>

              <p className="mt-3 border-l-2 border-[#FF6A00]/70 bg-[#0A0A0A]/70 px-4 py-2.5 font-mono-tech text-[11px] text-[#8A8A8A]">
                Illustrative capability photograph — replace with actual site photo in{' '}
                <code className="text-[#F5F5F5]">src/data/companyData.js</code>.
              </p>

              <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  className="cursor-pointer border border-white/15 px-5 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A1A1] hover:text-[#F5F5F5]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const cat = selectedWork.category
                    setSelectedWork(null)
                    onSelectService(
                      cat === 'Truss Structures'
                        ? 'Truss Works'
                        : cat === 'Iron Grills'
                          ? 'Iron Grill Works'
                          : cat === 'Stainless Steel'
                            ? 'Stainless Steel Works'
                            : 'Welding Works',
                    )
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#FF6A00] px-6 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] hover:bg-[#ff7f24]"
                >
                  <span>Inquire About Similar Work</span>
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
