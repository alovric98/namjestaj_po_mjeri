import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonial() {
  const sectionRef = useRef(null)
  const quoteRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(quoteRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: quoteRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="testimonial-section" ref={sectionRef}>
      <div ref={quoteRef} style={{ opacity: 0 }}>
        <blockquote className="testimonial-quote">
          Atelier Forma nije samo izradio kuhinju — stvorili su prostor gdje svaki dan
          kuhanje postaje ritual, a obrok trenutak koji pamtimo.
        </blockquote>
        <p className="testimonial-author">— Marija K., Zagreb · Projekt Hrast & Bijeli Kamen, 2024.</p>
      </div>
    </section>
  )
}
