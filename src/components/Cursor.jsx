import { useEffect, useRef } from 'react'
import Icon from './Icons.jsx'

// A friendly blob cursor with a trailing leaf. Grows over buttons/links. Pointer devices only.
export default function Cursor() {
  const dot = useRef(null)
  const leaf = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    document.body.classList.add('has-cursor')
    let x = innerWidth / 2, y = innerHeight / 2, lx = x, ly = y, raf
    const move = (e) => { x = e.clientX; y = e.clientY }
    const over = (e) => {
      const hot = e.target.closest('a, button, [data-hot]')
      dot.current?.classList.toggle('hot', !!hot)
    }
    const loop = () => {
      lx += (x - lx) * 0.14; ly += (y - ly) * 0.14
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      if (leaf.current) leaf.current.style.transform = `translate(${lx + 14}px, ${ly + 10}px) rotate(${(x - lx) * 1.2}deg)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move)
    addEventListener('pointerover', over)
    loop()
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move)
      removeEventListener('pointerover', over)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <style>{`
        .cur-dot, .cur-leaf { position: fixed; top: 0; left: 0; z-index: 2000; pointer-events: none; }
        .cur-dot > i { display:block; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%;
          background: var(--sun); border: 3px solid var(--ink); transition: transform .25s cubic-bezier(.34,1.56,.64,1), background .2s; }
        .cur-dot.hot > i { transform: scale(2.1); background: rgba(255,200,61,.55); }
        .cur-leaf { font-size: 22px; }
        @media (hover: none), (pointer: coarse) { .cur-dot, .cur-leaf { display: none; } }
      `}</style>
      <div ref={dot} className="cur-dot" aria-hidden><i /></div>
      <div ref={leaf} className="cur-leaf" aria-hidden><Icon name="leaf" size={26} /></div>
    </>
  )
}
