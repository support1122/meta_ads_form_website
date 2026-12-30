import { useEffect, useState } from 'react'
import { trackButtonClick } from '../lib/tracking'
import { OFFER } from '../lib/offer'
import s from './bookingBar.module.css'

function formatTimeLeft(ms) {
  const total = Math.floor(ms / 1000)
  const days = Math.floor(total / 86400)
  const clock = [Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
    .map(n => String(n).padStart(2, '0'))
    .join(':')
  return days > 0 ? `${days}d ${clock}` : clock
}

// Sticky top bar with the current offer. It replaces the navbar.
export default function BookingBar({ locale = 'us', onOpenCalendly, geoHoldProps = {} }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const timeLeft = new Date(OFFER.endsAt).getTime() - now
  const live = timeLeft > 0
  const plan = OFFER.plans[locale]

  return (
    <aside className={s.bar} aria-label="Current offer">
      <div className={s.inner}>
        <div className={s.info}>
          <p className={s.note}>
            <span aria-hidden="true">⏱</span>
            {live ? 'Year-end offer: reduced prices end 31 December' : 'Interviews in as little as 1 week'}
          </p>
          <p className={s.offer}>
            {live ? (
              <>
                <strong><small>from </small>{plan.price}</strong>
                <del>{plan.oldPrice}</del>
                <span className={s.timer} role="timer" aria-label="Time left on this offer">{formatTimeLeft(timeLeft)}</span>
              </>
            ) : (
              <span className={s.timer}>Free 15-min strategy call</span>
            )}
          </p>
        </div>
        <button
          type="button"
          className={s.button}
          onClick={e => { trackButtonClick('Book a free call', 'top_bar'); onOpenCalendly(e) }}
          {...geoHoldProps}
        >
          Book a free call <span aria-hidden="true">→</span>
        </button>
      </div>
    </aside>
  )
}
