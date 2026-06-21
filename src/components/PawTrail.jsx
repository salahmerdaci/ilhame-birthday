import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../lib/hooks.js'

// Little paw prints follow the cursor. Throttled by distance and
// time so it stays charming instead of becoming a crime scene.
export default function PawTrail() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    let lastX = -999
    let lastY = -999
    let lastT = 0
    let alive = 0

    const onMove = (e) => {
      const now = performance.now()
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY)
      if (now - lastT < 80 || dist < 90 || alive > 14) return
      lastX = e.clientX
      lastY = e.clientY
      lastT = now

      const paw = document.createElement('span')
      paw.className = 'paw'
      paw.textContent = '🐾'
      paw.style.left = `${e.clientX - 9}px`
      paw.style.top = `${e.clientY - 9}px`
      paw.style.transform = `rotate(${Math.random() * 60 - 30}deg)`
      document.body.appendChild(paw)
      alive += 1
      setTimeout(() => {
        paw.remove()
        alive -= 1
      }, 900)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced])

  return null
}
