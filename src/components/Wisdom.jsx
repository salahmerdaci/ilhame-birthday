import { useState } from 'react'
import { ROYAL_FACTS } from '../content.js'
import { ding } from '../lib/sounds.js'

export default function Wisdom() {
  const [history, setHistory] = useState([]) // indices already shown
  const [current, setCurrent] = useState(null)

  const dispense = () => {
    ding()
    let pool = ROYAL_FACTS.map((_, i) => i).filter(
      (i) => i !== current && !history.includes(i),
    )
    if (pool.length === 0) pool = ROYAL_FACTS.map((_, i) => i).filter((i) => i !== current)
    const next = pool[Math.floor(Math.random() * pool.length)]
    setHistory((h) => [...h.slice(-(ROYAL_FACTS.length - 2)), next])
    setCurrent(next)
  }

  return (
    <section className="section section--narrow">
      <p className="section__kicker">★ DIRECT LINE TO THE COUNCIL ★</p>
      <h2 className="section__title">ROYAL WISDOM</h2>

      <div className="telegram" key={current ?? 'empty'}>
        <p className="telegram__header">— ROYAL TELEGRAM — STOP —</p>
        <p className="telegram__body">
          {current === null
            ? 'Press the button. The Council of Cats is standing by. (They are asleep, but standing by.)'
            : ROYAL_FACTS[current]}
        </p>
      </div>

      <button className="btn-primary" onClick={dispense}>
        📜 REQUEST ROYAL WISDOM
      </button>
    </section>
  )
}
