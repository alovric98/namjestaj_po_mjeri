import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const imageRef = useRef(null)
  const statsRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from(headingRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from(textRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      // Image parallax
      gsap.to(imageRef.current?.querySelector('img'), {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      })

      // Stats count up — use closure obj to avoid `this.targets()` issues
      const statNums = sectionRef.current?.querySelectorAll('.stat__number')
      statNums?.forEach((el) => {
        const target = parseInt(el.dataset.target || '0')
        const suffix = el.dataset.suffix || ''
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 2.5,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.val) + suffix
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about-section" id="o-nama" ref={sectionRef}>
      {/* Left column */}
      <div>
        <div className="about__label">O nama</div>
        <h2 className="about__heading" ref={headingRef}>
          Zanati koji se<br />
          <em>nasljeđuju</em> —<br />
          kuhinje koje<br />
          <em>inspiriraju</em>
        </h2>
        <p className="about__body" ref={textRef}>
          Atelier Forma nastaje iz strasti prema savršenstvu. Naši majstori s
          višegodišnjim iskustvom spajaju tradicijsko zanatstvo s modernim dizajnom,
          stvarajući kuhinjske prostore koji su ne samo funkcionalni nego i prava
          remek-djela interijera.
          <br /><br />
          Svaka kuhinja koja izlazi iz naše radionice prolazi 47 kontrolnih točaka
          kvalitete. Koristimo isključivo certificirane europske materijale — od
          masivnog drva do keramičkih radnih ploča otpornih na ogrebotine.
        </p>

        <div className="about__stats" ref={statsRef}>
          {[
            { num: 850, suffix: '+', label: 'Realiziranih projekata' },
            { num: 18, suffix: '', label: 'Godina iskustva' },
            { num: 47, suffix: '', label: 'Provjera kvalitete' },
            { num: 98, suffix: '%', label: 'Zadovoljnih klijenata' },
          ].map((s, i) => (
            <div className="stat" key={i}>
              <div
                className="stat__number"
                data-target={s.num}
                data-suffix={s.suffix}
              >
                0{s.suffix}
              </div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right image column */}
      <div className="about__image-wrap" ref={imageRef}>
        <img
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=85&fit=crop"
          alt="Moderna kuhinja po mjeri"
          loading="lazy"
        />
        <div className="about__image-tag">
          <p>Atelier Forma</p>
          <strong>Zagreb, Hrvatska</strong>
        </div>
      </div>
    </section>
  )
}
