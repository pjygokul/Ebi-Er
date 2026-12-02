import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, MapPin, MessageSquarePlus, Star } from 'lucide-react'
import { EASE_INDUSTRIAL } from '../animations/animationConfig'
import MagneticButton from '../components/MagneticButton'
import SectionReveal from '../components/SectionReveal'
import { COMPANY_INFO } from '../data/companyData'

function GoogleLogo({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.26 0-6.02-2.2-7-5.16H1.01v3.14C3.05 21.2 7.24 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5 14.01c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.15H1.01C.37 7.43 0 8.88 0 11.65s.37 4.22 1.01 5.5l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.01 6.85l3.99 3.14c.98-2.96 3.74-5.24 7-5.24Z"
      />
    </svg>
  )
}

function StarRow({ count = 5, filledCount = 5, decorative = false }) {
  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={decorative ? undefined : `${filledCount} out of ${count} stars`}
      aria-hidden={decorative || undefined}
    >
      {Array.from({ length: count }).map((_, idx) => {
        const isFilled = idx < filledCount
        return (
          <Star
            key={idx}
            className={`h-4 w-4 ${
              isFilled
                ? decorative
                  ? 'fill-[#FF6A00]/80 text-[#FF6A00]'
                  : 'fill-[#FF6A00] text-[#FF6A00]'
                : 'text-[#8A8A8A]/40'
            }`}
          />
        )
      })}
    </div>
  )
}

