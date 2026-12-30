import { LOCALE_CONTENT } from '../lib/locale'
import { trackButtonClick } from '../lib/tracking'
import HeroArt from './HeroArt'
import { OFFER } from '../lib/offer'

const R2 = 'https://pub-4518f8276e4445ffb4ae9629e58c26af.r2.dev'
const CLIENTS = ['anjali.jpeg', 'rijul.jpg', 'aryan.jpg', 'neha.png', 'kanchan.jpeg']

export default function Hero({ locale, onOpenCalendly, geoHoldProps = {} }) {
  const { hero, audience, sub } = LOCALE_CONTENT[locale]

  function handleBook(e) {
    trackButtonClick('Book a free call', 'hero')
    onOpenCalendly(e)
  }

  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="badge">{hero.badge}</div>
          <p className="hero-for">{audience}</p>
          <h1>
            <span>{hero.line1}</span>
            <span>{hero.line2} <em>{hero.highlight}</em></span>
          </h1>
          <p className="hero-invest">For job seekers ready to invest {OFFER.plans[locale].price}+</p>
          <p className="sub">{sub}</p>
          <div className="hero-ctas">
            <button type="button" className="btn-primary" onClick={handleBook} {...geoHoldProps}>Book a free call →</button>
          </div>
          <div className="hero-proof">
            <div className="hero-faces">
              {CLIENTS.map(file => <img key={file} src={`${R2}/${file}`} alt="" />)}
            </div>
            <p><strong>1,000+ job seekers</strong> helped by our team</p>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}
