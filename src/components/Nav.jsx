import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { isMuted, setMuted, onMute, sfx } from '../sound.js'
import { YT_CHANNEL } from '../data.js'
import './Nav.css'
import Icon from './Icons.jsx'

const links = [
  { to: '/#worlds', label: 'Worlds', icon: 'map', c: 'var(--leaf)' },
  { to: '/#riya', label: 'Meet Riya', icon: 'child', c: 'var(--sun)' },
  { to: '/#shorts', label: 'Shorts', icon: 'film', c: 'var(--coral)' },
  { to: '/#quiz', label: 'Quiz', icon: 'question', c: 'var(--grape)' },
  { to: '/#parents', label: 'Parents', icon: 'family', c: 'var(--sky)' },
  { to: '/story', label: 'Our Story', icon: 'book', c: 'var(--pink)' },
]

export default function Nav() {
  const [muted, setM] = useState(isMuted())
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => onMute(setM), [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    let last = scrollY
    const on = () => { const y = scrollY; setHidden(y > 200 && y > last); last = y }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  // On the Story page, '/#x' must route home first; Home handles the hash on mount.
  const linkProps = (to) => (to.startsWith('/#') && pathname === '/' ? { href: to.slice(1) } : null)

  return (
    <>
      <header className={`nav ${hidden && !open ? 'nav--hidden' : ''}`}>
        <Link to="/" className="nav__logo" aria-label="CliDemy home" onClick={sfx.pop}>
          <img src="/img/logo.png" alt="CliDemy, The Climate Academy" width="140" height="62" />
        </Link>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => {
            const hp = linkProps(l.to)
            return hp
              ? <a key={l.to} {...hp} style={{ '--c': l.c }} onMouseEnter={sfx.boop}>{l.label}</a>
              : <Link key={l.to} to={l.to} style={{ '--c': l.c }} onMouseEnter={sfx.boop}>{l.label}</Link>
          })}
        </nav>
        <div className="nav__end">
          <button className="nav__mute" onClick={() => { setMuted(!muted); if (muted) setTimeout(sfx.pop, 30) }}
            aria-label={muted ? 'Turn sounds on' : 'Turn sounds off'} title={muted ? 'Sounds off' : 'Sounds on'}>
            <Icon name={muted ? 'soundOff' : 'soundOn'} size={20} />
          </button>
          <a className="btn sm nav__yt" href={YT_CHANNEL} target="_blank" rel="noreferrer">watch free <Icon name="play" size="0.8em" /></a>
          <button className="nav__burger" aria-expanded={open} aria-label="Menu" onClick={() => { setOpen(!open); sfx.pop() }}>
            <i /><i /><i />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="nav__sheet"
            initial={{ clipPath: 'circle(0% at 92% 40px)' }}
            animate={{ clipPath: 'circle(150% at 92% 40px)', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
            exit={{ clipPath: 'circle(0% at 92% 40px)', transition: { duration: 0.45 } }}>
            {links.map((l, i) => {
              const hp = linkProps(l.to)
              const inner = <><span><Icon name={l.icon} size="1em" /></span>{l.label}</>
              return (
                <motion.div key={l.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: 0.15 + i * 0.06, type: 'spring' } }}>
                  {hp
                    ? <a {...hp} style={{ background: l.c }} onClick={() => setOpen(false)}>{inner}</a>
                    : <Link to={l.to} style={{ background: l.c }}>{inner}</Link>}
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
