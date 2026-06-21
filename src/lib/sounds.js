// ============================================================
//  🔊 THE ROYAL SOUND DEPARTMENT
//  Everything is synthesized with the Web Audio API — no audio
//  files, no copyright lawyers, just math that meows.
// ============================================================

let ctx = null
let muted = false
try {
  muted = localStorage.getItem('royalMuted') === '1'
} catch { /* fine */ }

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function isMuted() {
  return muted
}

export function setMuted(m) {
  muted = m
  try {
    localStorage.setItem('royalMuted', m ? '1' : '0')
  } catch { /* fine */ }
  if (m) stopAnthem()
}

// --- the meow voice -----------------------------------------
// Soft triangle/sine carriers in kitten register (~600–1500 Hz),
// gentle rise-fall pitch contour, 6.5 Hz vibrato, and a vowel-like
// lowpass sweep ("m" → "eee" → "oww"). Sawtooth is only allowed in
// at 12% — any more and it starts barking.
function meowVoice(base, when, dur = 0.45, vol = 0.16, registry = null) {
  const c = ac()
  const o1 = c.createOscillator() // body
  const o2 = c.createOscillator() // brightness, one octave up
  const o3 = c.createOscillator() // a whisper of vocal grit
  o1.type = 'triangle'
  o2.type = 'sine'
  o3.type = 'sawtooth'

  // "me-ooo-w": small rise, gentle fall
  const f0 = base * 0.9
  const f1 = base * 1.1
  const f2 = base * 0.94
  const tPeak = when + dur * 0.35
  for (const [o, mult] of [[o1, 1], [o2, 2], [o3, 1]]) {
    o.frequency.setValueAtTime(f0 * mult, when)
    o.frequency.exponentialRampToValueAtTime(f1 * mult, tPeak)
    o.frequency.exponentialRampToValueAtTime(f2 * mult, when + dur)
  }

  // vibrato — the wavering that reads as "voice"
  const lfo = c.createOscillator()
  lfo.type = 'sine'
  lfo.frequency.value = 6.5
  const lfoGain = c.createGain()
  lfoGain.gain.value = base * 0.018
  lfo.connect(lfoGain)
  lfoGain.connect(o1.frequency)
  lfoGain.connect(o2.frequency)

  // vowel sweep: closed "m" → bright "eee" → round "oww"
  const fl = c.createBiquadFilter()
  fl.type = 'lowpass'
  fl.Q.value = 3
  fl.frequency.setValueAtTime(700, when)
  fl.frequency.exponentialRampToValueAtTime(2600, tPeak)
  fl.frequency.exponentialRampToValueAtTime(580, when + dur)

  const g1 = c.createGain()
  const g2 = c.createGain()
  const g3 = c.createGain()
  g1.gain.value = 1
  g2.gain.value = 0.25
  g3.gain.value = 0.12

  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, when)
  g.gain.exponentialRampToValueAtTime(vol, when + Math.max(dur * 0.15, 0.03))
  g.gain.exponentialRampToValueAtTime(vol * 0.85, when + dur * 0.6)
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur)

  o1.connect(g1)
  o2.connect(g2)
  o3.connect(g3)
  g1.connect(fl)
  g2.connect(fl)
  g3.connect(fl)
  fl.connect(g)
  g.connect(c.destination)

  const all = [o1, o2, o3, lfo]
  for (const o of all) {
    o.start(when)
    o.stop(when + dur + 0.05)
  }
  if (registry) registry.push({ oscs: all, gain: g })
}

// --- the real meow ------------------------------------------
// "Meow of a Siamese cat" (public domain / CC0, via Wikimedia
// Commons), bundled as /meow.wav. Pitch-shifting the recording
// per note makes an actual cat sing. The synth voice above
// stays as a fallback if the file can't load.

let meowBuffer = null
let meowLoad = null

function trimSilence(buf) {
  try {
    const data = buf.getChannelData(0)
    let peak = 0
    for (let i = 0; i < data.length; i++) {
      const v = Math.abs(data[i])
      if (v > peak) peak = v
    }
    const th = peak * 0.04
    let s = 0
    let e = data.length - 1
    while (s < e && Math.abs(data[s]) < th) s++
    while (e > s && Math.abs(data[e]) < th) e--
    const pad = Math.floor(buf.sampleRate * 0.02)
    s = Math.max(0, s - pad)
    e = Math.min(data.length, e + pad)
    // keep only the first short "mew" — long yowls get creepy
    e = Math.min(e, s + Math.floor(buf.sampleRate * 0.7))
    const out = ac().createBuffer(1, e - s, buf.sampleRate)
    out.getChannelData(0).set(data.subarray(s, e))
    return out
  } catch {
    return buf
  }
}

function loadMeow() {
  if (meowLoad) return meowLoad
  meowLoad = fetch(`${import.meta.env.BASE_URL}meow.wav`)
    .then((r) => {
      if (!r.ok) throw new Error('no meow')
      return r.arrayBuffer()
    })
    .then(
      (ab) =>
        new Promise((resolve, reject) => ac().decodeAudioData(ab, resolve, reject)),
    )
    .then((buf) => {
      meowBuffer = trimSilence(buf)
      return meowBuffer
    })
    .catch(() => null)
  return meowLoad
}

