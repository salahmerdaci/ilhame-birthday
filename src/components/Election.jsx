import { ELECTION_RESULTS, ELECTION_FOOTNOTE } from '../content.js'
import { useReveal } from '../lib/hooks.js'

export default function Election() {
  const ref = useReveal()
  return (
    <section className="section" ref={ref}>
      <p className="section__kicker">★ DEMOCRACY, BUT FLUFFY ★</p>
      <h2 className="section__title">THE ELECTION RESULTS</h2>

      <div className="ballot reveal">
        {ELECTION_RESULTS.map((r, i) => (
          <div className="race" key={r.name} style={{ '--d': `${0.15 + i * 0.18}s` }}>
            <div className="race__who">
              <span className="race__emoji">{r.emoji}</span>
              <span className="race__name">{r.name}</span>
              <span className="race__note">{r.note}</span>
            </div>
            <div className="race__bar">
              <div
                className={i === 0 ? 'race__fill race__fill--winner' : 'race__fill'}
                style={{ '--pct': `${Math.max(r.pct, r.pct === 0 ? 0.4 : 1.2)}%` }}
              />
            </div>
            <div className="race__pct">{r.pct === 0 ? '1 vote' : `${r.pct}%`}</div>
          </div>
        ))}
        <p className="ballot__footnote">{ELECTION_FOOTNOTE}</p>
      </div>
    </section>
  )
}
