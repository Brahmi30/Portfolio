import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  Camera,
  Compass,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  X,
  Zap,
} from 'lucide-react'
import { PORTFOLIO, SkillItem } from '../data/portfolio'
import { SpotlightCard } from './SpotlightCard'
import { MagneticButton } from './MagneticButton'
import { useCursor } from '../context/CursorContext'

const CATEGORIES: Array<'All' | SkillItem['category']> = [
  'All',
  'GenAI & Agents',
  'Vision & ML',
  'Data',
  'Full-Stack',
]

function KineticWaveLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let t = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = parent.clientWidth
      const h = parent.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.clientWidth || 300
      const h = canvas.clientHeight || 120
      t += reducedMotion ? 0 : 0.025
      ctx.clearRect(0, 0, w, h)

      const waves = [
        { amp: 16, freq: 0.018, speed: 1.1, color: 'rgba(244, 114, 182, 0.78)', width: 1.8 },
        { amp: 12, freq: 0.024, speed: -0.9, color: 'rgba(192, 132, 252, 0.7)', width: 1.5 },
        { amp: 9, freq: 0.031, speed: 1.45, color: 'rgba(103, 232, 249, 0.55)', width: 1.15 },
      ]

      waves.forEach((wave, wi) => {
        const boost = pointerRef.current.active
          ? 1 + (1 - Math.abs(pointerRef.current.y - 0.5) * 2) * 0.75
          : 1
        const phaseOffset = pointerRef.current.active ? pointerRef.current.x * 4 : 0

        ctx.beginPath()
        for (let x = 0; x <= w; x += 3) {
          const envelope = Math.sin((x / w) * Math.PI)
          const y =
            h / 2 +
            Math.sin(x * wave.freq + t * wave.speed + wi + phaseOffset) *
              wave.amp *
              boost *
              envelope +
            Math.cos(x * wave.freq * 0.6 - t * 0.8) * 4 * envelope
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = wave.color
        ctx.lineWidth = wave.width
        ctx.shadowColor = wave.color
        ctx.shadowBlur = 10
        ctx.stroke()
        ctx.shadowBlur = 0
      })

      if (!reducedMotion) rafId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        }
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false
      }}
      className="relative mt-4 h-28 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0813]/80"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8A7CA0]">
        Move cursor to modulate
      </div>
    </div>
  )
}

