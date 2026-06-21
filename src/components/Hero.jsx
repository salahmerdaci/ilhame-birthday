import { useRef, useState } from 'react'
import { QUEEN_NAME, QUEEN_PORTRAIT, ROYAL_SECRET } from '../content.js'
import { royalSalute } from '../lib/confetti.js'
import { meow, meowSalute } from '../lib/sounds.js'
import CatImg from './CatImg.jsx'

function pad(n) {
  return String(n).padStart(2, '0')
}

export default function Hero({ countdown }) {
  const { party, days, hours, mins, secs } = countdown
  const [toast, setToast] = useState('')
  const crownClicks = useRef(0)
  const toastTimer = useRef(null)

  const onCrownClick = () => {
    meow()
    crownClicks.current += 1
    if (crownClicks.current === 5) {
      crownClicks.current = 0
      setToast(ROYAL_SECRET)
      meowSalute()
      royalSalute()
      clearTimeout(toastTimer.current)
      toastTimer.current = setTimeout(() => setToast(''), 7000)
    }
  }

  return (
    <header className="hero">
      <div className="hero__text">
        <p className="hero__topline" style={{ '--d': '0s' }}>
          ★ OFFICIAL COMMUNIQUÉ — THE INTERNET CAT UNION, LOCAL 404
        </p>

        <button
          className="hero__crown"
          onClick={onCrownClick}
          aria-label="The royal crown (do not click it five times)"
          style={{ '--d': '.08s' }}
        >
          👑
        </button>

        <h1 className="hero__title">
          <span className="hero__line1" style={{ '--d': '.15s' }}>
            {party ? 'HAPPY BIRTHDAY' : 'ALL HAIL'}
          </span>
          <span className="hero__line2" style={{ '--d': '.28s' }}>
            QUEEN {QUEEN_NAME}
          </span>
        </h1>

        <p className="hero__sub" style={{ '--d': '.42s' }}>
          Elected <strong>Supreme Leader of All Cats</strong> by a vote of
          1,000,000,000 to 1. <em>(The 1 was a dog.)</em>
        </p>

        {party ? (
          <div className="hero__party" style={{ '--d': '.55s' }}>
            🎂 IT IS CORONATION DAY 🎂
          </div>
        ) : (
          <div className="hero__cd" style={{ '--d': '.55s' }} aria-label="Countdown to coronation day">
            <p className="hero__cd-label">CORONATION DAY — JUNE 25 — IN:</p>
            <div className="hero__cd-cells">
              <div className="cd-cell"><b>{days}</b><small>days</small></div>
              <div className="cd-cell"><b>{pad(hours)}</b><small>hrs</small></div>
              <div className="cd-cell"><b>{pad(mins)}</b><small>min</small></div>
              <div className="cd-cell"><b>{pad(secs)}</b><small>sec</small></div>
            </div>
            <p className="hero__cd-note">the cats are rehearsing the anthem. it’s just meowing.</p>
          </div>
        )}

        <button
          className="btn-primary"
          onClick={() => {
            meowSalute()
            royalSalute()
          }}
          style={{ '--d': '.68s' }}
        >
          🎉 SALUTE THE QUEEN
        </button>
      </div>

      <div className="hero__portrait" style={{ '--d': '.4s' }}>
        <div className="portrait">
          <CatImg
            sources={QUEEN_PORTRAIT}
            alt="Official royal portrait: a regal grey cat with green eyes"
          />
          <div className="meme-caption portrait__caption">HER ROYAL FLUFFINESS</div>
          <div className="stamp portrait__stamp" style={{ '--rot': '-12deg' }}>
            100% MAJESTIC
          </div>
        </div>
        <p className="portrait__plaque">
          Official portrait, provided by the Royal Census Bureau. The Queen was
          unavailable; a representative posed in her place.
        </p>
      </div>

      <div className={toast ? 'toast show' : 'toast'} role="status">
        {toast}
      </div>
    </header>
  )
}
