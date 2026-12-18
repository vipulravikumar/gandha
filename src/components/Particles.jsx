import { useEffect, useRef } from 'react'

export default function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width, height, particles, frame
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    function resize() {
      width = window.innerWidth
      height = window.innerHeight

      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)

      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      particles = Array.from(
        { length: width < 700 ? 35 : 85 },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.4 + 0.3,
          speed: Math.random() * 0.3 + 0.1,
          phase: Math.random() * Math.PI * 2,
          alpha: Math.random() * 0.6 + 0.1
        })
      )
    }

    function draw(time = 0) {
      ctx.clearRect(0, 0, width, height)

      particles.forEach(p => {
        p.y -= p.speed
        p.x += Math.sin(time * 0.0006 + p.phase) * 0.15

        if (p.y < -5) {
          p.y = height + 5
          p.x = Math.random() * width
        }

        const opacity =
          p.alpha * (0.65 + Math.sin(time * 0.001 + p.phase) * 0.35)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(237,202,128,${opacity})`
        ctx.fill()
      })

      if (!reduced) frame = requestAnimationFrame(draw)
    }

    function handleResize() {
      resize()
      if (reduced) draw()
    }

    resize()
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      canvas.hidden = !entry.isIntersecting
      if(entry.isIntersecting) draw()
    })
    observer.observe(document.getElementById('home'))

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />
}
