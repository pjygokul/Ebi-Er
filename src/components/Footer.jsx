import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { COMPANY_INFO, EXPERTISE_ITEMS, NAV_LINKS } from '../data/companyData'
import BrandMark from './BrandMark'
import { FooterSteelLineGraphic } from './EngineeringGraphics'

export default function Footer({ onNavigate, onSelectService }) {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] text-[#A1A1A1]">
      {/* Custom Animated Steel-Line Graphic */}
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-10">
        <FooterSteelLineGraphic />
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('home')
              }}
              className="inline-flex items-center gap-3 text-[#F5F5F5]"
            >
              <BrandMark className="h-9 w-9 text-[#F5F5F5]" />
              <div>
                <span className="block font-display text-base font-bold tracking-[0.18em]">
                  EBI ENGINEERING PVT. LTD.
                </span>
                <span className="block font-mono-tech text-[10px] tracking-[0.22em] text-[#FF6A00]">
                  {COMPANY_INFO.tagline}
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1A1]">
              Dependable steel fabrication, welding works, architectural iron grills, stainless
              steel fabrication, and structural steel truss works in Pudukkottai, Tamil Nadu.
            </p>

            {/* Social Media Placeholders */}
            <div className="mt-6 flex flex-wrap gap-2">
              {COMPANY_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('contact')
                  }}
                  title={`${social.label} (${social.note})`}
                  className="inline-flex items-center gap-1.5 border border-white/10 bg-[#141414] px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] text-[#A1A1A1] transition-colors hover:border-[#FF6A00] hover:text-[#F5F5F5]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#FF6A00]" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F5F5F5]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.id)
                    }}
                    className="font-mono-tech text-xs tracking-[0.15em] text-[#A1A1A1] transition-colors hover:text-[#FF6A00]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F5F5F5]">
              Expertise
            </h3>
            <ul className="mt-5 space-y-3">
              {EXPERTISE_ITEMS.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="cursor-pointer text-left text-sm text-[#A1A1A1] transition-colors hover:text-[#FF6A00]"
                  >
                    {service.number} — {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F5F5F5]">
              Location & Contact
            </h3>
            <address className="mt-5 not-italic text-xs leading-relaxed text-[#A1A1A1]">
              {COMPANY_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-[#8A8A8A]">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#F5F5F5]/90">
                {COMPANY_INFO.phones.map((phone, idx) => (
                  <span key={phone.href} className="inline-flex items-center gap-2">
                    <a href={phone.href} className="transition-colors hover:text-[#FF6A00]">
                      {phone.display}
                    </a>
                    {idx < COMPANY_INFO.phones.length - 1 && (
                      <span className="text-[#8A8A8A]" aria-hidden="true">
                        ||
                      </span>
                    )}
                  </span>
                ))}
              </p>
              <p>
                <a
                  href={COMPANY_INFO.email.href}
                  className="text-[#F5F5F5]/85 transition-colors hover:text-[#FF6A00]"
                >
                  {COMPANY_INFO.email.display}
                </a>
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FF6A00] hover:text-[#ff8c38]"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={COMPANY_INFO.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] hover:text-[#FF6A00]"
              >
                <span>Google Reviews</span>
                <ArrowUpRight className="h-3 w-3 text-[#FF6A00]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#8A8A8A]">
            © {new Date().getFullYear()} EBI ENGINEERING PVT. LTD. ALL RIGHTS RESERVED.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex cursor-pointer items-center gap-2 border border-white/15 bg-[#141414] px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
