import { useEffect } from 'react'
import { getLocaleFromPath, LOCALE_CONTENT } from '../lib/locale'

// Where visitors land after answering "No" to the qualification question.
// Deliberately has no booking option.
export default function ThankYou() {
  const locale = getLocaleFromPath(window.location.pathname)
  const homePath = LOCALE_CONTENT[locale].routePrefix

  useEffect(() => {
    document.title = 'Thank you — FlashFire Jobs'
  }, [])

  return (
    <main
      style={{
        minHeight: '100vh', background: '#f7e6df', display: 'flex',
        alignItems: 'center', justifyContent: 'center', padding: 16,
      }}
    >
      <div
        style={{
          background: '#fff', borderRadius: 16, maxWidth: 480, width: '100%',
          padding: '3rem 1.5rem', textAlign: 'center', boxShadow: '0 24px 80px rgba(0,0,0,0.08)',
        }}
      >
        <h1 style={{ fontSize: '1.6rem', marginBottom: 12 }}>Thank you for your interest</h1>
        <p style={{ color: 'var(--muted)', margin: '0 0 24px' }}>
          We understand the timing may not be right yet. When you're ready to invest
          in your career growth, FlashFire will be here to help with your {LOCALE_CONTENT[locale].market} job search.
        </p>
        <a href={homePath} style={{ color: 'var(--orange-dark)', fontWeight: 600 }}>
          Back to home
        </a>
      </div>
    </main>
  )
}
