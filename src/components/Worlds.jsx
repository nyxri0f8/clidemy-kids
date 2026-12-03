import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { worlds } from '../data.js'
import { sceneFor } from './Scenes.jsx'
import VideoModal from './VideoModal.jsx'
import { sfx } from '../sound.js'
import './Worlds.css'
import Icon from './Icons.jsx'

const tones = {
  microbes: { bg: 'var(--leaf)', fg: '#fff' },
  solar: { bg: 'var(--sun)', fg: 'var(--ink)' },
  ev: { bg: 'var(--grape)', fg: '#fff' },
}

export default function Worlds() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section className="section worlds" id="worlds">
      <div className="wrap">
        <div className="worlds__head">
          <span className="eyebrow"><Icon name="map" size="1.1em" /> miniature worlds</span>
          <h2 className="title-lg">pick a world,<br />press play</h2>
          <p className="lead">Every world is packed with cartoon stories starring Riya and Dr. Root, real science and simple ways to help.</p>
        </div>

        <div className="worlds__grid">
          {worlds.map((w, i) => {
            const Scene = sceneFor[w.id]
            const tone = tones[w.id]
            return (
              <motion.article key={w.id} className="world" style={{ '--bg': tone.bg, '--fg': tone.fg }}
                initial={{ y: 120, opacity: 0, rotate: i === 1 ? 0 : i === 0 ? -3 : 3 }}
                whileInView={{ y: 0, opacity: 1, rotate: 0, transition: { type: 'spring', stiffness: 90, damping: 14, delay: i * 0.12 } }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -10 }}>
                <button className="world__scene" onClick={() => { setOpen(w); sfx.whoosh() }} aria-label={`Open ${w.name}`}>
                  <Scene />
                </button>
                <div className="world__body">
                  <span className="world__tag">{w.episodes.length} episodes · {w.series.toLowerCase()}</span>
                  <h3>{w.name.toLowerCase()}</h3>
                  <p>{w.blurb}</p>
                  <ul className="world__eps">
                    {w.episodes.slice(0, 3).map((e) => (
                      <li key={e.id}><button onClick={() => { setOpen(w); sfx.pop() }}><b>{e.ep}</b>{e.title}</button></li>
                    ))}
                  </ul>
                  <button className="btn" onClick={() => { setOpen(w); sfx.whoosh() }}>enter {w.name.toLowerCase()} <Icon name="arrowRight" size="0.9em" /></button>
                </div>
              </motion.article>
            )
          })}
        </div>
        <p className="worlds__soon"><Icon name="wave" size="1.3em" /> Oceans, forests and food worlds are on the way!</p>
      </div>
      <VideoModal world={open} onClose={close} />
    </section>
  )
}
