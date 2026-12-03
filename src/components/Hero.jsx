import { lazy, Suspense, useCallback, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import { journey } from '../journey.js'
import VideoModal from './VideoModal.jsx'
import Icon from './Icons.jsx'
import { worlds } from '../data.js'
import { sfx } from '../sound.js'
import './Hero.css'

const EarthScene = lazy(() => import('./EarthScene.jsx'))
const HeroCrew = lazy(() => import('./HeroCrew.jsx'))

const bgs = ['#73bcf3', '#9cd152', '#fdc412', '#8f6bf2', '#f67499']

export default function Hero() {
  const sec = useRef(null)
  const stage = useRef(null)
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  useLayoutEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const onMove = (e) => { journey.px = e.clientX / innerWidth * 2 - 1; journey.py = e.clientY / innerHeight * 2 - 1 }
    addEventListener('pointermove', onMove)
    if (reduce) { journey.p = 0.25; return () => removeEventListener('pointermove', onMove) }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: sec.current, start: 'top top', end: '+=420%', pin: stage.current, scrub: 0.6,
          onUpdate: (s) => { journey.p = s.progress },
        },
      })
      tl.to('.hero__hills', { yPercent: 110, duration: 0.18 }, 0)
        .to('.hero__crew', { yPercent: 100, duration: 0.17 }, 0)
        .to('.hero__intro', { yPercent: -60, opacity: 0, duration: 0.14 }, 0.04)
        .to('.hero__cloud', { yPercent: -200, opacity: 0, stagger: 0.01, duration: 0.15 }, 0)
        .to('.hero__hint', { opacity: 1, duration: 0.03 }, 0.2)
        .to('.hero__hint', { opacity: 0, duration: 0.03 }, 0.3)
      // colour block per world (Papumba-style solid backgrounds)
      ;[[0.3, bgs[1]], [0.53, bgs[2]], [0.71, bgs[3]], [0.9, bgs[4]]].forEach(([at, c]) => tl.to(stage.current, { backgroundColor: c, duration: 0.06 }, at))
      // world cards
      ;[0.45, 0.62, 0.8].forEach((c, i) => {
        tl.fromTo(`.hero__step--${i}`, { opacity: 0, y: 80, rotate: -4 }, { opacity: 1, y: 0, rotate: 0, duration: 0.06, ease: 'back.out(2)' }, c - 0.11)
          .to(`.hero__step--${i}`, { opacity: 0, y: -80, duration: 0.05 }, c + 0.07)
      })
      tl.fromTo('.hero__outro', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.05, ease: 'back.out(2)' }, 0.93)
      tl.to({}, { duration: 0.02 }, 0.98)
    }, sec)
    return () => { ctx.revert(); removeEventListener('pointermove', onMove) }
  }, [])

  return (
    <section className="hero" id="top" ref={sec}>
      <div className="hero__stage" ref={stage} style={{ backgroundColor: bgs[0] }}>
        <div className="hero__sky" aria-hidden>
          <span className="hero__cloud c1" /><span className="hero__cloud c2" /><span className="hero__cloud c3" />
        </div>

        <div className="hero__canvas" data-hot>
          <Suspense fallback={null}><EarthScene /></Suspense>
        </div>

        <div className="hero__intro">
          <motion.p className="hero__kicker" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: 0.5 } }}>
            the climate academy for kids · ages 3–8
          </motion.p>
          <h1 className="hero__title">
            {['learn,', 'play &', 'protect', 'our planet'].map((w, i) => (
              <motion.span key={w} initial={{ y: 90, opacity: 0, rotate: 6 }} animate={{ y: 0, opacity: 1, rotate: 0, transition: { type: 'spring', stiffness: 140, damping: 14, delay: 0.55 + i * 0.09 } }}>{w}</motion.span>
            ))}
          </h1>
          <motion.div className="hero__ctas" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: 1.1 } }}>
            <a className="btn" href="#worlds" onClick={sfx.pop}>start exploring</a>
            <a className="btn white" href="#parents" onClick={sfx.pop}>for parents</a>
          </motion.div>
        </div>

        <div className="hero__hint" aria-hidden><span>scroll to spin the planet</span><i /></div>

        {worlds.map((w, i) => (
          <article key={w.id} className={`hero__step hero__step--${i}`}>
            <span className="hero__step-num">world {i + 1} of 3</span>
            <h2>{w.name.toLowerCase()}</h2>
            <p>{w.blurb}</p>
            <div className="hero__step-ctas">
              <button className="btn" onClick={() => { setOpen(w); sfx.whoosh() }}>watch {w.episodes.length} episodes <Icon name="play" size={16} /></button>
            </div>
          </article>
        ))}

        <div className="hero__outro">
          <h2>ready, explorer?</h2>
          <p>scroll down to meet your guide <Icon name="arrowDown" size={18} /></p>
        </div>

        <svg className="hero__hills" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden>
          <path d="M0 170 C 220 90 420 110 620 170 S 1000 240 1200 150 S 1440 120 1440 120 V320 H0Z" fill="#b6df73" />
          <path d="M0 230 C 260 160 520 200 760 240 S 1180 200 1440 210 V320 H0Z" fill="#9cd152" />
          <g fill="#6cb52e">
            <circle cx="150" cy="150" r="46" /><rect x="144" y="170" width="12" height="60" fill="#a0643c" />
            <circle cx="1260" cy="140" r="56" /><rect x="1253" y="165" width="14" height="70" fill="#a0643c" />
            <circle cx="1330" cy="170" r="34" /><rect x="1325" y="185" width="10" height="45" fill="#a0643c" />
          </g>
        </svg>
        <div className="hero__crew"><Suspense fallback={null}><HeroCrew /></Suspense></div>
      </div>
      <VideoModal world={open} onClose={close} />
    </section>
  )
}
