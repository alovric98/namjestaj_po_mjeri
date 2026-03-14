import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PANELS = [
  {
    num: '01',
    title: 'Minimalizam & Čistoća',
    desc: 'Prostor koji diše. Bez nepotrebnih detalja, svaki element kuhinje ima svoju svrhu. Recesirani ručkaji, ravne linije i neutralne palete stvaraju osjećaj mira i reda.',
    tag: 'Moderni stil',
    img: 'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=900&q=85&fit=crop',
  },
  {
    num: '02',
    title: 'Topla Klasika',
    desc: 'Masivni hrast, prirodni kamen i mesing detalji. Kuhinja kao srce doma — topla, gostoljubiva i prepuna karaktera. Klasični dizajn koji nikad ne stari.',
    tag: 'Klasični stil',
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&q=85&fit=crop',
  },
  {
    num: '03',
    title: 'Industrijska Elegancija',
    desc: 'Beton, čelik i tamno drvo u savršenoj harmoniji. Za one koji žele snažnu vizualnu izjavu — kuhinju koja dominira prostorom i godinama zadivi svakog gosta.',
    tag: 'Industrijski stil',
    img: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=900&q=85&fit=crop',
  },
  {
    num: '04',
    title: 'Skandinavska Čistoća',
    desc: 'Bijela, pepeljasta i prirodne boje drva. Funkcionalni minimalizam koji čini svaki detalj važnim. Savršena kuhinja za modernu obitelj.',
    tag: 'Skandinavski stil',
    img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=85&fit=crop',
  },
]

export default function Showcase() {
  const outerRef = useRef(null)
  const stickyRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      if (!track) return

      const getTotal = () => track.scrollWidth - window.innerWidth

      const anim = gsap.to(track, {
        x: () => -getTotal(),
        ease: 'none',
        scrollTrigger: {
          trigger: stickyRef.current,
          pin: true,
          start: 'top top',
          end: () => `+=${getTotal()}`,
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      })
    }, outerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="showcase-outer"
      ref={outerRef}
      id="kolekcija"
    >
      <div className="showcase-sticky" ref={stickyRef}>
        <div className="showcase-track" ref={trackRef}>
          {/* Section label */}
          <div style={{
            flex: '0 0 auto',
            width: '25vw',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingRight: '4rem',
          }}>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem' }}>
              Naše kolekcije
            </div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 300,
              color: 'var(--cream)',
              lineHeight: 1.2,
            }}>
              Četiri vizije.<br />
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Jedno savršenstvo.</em>
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.8, marginTop: '1.5rem', maxWidth: '260px' }}>
              Klizite horizontalno da otkrijete naše stilske kolekcije kuhinja.
            </p>
          </div>

          {PANELS.map((panel, i) => (
            <div className="showcase-panel" key={i}>
              <img
                className="showcase-panel__img"
                src={panel.img}
                alt={panel.title}
                loading="lazy"
              />
              <div className="showcase-panel__overlay">
                <div className="showcase-panel__num">{panel.num}</div>
                <h3 className="showcase-panel__title">{panel.title}</h3>
                <p className="showcase-panel__desc">{panel.desc}</p>
                <span className="showcase-panel__tag">{panel.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
