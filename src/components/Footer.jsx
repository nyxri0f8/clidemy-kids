import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { YT_CHANNEL } from '../data.js'
import { sfx } from '../sound.js'
import Icon from './Icons.jsx'
import './Footer.css'

// "Underground" footer: grass + flowers on top, rich soil below with pebbles, roots, a worm and sprouting seeds.
const flowers = [['tulip', '#f67499'], ['flower', '#fff'], ['flower', '#fdc412'], ['mushroom'], ['flower', '#f67499'], ['sprout'], ['tulip', '#f76e48'], ['flower', '#8f6bf2'], ['tulip', '#fdc412'], ['sprout'], ['flower', '#ff9c00'], ['mushroom']]

const actions = [
  { href: YT_CHANNEL, ext: true, icon: 'play', title: 'watch free', sub: 'every episode on YouTube', bg: 'var(--coral)', fg: '#fff' },
  { to: '/story', icon: 'book', title: 'our story', sub: 'why we started CliDemy', bg: 'var(--sun)', fg: 'var(--ink)' },
  { href: 'mailto:hello@clidemy.com', icon: 'mail', title: 'say hello', sub: 'hello@clidemy.com', bg: 'var(--sky)', fg: 'var(--ink)' },
]

const groups = [
  ['explore', [['/#worlds', 'Miniature worlds'], ['/#riya', 'Meet Riya'], ['/#shorts', 'Shorts'], ['/#quiz', 'Quiz'], ['/#game', 'Clean the sky']]],
  ['grown-ups', [['/#parents', 'For parents'], ['/story', 'Our story'], ['/#mission', 'Our mission']]],
  ['follow', [[YT_CHANNEL, 'YouTube'], ['https://www.linkedin.com/company/clidemy/', 'LinkedIn'], ['https://twitter.com/clidemy', 'X (Twitter)']]],
]

const pebbles = [[6, 18, 22], [15, 62, 14], [27, 30, 10], [41, 78, 18], [55, 20, 12], [66, 55, 24], [78, 25, 14], [88, 70, 16], [95, 40, 10], [35, 52, 8], [71, 86, 9]]

function Go({ to, children, ...p }) {
  if (to.startsWith('http') || to.startsWith('mailto')) return <a href={to} target={to.startsWith('http') ? '_blank' : undefined} rel="noreferrer" {...p}>{children}</a>
  return <Link to={to} {...p}>{children}</Link>
}

export default function Footer({ top = '#111230' }) {
  const toTop = () => { sfx.whoosh(); window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: 'smooth' }) }
  return (
    <footer className="foot">
      <div className="foot__grass" aria-hidden style={{ background: top }}>
        <svg className="wave" viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,40 C200,90 400,0 720,40 C1040,80 1240,10 1440,40 L1440,100 L0,100 Z" fill="var(--leaf)" /></svg>
        <div className="foot__turf" />
        <div className="foot__flowers">{flowers.map((f, i) => <span key={i} style={{ animationDelay: `${-i * 0.3}s` }}><Icon name={f[0]} size="1em" style={{ color: f[1] }} /></span>)}</div>
      </div>

      <div className="foot__soil">
        {/* underground decor */}
        <div className="foot__decor" aria-hidden>
          <svg className="foot__roots" viewBox="0 0 1440 220" preserveAspectRatio="none">
            {[120, 380, 700, 1010, 1300].map((x, i) => (
              <path key={x} d={`M${x} 0 C ${x + 10} 50, ${x - 30} 80, ${x - 10} 130 M${x - 4} 60 C ${x + 30} 80, ${x + 40} 100, ${x + 60} 120 M${x - 14} 95 C ${x - 40} 110, ${x - 50} 140, ${x - 70} 150`}
                stroke="#8a5a3c" strokeWidth={i % 2 ? 4 : 5} fill="none" strokeLinecap="round" />
            ))}
          </svg>
          {pebbles.map(([x, y, s], i) => <i key={i} className="foot__pebble" style={{ left: `${x}%`, top: `${y}%`, width: s * 2, height: s * 1.5 }} />)}
          <svg className="foot__worm" viewBox="0 0 120 50"><path d="M8 34c10-20 22-20 28-4s18 16 26 0 20-18 28-2 10 14 22 6" stroke="#f67499" strokeWidth="12" strokeLinecap="round" fill="none" /><circle cx="110" cy="30" r="2.6" fill="#111114" /><circle cx="106" cy="31" r="2.6" fill="#111114" /></svg>
          <svg className="foot__seed" viewBox="0 0 60 80"><ellipse cx="30" cy="62" rx="16" ry="12" fill="#c98a5e" /><path d="M30 52V22" stroke="#6cb52e" strokeWidth="5" strokeLinecap="round" /><path d="M30 30c-4-12-14-16-22-14 2 10 10 16 22 14zM30 26c4-12 14-16 22-14-2 10-10 16-22 14z" fill="#9cd152" /></svg>
        </div>

        <div className="wrap foot__inner">
          <div className="foot__hero">
            <div className="foot__brand">
              <img src="/img/logo.png" alt="CliDemy, The Climate Academy" className="foot__logo" width="180" height="80" />
              <h2>little hands,<br />big planet.</h2>
              <p>Cartoon stories, quizzes and games that make climate science fun for kids aged 3 to 8.</p>
            </div>
            <div className="foot__actions">
              {actions.map((a, i) => {
                const inner = (
                  <>
                    <span className="foot__aicon"><Icon name={a.icon} size="1em" /></span>
                    <span><b>{a.title}</b><small>{a.sub}</small></span>
                    <Icon name={a.ext ? 'external' : 'arrowRight'} size="0.9em" className="foot__arrow" />
                  </>
                )
                const props = { className: 'foot__action', style: { '--bg': a.bg, '--fg': a.fg, '--r': `${(i - 1) * 1.5}deg` }, onMouseEnter: sfx.boop }
                return (
                  <motion.div key={a.title} initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1, transition: { type: 'spring', delay: i * 0.08 } }} viewport={{ once: true }}>
                    {a.to ? <Link to={a.to} {...props}>{inner}</Link> : <a href={a.href} target={a.ext ? '_blank' : undefined} rel="noreferrer" {...props}>{inner}</a>}
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="foot__groups">
            {groups.map(([h, links]) => (
              <nav key={h} aria-label={h}>
                <h4>{h}</h4>
                <div className="foot__chips">{links.map(([to, label]) => <Go key={label} to={to} className="foot__chip">{label}</Go>)}</div>
              </nav>
            ))}
          </div>

          <p className="foot__word" aria-hidden>clidemy</p>

          <div className="foot__bottom">
            <span>© {new Date().getFullYear()} CliDemy · The Climate Academy · Chennai, India</span>
            <span className="foot__love">made with <Icon name="heart" size="1.1em" /> for little planet protectors</span>
            <button className="foot__top" onClick={toTop} aria-label="Back to top"><Icon name="rocket" size="1.4em" /><span>back to top</span></button>
          </div>
        </div>
      </div>
    </footer>
  )
}
