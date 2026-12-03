import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Icon from './Icons.jsx'

// Scroll progress: a green vine grows across the top with a caterpillar munching along.
export default function ScrollVine() {
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const left = useTransform(p, (v) => `calc(${v * 100}% - 18px)`)
  return (
    <div aria-hidden style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 8, zIndex: 800, pointerEvents: 'none' }}>
      <motion.div style={{
        height: 8, background: 'repeating-linear-gradient(90deg, var(--leaf) 0 14px, #49a83a 14px 18px)',
        transformOrigin: '0 50%', scaleX: p, borderRadius: '0 8px 8px 0',
      }} />
      <motion.span style={{ position: 'absolute', top: -6, left, fontSize: 22, display: 'block', }}><Icon name="caterpillar" size={30} /></motion.span>
    </div>
  )
}
