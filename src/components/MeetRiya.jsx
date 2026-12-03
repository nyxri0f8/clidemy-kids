import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import Riya from './Riya.jsx'
import { traits } from '../data.js'
import { sfx } from '../sound.js'
import './MeetRiya.css'
import Icon from './Icons.jsx'

const intro = "Hi! I'm Riya, your guide inside CliDemy. Tap the things in my room to discover my superpowers!"

// Room objects: each one reveals one of Riya's superpowers
const objects = [
  { cls: 'frame', pos: { left: '9%', top: '14%' }, trait: 0, art: ['star'], label: 'Star picture' },
  { cls: 'shelf', pos: { right: '8%', top: '16%' }, trait: 2, art: ['rocket', 'telescope'], label: 'Science shelf' },
  { cls: 'desk', pos: { left: '6%', bottom: '10%' }, trait: 3, art: ['gamepad'], label: 'Game desk' },
  { cls: 'plant', pos: { right: '9%', bottom: '10%' }, trait: 1, art: ['plant'], label: 'Plant pot' },
  { cls: 'balloon', pos: { right: '27%', top: '6%' }, trait: 4, art: ['smile'], label: 'Smiley balloon' },
]

function useTypewriter(text, start) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!start) return
    setN(0)
    let i = 0
    const id = setInterval(() => { i += 1; setN(i); if (i >= text.length) clearInterval(id) }, 22)
    return () => clearInterval(id)
  }, [start, text])
  return text.slice(0, n)
}

export default function MeetRiya() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [active, setActive] = useState(null)
  const [found, setFound] = useState([])
  const t = active !== null ? traits[active] : null
  const typed = useTypewriter(t ? `${t.title}! ${t.text}` : intro, inView ? (active ?? 'intro') : false)

  const pick = (i) => {
    setActive(i); sfx.pop()
    setFound((f) => (f.includes(i) ? f : [...f, i]))
  }

  return (
    <section className="riya-sec" id="riya" ref={ref}>
      <div className="riya-sec__room">
        <div className="riya-sec__poster" aria-hidden>
          <span>HI, I'M</span><span>RIYA</span>
        </div>
        {objects.map((o, i) => (
          <motion.button key={o.cls} className={`obj obj--${o.cls} ${found.includes(o.trait) ? 'is-found' : ''} ${active === o.trait ? 'is-on' : ''}`}
            style={o.pos}
            initial={{ scale: 0, rotate: -20 }} animate={inView ? { scale: 1, rotate: 0, transition: { type: 'spring', delay: 0.4 + i * 0.1 } } : {}}
            whileHover={{ scale: 1.1, rotate: i % 2 ? 6 : -6 }} whileTap={{ scale: 0.9 }}
            onClick={() => pick(o.trait)} aria-label={`${o.label}: ${traits[o.trait].title}`}>
            <span className="obj__art">{o.art.map((n) => <Icon key={n} name={n} size="1em" />)}</span>
            {found.includes(o.trait) && <span className="obj__tick"><Icon name="check" size="0.8em" /></span>}
          </motion.button>
        ))}

        <div className="riya-sec__char">
          <AnimatePresence mode="wait">
            <motion.div key={active ?? 'intro'} className="riya-sec__bubble"
              initial={{ scale: 0.6, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 18 } }}
              exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.12 } }}>
              {t && <span className="riya-sec__trait" style={{ background: t.color }}><Icon name={t.icon} size="1.2em" /> {t.tag}</span>}
              <p>{typed}<span className="caret">|</span></p>
            </motion.div>
          </AnimatePresence>
          <motion.div initial={{ y: 160 }} animate={inView ? { y: 0, transition: { type: 'spring', stiffness: 110, damping: 13 } } : {}}>
            <Riya size={230} />
          </motion.div>
        </div>
        <div className="riya-sec__floor" />
      </div>

      <div className="riya-sec__foot wrap">
        <p className="riya-sec__count">{found.length < 5 ? `superpowers found: ${found.length} / 5` : <><Icon name="party" size="1.2em" /> you found all 5 superpowers!</>}</p>
        <p className="riya-sec__friends">Riya goes on adventures with Dr. Root, Tom and Roger: no boring lectures, just wild discoveries.</p>
        <div className="riya-sec__ctas">
          <a className="btn" href="#worlds" onClick={sfx.pop}>start learning with riya</a>
          <a className="btn white" href="#shorts" onClick={sfx.pop}>explore shorts</a>
        </div>
      </div>
    </section>
  )
}
