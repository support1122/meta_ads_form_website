// Locales for the m design: 'us' (/m-usa) and 'en-gb' (/m-uk).
const ROUTES = [
  ['en-gb', '/m-uk'],
  ['us', '/m-usa'],
]

export function getLocaleFromPath(pathname) {
  const hit = ROUTES.find(([, prefix]) => pathname === prefix || pathname.startsWith(prefix + '/'))
  return hit ? hit[0] : 'us'
}

const JUST_EXPLORING = { value: 'Just exploring', ic: '\u{1F50D}', label: 'Just', sub: 'Exploring' }

const HERO_US = {
  badge: 'Interviews in as little as 1 week',
  line1: 'The Only Call That Opens 15+ Interview Calls',
  line2: 'in Your',
  highlight: 'Dream Companies',
}

const FOOTER_US = {
  heading: 'Start Your Job Search with FlashFire',
  sub: 'Get expert guidance from our team and let us apply to hundreds of targeted roles on your behalf while you focus on winning the interview.',
}

export const LOCALE_CONTENT = {
  us: {
    audience: 'For students and professionals looking for sponsored US jobs',
    policyBase: 'https://www.flashfirejobs.com',
    title: 'FlashFire Jobs: Land a Sponsored US Job in 90 Days',
    description: "FlashFire's team tailors and submits up to 1,200 targeted US job applications on your behalf. Get your free career strategy call.",
    sub: 'Share your details and discover how our team can help you land more interviews by applying to 1,200 targeted US jobs on your behalf.',
    hero: HERO_US,
    footer: FOOTER_US,
    market: 'U.S.',
    geoBlockRegion: 'the USA',
    universitiesHeading: 'Trusted by students and graduates from top global universities.',
    phonePlaceholder: '+1 555 555 5555',
    phoneHint: 'Numbers only. Include your country code if outside the US. We\u2019ll move on automatically.',
    routePrefix: '/m-usa',
    thankYouPath: '/m-usa/thank-you',
    statusOptions: [
      { value: 'F1/OPT (Student, USA)', ic: '\u{1F393}', label: 'F1 / OPT', sub: 'Student, USA' },
      { value: 'H1B / Work Visa (USA)', ic: '\u{1F4BC}', label: 'H1B / Work Visa', sub: 'USA' },
      { value: 'PGWP (Canada)', ic: '\u{1F341}', label: 'PGWP', sub: 'Canada' },
      JUST_EXPLORING,
    ],
  },
  'en-gb': {
    audience: 'For students and professionals looking for sponsored UK jobs',
    policyBase: 'https://www.flashfirejobs.com/en-gb',
    title: 'FlashFire Jobs: Land a Sponsored UK Job in 90 Days',
    description: "FlashFire's team tailors and submits up to 1,200 targeted UK job applications on your behalf. Get your free career strategy call.",
    sub: 'Share your details and discover how our team can help you land more interviews by applying to 1,200 targeted UK jobs on your behalf.',
    hero: {
      badge: 'Interviews in as little as 1 week',
      line1: 'The Only Call That Opens 15+ Interview Calls',
      line2: 'in Your',
      highlight: 'Dream Companies',
    },
    footer: {
      heading: 'Start Your UK Job Search with FlashFire',
      sub: 'Get expert guidance from our team and let us apply to hundreds of targeted UK roles on your behalf while you focus on winning the interview.',
    },
    market: 'UK',
    geoBlockRegion: 'the UK',
    universitiesHeading: 'Trusted by students and graduates from top UK universities.',
    phonePlaceholder: '+44 7700 900123',
    phoneHint: 'Numbers only. Include your country code if outside the UK. We\u2019ll move on automatically.',
    routePrefix: '/m-uk',
    thankYouPath: '/m-uk/thank-you',
    statusOptions: [
      { value: 'Student Visa (UK)', ic: '\u{1F393}', label: 'Student Visa', sub: 'UK' },
      { value: 'Graduate Visa (UK)', ic: '\u{1F4DC}', label: 'Graduate Visa', sub: 'UK' },
      { value: 'Skilled Worker Visa (UK)', ic: '\u{1F4BC}', label: 'Skilled Worker Visa', sub: 'UK' },
      JUST_EXPLORING,
    ],
  },
}

// Derived so existing consumers of statusOrder keep working.
for (const content of Object.values(LOCALE_CONTENT)) {
  content.statusOrder = content.statusOptions.map(o => o.value)
}
