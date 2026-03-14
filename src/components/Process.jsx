import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    num: '01',
    title: 'Konzultacija & Vizija',
    desc: 'Počinjemo razgovorom. Posjetite naš showroom ili zakažite kućnu posjetu — naši dizajneri slušaju vašu viziju i bilježe svaki detalj koji je vama važan.',
  },
  {
    num: '02',
    title: 'Dizajn & 3D Vizualizacija',
    desc: 'Na temelju konzultacije, izrađujemo detaljni 3D prikaz vaše buduće kuhinje. Vidite konačni rezultat prije nego počne izrada — prilagođavamo do savršenosti.',
  },
  {
    num: '03',
    title: 'Precizna Izrada',
    desc: 'Naši majstori u radionici ručno izrađuju svaki element. CNC preciznost i ručna dorada — kombinacija koja jamči savršene rubove, spoje i površine.',
  },
  {
    num: '04',
    title: 'Montaža & Predaja',
    desc: 'Brza i čista montaža u roku dogovorenom ugovorom. Na kraju, zajedno prolazimo kroz svaki detalj — predajemo vam kuhinju savršenu do milimetra.',
  },
]

export default function Process() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const steps = sectionRef.current?.querySelectorAll('.process-step')
      steps?.forEach((step, i) => {
        // Add hover line effect via IntersectionObserver-like approach
        gsap.fromTo(step,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'expo.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              once: true,
              onEnter: () => step.classList.add('in-view'),
            },
          }
        )
      })

      gsap.from(sectionRef.current?.querySelector('.process-header'), {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current?.querySelector('.process-header'),
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="process-section" ref={sectionRef} id="proces">
      <div className="process-header">
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem' }}>
          Naš Proces
        </div>
        <h2>
          Od ideje do <em>savršene kuhinje</em>
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--stone)', lineHeight: 1.8, marginTop: '1.5rem', maxWidth: '480px', margin: '1.5rem auto 0' }}>
          Svaki korak osmišljen je kako bi vaše iskustvo bilo što ugodnije,
          transparentnije i rezultat što savršeniji.
        </p>
      </div>

      <div className="process-steps">
        {STEPS.map((step, i) => (
          <div className="process-step" key={i}>
            <div className="process-step__num">{step.num}</div>
            <div className="process-step__title">{step.title}</div>
            <p className="process-step__desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
