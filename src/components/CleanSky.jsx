import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { sfx } from '../sound.js'
import './CleanSky.css'
import Icon from './Icons.jsx'

// Mini-game: tap the grumpy smoke clouds to turn them into flowers and clean the sky.
const N = 9
const blooms = [['flower', '#f67499'], ['flower', '#fff'], ['tulip', '#f76e48'], ['butterfly'], ['sprout'], ['flower', '#8f6bf2'], ['bee'], ['tulip', '#f67499'], ['flower', '#ff9c00']]

function layout(seed) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: N }).map((_, i) => ({
    id: i, x: 6 + (i % 3) * 30 + rnd() * 16, y: 8 + Math.floor(i / 3) * 24 + rnd() * 10, s: 0.8 + rnd() * 0.5, d: rnd() * 2,
  }))
}

export default function CleanSky() {
  const [round, setRound] = useState(1)
  const puffs = useMemo(() => layout(round * 7), [round])
  const [cleaned, setCleaned] = useState([])
  const box = useRef(null)
  const clean = cleaned.length
  const win = clean === N

  const tap = (p) => {
    if (cleaned.includes(p.id)) return
    const next = [...cleaned, p.id]
    setCleaned(next)
    sfx.pop()
    if (next.length === N) {
      sfx.yay()
      const r = box.current.getBoundingClientRect()
      confetti({ particleCount: 160, spread: 120, origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight }, disableForReducedMotion: true })
    }
  }
  const reset = () => { setCleaned([]); setRound((r) => r + 1); sfx.pop() }
  const t = clean / N // 0 = smoggy, 1 = clean

  return (
    <section className="section sky-game" id="game">
      <div className="wrap center">
        <span className="eyebrow"><Icon name="gamepad" size="1.1em" /> mini game</span>
        <h2 className="title-lg sky-game__title">clean the sky!</h2>
        <p className="lead">The grumpy smoke clouds are making the sky dirty. Tap them all to turn them into flowers!</p>
      </div>

      <div className="wrap">
        <div className="sky-game__box card" ref={box}
          style={{ background: `linear-gradient(180deg, color-mix(in srgb, #8fcbff ${t * 100}%, #9a9a8e), color-mix(in srgb, #dff1ff ${t * 100}%, #cfc8b8))` }}>
          <motion.div className="sky-game__sun" animate={{ scale: 0.7 + t * 0.5, rotate: t * 180 }}>
            <Icon name={win ? 'cool' : t > 0.5 ? 'smile' : 'sick'} size="1em" />
          </motion.div>
          <div className="sky-game__score">
            <b>{clean}</b> / {N} cleaned
            <div className="sky-game__meter"><i style={{ width: `${t * 100}%` }} /></div>
          </div>

          {puffs.map((p) => {
            const done = cleaned.includes(p.id)
            return (
              <button key={`${round}-${p.id}`} className={`puff ${done ? 'is-done' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%`, '--s': p.s, animationDelay: `${-p.d}s` }}
                onClick={() => tap(p)} aria-label={done ? 'Cleaned!' : 'Smoke cloud: tap to clean'} disabled={done}>
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.span key="b" className="puff__bloom" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 400, damping: 10 } }}>
                      <Icon name={blooms[p.id][0]} size="1em" style={{ color: blooms[p.id][1] }} />
                    </motion.span>
                  ) : (
                    <motion.span key="s" className="puff__smog" exit={{ scale: 1.6, opacity: 0, transition: { duration: 0.25 } }}>
                      <span className="puff__face"><Icon name="grumpy" size="1.4em" /></span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            )
          })}

          <div className="sky-game__ground" aria-hidden>
            <span className="sky-game__factory" style={{ filter: `grayscale(${1 - t})` }}><Icon name={t > 0.6 ? 'tree' : 'factory'} size="1em" /></span>
            <span style={{ opacity: t }}><Icon name="flower" size="1em" style={{ color: '#fdc412' }} /></span><span style={{ opacity: t }}><Icon name="bunny" size="1em" /></span><span style={{ opacity: t }}><Icon name="tulip" size="1em" style={{ color: '#f67499' }} /></span>
          </div>

          <AnimatePresence>
            {win && (
              <motion.div className="sky-game__win card" initial={{ scale: 0, rotate: -12 }} animate={{ scale: 1, rotate: -3, transition: { type: 'spring', delay: 0.3 } }} exit={{ scale: 0 }}>
                <h3>Yay! The sky is clean! <Icon name="rainbow" size="1.1em" /></h3>
                <p>In real life, clean energy like solar and wind keeps the sky clear.</p>
                <button className="btn green sm" onClick={reset}>play again</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
