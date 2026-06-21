import { useEffect } from 'react'
import { CORONATION_DATE, TAPE_TEXT, TAPE_TEXT_PARTY } from './content.js'
import { useCountdown } from './lib/hooks.js'
import { partyDrizzle, royalSalute } from './lib/confetti.js'

import Ticker from './components/Ticker.jsx'
import Hero from './components/Hero.jsx'
import Tape from './components/Tape.jsx'
import Election from './components/Election.jsx'
import Decree from './components/Decree.jsx'
import Cabinet from './components/Cabinet.jsx'
import Posters from './components/Posters.jsx'
import Oath from './components/Oath.jsx'
import Wisdom from './components/Wisdom.jsx'
import Footer from './components/Footer.jsx'
import PawTrail from './components/PawTrail.jsx'
import SoundControl from './components/SoundControl.jsx'

export default function App() {
  const countdown = useCountdown(CORONATION_DATE)
  const tape = countdown.party ? TAPE_TEXT_PARTY : TAPE_TEXT

  // On coronation day the sky produces confetti. Royal law.
  useEffect(() => {
    if (!countdown.party) return
    const hello = setTimeout(royalSalute, 900)
    const drizzle = setInterval(partyDrizzle, 3200)
    return () => {
      clearTimeout(hello)
      clearInterval(drizzle)
    }
  }, [countdown.party])

  return (
    <div className={countdown.party ? 'app app--party' : 'app'}>
      <Ticker party={countdown.party} />
      <Hero countdown={countdown} />
      <Tape text={tape} angle={-1.6} />
      <Election />
      <Decree />
      <Tape text={tape} angle={1.3} />
      <Cabinet />
      <Posters />
      <Tape text={tape} angle={-1.1} />
      <Oath />
      <Wisdom />
      <Footer />
      <PawTrail />
      <SoundControl />
    </div>
  )
}
