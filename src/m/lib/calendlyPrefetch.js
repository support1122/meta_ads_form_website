import { getTrackingData } from './tracking'
import { getLocaleFromPath } from './locale'
import { marketForLocale } from '../../lib/locale'

export const CALENDLY_URL = 'https://calendly.com/feedback-flashfire/15min'
export const CALENDLY_WARM_EVENT = 'flashfire:calendly-warm'

const ORIGINS = ['https://calendly.com', 'https://assets.calendly.com']

let warmed = false

// Same URL the modal embeds. With no lead it is the generic page, which is
// what gets pre-mounted; with a lead it adds name, email and phone prefill.
export function getCalendlyUrl(lead) {
  const tracking = getTrackingData() || {}
  const params = new URLSearchParams()
  params.set('embed_domain', typeof window !== 'undefined' ? window.location.hostname : 'flashfirejobs.com')
  params.set('embed_type', 'Inline')
  params.set('hide_gdpr_banner', '1')
  params.set('utm_source', tracking.utmSource || 'meta_ads_form')
  params.set('utm_medium', tracking.utmMedium || 'paid')
  if (tracking.utmCampaign) params.set('utm_campaign', tracking.utmCampaign)
  // Hidden route tag, same as the existing site: a booking still says which page it came from.
  // An ad's own utm_content is never overwritten.
  const market = marketForLocale(getLocaleFromPath(window.location.pathname))
  params.set('utm_content', tracking.utmContent || `route-${market}`)
  if (tracking.utmTerm) params.set('utm_term', tracking.utmTerm)
  if (lead?.name) params.set('name', lead.name)
  if (lead?.email) params.set('email', lead.email)
  // a3 mirrors the other Flashfire sites, where phone is the 3rd invitee question.
  if (lead?.phone) params.set('a3', lead.phone)
  return `${CALENDLY_URL}?${params.toString()}`
}

function addLink(rel, href) {
  const link = document.createElement('link')
  link.rel = rel
  link.href = href
  if (rel === 'preconnect') link.crossOrigin = 'anonymous'
  document.head.appendChild(link)
}

// Idempotent and client-only. Opens connections to Calendly early, then tells
// the modal to pre-mount its (hidden) iframe so the calendar is already loaded
// when the user clicks the button.
export function prefetchCalendly() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  if (warmed) return
  warmed = true
  ORIGINS.forEach(origin => {
    addLink('dns-prefetch', origin)
    addLink('preconnect', origin)
  })
  window.dispatchEvent(new Event(CALENDLY_WARM_EVENT))
}

export function isCalendlyWarmed() {
  return warmed
}
