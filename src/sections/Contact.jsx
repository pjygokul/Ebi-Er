import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Send,
} from 'lucide-react'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import MagneticButton from '../components/MagneticButton'
import SectionReveal from '../components/SectionReveal'
import { COMPANY_INFO, EXPERTISE_ITEMS } from '../data/companyData'

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  serviceRequired: 'Welding Works',
  projectDetails: '',
}

function validateContactForm(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!values.phone.trim() || !/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.'
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.serviceRequired.trim()) {
    errors.serviceRequired = 'Please select a service requirement.'
  }
  if (!values.projectDetails.trim() || values.projectDetails.trim().length < 15) {
    errors.projectDetails = 'Please describe your fabrication requirements (minimum 15 characters).'
  }
  return errors
}

function buildWhatsAppInquiryUrl(values) {
  const message = [
    `*New Fabrication Inquiry — ${COMPANY_INFO.name}*`,
    '',
    `*Name:* ${values.name.trim()}`,
    `*Phone:* ${values.phone.trim()}`,
    `*Email:* ${values.email.trim()}`,
    `*Service Required:* ${values.serviceRequired}`,
    `*Project Details:*`,
    values.projectDetails.trim(),
  ].join('\n')

  return `${COMPANY_INFO.whatsapp.href}?text=${encodeURIComponent(message)}`
}

