export default function Tape({ text, angle = -1.5 }) {
  const repeated = Array(6).fill(text).join('  ')
  return (
    <div className="tape" style={{ '--angle': `${angle}deg` }} aria-hidden="true">
      <div className="tape__track">
        <span>{repeated}</span>
        <span>{repeated}</span>
      </div>
    </div>
  )
}
