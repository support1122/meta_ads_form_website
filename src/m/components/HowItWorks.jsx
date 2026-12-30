import { ClipboardList, FileText, MessagesSquare, Send, Target } from 'lucide-react'
import s from './sections.module.css'
import h from './howItWorks.module.css'

// What we do and what the client does at each step. Keep in line with the FAQ answers.
const STEPS = [
  {
    title: 'Set your goals',
    Icon: Target,
    we: 'We note your target roles, locations, salary and visa needs.',
    you: 'Tell us what you want next.',
  },
  {
    title: 'Fix your resume and LinkedIn',
    Icon: FileText,
    we: 'Our experts sharpen your profile and tailor your resume to each role.',
    you: 'Share your current resume and check the changes.',
  },
  {
    title: 'We apply for you',
    Icon: Send,
    we: 'Our team submits up to 1,200 targeted {market} applications and follows up with recruiters by email.',
    you: 'Ask us to pause or change direction at any time.',
  },
  {
    title: 'Track every application',
    Icon: ClipboardList,
    we: 'You get live tracking and a weekly update on WhatsApp.',
    you: 'See where you stand whenever you like.',
  },
  {
    title: 'Win the interview',
    Icon: MessagesSquare,
    we: 'We give you interview guidance when invites come in.',
    you: 'Reply to recruiters, complete assessments and attend your interviews.',
  },
]

export default function HowItWorks({ market = 'U.S.' }) {
  return (
    <section className={s.section} id="process">
      <h2 className={s.title}>How Flashfire works</h2>
      <p className={h.intro}>Five steps. We take on the repetitive work, and you stay in control.</p>
      <div className={h.steps}>
        {STEPS.map(({ title, Icon, we, you }, i) => (
          <article key={title} className={h.step}>
            <div className={h.marker} aria-hidden="true"><Icon size={24} /></div>
            <div className={h.card}>
              <p className={h.number}>Step {i + 1}</p>
              <h3>{title}</h3>
              <dl>
                <div><dt>We do</dt><dd>{we.replace('{market}', market)}</dd></div>
                <div className={h.you}><dt>You do</dt><dd>{you}</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
