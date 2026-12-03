import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { shorts, ytThumb, YT_CHANNEL } from '../data.js'
import VideoModal from './VideoModal.jsx'
import BouncyText from './BouncyText.jsx'
import { sfx } from '../sound.js'
import './Shorts.css'
import Icon from './Icons.jsx'

function Phone({ s, i, onOpen }) {
  const ref = useRef(null)
  const tilt = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--rx', `${-y * 18}deg`)
    ref.current.style.setProperty('--ry', `${x * 22}deg`)
  }
  const reset = () => { ref.current.style.setProperty('--rx', '0deg'); ref.current.style.setProperty('--ry', '0deg') }
  const rot = (i - 3) * 3
  return (
    <motion.div className="phone-wrap"
      initial={{ y: 140, rotate: rot * 4, opacity: 0 }}
      whileInView={{ y: Math.abs(i - 3) * 14, rotate: rot, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 13, delay: i * 0.07 } }}
      viewport={{ once: true, amount: 0.3 }}>
      <button ref={ref} className="phone" style={{ '--c': s.color }} onPointerMove={tilt} onPointerLeave={reset}
        onClick={() => { onOpen(s); sfx.pop() }} aria-label={`Play short: ${s.title}`}>
        <span className="phone__notch" />
        <img src={ytThumb(s.id)} alt="" loading="lazy" />
        <span className="phone__play"><Icon name="play" size="1em" /></span>
        <span className="phone__cap"><b>{s.title}</b><small><Icon name={s.icon} size="1.2em" /> {s.sub}</small></span>
      </button>
    </motion.div>
  )
}

export default function Shorts() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  return (
    <section className="section shorts" id="shorts">
      <div className="shorts__stars" aria-hidden>{Array.from({ length: 7 }).map((_, i) => <span key={i} style={{ '--i': i }}><Icon name="sparkle" size="1em" /></span>)}</div>
      <div className="wrap center">
        <span className="eyebrow"><Icon name="film" size="1.1em" /> shorts universe</span>
        <BouncyText as="h2" text="one-minute climate magic" className="title-lg shorts__title" inView />
        <p className="lead shorts__lead">Quick, funny videos with Riya, Tom and friends. Tap a phone to watch!</p>
      </div>
      <div className="phones">
        {shorts.map((s, i) => <Phone key={s.id} s={s} i={i} onOpen={setOpen} />)}
      </div>
      <div className="center"><a className="btn" href={YT_CHANNEL} target="_blank" rel="noreferrer">See all on YouTube <Icon name="play" size="0.8em" /></a></div>
      <VideoModal video={open} onClose={close} />
    </section>
  )
}
