import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Counter from './Counter.jsx'
import { YT_CHANNEL } from '../data.js'
import { sfx } from '../sound.js'
import './Mission.css'
import Icon from './Icons.jsx'

export default function Mission() {
  return (
    <section className="section mission" id="mission">
      <div className="mission__stars" aria-hidden>
        {Array.from({ length: 30 }).map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${-(i % 7) * 0.4}s` }} />)}
      </div>
      <div className="wrap mission__grid">
        <motion.div className="globe" aria-hidden initial={{ scale: 0.5, rotate: -30 }} whileInView={{ scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 80 } }} viewport={{ once: true }}>
          <div className="globe__ball"><div className="globe__map" /><div className="globe__shine" /></div>
          <span className="globe__moon"><Icon name="moon" size="1em" /></span>
          <span className="globe__rocket"><Icon name="rocket" size="1em" /></span>
        </motion.div>
        <div className="mission__copy">
          <span className="eyebrow"><Icon name="heart" size="1.1em" /> join the movement</span>
          <h2 className="title-lg">ready to take real climate action?</h2>
          <p className="mission__lead">CliDemy wants to help this many people learn how to protect our planet:</p>
          <div className="mission__nums">
            <div><b><Counter to={1000000000} /></b><span>minds by 2030</span></div>
            <div><b><Counter to={3000000000} duration={3} /></b><span>minds by 2035</span></div>
          </div>
          <div className="mission__ctas">
            <a className="btn sun" href={YT_CHANNEL} target="_blank" rel="noreferrer" onClick={sfx.pop}>subscribe on youtube <Icon name="play" size="0.8em" /></a>
            <Link className="btn white" to="/story" onClick={sfx.whoosh}>read our story</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
