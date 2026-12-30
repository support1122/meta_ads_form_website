import { Award, CalendarCheck, Send, Target, Users } from 'lucide-react'
import s from './sections.module.css'
import n from './numbers.module.css'

export default function Numbers() {
  return (
    <section className={s.section}>
      <h2 className={s.title}>Results in numbers</h2>
      <p className={n.intro}>We do the applying. Here is what that has added up to.</p>

      <div className={n.grid}>
        <div className={n.feature}>
          <span className={n.icon}><Send size={24} /></span>
          <strong>300K+</strong>
          <h3>Applications sent</h3>
          <p>Submitted by our team, so our clients spend their time preparing instead of filling in forms.</p>
        </div>
        <div className={n.card}>
          <span className={n.icon}><Users size={24} /></span>
          <div>
            <strong>1,000+</strong>
            <h3>Job seekers helped</h3>
            <p>Fresh graduates, analysts, engineers and visa holders.</p>
          </div>
        </div>
        <div className={n.card}>
          <span className={n.icon}><Award size={24} /></span>
          <div>
            <strong>100+</strong>
            <h3>Offer letters received</h3>
            <p>From companies including IBM, Deloitte and Barclays.</p>
          </div>
        </div>
      </div>

      <ul className={n.strip}>
        <li><Target size={20} /><span><b>1,200</b> targeted applications for you</span></li>
        <li><CalendarCheck size={20} /><span>Interviews in as little as <b>1 week</b></span></li>
      </ul>
    </section>
  )
}
