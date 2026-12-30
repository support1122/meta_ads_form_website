import { useEffect, useRef, useState } from 'react'
import './index.css'
import BookingBar from './components/BookingBar'
import Hero from './components/Hero'
import ClientMessages from './components/ClientMessages'
import CompanyLogos from './components/CompanyLogos'
import Numbers from './components/Numbers'
import WhoFor from './components/WhoFor'
import CallTimeline from './components/CallTimeline'
import SuccessStories from './components/SuccessStories'
import WhyItWorks from './components/WhyItWorks'
import Faq from './components/Faq'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Employers from './components/Employers'
import Founder from './components/Founder'
import Footer from './components/Footer'
import CalendlyModal from './components/CalendlyModal'
import GeoBlockModal from './components/GeoBlockModal'
import QualifyModal from './components/QualifyModal'
import { getLocaleFromPath, LOCALE_CONTENT } from './lib/locale'
import { captureTrackingParams, trackPageView, trackButtonClick } from './lib/tracking'
import { detectIndiaBlock, isIndiaClientHeuristic, isGeoBypassed, grantGeoBypass } from './lib/geoBlock'
import { useGeoBypass } from './lib/useGeoBypass'
import { prefetchCalendly } from './lib/calendlyPrefetch'

export default function App() {
  const [showCalendly, setShowCalendly] = useState(false)
  const [calendlyLead, setCalendlyLead] = useState(null)
  const [locale] = useState(() => getLocaleFromPath(window.location.pathname))
  const [isIndiaBlocked, setIsIndiaBlocked] = useState(false)
  const [geoBypassed, setGeoBypassed] = useState(() => isGeoBypassed())
  const [showGeoBlock, setShowGeoBlock] = useState(false)
  const [showQualify, setShowQualify] = useState(false)
  const [isQualified, setIsQualified] = useState(false)

  // Single shared India-detection promise so a click can await the IP lookup
  // instead of racing it.
  const indiaPromiseRef = useRef(null)
  function getIndiaBlockPromise() {
    if (!indiaPromiseRef.current) indiaPromiseRef.current = detectIndiaBlock()
    return indiaPromiseRef.current
  }

  // Every path to Calendly goes through here: visitors must answer "Yes" to the
  // qualification question first. A "Yes" is remembered until the page reloads.
  function openBooking() {
    if (isQualified) setShowCalendly(true)
    else setShowQualify(true)
  }

  function handleQualifyYes() {
    trackButtonClick('Qualify: Yes', 'qualify_popup')
    setIsQualified(true)
    setShowQualify(false)
    setShowCalendly(true)
  }

  function handleQualifyNo() {
    trackButtonClick('Qualify: No', 'qualify_popup')
    const prefix = window.location.pathname.match(/^\/(m-usa|m-uk)(?=\/|$)/)?.[0] || LOCALE_CONTENT[locale].routePrefix || '/m-usa'
    window.location.assign(LOCALE_CONTENT[locale].thankYouPath || `${prefix}/thank-you`)
  }

  // Nav/Hero buttons pass a click event; only the wizard passes lead data.
  // Prefilling Calendly with the submitted email is what lets the backend
  // webhook match the booking back to the meta lead and flip it to scheduled.
  async function openCalendly(lead) {
    if (lead && typeof lead === 'object' && typeof lead.email === 'string') {
      setCalendlyLead(lead)
    }
    if (geoBypassed) {
      openBooking()
      return
    }
    // India geo-block: never open Calendly for Indian visitors unless the
    // 5-second hold bypass was used this session. The state check catches the
    // common case instantly; awaiting the shared promise closes the race for
    // Indian IPs whose device locale/timezone is not Indian (the IP lookup
    // may still be in flight on a fast first click).
    let blocked = isIndiaBlocked || isIndiaClientHeuristic()
    if (!blocked) {
      try {
        blocked = await getIndiaBlockPromise()
      } catch {
        blocked = false
      }
    }
    if (blocked) {
      setIsIndiaBlocked(true)
      setShowGeoBlock(true)
      return
    }
    openBooking()
  }

  // Holding a CTA for 5 seconds bypasses the block and opens Calendly
  // (same behavior as the Next.js site's useGeoBypass on its CTAs).
  const { getButtonProps } = useGeoBypass({
    onBypass: () => {
      grantGeoBypass()
      setGeoBypassed(true)
      setShowGeoBlock(false)
      openBooking()
    },
  })
  const geoHoldProps = isIndiaBlocked && !geoBypassed ? getButtonProps() : {}

  useEffect(() => {
    getIndiaBlockPromise().then(setIsIndiaBlocked)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    // Order matters: persist this visit's utm_source first, then read it back to
    // attribute the page view.
    captureTrackingParams()
    trackPageView()
  }, [])

  // Warm the booking widget on mount and again on the first scroll or touch so
  // it opens instantly when the visitor clicks a CTA.
  useEffect(() => {
    prefetchCalendly()
    const opts = { once: true, passive: true }
    const warm = () => prefetchCalendly()
    window.addEventListener('scroll', warm, opts)
    window.addEventListener('pointerdown', warm, opts)
    window.addEventListener('touchstart', warm, opts)
    return () => {
      window.removeEventListener('scroll', warm)
      window.removeEventListener('pointerdown', warm)
      window.removeEventListener('touchstart', warm)
    }
  }, [])

  // The m design uses Satoshi, which the root index.html does not load. Add it
  // only while an m route is mounted so the old pages are untouched.
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://api.fontshare.com/v2/css?f[]=satoshi@500,700,900&display=swap'
    document.head.appendChild(link)
    return () => link.remove()
  }, [])

  useEffect(() => {
    document.title = LOCALE_CONTENT[locale].title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', LOCALE_CONTENT[locale].description)
  }, [locale])

  const content = LOCALE_CONTENT[locale]

  return (
    <>
      <BookingBar locale={locale} onOpenCalendly={openCalendly} geoHoldProps={geoHoldProps} />
      <Hero locale={locale} onOpenCalendly={openCalendly} geoHoldProps={geoHoldProps} />
      <ClientMessages />
      <Employers market={content.market} />
      <CompanyLogos />
      <Numbers />
      <WhoFor visaTags={content.statusOrder.filter(v => v !== 'Just exploring')} />
      <CallTimeline />
      <Founder market={content.market} />
      <HowItWorks market={content.market} />
      <SuccessStories />
      <Testimonials />
      <WhyItWorks />
      <Faq market={content.market} />
      <Footer content={content.footer} onOpenCalendly={openCalendly} geoHoldProps={geoHoldProps} policyBase={content.policyBase} />
      <QualifyModal isVisible={showQualify} onYes={handleQualifyYes} onNo={handleQualifyNo} onClose={() => setShowQualify(false)} />
      <CalendlyModal isVisible={showCalendly} lead={calendlyLead} onClose={() => setShowCalendly(false)} />
      <GeoBlockModal isVisible={showGeoBlock} onClose={() => setShowGeoBlock(false)} region={content.geoBlockRegion} />
    </>
  )
}
