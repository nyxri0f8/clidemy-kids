import { motion } from 'framer-motion'
import Icon from './Icons.jsx'

// Three colourful "jelly" curtains sweep over the screen between pages,
// with a bouncing Earth in the middle.
const layers = ['var(--sun)', 'var(--leaf)', 'var(--sky)']
const ease = [0.76, 0, 0.24, 1]

export default function PageTransition({ children }) {
  return (
    <>
      {children}
      {layers.map((c, i) => (
        <motion.div
          key={c}
          aria-hidden
          style={{
            position: 'fixed', inset: '-10vh 0', zIndex: 900 + i, background: c,
            borderRadius: '50% 50% 0 0 / 12vh 12vh 0 0', pointerEvents: 'none',
          }}
          initial={{ y: '0%' }}
          animate={{ y: '-120%', transition: { duration: 0.8, delay: 0.12 * (2 - i) + 0.15, ease } }}
          exit={{ y: ['120%', '0%'], transition: { duration: 0.7, delay: 0.1 * i, ease } }}
        />
      ))}
      <motion.div
        aria-hidden
        style={{
          position: 'fixed', top: '50%', left: '50%', zIndex: 950, fontSize: 90,
          pointerEvents: 'none', translate: '-50% -50%',
        }}
        initial={{ scale: 1, rotate: 0, opacity: 1 }}
        animate={{ scale: 0, rotate: 180, opacity: 0, transition: { duration: 0.45, ease: 'backIn' } }}
        exit={{ scale: [0, 1.2, 1], rotate: [-180, 10, 0], opacity: 1, transition: { duration: 0.6, delay: 0.3 } }}
      >
        <Icon name="globe" size={110} />
      </motion.div>
    </>
  )
}
