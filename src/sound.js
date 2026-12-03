// Tiny synthesized sound effects (no audio files). Muted state persists in localStorage.
let ctx
let muted = localStorage.getItem('clidemy-muted') === '1'
const listeners = new Set()

export const isMuted = () => muted
export const setMuted = (m) => {
  muted = m
  localStorage.setItem('clidemy-muted', m ? '1' : '0')
  listeners.forEach((fn) => fn(m))
}
export const onMute = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }

function tone({ from = 600, to = 900, dur = 0.12, type = 'sine', vol = 0.12, delay = 0 }) {
  if (muted) return
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)()
    const t = ctx.currentTime + delay
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(from, t)
    o.frequency.exponentialRampToValueAtTime(to, t + dur)
    g.gain.setValueAtTime(vol, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g).connect(ctx.destination)
    o.start(t)
    o.stop(t + dur + 0.02)
  } catch { /* audio not available */ }
}

export const sfx = {
  pop: () => tone({ from: 420, to: 980, dur: 0.1 }),
  boop: () => tone({ from: 700, to: 380, dur: 0.14, type: 'triangle' }),
  whoosh: () => tone({ from: 200, to: 900, dur: 0.35, type: 'sine', vol: 0.06 }),
  yay: () => [523, 659, 784, 1046].forEach((f, i) => tone({ from: f, to: f * 1.01, dur: 0.16, type: 'triangle', delay: i * 0.09 })),
  nope: () => tone({ from: 300, to: 160, dur: 0.25, type: 'square', vol: 0.05 }),
}
