import { useState, useEffect, useMemo } from 'react'
import { useCalendlyEventListener } from 'react-calendly'
import { X, Calendar, CheckCircle } from 'lucide-react'
import { getCalendlyUrl, isCalendlyWarmed, CALENDLY_WARM_EVENT } from '../lib/calendlyPrefetch'

// Pre-mounts the Calendly iframe (hidden) once warmed, so opening the popup
// just reveals an already loaded calendar. When the lead arrives later, a
// prefilled iframe loads on top of the generic one and replaces it on load.
export default function CalendlyModal({ isVisible, lead, onClose }) {
  const [armed, setArmed] = useState(() => isCalendlyWarmed())
  const [baseLoaded, setBaseLoaded] = useState(false)
  const [prefillLoadedUrl, setPrefillLoadedUrl] = useState('')

  const hasLead = Boolean(lead?.name || lead?.email || lead?.phone)
  const baseUrl = useMemo(() => getCalendlyUrl(null), [])
  const prefillUrl = useMemo(
    () => (hasLead ? getCalendlyUrl(lead) : ''),
    [hasLead, lead?.name, lead?.email, lead?.phone] // eslint-disable-line react-hooks/exhaustive-deps
  )
  const prefillReady = Boolean(prefillUrl) && prefillLoadedUrl === prefillUrl

  useEffect(() => {
    if (armed) return
    const arm = () => setArmed(true)
    window.addEventListener(CALENDLY_WARM_EVENT, arm)
    return () => window.removeEventListener(CALENDLY_WARM_EVENT, arm)
  }, [armed])

  useEffect(() => {
    if (isVisible && !armed) setArmed(true)
  }, [isVisible, armed])

  useEffect(() => {
    if (!isVisible) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isVisible, onClose])

  useCalendlyEventListener({
    onEventScheduled: () => {
      if (isVisible) onClose()
    }
  })

  if (!armed && !isVisible) return null

  const frameStyle = visible => ({
    position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0,
    opacity: visible ? 1 : 0, transition: 'opacity 0.2s', background: '#fff',
  })
  const showShimmer = prefillUrl ? !(prefillReady || baseLoaded) : !baseLoaded

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Schedule your Flashfire consultation"
      aria-hidden={!isVisible}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
        zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
        visibility: isVisible ? 'visible' : 'hidden',
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
      onClick={onClose}
    >
      <div
        style={{
          position: 'relative', background: '#fff', borderRadius: 16,
          maxWidth: 960, width: '95vw', maxHeight: '92vh', overflow: 'hidden',
          display: 'flex', flexDirection: 'row', boxShadow: '0 24px 80px rgba(0,0,0,0.3)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          style={{
            position: 'absolute', top: 16, right: 16, zIndex: 20,
            background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
            width: 36, height: 36, cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          <X size={20} color="#555" />
        </button>

        {/* Left info panel — desktop only */}
        <div style={{
          width: '40%', background: 'linear-gradient(135deg, #ff5a18, #c0310a)',
          padding: '2.5rem 2rem', color: '#fff', display: 'flex', flexDirection: 'column',
          borderRadius: '16px 0 0 16px', overflowY: 'auto',
        }} className="cal-left-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 12, padding: 10 }}>
              <Calendar size={28} color="#fff" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 700 }}>Schedule Your Flashfire Consultation</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>15 Minutes • Free</p>
            </div>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: 1.6, marginBottom: 24 }}>
            Book your personalized consultation to learn how Flashfire can automate your job search and land interviews faster.
          </p>

          <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem' }}>What You'll Get:</h3>
          {[
            { title: 'Personalized Strategy', sub: 'Custom job search plan tailored to your goals' },
            { title: 'Resume Review', sub: 'Expert feedback on your current resume' },
            { title: 'AI Demo', sub: 'See our automation technology in action' },
            { title: 'Q&A Session', sub: 'Get all your questions answered by experts' },
          ].map(item => (
            <div key={item.title} style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <CheckCircle size={20} color="#86efac" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 600, marginBottom: 2 }}>{item.title}</div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)' }}>{item.sub}</div>
              </div>
            </div>
          ))}

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 20, marginTop: 'auto', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', textAlign: 'center', gap: 8 }}>
            {[['95%','Success Rate'],['100+','Jobs Landed'],['220+','Hours Saved']].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{val}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Calendly widget */}
        <div style={{ flex: 1, position: 'relative', height: '92vh', maxHeight: '92vh', background: '#fff', borderRadius: '0 16px 16px 0', overflow: 'hidden' }}>
          <div className="cal-shimmer" aria-hidden="true" style={{ position: 'absolute', inset: 0, opacity: showShimmer ? 1 : 0, transition: 'opacity 0.2s', pointerEvents: 'none' }} />
          <iframe
            title="Schedule a call"
            src={baseUrl}
            onLoad={() => setBaseLoaded(true)}
            style={frameStyle(baseLoaded && !prefillReady)}
          />
          {prefillUrl && (
            <iframe
              key={prefillUrl}
              title="Schedule a call (prefilled)"
              src={prefillUrl}
              onLoad={() => setPrefillLoadedUrl(prefillUrl)}
              style={frameStyle(prefillReady)}
            />
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cal-left-panel { display: none !important; }
        }
        .cal-shimmer { background: linear-gradient(100deg, #f4f4f5 30%, #fafafa 50%, #f4f4f5 70%); background-size: 200% 100%; animation: cal-shimmer 1.2s linear infinite; }
        @keyframes cal-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
      `}</style>
    </div>
  )
}
