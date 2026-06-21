import { CABINET, RANDOM_MINISTERS } from '../content.js'
import { useReveal } from '../lib/hooks.js'
import CatImg from './CatImg.jsx'

// new salt per page load → new random cats every visit
const SALT = Date.now().toString(36)

export default function Cabinet() {
  const ref = useReveal()
  return (
    <section className="section section--wide" ref={ref}>
      <p className="section__kicker">★ THEY SAID THE QUIET PART LOUD ★</p>
      <h2 className="section__title">THE ROYAL CABINET</h2>
      <p className="section__lede reveal">
        Six ministers. Zero qualifications. Infinite loyalty. Testimonials
        rendered in Comic Sans, per Union regulation 7.3.
      </p>

      <div className="cabinet reveal">
        {CABINET.map((m, i) => (
          <article className="minister" key={m.name} style={{ '--d': `${0.1 + i * 0.08}s` }}>
            <div className="minister__photo">
              <CatImg
                sources={
                  RANDOM_MINISTERS
                    ? [`https://cataas.com/cat?width=640&v=${encodeURIComponent(m.name)}-${SALT}`, m.img]
                    : [m.img, `https://cataas.com/cat?width=640&v=${encodeURIComponent(m.name)}-${SALT}`]
                }
                alt={`Official portrait of ${m.name}, ${m.title}`}
              />
              <div className="meme-caption minister__caption">{m.title}</div>
            </div>
            <div className="minister__body">
              <h3 className="minister__name">{m.name}</h3>
              <p className="minister__subtitle">{m.subtitle}</p>
              <p className="minister__quote">“{m.quote}”</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
