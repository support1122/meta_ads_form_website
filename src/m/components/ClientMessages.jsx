import { useEffect, useState } from 'react'
import s from './sections.module.css'

const COUNT = 20
const SHOTS = Array.from({ length: COUNT }, (_, i) => `/images/messages/message-${i + 1}.jpg`)

function getColumnCount() {
  if (window.innerWidth <= 640) return 2
  return window.innerWidth <= 960 ? 3 : 5
}

export default function ClientMessages() {
  const [count, setCount] = useState(getColumnCount)

  useEffect(() => {
    const update = () => setCount(getColumnCount())
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const columns = Array.from({ length: count }, (_, c) => SHOTS.filter((_, i) => i % count === c))

  return (
    <section className={`${s.section} ${s.wall}`} id="messages">
      <h2 className={s.title}>Messages from our clients</h2>
      <p className={s.lead}>Real WhatsApp and email screenshots. Tap one to see it full size.</p>
      <div className={s.shots}>
        {columns.map((column, c) => (
          <div key={c} className={s.column}>
            {/* Each column is rendered twice so the upward scroll loops without a gap. */}
            <div className={s.track} style={{ animationDuration: `${column.length * (c % 2 ? 11 : 9)}s` }}>
              {[...column, ...column].map((src, i) => {
                const copy = i >= column.length
                return (
                  <a
                    key={`${src}-${i}`}
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={copy ? `${s.shot} ${s.copy}` : s.shot}
                    aria-hidden={copy || undefined}
                    tabIndex={copy ? -1 : undefined}
                  >
                    <img src={src} alt={`Client message screenshot ${SHOTS.indexOf(src) + 1}`} />
                  </a>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <img className={s.mascot} src="/images/mascot.png" alt="" />
    </section>
  )
}
