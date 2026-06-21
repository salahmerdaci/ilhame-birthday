import { useEffect, useState } from 'react'
import { isMuted, setMuted, playAnthem, stopAnthem } from '../lib/sounds.js'

export default function SoundControl() {
  const [muted, setM] = useState(isMuted)
  const [playing, setPlaying] = useState(false)

  const toggleMute = () => {
    const m = !muted
    setMuted(m)
    setM(m)
    if (m) setPlaying(false)
  }

  const toggleAnthem = () => {
    if (playing) {
      stopAnthem()
      setPlaying(false)
    } else if (playAnthem(() => setPlaying(false))) {
      setPlaying(true)
    }
  }

  useEffect(() => () => stopAnthem(), [])

  return (
    <div className="soundbar">
      <button
        className="soundbar__btn soundbar__anthem"
        onClick={toggleAnthem}
        disabled={muted}
        data-playing={playing}
        title="Performed live, in its entirety, by the Royal Meow Choir"
      >
        {playing ? '⏹ STOP THE ANTHEM' : '🎺 ROYAL ANTHEM'}
      </button>
      <button
        className="soundbar__btn soundbar__mute"
        onClick={toggleMute}
        aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
        title={muted ? 'Unmute the kingdom' : 'Silence the kingdom'}
      >
        {muted ? '🔇' : '🔊'}
      </button>
    </div>
  )
}
