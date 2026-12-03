import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ytThumb } from '../data.js'
import { sfx } from '../sound.js'
import './VideoModal.css'
import Icon from './Icons.jsx'

// Pop-up player. Pass either `world` (shows its episode list) or `video` (single short).
export default function VideoModal({ world, video, onClose }) {
  const open = !!(world || video)
  const [playing, setPlaying] = useState(null)

  useEffect(() => {
    if (!open) return
    setPlaying(video ? video.id : null)
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const esc = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', esc)
    return () => {
      window.__lenis?.start()
      document.documentElement.style.overflow = ''
      removeEventListener('keydown', esc)
    }
  }, [open, video, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="vm" role="dialog" aria-modal="true" aria-label={world ? world.name : video.title}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="vm__box card" style={{ '--c': world?.color || 'var(--sun)' }}
            initial={{ scale: 0.4, rotate: -6, y: 80 }} animate={{ scale: 1, rotate: 0, y: 0, transition: { type: 'spring', stiffness: 220, damping: 18 } }}
            exit={{ scale: 0.5, rotate: 6, y: 80, opacity: 0, transition: { duration: 0.25 } }}
            onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button className="vm__close" onClick={() => { sfx.boop(); onClose() }} aria-label="Close"><Icon name="close" size={20} /></button>
            <header className="vm__head">
              <span className="vm__emoji"><Icon name={world ? world.emoji : (video?.icon || 'film')} size="1em" /></span>
              <div>
                <small>{world ? world.series : video.sub}</small>
                <h3>{world ? world.name : video.title}</h3>
              </div>
            </header>

            {playing ? (
              <div className={`vm__player ${video ? 'vm__player--short' : ''}`}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${playing}?autoplay=1&rel=0&modestbranding=1`}
                  title="CliDemy video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              </div>
            ) : world && <p className="vm__blurb">{world.blurb}</p>}

            {world && (
              <>
                <ol className="vm__eps">
                  {world.episodes.map((e) => (
                    <li key={e.id}>
                      <button className={playing === e.id ? 'is-on' : ''} onClick={() => { setPlaying(e.id); sfx.pop() }}>
                        <img src={ytThumb(e.id)} alt="" loading="lazy" />
                        <span className="vm__ep">EP {e.ep}</span>
                        <span className="vm__title">{e.title}</span>
                        <span className="vm__play"><Icon name="play" size="1em" /></span>
                      </button>
                    </li>
                  ))}
                </ol>
                <a className="btn sm white" href={world.playlist} target="_blank" rel="noreferrer">Watch all {world.episodes.length} episodes on YouTube <Icon name="external" size="0.8em" /></a>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
