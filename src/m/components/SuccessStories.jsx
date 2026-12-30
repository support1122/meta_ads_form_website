import { useState } from 'react'
import s from './sections.module.css'

const STORIES = [
  { id: 'p41OvikonKo', name: 'Anjali Shah', role: 'Materials Planning Specialist 2', company: 'Skyworks Solutions', result: 'Interview calls in the first week' },
  { id: 'nYEO8K0q38c', name: 'Rijul Jain', role: 'Product Specialist', company: 'Wise', result: 'Offer within a month' },
  { id: 'p9kzhLHjJuI', name: 'Aryan Gupta', role: 'Software Engineer', company: 'IBM', result: 'Offer from IBM' },
]

export default function SuccessStories() {
  // The YouTube player loads only after a click, to keep the page fast.
  const [playing, setPlaying] = useState(null)

  return (
    <section className={`${s.section} ${s.storiesSection}`} id="testimonials">
      <h2 className={s.title}>Client success stories</h2>
      <div className={s.stories}>
      {STORIES.map(story => (
        <article key={story.id}>
          <div className={s.video}>
            {playing === story.id ? (
              <iframe
                src={`https://www.youtube.com/embed/${story.id}?autoplay=1&rel=0`}
                title={`${story.name}'s story`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(story.id)} aria-label={`Play ${story.name}'s story`}>
                <img src={`https://img.youtube.com/vi/${story.id}/hqdefault.jpg`} alt="" loading="lazy" />
                <span>▶</span>
              </button>
            )}
          </div>
          <h3>{story.name}</h3>
          <p>{story.role}, {story.company}</p>
          <strong>{story.result}</strong>
        </article>
      ))}
      </div>
    </section>
  )
}
