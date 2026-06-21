import { FOOTER_LINES, FOOTER_PS } from '../content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__crown">👑</div>
      <p className="footer__big">LONG LIVE THE QUEEN</p>
      <p className="footer__ps">{FOOTER_PS}</p>
      <div className="footer__fine">
        {FOOTER_LINES.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
    </footer>
  )
}
