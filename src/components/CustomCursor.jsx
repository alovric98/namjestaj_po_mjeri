import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    let mouseX = 0
    let mouseY = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.08,
        ease: 'power2.out',
      })
      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.25,
        ease: 'power2.out',
      })
    }

    const onEnterHover = () => {
      dot.classList.add('is-hovering')
      ring.classList.add('is-hovering')
    }

    const onLeaveHover = () => {
      dot.classList.remove('is-hovering')
      ring.classList.remove('is-hovering')
    }

    window.addEventListener('mousemove', onMove)

    // Add hover listeners to all interactive elements
    const addHoverListeners = () => {
      const targets = document.querySelectorAll('a, button, [data-cursor-hover]')
      targets.forEach((el) => {
        el.addEventListener('mouseenter', onEnterHover)
        el.addEventListener('mouseleave', onLeaveHover)
      })
    }

    // Observer for dynamic elements
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })
    addHoverListeners()

    return () => {
      window.removeEventListener('mousemove', onMove)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  )
}
