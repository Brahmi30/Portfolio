import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface Vec3 {
  x: number
  y: number
  z: number
}

function createGeometry() {
  const sphereNodes: Vec3[] = []
  const count = 96
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i
    sphereNodes.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    })
  }

  const edges: [number, number][] = []
  const threshold = 0.42
  for (let i = 0; i < sphereNodes.length; i++) {
    for (let j = i + 1; j < sphereNodes.length; j++) {
      const a = sphereNodes[i]
      const b = sphereNodes[j]
      if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < threshold) {
        edges.push([i, j])
      }
    }
  }

  const coreNodes: Vec3[] = [
    { x: 0, y: 0.45, z: 0 },
    { x: 0, y: -0.45, z: 0 },
    { x: 0.45, y: 0, z: 0 },
    { x: -0.45, y: 0, z: 0 },
    { x: 0, y: 0, z: 0.45 },
    { x: 0, y: 0, z: -0.45 },
  ]
  const coreEdges: [number, number][] = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ]

  const makeRing = (r: number, segs: number, tiltX: number, tiltZ: number): Vec3[] => {
    const pts: Vec3[] = []
    const cosX = Math.cos(tiltX)
    const sinX = Math.sin(tiltX)
    const cosZ = Math.cos(tiltZ)
    const sinZ = Math.sin(tiltZ)
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2
      const px = Math.cos(a) * r
      let py = 0
      let pz = Math.sin(a) * r
      const y1 = py * cosX - pz * sinX
      const z1 = py * sinX + pz * cosX
      py = y1
      pz = z1
      const x2 = px * cosZ - py * sinZ
      const y2 = px * sinZ + py * cosZ
      pts.push({ x: x2, y: y2, z: pz })
    }
    return pts
  }

  const rings = [
    makeRing(1.24, 72, 0.56, 0.22),
    makeRing(1.42, 84, -0.76, -0.38),
    makeRing(1.56, 92, 1.15, -0.58),
  ]

  return { sphereNodes, edges, coreNodes, coreEdges, rings }
}

function rotatePoint(p: Vec3, rx: number, ry: number): Vec3 {
  const cosY = Math.cos(ry)
  const sinY = Math.sin(ry)
  const x1 = p.x * cosY + p.z * sinY
  const z1 = -p.x * sinY + p.z * cosY

  const cosX = Math.cos(rx)
  const sinX = Math.sin(rx)
  const y2 = p.y * cosX - z1 * sinX
  const z2 = p.y * sinX + z1 * cosX

  return { x: x1, y: y2, z: z2 }
}

