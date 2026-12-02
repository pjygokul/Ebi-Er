import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/companyData'
import BrandMark from './BrandMark'
import MagneticButton from './MagneticButton'

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleEsc)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEsc)
    }
  }, [mobileOpen])

  const handleLinkClick = (event, id) => {
    event.preventDefault()
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0A0A0A]/88 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0A0A0A]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="group flex items-center gap-3 text-[#F5F5F5]"
            aria-label="EBI Engineering Pvt. Ltd. Home"
          >
            <BrandMark className="h-9 w-9 text-[#F5F5F5] transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-[0.2em] text-[#F5F5F5] sm:text-base">
                EBI ENGINEERING
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.28em] text-[#8A8A8A]">
                PVT. LTD. • CRAFTING STEEL
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-2 font-mono-tech text-xs tracking-[0.16em] transition-colors duration-200 ${
                    isActive ? 'text-[#F5F5F5]' : 'text-[#A1A1A1] hover:text-[#F5F5F5]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="ebi-nav-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF6A00]"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Distinctive CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="steel-shimmer relative hidden cursor-pointer items-center gap-2.5 overflow-hidden border border-[#FF6A00] bg-[#FF6A00] px-4 py-2.5 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#0A0A0A] transition-colors hover:bg-[#ff7f24] sm:inline-flex"
            >
              <span>LET&apos;S BUILD TOGETHER</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 bg-[#141414] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0A]/98 px-6 pb-10 pt-28 backdrop-blur-lg lg:hidden"
          >
            <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />

            <nav
              className="relative z-10 flex flex-col divide-y divide-white/10 border-y border-white/10"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeSection === item.id
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.28, delay: idx * 0.05 }}
                    className="group flex items-center justify-between py-5"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono-tech text-xs text-[#FF6A00]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-2xl font-semibold tracking-wide ${
                          isActive ? 'text-[#F5F5F5]' : 'text-[#A1A1A1] group-hover:text-[#F5F5F5]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${
                        isActive ? 'text-[#FF6A00]' : 'text-[#8A8A8A]'
                      }`}
                    />
                  </motion.a>
                )
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="relative z-10 flex flex-col gap-4"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onNavigate('contact')
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FF6A00] px-6 py-4 font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#0A0A0A]"
              >
                <span>LET&apos;S BUILD TOGETHER</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center font-mono-tech text-[10px] tracking-[0.22em] text-[#8A8A8A]">
                PUDUKKOTTAI • TAMIL NADU
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
