import { DECREE_ARTICLES } from '../content.js'
import { useReveal } from '../lib/hooks.js'

export default function Decree() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      <p className="section__kicker">★ EXTREMELY LEGALLY BINDING ★</p>
      <h2 className="section__title">THE ROYAL DECREE</h2>

      <div className="decree reveal">
        <p className="decree__no">ROYAL DECREE № 25-06</p>
        <p className="decree__intro">
          By unanimous vote of the International Union of Cats (Local 404), and
          with the full authority of the Council of Elder Kittens, it is hereby
          proclaimed:
        </p>

        <ol className="decree__articles">
          {DECREE_ARTICLES.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ol>

        <div className="decree__sign">
          <span className="decree__paw">🐾</span>
          <span>
            Signed — <strong>General Whiskers</strong>, on behalf of
            1,000,000,000 cats.
            <br />
            Done at the Palace of Boxes, this 25th day of June.
          </span>
        </div>

        <div className="stamp stamp--pop decree__stamp1" style={{ '--rot': '9deg', '--d': '.35s' }}>
          OFFICIALLY OFFICIAL
        </div>
        <div className="stamp stamp--pop stamp--blue decree__stamp2" style={{ '--rot': '-7deg', '--d': '.65s' }}>
          APPROVED — COUNCIL OF CATS
        </div>
        <div className="stamp stamp--pop stamp--big decree__stamp3" style={{ '--rot': '-14deg', '--d': '.95s' }}>
          CLASSIFIED: EXTREMELY ADORABLE
        </div>
      </div>
    </section>
  )
}
