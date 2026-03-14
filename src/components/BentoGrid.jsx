import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  {
    title: 'Masivno Drvo',
    body: 'Hrast, orah, jasen — biramo samo prve klase masiva. Prirodne žile i toplina drveta čine svaku kuhinju jedinstvenom.',
    tag: 'Premium materijali',
    img: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80&fit=crop&crop=center',
    icon: '🌳',
  },
  {
    title: 'Kvarcne Radne Ploče',
    body: 'Tvrdoća granita, ljepota mramora. Otporne na ogrebotine, toplinu i mrlje — savršene za svakodnevnu upotrebu.',
    tag: 'Dugotrajnost',
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80&fit=crop&crop=top',
    icon: '💎',
  },
  {
    title: 'Ergonomski Dizajn',
    body: 'Svaka kuhinja projektirana je uz precizno planiranje toka rada, visina i dosega — za maksimalnu udobnost.',
    tag: 'Funkcionalnost',
    isText: false,
  },
  {
    title: 'Inteligentna<br/><em>Pohrana</em>',
    body: 'Rješavamo svaki centimetar. Uvlačeće kutije, karuseli, vertikalni ormarići — maksimalna pohrana bez vizualnog nereda.',
    tag: 'Pametna pohrana',
    isText: true,
  },
  {
    title: 'LED Integracija',
    body: 'Ambijentalna rasvjeta ugrađena u kuhinjske elemente. Scena za kuhanje, večeru i opuštanje — sve na dodir.',
    tag: 'Pametna rasvjeta',
    img: 'https://images.unsplash.com/photo-1556909073-a16c6f0f2c84?w=800&q=80&fit=crop',
    icon: '💡',
  },
  {
    title: 'Tihe Zatvarače',
    body: 'Blum Blumotion mehanizmi — vrata i ladice zatvorene bez ikakvog zvuka. Detalj koji svaki dan iznova oduševljava.',
    tag: 'Blum kvaliteta',
    img: 'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=800&q=80&fit=crop',
    icon: '🤫',
  },
  {
    title: 'Otočić (Kuhinjski Otok)',
    body: 'Centralna točka svake luksuzne kuhinje. Prostor za pripremu, blagovanjem i druženje — dizajniran kao komad namještaja.',
    tag: 'Kuhinjski otok',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fit=crop',
    icon: '🏝️',
  },
]

export default function BentoGrid() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.bento-card')
      cards?.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 50, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
            delay: (i % 3) * 0.1,
          }
        )
      })

      // Skew on scroll
      gsap.to(sectionRef.current, {
        skewY: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Magnetic button effect
  const handleMouseMove = (e, card) => {
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(card, {
      x: x * 0.05,
      y: y * 0.05,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = (card) => {
    gsap.to(card, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    })
  }

  return (
    <section className="bento-section" ref={sectionRef}>
      <div className="bento-header">
        <h2>
          Zašto odabrati<br />
          <em>Atelier Forma?</em>
        </h2>
        <p>
          Svaki aspekt vaše kuhinje promišljamo do savršenstva —
          od odabira materijala do konačne montaže.
        </p>
      </div>

      <div className="bento-grid">
        {CARDS.map((card, i) => {
          if (card.isText) {
            return (
              <div
                key={i}
                className="bento-card bento-card--text"
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              >
                <div className="bento-card__icon">{card.icon || '✨'}</div>
                <div
                  className="bento-card__title"
                  dangerouslySetInnerHTML={{ __html: card.title }}
                />
                <div className="bento-card__body" style={{ maxHeight: '200px', opacity: 0.75 }}>
                  {card.body}
                </div>
                <span className="bento-card__tag" style={{ opacity: 1, transform: 'none' }}>
                  {card.tag}
                </span>
              </div>
            )
          }

          return (
            <div
              key={i}
              className="bento-card"
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            >
              {card.img && (
                <img src={card.img} alt={card.title} loading="lazy" />
              )}
              <div className="bento-card__overlay" />
              <div className="bento-card__content">
                {card.icon && <div className="bento-card__icon">{card.icon}</div>}
                <div className="bento-card__title">{card.title}</div>
                <div className="bento-card__body">{card.body}</div>
                <span className="bento-card__tag">{card.tag}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
