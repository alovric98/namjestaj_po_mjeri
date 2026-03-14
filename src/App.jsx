import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Showcase from './components/Showcase'
import BentoGrid from './components/BentoGrid'
import Process from './components/Process'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    // Init Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    })
    lenisRef.current = lenis

    // Connect Lenis to GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Connect to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  // Stop lenis during load
  useEffect(() => {
    if (!isLoaded && lenisRef.current) {
      lenisRef.current.stop()
    } else if (isLoaded && lenisRef.current) {
      lenisRef.current.start()
    }
  }, [isLoaded])

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <CustomCursor />
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}
      <div style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease' }}>
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Showcase />
          <BentoGrid />
          <Process />
          <Testimonial />
        </main>
        <Footer />
      </div>
    </>
  )
}
