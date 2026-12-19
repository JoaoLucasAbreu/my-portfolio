import createGlobe, { type Arc, type Marker } from 'cobe'
import { useEffect, useRef } from 'react'

type Props = {
  markers: Marker[]
  arcs?: Arc[]
  /** [lat, lng] to turn towards; null lets the globe spin freely */
  focus?: [number, number] | null
  /** [lat, lng] facing the viewer on first paint */
  start?: [number, number]
  className?: string
}

const toAngles = (lat: number, lng: number): [number, number] => [
  Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
  (lat * Math.PI) / 180,
]

const TAU = Math.PI * 2

export default function Globe({ markers, arcs = [], focus = null, start, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const globeRef = useRef<ReturnType<typeof createGlobe> | null>(null)
  const focusRef = useRef(focus)
  const drag = useRef<{ x: number; y: number; phi: number; theta: number } | null>(null)
  const angles = useRef(start ? { phi: toAngles(start[0], start[1])[0], theta: 0.15 } : { phi: 0.6, theta: 0.25 })

  useEffect(() => {
    focusRef.current = focus
  }, [focus])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = canvas.offsetWidth

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi: angles.current.phi,
      theta: angles.current.theta,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 18000,
      mapBrightness: 7,
      baseColor: [0.16, 0.32, 0.31],
      markerColor: [1, 0.83, 0.24],
      glowColor: [0.1, 0.45, 0.42],
      arcColor: [1, 0.83, 0.24],
      arcWidth: 0.6,
      arcHeight: 0.25,
      markerElevation: 0.02,
      markers,
      arcs,
    })
    globeRef.current = globe

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const tick = () => {
      const a = angles.current
      const f = focusRef.current
      if (!drag.current) {
        if (f) {
          const [tp, tt] = toAngles(f[0], f[1])
          // shortest way round
          let d = (tp - a.phi) % TAU
          if (d > Math.PI) d -= TAU
          if (d < -Math.PI) d += TAU
          a.phi += d * 0.06
          a.theta += (tt * 0.8 - a.theta) * 0.06
        } else if (!reduced) {
          a.phi += 0.0025
          a.theta += (0.15 - a.theta) * 0.02
        }
      }
      globe.update({ phi: a.phi, theta: a.theta })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    requestAnimationFrame(() => canvas.classList.add('is-ready'))

    const onResize = () => {
      width = canvas.offsetWidth
      globe.update({ width: width * dpr, height: width * dpr })
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      globe.destroy()
      globeRef.current = null
    }
    // markers/arcs are pushed through update() below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    globeRef.current?.update({ markers, arcs })
  }, [markers, arcs])

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, ...angles.current }
  }
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = drag.current
    if (!d) return
    angles.current.phi = d.phi + (e.clientX - d.x) / 160
    angles.current.theta = Math.max(-0.9, Math.min(0.9, d.theta + (e.clientY - d.y) / 300))
  }
  const onPointerUp = () => {
    drag.current = null
  }

  return (
    <canvas
      ref={canvasRef}
      className={`globe ${className ?? ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      aria-hidden="true"
    />
  )
}
