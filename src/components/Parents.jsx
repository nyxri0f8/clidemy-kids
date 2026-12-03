import { useState } from 'react'
import { motion } from 'framer-motion'
import { YT_CHANNEL } from '../data.js'
import { sfx } from '../sound.js'
import './Parents.css'
import Icon from './Icons.jsx'

const steps = [
  { icon: 'tv', title: 'Watch', text: 'Short animated story episodes explain real climate science (microbes, solar power, electric cars) in kid-sized language.', c: 'var(--sky-soft)' },
  { icon: 'brain', title: 'Play', text: '30-second quizzes and mini-games check understanding and make every idea stick, with stars instead of scores.', c: 'var(--sun-soft)' },
  { icon: 'house', title: 'Do', text: '"Fun Acts" turn learning into action at home: spot solar panels, hunt for leaky taps, find the batteries in your house.', c: 'var(--leaf-soft)' },
]

const facts = [
  ['child', 'Ages 3–8', 'Big buttons, simple words, lots of pictures'],
  ['microscope', 'Real science', 'Evidence-based and hopeful, never scary'],
  ['free', 'Free to watch', 'Every episode is on YouTube'],
  ['india', 'Made in Chennai', 'By the team at CliDemy'],
]

export default function Parents() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | sending | done | error

  const submit = async (e) => {
    e.preventDefault()
    setState('sending')
    try {
      const r = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      if (!r.ok) throw new Error()
      setState('done'); sfx.yay(); setEmail('')
    } catch { setState('error'); sfx.nope() }
  }

  return (
    <section className="section parents" id="parents">
      <div className="wrap">
        <div className="parents__head">
          <span className="eyebrow"><Icon name="family" size="1.1em" /> for parents & teachers</span>
          <h2 className="title-lg">screen time that grows little planet&nbsp;protectors</h2>
          <p className="lead">CliDemy, the Climate Academy, makes climate, environment and sustainability easy to understand, fun to explore and simple to act on.</p>
        </div>

        <div className="parents__steps">
          {steps.map((s, i) => (
            <motion.div key={s.title} className="parents__step card" style={{ '--c': s.c }}
              initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1, transition: { delay: i * 0.12, type: 'spring', stiffness: 120 } }} viewport={{ once: true, amount: 0.4 }}>
              <span className="parents__num">{i + 1}</span>
              <span className="parents__icon"><Icon name={s.icon} size="1em" /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="parents__facts">
          {facts.map(([i, t, d]) => (
            <div key={t} className="parents__fact"><span><Icon name={i} size="1em" /></span><div><b>{t}</b><small>{d}</small></div></div>
          ))}
        </div>

        <div className="parents__news card">
          <div>
            <h3 className="title-md">get new episodes in your inbox <Icon name="mail" size="1.1em" /></h3>
            <p>One friendly email when a new world or episode drops. No spam, ever.</p>
          </div>
          {state === 'done' ? (
            <p className="parents__thanks"><Icon name="party" size="1.1em" /> Thank you! You're on the list.</p>
          ) : (
            <form onSubmit={submit} className="parents__form">
              <label htmlFor="nl-email" className="sr">Parent's email</label>
              <input id="nl-email" type="email" required placeholder="parent@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'sending…' : 'subscribe'}</button>
              {state === 'error' && <small className="parents__err">Hmm, that didn't work. Try again, or write to <a href="mailto:hello@clidemy.com">hello@clidemy.com</a>.</small>}
            </form>
          )}
        </div>
        <p className="parents__more">Prefer YouTube? <a href={YT_CHANNEL} target="_blank" rel="noreferrer">Subscribe to @CliDemy <Icon name="external" size="0.8em" /></a></p>
      </div>
    </section>
  )
}
