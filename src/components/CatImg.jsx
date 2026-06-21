import { useState } from 'react'

// Walks through `sources` until one loads. If they all fail
// (no internet, API down), the portrait is "classified" —
// still funny, fully offline-proof.
export default function CatImg({ sources, alt }) {
  const [idx, setIdx] = useState(0)

  if (idx >= sources.length) {
    return (
      <div className="cat-fallback" role="img" aria-label={alt}>
        <span className="cat-fallback__emoji">🐱</span>
        <small>PORTRAIT CLASSIFIED</small>
      </div>
    )
  }

  return (
    <img
      className="cat-img"
      src={sources[idx]}
      alt={alt}
      loading="lazy"
      onError={() => setIdx((i) => i + 1)}
    />
  )
}
