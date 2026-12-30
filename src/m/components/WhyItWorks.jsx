import s from './sections.module.css'

const DOES = [
  'Tailors your resume to each role',
  'Finds and submits targeted applications for you',
  'Optimizes your LinkedIn profile for recruiter searches',
  'Tracks every application so you know where you stand',
]

const DOES_NOT = [
  'Guarantee a job, an offer or a timeline',
  'Attend interviews for you',
  'Control which candidates an employer picks',
]

export default function WhyItWorks() {
  return (
    <section className={s.section}>
      <h2 className={s.title}>Why it works</h2>
      <div className={s.why}>
        <div>
          <h3>What Flashfire does</h3>
          <ul className={s.yes}>{DOES.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h3>What we don’t promise</h3>
          <ul className={s.no}>{DOES_NOT.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
