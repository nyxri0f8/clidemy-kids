import { useEffect, useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import ScrollVine from './components/ScrollVine.jsx'
import Home from './pages/Home.jsx'
import Story from './pages/Story.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null }
  }, [])

  // Smooth in-page anchor links (#worlds etc.)
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"], a[href^="/#"]')
      if (!a || location.pathname !== '/') return
      const id = a.getAttribute('href').replace('/', '')
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.4 })
      else el.scrollIntoView({ behavior: 'smooth' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [location.pathname])

  return (
    <>
      <Cursor />
      <ScrollVine />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => {
        window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
      }}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

// Recalculate ScrollTrigger positions after layout changes (fonts, images)
export function useRefreshOnLoad() {
  useLayoutEffect(() => {
    const r = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(r)
    window.addEventListener('load', r)
    const t = setTimeout(r, 600)
    return () => { window.removeEventListener('load', r); clearTimeout(t) }
  }, [])
}
