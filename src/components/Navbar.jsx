import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Reveal on load
    gsap.fromTo(navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out', delay: 2.8 }
    )

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
      <a href="/" className="nav__logo">
        Atelier <span>Forma</span>
      </a>
      <ul className="nav__links">
        <li><a href="#o-nama" onClick={(e) => { e.preventDefault(); scrollTo('o-nama') }}>O nama</a></li>
        <li><a href="#kolekcija" onClick={(e) => { e.preventDefault(); scrollTo('kolekcija') }}>Kolekcija</a></li>
        <li><a href="#proces" onClick={(e) => { e.preventDefault(); scrollTo('proces') }}>Proces</a></li>
        <li><a href="#kontakt" onClick={(e) => { e.preventDefault(); scrollTo('kontakt') }}>Kontakt</a></li>
      </ul>
      <a href="#kontakt" className="nav__cta" onClick={(e) => { e.preventDefault(); scrollTo('kontakt') }}>
        Zatraži ponudu
      </a>
    </nav>
  )
}
