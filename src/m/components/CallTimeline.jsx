import s from './sections.module.css'

const STEPS = [
  ['Before the call', 'You share your details and pick a 15-minute slot.'],
  ['Your goals', 'We talk about the roles you want, your location and your visa needs.'],
  ['Resume review', 'You get feedback on your current resume.'],
  ['How we apply', 'We show you how applications are tailored, sent and tracked.'],
  ['Your questions', 'Ask anything, then decide whether Flashfire is right for you.'],
]

export default function CallTimeline() {
  return (
    <section className={`${s.section}`}>
      <h2 className={s.title}>What happens on the call</h2>
      <ol className={s.timeline}>
        {STEPS.map(([title, detail]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