function PortraitShowcase() {
  const [hasPhoto, setHasPhoto] = useState(true)

  return (
    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-[#F472B6]/25 bg-gradient-to-br from-[#F472B6]/15 via-[#18102A] to-[#67E8F9]/12 shadow-[inset_0_1px_0_rgba(255,232,248,0.2)]">
      {hasPhoto ? (
        <img
          src={PORTFOLIO.identity.photo}
          alt={`${PORTFOLIO.identity.name} at Hindustan Aeronautics Limited`}
          onError={() => setHasPhoto(false)}
          className="h-full w-full object-cover object-[74%_24%] transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center">
          {/* Glowing aurora rings placeholder until she sends her photo */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(244,114,182,0.28),rgba(192,132,252,0.16)_42%,transparent_72%)]" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#F472B6]/45 bg-gradient-to-br from-[#F472B6]/25 via-[#C084FC]/25 to-[#67E8F9]/25 shadow-[0_0_40px_rgba(244,114,182,0.35)]">
            <span className="font-display text-3xl font-semibold tracking-wider text-[#FDE7F3]">
              {PORTFOLIO.identity.monogram}
            </span>
          </div>
          <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0C0815]/60 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#FDE7F3] backdrop-blur-md">
            <Camera className="h-3 w-3 text-[#F472B6]" />
            <span>Your photo slot</span>
          </div>
          <p className="relative mt-2 max-w-[170px] text-[11px] leading-snug text-[#B2A5C4]">
            Send your favorite photo &amp; I&apos;ll frame it right here
          </p>
        </div>
      )}

      {/* Iridescent bottom glass name badge */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-xl border border-white/12 bg-[#0B0714]/70 px-3 py-2 backdrop-blur-md">
        <p className="font-display text-xs font-semibold text-[#FDE7F3]">
          {PORTFOLIO.identity.name}
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#F472B6]">
          AI &amp; Data Science • &apos;27
        </p>
      </div>
    </div>
  )
}

export function BentoAbout() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillItem['category']>('All')
  const [localTime, setLocalTime] = useState('')
  const [certOpen, setCertOpen] = useState(false)
  const { setCursor, resetCursor } = useCursor()
  const hal = PORTFOLIO.halInternship

  useEffect(() => {
    if (!certOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      resetCursor()
    }
  }, [certOpen, resetCursor])

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PORTFOLIO.identity.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setLocalTime(formatted)
      } catch {
        setLocalTime(new Date().toTimeString().slice(0, 8))
      }
    }
    updateClock()
    const id = setInterval(updateClock, 1000)
    return () => clearInterval(id)
  }, [])

  const filteredSkills =
    activeCategory === 'All'
      ? PORTFOLIO.skills
      : PORTFOLIO.skills.filter((s) => s.category === activeCategory)

  return (
    <section id="about" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F472B6]">
              01 / Meet Brahmi
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F7F3FB] sm:text-5xl">
              About &amp;{' '}
              <span className="font-serif font-normal italic text-gradient-bio">
                AI Curiosity
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#B2A5C4]">
            Blending machine learning curiosity, computer vision, and full-stack craft to ship projects that actually run live.
          </p>
        </motion.div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Bio + Portrait Photo Frame (8 cols) */}
          <SpotlightCard accent="rose" className="p-6 sm:p-8 md:col-span-8">
            <div className="grid h-full items-center gap-7 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <PortraitShowcase />
              </div>

              <div className="flex h-full flex-col justify-between gap-5 sm:col-span-7">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F472B6]/30 bg-[#F472B6]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FDE7F3]">
                    <Sparkles className="h-3 w-3 text-[#F472B6]" />
                    <span>GITAM University • CSE (DS)</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight text-[#F7F3FB] sm:text-3xl">
                    {PORTFOLIO.bio.title}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#B2A5C4]">
                    {PORTFOLIO.bio.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {['RAG & LLMs', 'AI Agents', 'Computer Vision', 'Data Pipelines', 'Full-Stack'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.1] bg-white/[0.035] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.11em] text-[#EADCF5]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Currently Learning & Local Time (4 cols) */}
          <SpotlightCard accent="orchid" delay={0.08} className="p-6 sm:p-7 md:col-span-4">
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#C084FC]/30 bg-[#C084FC]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3E8FF]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F472B6] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#F472B6]" />
                    </span>
                    Exploring Now
                  </span>
                  <GraduationCap className="h-4 w-4 text-[#C084FC]" />
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-[#F7F3FB]">
                  New AI Tech Radar
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B2A5C4]">
                  Topics I&apos;m actively experimenting with and turning into GitHub repos:
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {PORTFOLIO.exploring.map((item) => (
                    <span
                      key={item.label}
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.08em] ${
                        item.tone === 'rose'
                          ? 'border-[#F472B6]/35 bg-[#F472B6]/10 text-[#FDE7F3]'
                          : item.tone === 'cyan'
                            ? 'border-[#67E8F9]/35 bg-[#67E8F9]/10 text-[#E0F9FF]'
                            : 'border-[#C084FC]/35 bg-[#C084FC]/10 text-[#F3E8FF]'
                      }`}
                    >
                      ✦ {item.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0813]/75 p-4">
                <div className="flex items-center justify-between text-xs text-[#8A7CA0]">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                    <MapPin className="h-3.5 w-3.5 text-[#F472B6]" />
                    Vizag, India
                  </span>
                  <span className="font-mono text-[9px] text-[#67E8F9]">IST (UTC+5:30)</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-medium tracking-wider text-[#FDE7F3]">
                    {localTime || '18:00:00'}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#C084FC]">
                    Class &apos;27
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Featured Certified Internship Card: HAL (12 cols) */}
          <SpotlightCard accent="rose" delay={0.1} className="p-6 sm:p-8 md:col-span-12">
            <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-8">
              {/* Details Column */}
              <div className="lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F472B6]/40 bg-[#F472B6]/12 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FDE7F3]">
                    <Award className="h-3.5 w-3.5 text-[#F472B6]" />
                    <span>{hal.badge}</span>
                  </span>
                  <span className="rounded-full border border-[#67E8F9]/30 bg-[#67E8F9]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E0F9FF]">
                    {hal.period}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F7F3FB] sm:text-3xl">
                  {hal.organization}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.13em] text-[#C084FC]">
                  {hal.division} • {hal.department}
                </p>

                <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7CA0]">
                    Internship Project
                  </p>
                  <p className="mt-1 font-display text-base font-medium text-[#FDE7F3] sm:text-lg">
                    &ldquo;{hal.projectTitle}&rdquo;
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B2A5C4]">{hal.summary}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#C8BCD8]">
                  <span>
                    <strong className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A7CA0]">
                      Guide:
                    </strong>{' '}
                    {hal.mentor}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    strength={0.22}
                    cursorVariant="button"
                    onClick={() => setCertOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9] px-5 py-2.5 text-xs font-semibold text-[#0B0712] shadow-[0_0_28px_-6px_rgba(244,114,182,0.5)] transition-all hover:shadow-[0_0_38px_-4px_rgba(192,132,252,0.7)]"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </MagneticButton>

                  <MagneticButton
                    href={hal.projectLive}
                    target="_blank"
                    rel="noreferrer"
                    strength={0.22}
                    cursorVariant="link"
                    className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-[#F7F3FB] transition-colors hover:border-[#67E8F9]/45"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#67E8F9]" />
                    <span>Live Showcase</span>
                  </MagneticButton>

                  <MagneticButton
                    href={hal.projectRepo}
                    target="_blank"
                    rel="noreferrer"
                    strength={0.22}
                    cursorVariant="link"
                    className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-[#F7F3FB] transition-colors hover:border-[#F472B6]/45"
                  >
                    <Github className="h-3.5 w-3.5 text-[#F472B6]" />
                    <span>Source Code</span>
                  </MagneticButton>
                </div>
              </div>

              {/* Dual Visual Stack: On-site photo + Certificate preview */}
              <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
                <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/12 bg-[#0B0813]">
                  <img
                    src={hal.visitPhoto}
                    alt="Konada Brahmi outside Hindustan Aeronautics Limited"
                    className="h-full w-full object-cover object-[58%_25%] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09070F]/88 via-[#09070F]/35 to-transparent p-3 pt-8">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#FDE7F3]">
                      On-Site • HAL
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCertOpen(true)}
                  onMouseEnter={() => setCursor('project', 'ZOOM')}
                  onMouseLeave={resetCursor}
                  aria-label="Open full HAL internship certificate"
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#F472B6]/30 bg-white/[0.96] text-left shadow-[0_14px_40px_-14px_rgba(244,114,182,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F472B6]/70"
                >
                  <img
                    src={hal.certificateImage}
                    alt="Hindustan Aeronautics Limited Internship Completion Certificate"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#09070F]/92 via-[#09070F]/65 to-transparent p-3 pt-10">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#FDE7F3]">
                      Certified • Jun &apos;26
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F472B6]" />
                  </div>
                </button>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Filterable Technical Stack (6 cols) */}
          <SpotlightCard accent="cyan" delay={0.12} className="p-6 sm:p-8 md:col-span-6">
            <div className="flex h-full flex-col">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-4 w-4 text-[#67E8F9]" />
                  <h3 className="font-display text-lg font-semibold text-[#F7F3FB]">
                    AI &amp; Engineering Stack
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7CA0]">
                  {filteredSkills.length} tools
                </span>
              </div>

              <div className="mb-5 flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      onMouseEnter={() => setCursor('link')}
                      onMouseLeave={resetCursor}
                      className={`relative rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                        isActive ? 'text-[#0B0712]' : 'text-[#B2A5C4] hover:text-[#F7F3FB]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skill-filter-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  )
                })}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.028] px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="truncate font-medium text-[#F3ECF8]">{skill.name}</span>
                        <span className="shrink-0 font-mono text-[10px] text-[#F472B6]">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9]"
                        />
                      </div>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#8A7CA0]">
                        {skill.note}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Education History (6 cols) */}
          <SpotlightCard accent="rose" delay={0.16} className="p-6 sm:p-8 md:col-span-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-[#F472B6]" />
                <h3 className="font-display text-lg font-semibold text-[#F7F3FB]">
                  Education History
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7CA0]">
                2021 — 2027
              </span>
            </div>

            <div className="relative space-y-4 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-[1px] before:bg-gradient-to-b before:from-[#F472B6]/70 before:via-[#C084FC]/50 before:to-transparent">
              {PORTFOLIO.experience.map((exp, idx) => (
                <div
                  key={exp.company}
                  className="relative rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-[#F472B6]/25 hover:bg-white/[0.045]"
                >
                  <span
                    className={`absolute -left-[22px] top-5 h-2.5 w-2.5 rounded-full border border-[#09070F] ${
                      idx === 0
                        ? 'bg-[#F472B6] shadow-[0_0_12px_rgba(244,114,182,0.95)]'
                        : idx === 1
                          ? 'bg-[#C084FC]'
                          : 'bg-[#67E8F9]'
                    }`}
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h4 className="font-display text-sm font-semibold text-[#F7F3FB] sm:text-base">
                      {exp.role}
                    </h4>
                    <div className="flex items-center gap-2">
                      {exp.score && (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] ${
                            idx === 0
                              ? 'border-[#F472B6]/40 bg-[#F472B6]/12 text-[#FDE7F3]'
                              : idx === 1
                                ? 'border-[#C084FC]/40 bg-[#C084FC]/12 text-[#F3E8FF]'
                                : 'border-[#67E8F9]/40 bg-[#67E8F9]/12 text-[#E0F9FF]'
                          }`}
                        >
                          {exp.score}
                        </span>
                      )}
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A7CA0]">
                        {exp.period}
                      </span>
                    </div>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#C084FC]">{exp.company}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B2A5C4] sm:text-sm">
                    {exp.detail}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 5: Interactive Aurora Wave Lab (6 cols) */}
          <SpotlightCard accent="orchid" delay={0.2} className="p-6 sm:p-7 md:col-span-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Zap className="h-4 w-4 text-[#C084FC]" />
                <h3 className="font-display text-lg font-semibold text-[#F7F3FB]">
                  Neural Signal Playground
                </h3>
              </div>
              <span className="rounded-full border border-[#F472B6]/30 bg-[#F472B6]/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#FDE7F3]">
                Live Canvas
              </span>
            </div>
            <p className="mt-2 text-sm text-[#B2A5C4]">
              A playful interactive wave oscillator reacting smoothly to cursor movement.
            </p>
            <KineticWaveLab />
          </SpotlightCard>

          {/* Card 6: Builder Mindset (6 cols) */}
          <SpotlightCard accent="cyan" delay={0.24} className="p-6 sm:p-7 md:col-span-6">
            <div className="mb-4 flex items-center gap-2.5">
              <Compass className="h-4 w-4 text-[#67E8F9]" />
              <h3 className="font-display text-lg font-semibold text-[#F7F3FB]">
                How I Love To Build
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {PORTFOLIO.principles.map((p) => (
                <div
                  key={p.index}
                  className="flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.028] p-4"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#F472B6]">
                    {p.index}
                  </span>
                  <h4 className="mt-2 font-display text-sm font-semibold text-[#F7F3FB]">
                    {p.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B2A5C4]">{p.desc}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Full-Screen Certificate Lightbox Modal */}
      <AnimatePresence>
        {certOpen && (
          <motion.div
            key="cert-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setCertOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="HAL Internship Completion Certificate"
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#050309]/88 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[26px] border border-[#F472B6]/35 bg-[#0E0A18]/96 p-4 shadow-[0_32px_90px_rgba(0,0,0,0.92)] sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F472B6]">
                    Verified Completion Certificate
                  </p>
                  <h3 className="font-display text-base font-semibold text-[#F7F3FB] sm:text-lg">
                    {hal.organization} — {hal.division}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCertOpen(false)}
                  onMouseEnter={() => setCursor('button')}
                  onMouseLeave={resetCursor}
                  aria-label="Close certificate view"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F7F3FB] transition-all hover:rotate-90 hover:border-[#F472B6]/60 hover:text-[#F472B6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/12 bg-white">
                <img
                  src={hal.certificateImage}
                  alt="Official HAL Internship Completion Certificate for Konada Brahmi"
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B2A5C4]">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                  Issued {hal.certifiedDate} • {hal.department}
                </span>
                <span className="font-mono text-[10px] text-[#67E8F9]">
                  Press Esc to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
