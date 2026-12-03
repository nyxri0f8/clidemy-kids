import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'
import Hero from '../components/Hero.jsx'
import MeetRiya from '../components/MeetRiya.jsx'
import Worlds from '../components/Worlds.jsx'
import Shorts from '../components/Shorts.jsx'
import Quiz from '../components/Quiz.jsx'
import CleanSky from '../components/CleanSky.jsx'
import Parents from '../components/Parents.jsx'
import Mission from '../components/Mission.jsx'
import Footer from '../components/Footer.jsx'
import { useRefreshOnLoad } from '../App.jsx'

export default function Home() {
  const { hash } = useLocation()
  useRefreshOnLoad()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => {
      const el = document.querySelector(hash)
      if (el) window.__lenis ? window.__lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView()
    }, 900)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <PageTransition>
      <main>
        <Hero />
        <MeetRiya />
        <Worlds />
        <Shorts />
        <Quiz />
        <CleanSky />
        <Parents />
        <Mission />
      </main>
      <Footer />
    </PageTransition>
  )
}
