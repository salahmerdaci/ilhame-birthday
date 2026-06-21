import { useEffect, useRef, useState } from 'react'
import { OATH_LINES, OATH_BASE_COUNT } from '../content.js'
import { royalSalute } from '../lib/confetti.js'
import { meowSalute, stampThunk, tick } from '../lib/sounds.js'

function storedExtra() {
  try {
    return Number(localStorage.getItem('oathExtra') || 0)
  } catch {
    return 0
  }
}

export default function Oath() {
  const [step, setStep] = useState(-1) // -1 = not started
  const [extra, setExtra] = useState(storedExtra)
  const timer = useRef(null)
  const done = step >= OATH_LINES.length

  const begin = () => {
    clearInterval(timer.current)
    setStep(0)
    tick()
    timer.current = setInterval(() => {
      tick()
      setStep((s) => {
        if (s + 1 >= OATH_LINES.length) clearInterval(timer.current)
        return s + 1
      })
    }, 700)
  }

  // When the oath completes: stamp slams, confetti, one more citizen.
  useEffect(() => {
    if (!done) return
    stampThunk()
    meowSalute()
    royalSalute()
    setExtra((e) => {
      const next = e + 1
      try {
        localStorage.setItem('oathExtra', String(next))
      } catch { /* private mode — the cats forgive you */ }
      return next
    })
  }, [done])

  useEffect(() => () => clearInterval(timer.current), [])

  const count = (OATH_BASE_COUNT + extra).toLocaleString('en-US')

  return (
    <section className="section section--narrow">
      <p className="section__kicker">★ RIGHT PAW ON THE MEME FOLDER, PLEASE ★</p>
      <h2 className="section__title">THE LOYALTY OATH</h2>

      <div className="oath">
        {step === -1 ? (
          <button className="btn-primary" onClick={begin}>
            🐾 TAKE THE LOYALTY OATH
          </button>
        ) : (
          <div className="oath__paper">
            {OATH_LINES.map((line, i) => (
              <p className={i <= step ? 'oath__line on' : 'oath__line'} key={line}>
                {line}
              </p>
            ))}
            {done && (
              <>
                <div className="stamp stamp--big stamp--slam oath__stamp" style={{ '--rot': '-8deg' }}>
                  OATH ACCEPTED ✔
                </div>
                <button className="btn-ghost" onClick={begin}>
                  swear again (the cats allow it)
                </button>
              </>
            )}
          </div>
        )}
        <p className="oath__count">
          CITIZENS SWORN IN: <b>{count}</b>
          {done && <span className="oath__plus"> (+1, that’s you)</span>}
        </p>
      </div>
    </section>
  )
}