export default function GoogleReviews() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim() || ''
  const placeId = import.meta.env.VITE_GOOGLE_PLACE_ID?.trim() || ''
  const hasApiConfig = Boolean(apiKey && placeId)

  const [placeData, setPlaceData] = useState(null)
  const [loading, setLoading] = useState(hasApiConfig)

  const writeReviewUrl = placeId
    ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`
    : COMPANY_INFO.reviewsUrl

  useEffect(() => {
    if (!hasApiConfig) return undefined

    const controller = new AbortController()

    fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setPlaceData(data)
        }
      })
      .catch(() => {
        // Fallback silently to the verified Google Business Profile preview
      })
      .finally(() => {
        setLoading(false)
      })

    return () => controller.abort()
  }, [apiKey, hasApiConfig, placeId])

  const liveReviews = placeData?.reviews || []
  const liveMapsUri = placeData?.googleMapsUri || COMPANY_INFO.reviewsUrl

  return (
    <section
      id="reviews"
      className="relative border-t border-white/10 bg-[#141414] py-24 sm:py-28 lg:py-36"
    >
      <div className="bg-blueprint-micro pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionReveal
            index="06"
            eyebrow="GOOGLE REVIEWS"
            title="TRUST BUILT THROUGH OUR WORK."
            description="Discover what customers say about their experience with EBI Engineering."
          />

          <a
            href={liveMapsUri}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 self-start border border-white/15 bg-[#0A0A0A] px-4 py-2.5 font-mono-tech text-[11px] tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] lg:self-auto"
          >
            <GoogleLogo className="h-4 w-4" />
            <span>VERIFIED GOOGLE LISTING</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#FF6A00]" />
          </a>
        </div>

        {/* Live Places API Reviews Mode (only rendered when authentic API data is retrieved) */}
        {!loading && liveReviews.length > 0 ? (
          <div className="mt-14 space-y-8">
            {/* Rating Overview Header */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE_INDUSTRIAL }}
              className="flex flex-col justify-between gap-6 border border-white/10 bg-[#0A0A0A] p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-center gap-6">
                <div className="flex h-14 w-14 items-center justify-center border border-white/10 bg-[#141414]">
                  <GoogleLogo className="h-7 w-7" />
                </div>
                <div>
                  <div className="flex items-baseline gap-3">
                    {typeof placeData.rating === 'number' && (
                      <span className="font-display text-4xl font-bold text-[#F5F5F5] sm:text-5xl">
                        {placeData.rating.toFixed(1)}
                      </span>
                    )}
                    <StarRow
                      filledCount={Math.round(placeData.rating || 5)}
                    />
                  </div>
                  <p className="mt-1.5 font-mono-tech text-xs tracking-[0.16em] text-[#A1A1A1]">
                    {typeof placeData.userRatingCount === 'number'
                      ? `BASED ON ${placeData.userRatingCount} GOOGLE REVIEWS`
                      : 'GOOGLE BUSINESS PROFILE'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={liveMapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#141414] px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
                >
                  <span>Read Customer Reviews</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FF6A00] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#ff7f24]"
                >
                  <span>Leave a Review</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Authentic Review Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {liveReviews.slice(0, 6).map((review, idx) => (
                <motion.article
                  key={review.name || idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_INDUSTRIAL }}
                  className="flex flex-col justify-between border border-white/10 bg-[#0A0A0A] p-6 transition-colors hover:border-[#FF6A00]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <StarRow filledCount={review.rating || 5} />
                      <GoogleLogo className="h-4 w-4 opacity-85" />
                    </div>
                    {review.text?.text && (
                      <p className="mt-4 text-sm leading-relaxed text-[#A1A1A1]">
                        &ldquo;{review.text.text}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                      {review.authorAttribution?.displayName || 'Google Reviewer'}
                    </p>
                    {review.relativePublishTimeDescription && (
                      <p className="mt-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                        {review.relativePublishTimeDescription}
                      </p>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ) : (
          /* Verified Google Business Profile Preview Fallback (Zero Fabricated Reviews) */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_INDUSTRIAL }}
            className="mt-14 grid grid-cols-1 overflow-hidden border border-white/10 bg-[#0A0A0A] lg:grid-cols-12"
          >
            {/* Left Google Ecosystem Visual */}
            <div className="relative flex flex-col justify-between border-b border-white/10 p-8 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3 border border-white/10 bg-[#141414] px-3.5 py-2">
                    <GoogleLogo className="h-5 w-5" />
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5]">
                      Google Business Profile
                    </span>
                  </div>

                  {/* Decorative 5-Star Visual Elements (not a fabricated rating) */}
                  <div className="flex items-center gap-2">
                    <StarRow decorative />
                  </div>
                </div>

                <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
                  View our reviews on Google
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                  Read verified customer feedback and workshop photos directly on our official
                  Google Maps listing for{' '}
                  <span className="text-[#F5F5F5]">{COMPANY_INFO.listingTitle}</span>.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <a
                  href={COMPANY_INFO.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="steel-shimmer relative inline-flex items-center gap-2.5 overflow-hidden bg-[#FF6A00] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#ff7f24]"
                >
                  <span>Read Customer Reviews</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href={writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-white/20 bg-[#141414] px-6 py-3.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
                >
                  <span>Leave a Review</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF6A00]" />
                </a>
              </div>
            </div>

            {/* Right Linked Location & Verification Context */}
            <div className="flex flex-col justify-between bg-[#111111] p-8 sm:p-10 lg:col-span-5">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#FF6A00]">
                  CONNECTED LISTING // PUDUKKOTTAI
                </span>
                <h4 className="mt-3 font-display text-xl font-bold text-[#F5F5F5]">
                  {COMPANY_INFO.listingTitle}
                </h4>

                <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-[#A1A1A1]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A00]" />
                  <span>{COMPANY_INFO.fullAddress}</span>
                </div>

                <div className="mt-6 border border-white/10 bg-[#0A0A0A] p-4">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                    Coordinates
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs text-[#F5F5F5]">
                    {COMPANY_INFO.mapsCoordinates.lat}° N, {COMPANY_INFO.mapsCoordinates.lng}° E
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#FF6A00] transition-colors hover:text-[#ff8c38]"
                >
                  <span>View Business Profile on Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Prominent Review CTA Band */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_INDUSTRIAL }}
          className="mt-8 flex flex-col justify-between gap-6 border border-[#FF6A00]/35 bg-[#0A0A0A] p-6 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#FF6A00]/40 bg-[#141414] text-[#FF6A00] sm:flex">
              <MessageSquarePlus className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FF6A00]">
                SHARE YOUR FEEDBACK
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                HAVE WORKED WITH US?
              </h3>
              <p className="mt-1.5 text-sm text-[#A1A1A1] sm:text-base">
                Your feedback helps us improve and helps others discover our work.
              </p>
            </div>
          </div>

          <a
            href={writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <MagneticButton className="steel-shimmer relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden bg-[#FF6A00] px-6 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-[#ff7f24]">
              <span>WRITE A GOOGLE REVIEW</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
