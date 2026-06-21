import { POSTERS } from '../content.js'
import { useReveal } from '../lib/hooks.js'

const VARIANTS = ['poster--red', 'poster--cream', 'poster--ink']

export default function Posters() {
  const ref = useReveal()
  return (
    <section className="section section--wide" ref={ref}>
      <p className="section__kicker">★ APPROVED BY THE MINISTRY OF VIBES ★</p>
      <h2 className="section__title">OFFICIAL PROPAGANDA</h2>

      <div className="posters reveal">
        {POSTERS.map((p, i) => (
          <div className={`poster ${VARIANTS[i % VARIANTS.length]}`} key={p.big} style={{ '--d': `${0.12 + i * 0.14}s` }}>
            <p className="poster__top">{p.top}</p>
            <p className="poster__big">{p.big}</p>
            <span className="poster__emoji">{p.emoji}</span>
            <p className="poster__bottom">{p.bottom}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
