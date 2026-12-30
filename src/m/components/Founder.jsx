import s from './sections.module.css'

export default function Founder({ market = 'U.S.' }) {
  return (
    <section className={s.section} id="founder">
      <h2 className={s.title}>A message from our founder</h2>
      <div className={s.founder}>
        <figure className={s.portrait}>
          <img src="/images/founder-adit.jpg" alt="Adit Jain" width="700" height="900" loading="lazy" />
          <figcaption>
            <a href="https://www.linkedin.com/in/adit-jain-907555218/" target="_blank" rel="noopener noreferrer">Adit Jain</a>
            <span>Partner, Flashfire</span>
          </figcaption>
        </figure>
        <div className={s.note}>
          <h3>Why we established Flashfire</h3>
          <p>A job search can be a demanding and discouraging process. Candidates submit application after application, wait for responses, and begin to question their own abilities. This is especially true in the {market}, where hundreds of people may apply for a single role.</p>
          <p>Flashfire was established in response to this problem. I watched my sister, a capable and hardworking professional, apply for hundreds of roles without receiving a response. The shortcoming was not hers. The hiring process had stopped recognising candidates for their true strengths.</p>
          <p>Pranjal subsequently joined me, having faced a similar experience: thorough preparation and successful interview rounds that still did not result in an offer. Together, we built Flashfire on the principles of conviction, empathy, and persistence. What began as an effort to help one person now supports hundreds of candidates in securing the opportunities they have worked for.</p>
          <blockquote>The problem was never the people. It was the process.</blockquote>
        </div>
      </div>
    </section>
  )
}
