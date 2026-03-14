import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

export default function Hero() {
  const canvasRef = useRef(null)
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const eyebrowRef = useRef(null)
  const subRef = useRef(null)
  const actionsRef = useRef(null)
  const scrollHintRef = useRef(null)

  // Three.js interactive particle field
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)
    renderer.setClearColor(0x1A1714, 1)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100)
    camera.position.z = 5

    // Flowing plane / surface geometry that reacts to mouse
    const geometry = new THREE.PlaneGeometry(12, 8, 120, 80)
    const positions = geometry.attributes.position
    const count = positions.count
    const originalPos = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      originalPos[i] = positions.array[i]
    }

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uColorA: { value: new THREE.Color(0x2D2318) },
        uColorB: { value: new THREE.Color(0x5C3D2E) },
        uColorAccent: { value: new THREE.Color(0xC9A96E) },
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElevation;

        // Simplex-like noise
        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
        float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy));
          vec2 x0 = v -   i + dot(i, C.xx);
          vec2 i1  = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
          vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
          m = m*m; m = m*m;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }

        void main() {
          vUv = uv;
          vec3 pos = position;

          float n1 = snoise(vec2(pos.x * 0.4 + uTime * 0.12, pos.y * 0.4 + uTime * 0.1));
          float n2 = snoise(vec2(pos.x * 0.8 - uTime * 0.08, pos.y * 0.8 + uTime * 0.06));

          // Mouse influence
          vec2 diff = uv - uMouse;
          float dist = length(diff);
          float mouseInfluence = smoothstep(0.4, 0.0, dist) * 0.8;

          float elevation = n1 * 0.35 + n2 * 0.15 + mouseInfluence * 0.5;
          pos.z += elevation;
          vElevation = elevation;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uColorAccent;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          float t = (vElevation + 0.5) * 0.9;
          vec3 color = mix(uColorA, uColorB, t);
          color = mix(color, uColorAccent, smoothstep(0.6, 1.0, t) * 0.35);

          // Subtle grid lines for premium kitchen grid feel
          float gridX = smoothstep(0.98, 1.0, fract(vUv.x * 24.0));
          float gridY = smoothstep(0.98, 1.0, fract(vUv.y * 16.0));
          float grid = max(gridX, gridY);
          color += vec3(grid * 0.04);

          gl_FragColor = vec4(color, 1.0);
        }
      `,
      side: THREE.DoubleSide,
    })

    const mesh = new THREE.Mesh(geometry, material)
    mesh.rotation.x = -Math.PI * 0.1
    scene.add(mesh)

    // Floating particles
    const particleCount = 120
    const particleGeo = new THREE.BufferGeometry()
    const particlePos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 14
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 9
      particlePos[i * 3 + 2] = (Math.random() - 0.5) * 4 + 0.5
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xC9A96E,
      size: 0.025,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Mouse tracking
    let targetMouseX = 0.5
    let targetMouseY = 0.5
    let currentMouseX = 0.5
    let currentMouseY = 0.5

    const onMouseMove = (e) => {
      targetMouseX = e.clientX / window.innerWidth
      targetMouseY = 1.0 - e.clientY / window.innerHeight
    }
    window.addEventListener('mousemove', onMouseMove)

    // Resize
    const onResize = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // Animation loop
    const clock = new THREE.Clock()
    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()
      material.uniforms.uTime.value = elapsed

      // Smooth mouse
      currentMouseX += (targetMouseX - currentMouseX) * 0.04
      currentMouseY += (targetMouseY - currentMouseY) * 0.04
      material.uniforms.uMouse.value.set(currentMouseX, currentMouseY)

      // Gentle camera drift
      camera.position.x = Math.sin(elapsed * 0.08) * 0.3
      camera.position.y = Math.cos(elapsed * 0.06) * 0.15
      camera.lookAt(scene.position)

      // Rotate particles slowly
      particles.rotation.z = elapsed * 0.01

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [])

  // GSAP text animations on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 3.0 })

      // Eyebrow
      tl.to(eyebrowRef.current?.querySelector('span'), {
        y: 0,
        duration: 1.2,
        ease: 'expo.out',
      }, 0)

      // Title words
      const words = titleRef.current?.querySelectorAll('.word')
      if (words) {
        tl.to(words, {
          y: 0,
          duration: 1.4,
          ease: 'expo.out',
          stagger: 0.12,
        }, 0.1)
      }

      // Sub and actions
      tl.to(subRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      }, 0.7)

      tl.to(actionsRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      }, 0.9)

      tl.to(scrollHintRef.current, {
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
      }, 1.2)
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" ref={heroRef} id="hero">
      <canvas
        className="hero__canvas"
        ref={canvasRef}
        style={{ width: '100%', height: '100%' }}
      />
      <div className="hero__overlay" />

      <div className="hero__content">
        <div className="hero__eyebrow" ref={eyebrowRef}>
          <span>Kuhinjski Namještaj · Rađen po Mjeri</span>
        </div>

        <h1 className="hero__title" ref={titleRef}>
          <span className="line">
            <span className="word">Vaša</span>{' '}
            <span className="word"><em>savršena</em></span>
          </span>
          <span className="line">
            <span className="word">kuhinja</span>{' '}
            <span className="word">počinje</span>
          </span>
          <span className="line">
            <span className="word">ovdje</span>
          </span>
        </h1>

        <p className="hero__sub" ref={subRef} style={{ transform: 'translateY(20px)' }}>
          Svaki detalj osmišljen s preciznošću. Svaki element izrađen s ljubavlju.
          Vašu viziju pretvaramo u prostorni doživljaj koji traje generacijama.
        </p>

        <div className="hero__actions" ref={actionsRef} style={{ transform: 'translateY(20px)' }}>
          <a href="#kolekcija" className="btn-magnetic btn-primary"
             onClick={(e) => { e.preventDefault(); document.getElementById('kolekcija')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Pogledajte kolekciju
          </a>
          <a href="#o-nama" className="btn-magnetic btn-outline"
             onClick={(e) => { e.preventDefault(); document.getElementById('o-nama')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Naša priča
          </a>
        </div>
      </div>

      <div className="hero__scroll-hint" ref={scrollHintRef} aria-hidden="true">
        Pomičite prema dolje
      </div>
    </section>
  )
}
