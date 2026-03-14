import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null)
  const logoRef = useRef(null)
  const counterRef = useRef(null)
  const lineRef = useRef(null)
  const counterValRef = useRef({ val: 0 })

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: 'expo.inOut',
          onComplete,
        })
      },
    })

    // Logo reveal
    tl.to(logoRef.current, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.4,
      ease: 'expo.inOut',
    }, 0)

    // Counter
    tl.to(counterValRef.current, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = `${Math.round(counterValRef.current.val)}%`
        }
      },
    }, 0.2)

    // Progress line
    tl.to(lineRef.current, {
      width: '100%',
      duration: 2.2,
      ease: 'power2.inOut',
    }, 0.2)

    // Hold briefly
    tl.to({}, { duration: 0.3 })
  }, [onComplete])

  return (
    <div className="preloader" ref={preloaderRef} aria-hidden="true">
      <div
        className="preloader__logo"
        ref={logoRef}
        style={{ clipPath: 'inset(0 100% 0 0)' }}
      >
        Atelier <span style={{ opacity: 0.5 }}>Forma</span>
      </div>
      <div className="preloader__counter" ref={counterRef}>0%</div>
      <div className="preloader__line" ref={lineRef} />
    </div>
  )
}
