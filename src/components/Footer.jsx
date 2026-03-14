import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)
  const megaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax mega text
      gsap.to(megaRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  // Magnetic link effect
  const onMagneticMove = (e, el) => {
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' })
  }

  const onMagneticLeave = (el) => {
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
  }

  return (
    <footer className="footer" ref={footerRef} id="kontakt">
      {/* Mega typography */}
      <div className="footer__mega-text" ref={megaRef} aria-hidden="true">
        Kuhinja
      </div>

      {/* Footer content grid */}
      <div className="footer__content">
        <div>
          <div className="footer__brand-name">Atelier Forma</div>
          <p className="footer__brand-tagline">
            Kuhinjski namještaj izrađen s preciznošću i strašću. Vaš san —
            naša misija. Svaki projekt jedinstvena je priča.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="mailto:info@atelierforma.hr"
              style={{
                fontSize: '0.85rem',
                color: 'var(--stone)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--stone)'}
            >
              ✉ info@atelierforma.hr
            </a>
          </div>
          <div style={{ marginTop: '0.8rem' }}>
            <a
              href="tel:+38514000000"
              style={{
                fontSize: '0.85rem',
                color: 'var(--stone)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--stone)'}
            >
              📞 +385 1 400 0000
            </a>
          </div>
        </div>

        <div>
          <div className="footer__col-title">Navigacija</div>
          <ul className="footer__links">
            {['O nama', 'Kolekcija', 'Proces', 'Showroom', 'Blog'].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer__col-title">Stilovi</div>
          <ul className="footer__links">
            {['Moderni', 'Klasični', 'Industrijski', 'Skandinavski', 'Rustikalni', 'Po mjeri'].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="footer__col-title">Kontakt</div>
          <ul className="footer__links">
            <li><a href="#">Zagreb, Hrvatska</a></li>
            <li><a href="#">Sarajevo, BiH</a></li>
            <li><a href="#">Ljubljana, SLO</a></li>
          </ul>
          <div style={{ marginTop: '2rem' }}>
            <div className="footer__col-title">Zatraži besplatnu ponudu</div>
            <a
              href="mailto:ponuda@atelierforma.hr"
              className="btn-magnetic"
              style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.8rem 1.8rem',
                background: 'var(--gold)',
                color: 'var(--charcoal)',
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
                transition: 'background 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--gold-light)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--gold)'}
            >
              Kontaktirajte nas
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="footer__copy">
          © 2025 Atelier Forma d.o.o. · Sva prava pridržana · Zagreb, Hrvatska
        </div>
        <div className="footer__socials">
          {['Instagram', 'Houzz', 'Pinterest', 'LinkedIn'].map((s) => (
            <a
              key={s}
              href="#"
              onMouseMove={(e) => onMagneticMove(e, e.currentTarget)}
              onMouseLeave={(e) => onMagneticLeave(e.currentTarget)}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
