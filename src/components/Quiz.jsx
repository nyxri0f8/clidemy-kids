import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { quiz, animals } from '../data.js'
import { sfx } from '../sound.js'
import './Quiz.css'
import Icon from './Icons.jsx'

const optColors = ['var(--coral)', 'var(--sun)', 'var(--leaf)', 'var(--sky)']
const letters = ['A', 'B', 'C', 'D']

function burst(el) {
  const r = el?.getBoundingClientRect()
  confetti({
    particleCount: 90, spread: 80, startVelocity: 38, scalar: 1.1,
    origin: r ? { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight } : { y: 0.6 },
    colors: ['#ff7a59', '#ffc83d', '#5bc24a', '#4da8ff', '#8b6cff'],
    disableForReducedMotion: true,
  })
}

export default function Quiz() {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null) // index of correct pick
  const [wrong, setWrong] = useState([])
  const [stars, setStars] = useState(0)
  const [done, setDone] = useState(false)
  const q = quiz[i]
  const animal = animals[i % animals.length]

  const choose = (k, e) => {
    if (picked !== null || wrong.includes(k)) return
    if (k === q.a) {
      setPicked(k); sfx.yay(); burst(e.currentTarget)
      if (wrong.length === 0) setStars((s) => s + 1)
    } else {
      setWrong((w) => [...w, k]); sfx.nope()
    }
  }
  const next = () => {
    sfx.pop()
    if (i + 1 >= quiz.length) { setDone(true); setTimeout(() => burst(null), 200); return }
    setI(i + 1); setPicked(null); setWrong([])
  }
  const restart = () => { setI(0); setPicked(null); setWrong([]); setStars(0); setDone(false); sfx.pop() }

  return (
    <section className="section quiz" id="quiz">
      <div className="wrap quiz__grid">
        <div className="quiz__intro">
          <span className="eyebrow"><Icon name="question" size="1.1em" /> 30-second quiz</span>
          <h2 className="title-lg">are you a planet&nbsp;hero?</h2>
          <p className="lead">Answer Riya's questions to win stars. Wrong answer? No worries, just try again!</p>
          <div className="quiz__stars" aria-label={`${stars} stars`}>
            {quiz.map((_, k) => (
              <motion.span key={k} animate={k < stars ? { scale: [1, 1.6, 1], rotate: [0, 30, 0] } : {}} className={k < stars ? 'on' : ''}><Icon name="starC" size="1em" /></motion.span>
            ))}
          </div>
        </div>

        <div className="quiz__card card">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" className="quiz__done" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>
                <span className="quiz__trophy"><Icon name="trophy" size="1em" /></span>
                <h3>You got {stars} of {quiz.length} stars!</h3>
                <p>{stars >= 5 ? 'WOW! You are a real Planet Hero!' : stars >= 3 ? 'Great job, planet protector!' : 'Good try! Watch an episode and play again.'}</p>
                <button className="btn green" onClick={restart}>play again <Icon name="refresh" size="0.9em" /></button>
              </motion.div>
            ) : (
              <motion.div key={i} initial={{ x: 120, opacity: 0, rotate: 4 }} animate={{ x: 0, opacity: 1, rotate: 0 }} exit={{ x: -120, opacity: 0, rotate: -4 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
                <div className="quiz__top">
                  <span className="quiz__count">Question {i + 1} / {quiz.length}</span>
                  <div className="quiz__bar"><i style={{ width: `${((i + (picked !== null ? 1 : 0)) / quiz.length) * 100}%` }} /></div>
                </div>
                <h3 className="quiz__q">{q.q}</h3>
                <div className="quiz__opts">
                  {q.o.map((o, k) => (
                    <motion.button key={k}
                      className={`quiz__opt ${picked === k ? 'is-right' : ''} ${wrong.includes(k) ? 'is-wrong' : ''}`}
                      style={{ '--c': optColors[k] }}
                      animate={wrong.includes(k) ? { x: [0, -12, 12, -8, 8, 0] } : picked === k ? { scale: [1, 1.08, 1] } : {}}
                      whileHover={picked === null ? { y: -4, rotate: k % 2 ? 1.5 : -1.5 } : {}}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => choose(k, e)}
                      disabled={picked !== null && picked !== k}
                    >
                      <span className="quiz__letter">{letters[k]}</span>{o}
                      {picked === k && <span className="quiz__tick"><Icon name="check" size="0.9em" /></span>}
                      {wrong.includes(k) && <span className="quiz__tick"><Icon name="cross" size="0.9em" /></span>}
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence>
                  {picked !== null && (
                    <motion.div className="quiz__answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <p className="quiz__explain"><Icon name="party" size="1.1em" /> <b>Correct!</b> {q.e}</p>
                      <div className="quiz__facts">
                        <motion.div className="quiz__fact" style={{ '--c': animal.color }} initial={{ y: 30, rotate: -6, opacity: 0 }} animate={{ y: 0, rotate: -2, opacity: 1, transition: { delay: 0.2, type: 'spring' } }}>
                          <span className="quiz__animal"><Icon name={animal.icon} size="1em" /></span>
                          <div><small>{animal.name}'s fun fact</small><p>{q.fact}</p></div>
                        </motion.div>
                        <motion.div className="quiz__fact" style={{ '--c': 'var(--leaf-soft)' }} initial={{ y: 30, rotate: 6, opacity: 0 }} animate={{ y: 0, rotate: 2, opacity: 1, transition: { delay: 0.35, type: 'spring' } }}>
                          <span className="quiz__animal"><Icon name="house" size="1em" /></span>
                          <div><small>Fun act to try at home</small><p>{q.act}</p></div>
                        </motion.div>
                      </div>
                      <button className="btn" onClick={next}>{i + 1 >= quiz.length ? <>see my stars <Icon name="star" size="1.1em" /></> : <>next question <Icon name="arrowRight" size="0.9em" /></>}</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
