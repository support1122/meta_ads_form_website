import s from './sections.module.css'

const FAQS = [
  // Same questions and answers as the main Flashfire site.
  ['How does Flashfire help me land more interview calls?', 'We apply to 1,200+ carefully targeted jobs on your behalf while our team optimizes your resume and LinkedIn for every role. This strategic, not random, approach is why 95% of users get an interview call within their first month.'],
  ['What does the Flashfire team handle for me?', 'Your dedicated job search team handles everything — understanding your goals, building a recruiter-ready profile, applying to the right jobs, and tracking every application. You stay focused on interview prep while we handle the process.'],
  ['How do you choose which jobs to apply for?', "Instead of applying everywhere, we carefully target roles that match your experience, goals, and visa or salary requirements. Every application is optimized before it's submitted — smarter applications, not more applications."],
  ['Will I get support from real career experts?', 'Yes. Alongside our technology, resume and LinkedIn experts personally review your profile, and a dedicated team stays with you through applications, interview prep, and even offer negotiation.'],
  ["What's included with Flashfire?", 'Resume tailoring for every application, LinkedIn profile optimization, 1,200+ strategic job applications, live application tracking, WhatsApp support, interview guidance, and weekly progress updates.'],
  ['How long does it take to start receiving interview calls?', 'Many users report interview calls within their first week. Overall, 95% of users land an interview call within one month of starting with Flashfire.'],
  ['Can Flashfire improve my resume and LinkedIn profile?', 'Yes. Our resume experts optimize your resume and LinkedIn profile so recruiters immediately see your strengths, while AI helps tailor every application — with every profile still reviewed for quality.'],
  ['How can I track my job search progress?', 'You get real-time application tracking plus weekly WhatsApp updates, so you always know exactly where things stand instead of applying and waiting in the dark.'],
  ['How is Flashfire different from applying on LinkedIn or Indeed?', 'LinkedIn and Indeed help you find and apply on your own. Flashfire applies for you — with a dedicated team, tailored resumes for every role, and full tracking — turning your job search into a managed process instead of a solo grind.'],
  ['Why do job seekers choose Flashfire?', 'A dedicated job search team, strategic (not random) applications, resume and LinkedIn experts, real-time WhatsApp guidance, and AI working quietly behind the scenes — all combined to get you more interviews, faster.'],
  ['Does Flashfire send emails on my behalf?', 'Yes. Along with submitting applications, our team emails recruiters and hiring managers on your behalf about the roles we apply to for you, including follow-ups. Every email is about a job that matches your preferences. You can ask us to pause or stop it at any time.'],
  // About the call itself.
  ['Is the call really free?', 'Yes. The strategy call is free and takes about 15 minutes.'],
  ['Do you guarantee a job?', 'No. We handle the applications and help you get seen, but employers decide who they interview and hire.'],
  ['Can you help with visa sponsorship?', 'We pick roles that match your visa needs. Sponsorship is always the employer’s decision.'],
  ['Do I still need to do anything?', 'Yes. Reply to recruiters, complete assessments and prepare for your interviews.'],
  ['How much does it cost?', 'Pricing depends on the plan. We go through the options on the call, so you can decide afterwards.'],
]

export default function Faq({ market = 'U.S.' }) {
  return (
    <section className={`${s.section}`} id="faq">
      <h2 className={s.title}>Questions people ask before booking</h2>
      <div className={s.faq}>
        {FAQS.map(([q, a]) => (
          <details key={q} name="faq">
            <summary>{q}</summary>
            <p>{a.replace('{market}', market)}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
