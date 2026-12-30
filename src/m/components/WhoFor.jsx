import s from './sections.module.css'

const COMMON = ['Fresh graduates', 'Data analysts', 'Software engineers', 'Visa sponsorship seekers']

export default function WhoFor({ visaTags }) {
  return (
    <section className={s.section}>
      <h2 className={s.title}>Who this call is for</h2>
      <ul className={s.tags}>
        {[...COMMON, ...visaTags].map(tag => <li key={tag}>{tag}</li>)}
      </ul>
    </section>
  )
}
