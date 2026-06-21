import { HEADLINES } from '../content.js'

export default function Ticker({ party }) {
  const items = party
    ? ['🎂 IT IS CORONATION DAY — HAPPY BIRTHDAY, YOUR MAJESTY 🎂', ...HEADLINES]
    : HEADLINES
  const line = items.join('  ★  ') + '  ★  '
  return (
    <div className="ticker" aria-label="Breaking news">
      <div className="ticker__badge">⚡ BREAKING</div>
      <div className="ticker__viewport">
        <div className="ticker__track">
          <span>{line}</span>
          <span aria-hidden="true">{line}</span>
        </div>
      </div>
    </div>
  )
}
