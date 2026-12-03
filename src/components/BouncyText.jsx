import { motion } from 'framer-motion'
import { sfx } from '../sound.js'

// Each letter drops in with a springy bounce, and jumps again when hovered.
const colors = ['var(--coral)', 'var(--sun)', 'var(--leaf)', 'var(--sky)', 'var(--grape)', 'var(--pink)']

export default function BouncyText({ text, as = 'h1', className, colorful = false, delay = 0, inView = false }) {
  const Tag = motion[as]
  let n = 0
  const words = text.split(' ')
  const anim = { y: 0, opacity: 1, rotate: 0 }
  return (
    <Tag className={className} aria-label={text}
      initial="hidden" {...(inView ? { whileInView: 'show', viewport: { once: true, amount: 0.6 } } : { animate: 'show' })}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.25em' }}>
          {[...w].map((ch, ci) => {
            const i = n++
            return (
              <motion.span key={ci}
                style={{ display: 'inline-block', color: colorful ? colors[i % colors.length] : undefined, WebkitTextStroke: colorful ? '2px var(--ink)' : undefined, paintOrder: 'stroke fill' }}
                variants={{ hidden: { y: -80, opacity: 0, rotate: -20 }, show: { ...anim, transition: { type: 'spring', stiffness: 380, damping: 12, delay: delay + i * 0.035 } } }}
                whileHover={{ y: -14, rotate: i % 2 ? 8 : -8, scale: 1.15, transition: { type: 'spring', stiffness: 500, damping: 8 } }}
                onHoverStart={() => sfx.boop()}
              >
                {ch}
              </motion.span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
