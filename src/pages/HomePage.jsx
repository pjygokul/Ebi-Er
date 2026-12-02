import { useCallback, useEffect, useState } from 'react'
import CustomCursor from '../components/CustomCursor'
import Footer from '../components/Footer'
import LoadingScreen from '../components/LoadingScreen'
import Navbar from '../components/Navbar'
import ScrollProgress from '../components/ScrollProgress'
import About from '../sections/About'
import Contact from '../sections/Contact'
import Expertise from '../sections/Expertise'
import GoogleReviews from '../sections/GoogleReviews'
import Hero from '../sections/Hero'
import Portfolio from '../sections/Portfolio'
import Process from '../sections/Process'
import WhyUs from '../sections/WhyUs'

const TRACKED_SECTIONS = [
  'home',
  'about',
  'expertise',
  'work',
  'approach',
  'why-ebi',
  'reviews',
  'contact',
]

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('home')
  const [preselectedService, setPreselectedService] = useState('')

  const handleNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }, [])

  const handleSelectService = useCallback(
    (serviceTitle) => {
      setPreselectedService(serviceTitle)
      handleNavigate('contact')
    },
    [handleNavigate],
  )

  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress activeSection={activeSection} />

      {/* Subtle architectural film noise overlay */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-[70]" aria-hidden="true" />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <About onNavigate={handleNavigate} />
        <Expertise onSelectService={handleSelectService} />
        <Portfolio onSelectService={handleSelectService} />
        <Process />
        <WhyUs />
        <GoogleReviews />
        <Contact preselectedService={preselectedService} />
      </main>

      <Footer onNavigate={handleNavigate} onSelectService={handleSelectService} />
    </div>
  )
}
