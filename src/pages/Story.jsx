import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import Counter from '../components/Counter.jsx'
import Footer from '../components/Footer.jsx'
import { useRefreshOnLoad } from '../App.jsx'
import { YT_CHANNEL } from '../data.js'
import './Story.css'
import Icon from '../components/Icons.jsx'

// Words light up one by one as you scroll past (scrubbed).
function ScrollWords({ text, className }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current.querySelectorAll('span'), { opacity: 0.15, y: 10 }, {
        opacity: 1, y: 0, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 45%', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => <span key={i} aria-hidden>{w} </span>)}
    </h2>
  )
}

const pop = { initial: { y: 60, opacity: 0 }, whileInView: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 14 } }, viewport: { once: true, amount: 0.4 } }

export default function Story() {
  useRefreshOnLoad()
  return (
    <PageTransition>
      <main className="story">
        <section className="st st--sky st--hero">
          <div className="wrap">
            <motion.span className="eyebrow" initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.6, type: 'spring' } }}><Icon name="book" size="1.1em" /> the clidemy story</motion.span>
            <h1 className="st__mega">
              {['a billion people.', 'one massive mission.'].map((l, i) => (
                <motion.span key={l} initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: 0.7 + i * 0.15, type: 'spring', stiffness: 100, damping: 14 } }}>{l}</motion.span>
              ))}
            </h1>
            <motion.p className="st__lead" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1.2 } }}>
              At CliDemy, we wish to provide effective and productive climate education to a billion people worldwide by 2030.
            </motion.p>
            <div className="st__globe" aria-hidden><div className="st__globe-map" /><div className="st__globe-shine" /></div>
          </div>
        </section>

        <section className="st st--sun">
          <div className="wrap st__split">
            <div>
              <span className="st__kicker">our ambition</span>
              <ScrollWords className="st__big" text="a massive target. a very short amount of time." />
              <p className="st__p">Our ambition is bold: make effective, productive climate education accessible to people around the world. Reaching a billion people by 2030 is a massive target, and the time is very short.</p>
            </div>
            <motion.div className="st__stat" {...pop}>
              <small>global vision</small>
              <b><Counter to={1000000000} /></b>
              <span>people worldwide by 2030</span>
            </motion.div>
          </div>
        </section>

        <section className="st st--leaf">
          <div className="wrap st__split">
            <motion.div className="st__stat st__stat--age" {...pop}>
              <small>target age group</small>
              <b>6–12</b>
              <span>years old · school children</span>
            </motion.div>
            <div>
              <span className="st__kicker">where we start</span>
              <ScrollWords className="st__big" text="starting with the next generation." />
              <p className="st__p">So we need to pick our first segment well, and we had no hesitation: school children. We are creating knowledge that children can understand, connect with and carry forward.</p>
            </div>
          </div>
        </section>

        <section className="st st--cream">
          <div className="wrap">
            <span className="st__kicker">what we're building</span>
            <ScrollWords className="st__big st__big--center" text="enlightening. entertaining." />
            <div className="st__duo">
              <motion.div className="st__card" style={{ '--c': 'var(--sun)' }} {...pop}>
                <span><Icon name="bulb" size="1em" /></span>
                <h3>enlightening</h3>
                <p>Climate education should spark curiosity, encourage understanding and help young learners discover how the world around them works.</p>
              </motion.div>
              <motion.div className="st__card" style={{ '--c': 'var(--pink)' }} {...pop}>
                <span><Icon name="smile" size="1em" /></span>
                <h3>entertaining</h3>
                <p>Learning doesn't have to feel like a classroom. We want climate, environment and sustainability to be engaging, enjoyable and memorable.</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="st st--grape">
          <div className="wrap st__split">
            <div className="st__year" aria-hidden>2026</div>
            <div>
              <span className="st__kicker">this is where we are today</span>
              <ScrollWords className="st__big" text="building, experimenting, learning and having fun." />
              <p className="st__p">In 2026, CliDemy is focused on developing valuable educational content on climate, environment and sustainability for school children worldwide.</p>
              <blockquote className="st__quote">“Our team is trying to put together a platform that's both enlightening and entertaining. Not easy, but we are certainly having fun doing it.”</blockquote>
            </div>
          </div>
        </section>

        <section className="st st--pink st--contact">
          <div className="wrap center">
            <span className="st__kicker">be part of the story</span>
            <ScrollWords className="st__big st__big--center" text="we'd love to hear from you." />
            <p className="st__p st__p--center">Ideas, feedback, or just curious about what we're building? Team CliDemy works out of Chennai, India.</p>
            <a className="st__mail" href="mailto:hello@clidemy.com">hello@clidemy.com</a>
            <div className="st__ctas">
              <a className="btn" href={YT_CHANNEL} target="_blank" rel="noreferrer">watch on youtube <Icon name="play" size="0.8em" /></a>
              <Link className="btn white" to="/">back to the fun <Icon name="arrowRight" size="0.9em" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer top="var(--pink)" />
    </PageTransition>
  )
}
