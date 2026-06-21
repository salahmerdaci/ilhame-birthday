import { useEffect, useRef, useState } from 'react'

// Adds the class "in" to the element when it scrolls into view (once).
export function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return ref
}

// Live countdown to the coronation. Party mode turns on at midnight
// on the day (and stays on after), or force it with ?party in the URL.
export function useCountdown(target) {
  const forced =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).has('party')

  const compute = () => {
    const now = new Date()
    const diff = target.getTime() - now.getTime()
    const party = forced || diff <= 0
    const clamped = Math.max(diff, 0)
    return {
      party,
      days: Math.floor(clamped / 86400000),
      hours: Math.floor((clamped % 86400000) / 3600000),
      mins: Math.floor((clamped % 3600000) / 60000),
      secs: Math.floor((clamped % 60000) / 1000),
    }
  }

  const [state, setState] = useState(compute)
  useEffect(() => {
    const id = setInterval(() => setState(compute()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return state
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}
