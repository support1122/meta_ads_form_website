import { CalendarCheck, Check, FileText, Send } from 'lucide-react'
import styles from './heroArt.module.css'

// Drawn illustration of the service at work. The roles and statuses are examples, not client data.
const ROWS = [
  { role: 'Data Analyst', status: 'Applied', tone: 'applied' },
  { role: 'Software Engineer', status: 'Interview', tone: 'interview' },
  { role: 'Business Analyst', status: 'Applied', tone: 'applied' },
  { role: 'Product Analyst', status: 'Offer', tone: 'offer' },
]

export default function HeroArt() {
  return (
    <div
      className={styles.art}
      role="img"
      aria-label="Illustration: our team sends your applications, you get interview invites and offer letters. 1,200 targeted applications, 100+ offer letters received."
    >
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.board}>
          <div className={styles.boardHead}>
            <span className={styles.sendIcon}><Send size={18} /></span>
            <div>
              <strong>Your applications</strong>
              <small>Sent for you by our team</small>
            </div>
            <span className={styles.example}>Example</span>
          </div>
          <ul>
            {ROWS.map(row => (
              <li key={row.role}>
                <span className={styles.doc}><FileText size={16} /></span>
                <span className={styles.role}>{row.role}</span>
                <span className={`${styles.chip} ${styles[row.tone]}`}>{row.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.invite}>
          <span><CalendarCheck size={20} /></span>
          <div>
            <strong>Interview invite</strong>
            <small>Pick your time slot</small>
          </div>
        </div>

        <div className={styles.letter}>
          <strong>Offer letter</strong>
          <i /><i /><i />
          <span className={styles.seal}><Check size={20} strokeWidth={3.5} /></span>
        </div>

        <div className={styles.stats}>
          <div><strong>1,200</strong><span>targeted applications</span></div>
          <div><strong>100+</strong><span>offer letters received</span></div>
        </div>
      </div>
    </div>
  )
}
