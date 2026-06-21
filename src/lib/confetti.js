import confetti from 'canvas-confetti'

const PALETTE = ['#b3001b', '#d9a404', '#16120d', '#f4ecd8', '#28527a']

let emojiShapes = null
function getEmojiShapes() {
  if (emojiShapes) return emojiShapes
  try {
    emojiShapes = ['🐱', '👑', '🐾'].map((text) =>
      confetti.shapeFromText({ text, scalar: 2 }),
    )
  } catch {
    emojiShapes = [] // older browsers: fall back to plain confetti
  }
  return emojiShapes
}

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// A royal salute: cats, crowns and paper bits from both sides.
export function royalSalute() {
  if (reducedMotion()) return
  const shapes = getEmojiShapes()
  const base = { spread: 70, ticks: 160, gravity: 0.9, scalar: 1.1, colors: PALETTE }
  confetti({ ...base, particleCount: 60, angle: 60, origin: { x: 0, y: 0.7 } })
  confetti({ ...base, particleCount: 60, angle: 120, origin: { x: 1, y: 0.7 } })
  if (shapes.length) {
    confetti({
      particleCount: 18,
      spread: 100,
      scalar: 2,
      ticks: 200,
      gravity: 0.7,
      shapes,
      origin: { y: 0.6 },
    })
  }
}

// Gentle continuous celebration for coronation day.
export function partyDrizzle() {
  if (reducedMotion()) return
  const shapes = getEmojiShapes()
  confetti({
    particleCount: 10,
    spread: 120,
    startVelocity: 25,
    ticks: 220,
    gravity: 0.8,
    scalar: 1.2,
    colors: PALETTE,
    shapes: shapes.length ? shapes : undefined,
    origin: { x: Math.random(), y: -0.05 },
  })
}