export function SpatialArtifact() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [coords, setCoords] = useState({ x: '+0.00', y: '+0.00' })

  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const smoothX = useSpring(targetX, { stiffness: 75, damping: 18, mass: 0.8 })
  const smoothY = useSpring(targetY, { stiffness: 75, damping: 18, mass: 0.8 })

  const tiltX = useTransform(smoothY, [-1, 1], [12, -12])
  const tiltY = useTransform(smoothX, [-1, 1], [-12, 12])

  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      targetX.set(nx)
      targetY.set(ny)
      pointerRef.current = { x: nx, y: ny }
      setCoords({
        x: nx >= 0 ? `+${nx.toFixed(2)}` : nx.toFixed(2),
        y: ny >= 0 ? `+${ny.toFixed(2)}` : ny.toFixed(2),
      })
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [targetX, targetY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const geom = createGeometry()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    let rotY = 0.4
    let rotX = 0.25
    let time = 0

    const resize = () => {
      const parent = containerRef.current
      if (!parent) return
      const size = Math.min(parent.clientWidth || 440, 520)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = size * dpr
      canvas.height = size * dpr
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      const width = canvas.clientWidth || 440
      const height = canvas.clientHeight || 440
      const cx = width / 2
      const cy = height / 2
      const scale = width * 0.275
      const fov = 3.6

      time += reducedMotion ? 0 : 0.011

      const targetRotX = 0.24 + pointerRef.current.y * 0.6 + Math.sin(time * 0.8) * 0.08
      const baseSpin = reducedMotion ? 0.35 : time * 0.42
      const targetRotY = baseSpin + pointerRef.current.x * 0.9

      rotX += (targetRotX - rotX) * 0.06
      rotY += (targetRotY - rotY) * 0.06

      ctx.clearRect(0, 0, width, height)

      // Iridescent rose-orchid-cyan halo
      const halo = ctx.createRadialGradient(cx, cy, scale * 0.06, cx, cy, scale * 1.62)
      halo.addColorStop(0, 'rgba(244, 114, 182, 0.28)')
      halo.addColorStop(0.32, 'rgba(192, 132, 252, 0.18)')
      halo.addColorStop(0.58, 'rgba(103, 232, 249, 0.08)')
      halo.addColorStop(0.85, 'rgba(9, 7, 15, 0)')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, width, height)

      const project = (p: Vec3) => {
        const factor = fov / (fov - p.z)
        return {
          x: cx + p.x * scale * factor,
          y: cy + p.y * scale * factor,
          z: p.z,
          f: factor,
        }
      }

      // Draw gyroscopic rings in rose, orchid, cyan
      const ringColors = [
        { stroke: 'rgba(244, 114, 182, 0.36)', pulse: '#F472B6', speed: 17 },
        { stroke: 'rgba(192, 132, 252, 0.32)', pulse: '#C084FC', speed: -13 },
        { stroke: 'rgba(103, 232, 249, 0.24)', pulse: '#67E8F9', speed: 10 },
      ]

      geom.rings.forEach((ring, ringIdx) => {
        const rRx = rotX + (ringIdx % 2 === 0 ? time * 0.24 : -time * 0.2)
        const rRy = rotY + (ringIdx === 1 ? -time * 0.26 : time * 0.16)
        const projected = ring.map((pt) => project(rotatePoint(pt, rRx, rRy)))
        const style = ringColors[ringIdx]

        ctx.beginPath()
        projected.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y)
          else ctx.lineTo(pt.x, pt.y)
        })
        ctx.closePath()
        ctx.lineWidth = ringIdx === 0 ? 1.15 : 0.85
        ctx.strokeStyle = style.stroke
        ctx.stroke()

        const pIdx =
          Math.floor(
            (((time * style.speed) % projected.length) + projected.length) % projected.length
          )
        const pulse = projected[pIdx]
        ctx.beginPath()
        ctx.arc(pulse.x, pulse.y, ringIdx === 0 ? 3.4 : 2.6, 0, Math.PI * 2)
        ctx.fillStyle = style.pulse
        ctx.shadowColor = style.pulse
        ctx.shadowBlur = 14
        ctx.fill()
        ctx.shadowBlur = 0
      })

      const projSphere = geom.sphereNodes.map((n) => project(rotatePoint(n, rotX, rotY)))

      // Iridescent neural mesh edges
      for (const [i, j] of geom.edges) {
        const a = projSphere[i]
        const b = projSphere[j]
        const depth = (a.z + b.z) * 0.5
        const alpha = Math.max(0.05, Math.min(0.48, (depth + 1.15) * 0.22))
        const mix = (a.y - cy) / (scale * 2) + 0.5

        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.lineWidth = depth > 0.2 ? 0.95 : 0.55
        if (mix < 0.36) {
          ctx.strokeStyle = `rgba(244, 114, 182, ${alpha.toFixed(3)})`
        } else if (mix < 0.68) {
          ctx.strokeStyle = `rgba(192, 132, 252, ${alpha.toFixed(3)})`
        } else {
          ctx.strokeStyle = `rgba(103, 232, 249, ${(alpha * 0.92).toFixed(3)})`
        }
        ctx.stroke()
      }

      // Inner crystal core
      const projCore = geom.coreNodes.map((n) =>
        project(rotatePoint(n, -rotX * 1.1 + time * 0.5, -rotY * 1.25))
      )
      for (const [i, j] of geom.coreEdges) {
        const a = projCore[i]
        const b = projCore[j]
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.lineWidth = 1.45
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
        grad.addColorStop(0, 'rgba(253, 231, 243, 0.9)')
        grad.addColorStop(0.5, 'rgba(244, 114, 182, 0.85)')
        grad.addColorStop(1, 'rgba(103, 232, 249, 0.85)')
        ctx.strokeStyle = grad
        ctx.shadowColor = 'rgba(244, 114, 182, 0.6)'
        ctx.shadowBlur = 10
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      // Luminous pearl center
      const coreGlow = ctx.createRadialGradient(cx, cy, 1, cx, cy, scale * 0.24)
      coreGlow.addColorStop(0, 'rgba(255, 242, 250, 0.92)')
      coreGlow.addColorStop(0.32, 'rgba(244, 114, 182, 0.48)')
      coreGlow.addColorStop(1, 'rgba(192, 132, 252, 0)')
      ctx.beginPath()
      ctx.arc(cx, cy, scale * 0.24, 0, Math.PI * 2)
      ctx.fillStyle = coreGlow
      ctx.fill()

      const sortedNodes = [...projSphere].sort((a, b) => a.z - b.z)
      for (const p of sortedNodes) {
        const r = Math.max(0.9, 1.35 + p.z * 1.25)
        const alpha = Math.max(0.16, Math.min(0.95, (p.z + 1.15) * 0.45))
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        if (p.z > 0.35) {
          ctx.fillStyle = `rgba(253, 231, 243, ${alpha.toFixed(3)})`
          ctx.shadowColor = p.y < cy ? '#F472B6' : '#67E8F9'
          ctx.shadowBlur = 9
        } else {
          ctx.fillStyle = `rgba(196, 181, 253, ${(alpha * 0.45).toFixed(3)})`
        }
        ctx.fill()
        ctx.shadowBlur = 0
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex aspect-square w-full max-w-[490px] items-center justify-center"
      style={{ perspective: 1100 }}
    >
      <motion.div
        style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
        className="relative flex h-full w-full items-center justify-center"
      >
        <div
          className="pointer-events-none absolute inset-[8%] rounded-full border border-[#F472B6]/[0.12] bg-gradient-to-br from-[#F472B6]/[0.05] via-transparent to-[#67E8F9]/[0.04] shadow-[inset_0_1px_0_rgba(255,232,248,0.12)]"
          style={{ transform: 'translateZ(-24px)' }}
        />

        <canvas
          ref={canvasRef}
          className="relative z-10 h-full w-full select-none"
          aria-label="Interactive 3D AI neural sphere following cursor movement"
        />

        <div
          className="glass-pill pointer-events-none absolute left-2 top-[15%] hidden items-center gap-2 rounded-full px-3 py-1.5 sm:flex"
          style={{ transform: 'translateZ(38px)' }}
        >
          <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-[#F472B6] shadow-[0_0_8px_#F472B6]" />
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#C8BCD8]">
            VECTOR <span className="text-[#FDE7F3]">{coords.x}</span> /{' '}
            <span className="text-[#FDE7F3]">{coords.y}</span>
          </span>
        </div>

        <div
          className="glass-pill pointer-events-none absolute bottom-[13%] right-2 hidden items-center gap-2 rounded-full px-3 py-1.5 sm:flex"
          style={{ transform: 'translateZ(42px)' }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#67E8F9] shadow-[0_0_8px_#67E8F9]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C8BCD8]">
            AI Core • <span className="text-[#F472B6]">Live</span>
          </span>
        </div>
      </motion.div>
    </div>
  )
}
