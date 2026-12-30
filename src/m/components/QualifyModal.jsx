import { useEffect } from 'react'
import { X } from 'lucide-react'

// Qualification step shown before the Calendly booking widget.
export default function QualifyModal({ isVisible, onYes, onNo, onClose }) {
  useEffect(() => {
    if (!isVisible) return
    const handleEscape = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isVisible, onClose])

  if (!isVisible) return null

  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
        zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="qualify-title"
        style={{
          position: 'relative', background: '#fff', borderRadius: 16,
          maxWidth: 440, width: 'calc(100vw - 32px)', boxShadow: '0 24px 80px rgba(0,0,0,0.3)',
          padding: '2.5rem 1.5rem 2rem', textAlign: 'center',
        }}
        onClick={e => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute', top: 14, right: 14, background: 'none',
            border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 4,
          }}
        >
          <X size={20} />
        </button>

        <h2 id="qualify-title" style={{ fontSize: '1.3rem', lineHeight: 1.35, marginBottom: 10 }}>
          Are you ready to invest in your career growth?
        </h2>
        <p style={{ color: 'var(--muted)', margin: '0 0 24px' }}>
          If yes, this call is for you.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button type="button" className="btn-primary" onClick={onYes} style={{ justifyContent: 'center' }}>
            Yes
          </button>
          <button
            type="button"
            onClick={onNo}
            style={{
              background: '#fff', border: '1px solid var(--line)', borderRadius: 999,
              padding: '12px 16px', cursor: 'pointer', fontSize: '0.95rem', color: 'var(--muted)',
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  )
}
