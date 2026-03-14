import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const ITEMS = [
  'Kuhinje po mjeri',
  'Luksuzni materijali',
  'Dizajn po vašoj viziji',
  'Zanatska preciznost',
  'Vrhunska kvaliteta',
  'Atelier Forma',
  'Kuhinje koje nadahnjuju',
  'Ergonomski dizajn',
]

export default function Marquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const totalWidth = track.scrollWidth / 2
    gsap.to(track, {
      x: `-=${totalWidth}`,
      duration: 28,
      ease: 'none',
      repeat: -1,
    })
  }, [])

  // Duplicate items for seamless loop
  const allItems = [...ITEMS, ...ITEMS]

  return (
    <section className="marquee-section" aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        {allItems.map((item, i) => (
          <div className="marquee-item" key={i}>
            <span className="dot" />
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}