// One pitched meow from the recording. rate 1.0 = original pitch;
// we always go UP from there (down-pitched cat = demon).
function meowNote(rate, when, vol = 0.5, maxDur = null, registry = null) {
  const c = ac()
  const src = c.createBufferSource()
  src.buffer = meowBuffer
  src.playbackRate.value = rate
  // soften the screechy highs that pitching up creates
  const lp = c.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 3800
  lp.Q.value = 0.7
  const g = c.createGain()
  const natural = meowBuffer.duration / rate
  const dur = maxDur ? Math.min(natural, maxDur) : natural
  g.gain.setValueAtTime(0.0001, when)
  g.gain.exponentialRampToValueAtTime(vol, when + 0.015)
  g.gain.setValueAtTime(vol, when + Math.max(dur - 0.06, 0.02))
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur)
  src.connect(lp)
  lp.connect(g)
  g.connect(c.destination)
  src.start(when)
  src.stop(when + dur + 0.02)
  if (registry) registry.push({ oscs: [src], gain: g })
}

// --- one-shot effects ---------------------------------------

export function meow() {
  if (muted) return
  try {
    const c = ac()
    loadMeow().then((buf) => {
      if (buf) {
        meowNote(1.25 + Math.random() * 0.4, c.currentTime + 0.01, 0.5)
      } else {
        meowVoice(620 + Math.random() * 240, c.currentTime + 0.01, 0.5, 0.18)
      }
    })
  } catch { /* no audio, no problem */ }
}

// The royal salute: one tiny kitten mew. Squeaky, dignified.
export function meowSalute() {
  if (muted) return
  try {
    const c = ac()
    loadMeow().then((buf) => {
      const t0 = c.currentTime + 0.02
      if (buf) {
        meowNote(2 + Math.random() * 0.4, t0, 0.5, 0.45)
      } else {
        meowVoice(1100 + Math.random() * 200, t0, 0.35, 0.16)
      }
    })
  } catch { /* the salute goes unheard */ }
}

export function stampThunk() {
  if (muted) return
  try {
    const c = ac()
    const t = c.currentTime + 0.01
    const o = c.createOscillator()
    o.type = 'sine'
    const g = c.createGain()
    o.frequency.setValueAtTime(150, t)
    o.frequency.exponentialRampToValueAtTime(55, t + 0.12)
    g.gain.setValueAtTime(0.5, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2)
    o.connect(g)
    g.connect(c.destination)
    o.start(t)
    o.stop(t + 0.25)
  } catch { /* thud unheard */ }
}

export function tick() {
  if (muted) return
  try {
    const c = ac()
    const t = c.currentTime + 0.005
    const len = Math.floor(c.sampleRate * 0.025)
    const buf = c.createBuffer(1, len, c.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len)
    const n = c.createBufferSource()
    n.buffer = buf
    const f = c.createBiquadFilter()
    f.type = 'highpass'
    f.frequency.value = 2800
    const g = c.createGain()
    g.gain.value = 0.12
    n.connect(f)
    f.connect(g)
    g.connect(c.destination)
    n.start(t)
  } catch { /* tickless */ }
}

export function ding() {
  if (muted) return
  try {
    const c = ac()
    const t = c.currentTime + 0.01
    const o = c.createOscillator()
    o.type = 'sine'
    o.frequency.value = 1320
    const g = c.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5)
    o.connect(g)
    g.connect(c.destination)
    o.start(t)
    o.stop(t + 0.55)
  } catch { /* un-dinged */ }
}

// --- the Royal Anthem ---------------------------------------
// "Happy Birthday" (public-domain melody), performed live and
// in its entirety by the Royal Meow Choir.

// Kitten register — an octave up from where dogs live.
const NOTES = {
  G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5,
  D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98,
}

// [note, beats]
const MELODY = [
  ['G5', 0.5], ['G5', 0.5], ['A5', 1], ['G5', 1], ['C6', 1], ['B5', 2],
  ['G5', 0.5], ['G5', 0.5], ['A5', 1], ['G5', 1], ['D6', 1], ['C6', 2],
  ['G5', 0.5], ['G5', 0.5], ['G6', 1], ['E6', 1], ['C6', 1], ['B5', 1], ['A5', 2],
  ['F6', 0.5], ['F6', 0.5], ['E6', 1], ['C6', 1], ['D6', 1], ['C6', 2.5],
]

let anthemNodes = []
let anthemTimer = null
let anthemSession = 0

export function playAnthem(onEnd) {
  if (muted) return false
  try {
    stopAnthem()
    const session = ++anthemSession
    const c = ac()
    loadMeow().then((buf) => {
      if (session !== anthemSession) return // user hit stop while loading
      const beat = 0.5 // ~120bpm — stately, as befits a coronation
      let t = c.currentTime + 0.1
      for (const [note, beats] of MELODY) {
        const slot = beats * beat
        if (buf) {
          // kitten register: even the lowest note sits 1.35× above the
          // original pitch — short bouncy mews, never a low moan
          meowNote((NOTES[note] / NOTES.G5) * 1.35, t, 0.45, Math.min(slot * 0.85, 0.45), anthemNodes)
        } else {
          meowVoice(NOTES[note], t, Math.min(slot * 0.95, 1.1), 0.13, anthemNodes)
        }
        t += slot
      }
      anthemTimer = setTimeout(() => {
        anthemTimer = null
        anthemNodes = []
        if (onEnd) onEnd()
      }, (t - c.currentTime) * 1000 + 150)
    })
    return true
  } catch {
    return false
  }
}

export function stopAnthem() {
  anthemSession++
  clearTimeout(anthemTimer)
  anthemTimer = null
  const now = ctx ? ctx.currentTime : 0
  for (const { oscs, gain } of anthemNodes) {
    try {
      gain.gain.cancelScheduledValues(now)
      gain.gain.setValueAtTime(0.0001, now)
      gain.disconnect()
      for (const o of oscs) o.stop(now)
    } catch { /* already stopped */ }
  }
  anthemNodes = []
}