export default function Contact({ preselectedService }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'validated' | 'error'
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!preselectedService) return undefined
    const frame = requestAnimationFrame(() => {
      setForm((prev) => ({ ...prev, serviceRequired: preselectedService }))
      setStatus('idle')
    })
    return () => cancelAnimationFrame(frame)
  }, [preselectedService])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status === 'error') {
      setStatus('idle')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateContactForm(form)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('error')
      return
    }

    const whatsappUrl = buildWhatsAppInquiryUrl(form)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setErrors({})
    setStatus('validated')
  }

  const handleCopySummary = async () => {
    const summary = [
      `Company Inquiry — ${COMPANY_INFO.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Service Required: ${form.serviceRequired}`,
      `Project Details:\n${form.projectDetails}`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setErrors({})
    setStatus('idle')
    setCopied(false)
  }

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-24 sm:py-28 lg:py-36"
    >
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionReveal
          index="07"
          eyebrow="CONTACT EBI ENGINEERING"
          title="LET'S BUILD SOMETHING STRONG."
          description="Have a fabrication requirement or project in mind? Get in touch with EBI Engineering to discuss your requirements."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Address, Placeholders & Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_INDUSTRIAL }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Company Location Card */}
            <div className="border border-white/10 bg-[#141414] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FF6A00]/40 bg-[#0A0A0A] text-[#FF6A00]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF6A00]">
                    WORKSHOP & OFFICE LOCATION
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#F5F5F5]">
                    {COMPANY_INFO.name}
                  </h3>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-[#A1A1A1]">
                    {COMPANY_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-start gap-4 border border-white/10 bg-[#141414] p-4">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#FF6A00]" />
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                    Direct Phone
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#F5F5F5]">
                    {COMPANY_INFO.phones.map((phone, idx) => (
                      <span key={phone.href} className="inline-flex items-center gap-3">
                        <a
                          href={phone.href}
                          className="transition-colors hover:text-[#FF6A00]"
                        >
                          {phone.display}
                        </a>
                        {idx < COMPANY_INFO.phones.length - 1 && (
                          <span className="text-[#8A8A8A]" aria-hidden="true">
                            ||
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 border border-white/10 bg-[#141414] p-4">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#FF6A00]" />
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                    WhatsApp
                  </span>
                  <a
                    href={COMPANY_INFO.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm text-[#F5F5F5] transition-colors hover:text-[#FF6A00]"
                  >
                    {COMPANY_INFO.whatsapp.display}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 border border-white/10 bg-[#141414] p-4">
                <Mail className="h-4 w-4 shrink-0 text-[#FF6A00]" />
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                    Email
                  </span>
                  <a
                    href={COMPANY_INFO.email.href}
                    className="mt-0.5 inline-block text-sm text-[#F5F5F5] transition-colors hover:text-[#FF6A00]"
                  >
                    {COMPANY_INFO.email.display}
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed + Official Listing Actions */}
            <div className="overflow-hidden border border-white/10 bg-[#141414]">
              <div className="relative aspect-[16/10] w-full bg-[#1C1C1C]">
                <iframe
                  title="EBI ENGINEERING WORKS — Pudukkottai, Tamil Nadu Location Map"
                  src={COMPANY_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] opacity-85"
                />
              </div>

              <div className="space-y-3 border-t border-white/10 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A1A1A1]">
                    {COMPANY_INFO.mapsCoordinates.lat}° N, {COMPANY_INFO.mapsCoordinates.lng}° E
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#FF6A00]">
                    PUDUKKOTTAI, TN
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-[#FF6A00]/60 bg-[#FF6A00]/10 px-3 py-2.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:bg-[#FF6A00] hover:text-[#0A0A0A]"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <a
                    href={COMPANY_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-white/15 bg-[#0A0A0A] px-3 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
                  >
                    <Navigation className="h-3 w-3 text-[#FF6A00]" />
                    <span>Get Directions</span>
                  </a>

                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-white/15 bg-[#0A0A0A] px-3 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
                  >
                    <span>View Business Profile</span>
                    <ArrowUpRight className="h-3 w-3 text-[#FF6A00]" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Fabrication Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_INDUSTRIAL }}
            className="border border-white/10 bg-[#141414] p-6 sm:p-10 lg:col-span-7"
          >
            {status === 'validated' ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-4 border-l-2 border-[#FF6A00] bg-[#0A0A0A] p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#FF6A00] text-[#0A0A0A]">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-xs tracking-[0.18em] text-[#FF6A00]">
                      WHATSAPP INQUIRY PREPARED — {COMPANY_INFO.whatsapp.display}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                      Thank you, {form.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                      Your project inquiry has been formatted for WhatsApp ({COMPANY_INFO.whatsapp.display}).
                      Complete sending the message in the WhatsApp tab, or use the button below if
                      it did not open automatically.
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 border border-white/10 bg-[#0A0A0A] p-5 font-mono-tech text-xs text-[#A1A1A1]">
                  <p>
                    <span className="text-[#F5F5F5]">NAME:</span> {form.name}
                  </p>
                  <p>


                    <span className="text-[#F5F5F5]">PHONE:</span> {form.phone}
                  </p>
                  <p>
                    <span className="text-[#F5F5F5]">EMAIL:</span> {form.email}
                  </p>
                  <p>
                    <span className="text-[#F5F5F5]">SERVICE:</span> {form.serviceRequired}
                  </p>
                  <p className="pt-1">
                    <span className="text-[#F5F5F5]">DETAILS:</span> {form.projectDetails}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppInquiryUrl(form)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#FF6A00] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] hover:bg-[#ff7f24]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Open in WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 border border-white/15 bg-[#0A0A0A] px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F5F5F5] hover:border-[#FF6A00] hover:text-[#FF6A00]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Summary Copied' : 'Copy Project Summary'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer border border-white/15 bg-[#0A0A0A] px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A1A1] hover:border-white/40 hover:text-[#F5F5F5]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-white/10 pb-5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF6A00]">
                    PROJECT INQUIRY FORM
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F5]">
                    Discuss Your Fabrication Requirement
                  </h3>
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-center gap-3 border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                    <span>Please check the highlighted fields before submitting.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ebi-name"
                      className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1]"
                    >
                      Name <span className="text-[#FF6A00]">*</span>
                    </label>
                    <input
                      id="ebi-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full border bg-[#0A0A0A] px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#8A8A8A]/70 transition-colors focus:outline-none ${errors.name
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/15 focus:border-[#FF6A00]'
                        }`}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="ebi-phone"
                      className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1]"
                    >
                      Phone <span className="text-[#FF6A00]">*</span>
                    </label>
                    <input
                      id="ebi-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full border bg-[#0A0A0A] px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#8A8A8A]/70 transition-colors focus:outline-none ${errors.phone
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/15 focus:border-[#FF6A00]'
                        }`}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ebi-email"
                      className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1]"
                    >
                      Email <span className="text-[#FF6A00]">*</span>
                    </label>
                    <input
                      id="ebi-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full border bg-[#0A0A0A] px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#8A8A8A]/70 transition-colors focus:outline-none ${errors.email
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/15 focus:border-[#FF6A00]'
                        }`}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="ebi-service"
                      className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1]"
                    >
                      Service Required <span className="text-[#FF6A00]">*</span>
                    </label>
                    <select
                      id="ebi-service"
                      name="serviceRequired"
                      value={form.serviceRequired}
                      onChange={handleChange}
                      className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-sm text-[#F5F5F5] transition-colors focus:border-[#FF6A00] focus:outline-none"
                    >
                      {EXPERTISE_ITEMS.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="Custom Fabrication Requirement">
                        Custom Fabrication Requirement
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ebi-details"
                    className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A1A1A1]"
                  >
                    Project Details <span className="text-[#FF6A00]">*</span>
                  </label>
                  <textarea
                    id="ebi-details"
                    name="projectDetails"
                    rows={5}
                    value={form.projectDetails}
                    onChange={handleChange}
                    placeholder="Describe your structure dimensions, material preference (MS / SS), site location, or fabrication scope..."
                    aria-invalid={Boolean(errors.projectDetails)}
                    className={`w-full resize-y border bg-[#0A0A0A] px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#8A8A8A]/70 transition-colors focus:outline-none ${errors.projectDetails
                      ? 'border-red-500/70 focus:border-red-400'
                      : 'border-white/15 focus:border-[#FF6A00]'
                      }`}
                  />
                  {errors.projectDetails && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.projectDetails}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                    * REQUIRED FIELDS
                  </span>

                  <MagneticButton
                    type="submit"
                    className="steel-shimmer group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden bg-[#FF6A00] px-7 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#ff7f24]"
                  >
                    <span>Send via WhatsApp</span>
                    <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
