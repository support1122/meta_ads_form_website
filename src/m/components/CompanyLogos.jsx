import s from './sections.module.css'

// Only companies that appear in the offer letters on this page.
const COMPANIES = [
  ['IBM', 'ibm.com'],
  ['Deloitte', 'deloitte.com'],
  ['Barclays', 'barclays.com'],
  ['State Street', 'statestreet.com'],
  ['Akamai', 'akamai.com'],
  ['Wise', 'wise.com'],
  ['Skyworks', 'skyworksinc.com'],
  ['Cvent', 'cvent.com'],
  ['ICF', 'icf.com'],
  ['Marqeta', 'marqeta.com'],
  ['Amplitude', 'amplitude.com'],
  ['MaineHealth', 'mainehealth.org'],
]

export default function CompanyLogos() {
  return (
    <section className={s.section}>
      <h2 className={s.title}>Where our clients work</h2>
      <ul className={s.logos}>
        {COMPANIES.map(([name, domain]) => (
          <li key={domain}>
            <img
              src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
              alt=""
              loading="lazy"
              onError={e => { e.currentTarget.style.display = 'none' }}
            />
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}
