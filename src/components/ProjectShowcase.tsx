import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowUpRight, Layers, LayoutGrid, ChevronLeft, ChevronRight } from 'lucide-react'
import { PORTFOLIO, ProjectItem } from '../data/portfolio'
import { useCursor } from '../context/CursorContext'

interface ProjectCardProps {
  project: ProjectItem
  index: number
  onSelect: (project: ProjectItem) => void
}

function accentClasses(accent: ProjectItem['accent']) {
  if (accent === 'rose') {
    return {
      text: 'text-[#F472B6]',
      dot: 'bg-[#F472B6] shadow-[0_0_8px_#F472B6]',
      line: 'bg-gradient-to-r from-transparent via-[#F472B6] to-transparent',
      btn: 'border-[#F472B6]/40 bg-[#F472B6]/12 text-[#F472B6] group-hover:bg-[#F472B6] group-hover:text-[#0B0712]',
      hoverBorder: 'hover:border-[#F472B6]/45',
    }
  }
  if (accent === 'cyan') {
    return {
      text: 'text-[#67E8F9]',
      dot: 'bg-[#67E8F9] shadow-[0_0_8px_#67E8F9]',
      line: 'bg-gradient-to-r from-transparent via-[#67E8F9] to-transparent',
      btn: 'border-[#67E8F9]/40 bg-[#67E8F9]/12 text-[#67E8F9] group-hover:bg-[#67E8F9] group-hover:text-[#0B0712]',
      hoverBorder: 'hover:border-[#67E8F9]/45',
    }
  }
  return {
    text: 'text-[#C084FC]',
    dot: 'bg-[#C084FC] shadow-[0_0_8px_#C084FC]',
    line: 'bg-gradient-to-r from-transparent via-[#C084FC] to-transparent',
    btn: 'border-[#C084FC]/40 bg-[#C084FC]/12 text-[#C084FC] group-hover:bg-[#C084FC] group-hover:text-[#0B0712]',
    hoverBorder: 'hover:border-[#C084FC]/45',
  }
}

function StackingProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [imgError, setImgError] = useState(false)
  const { setCursor, resetCursor } = useCursor()

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.45 })

  const scale = useTransform(smooth, [0, 1], [0.88, 1])
  const rotateX = useTransform(smooth, [0, 1], [10, 0])
  const y = useTransform(smooth, [0, 1], [44, 0])
  const opacity = useTransform(smooth, [0, 0.55, 1], [0.48, 0.92, 1])
  const blurFilter = useTransform(smooth, [0, 0.85, 1], ['blur(7px)', 'blur(1px)', 'blur(0px)'])

  const tone = accentClasses(project.accent)

  return (
    <div
      ref={cardRef}
      style={{
        perspective: 1400,
        top: `${88 + index * 18}px`,
      }}
      className="sticky mb-10 last:mb-0"
    >
      <motion.article
        style={{
          scale,
          rotateX,
          y,
          opacity,
          filter: blurFilter,
          transformOrigin: 'center top',
        }}
        onClick={() => onSelect(project)}
        onMouseEnter={() => setCursor('project', 'VIEW')}
        onMouseLeave={resetCursor}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect(project)
          }
        }}
        className={`group glass-panel relative grid cursor-pointer grid-cols-1 overflow-hidden rounded-[30px] border border-white/10 transition-colors duration-500 ${tone.hoverBorder} lg:grid-cols-12`}
      >
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-65 transition-opacity duration-500 group-hover:opacity-100 ${tone.line}`}
        />

        {/* Visual Artwork */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#08060E] lg:col-span-7 lg:aspect-auto lg:min-h-[375px]">
          {!imgError ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div
              className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ background: project.fallbackGradient }}
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09070F]/88 via-transparent to-[#09070F]/25 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0F0B1A]/94" />

          <div className="absolute left-5 top-5 flex flex-wrap gap-2">
            {project.liveTags.map((tag, ti) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#09070F]/72 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F7F3FB] backdrop-blur-md"
              >
                {ti === 0 && <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />}
                {tag}
              </span>
            ))}
          </div>

          <div className="absolute bottom-4 left-5 hidden rounded-full border border-white/12 bg-[#09070F]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.13em] text-[#C8BCD8] backdrop-blur-md sm:inline-block">
            {project.status}
          </div>
        </div>

        {/* Details */}
        <div className="relative flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className={`font-mono text-xs tracking-[0.18em] ${tone.text}`}>
                {project.index} / {project.year}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A7CA0]">
                {project.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F7F3FB] transition-colors group-hover:text-white sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#B2A5C4] sm:text-[15px]">
              {project.summary}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2.5 border-y border-white/[0.08] py-4">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-display text-sm font-semibold text-[#FDE7F3] sm:text-base">
                    {m.value}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#8A7CA0]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] text-[#EADCF5]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110 ${tone.btn}`}
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

function RailProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem
  onSelect: (project: ProjectItem) => void
}) {
  const [imgError, setImgError] = useState(false)
  const { setCursor, resetCursor } = useCursor()
  const tone = accentClasses(project.accent)

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(project)}
      onMouseEnter={() => setCursor('project', 'VIEW')}
      onMouseLeave={resetCursor}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(project)
        }
      }}
      className={`group glass-panel flex w-[84vw] max-w-[500px] shrink-0 snap-center cursor-pointer flex-col overflow-hidden rounded-[28px] border border-white/10 transition-all duration-500 hover:-translate-y-1.5 ${tone.hoverBorder}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08060E]">
        {!imgError ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full" style={{ background: project.fallbackGradient }} />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09070F]/88 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {project.liveTags.slice(0, 2).map((tag, ti) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#09070F]/72 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F7F3FB] backdrop-blur-md"
            >
              {ti === 0 && <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />}
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between">
            <span className={`font-mono text-[11px] tracking-[0.16em] ${tone.text}`}>
              {project.index} / {project.year}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8A7CA0]">
              {project.status}
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold text-[#F7F3FB]">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-[#B2A5C4]">{project.summary}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B2A5C4]">
            {project.stack[0]} • {project.stack[1]}
          </span>
          <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] ${tone.text}`}>
            Case Study <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

interface ProjectShowcaseProps {
  onSelectProject: (project: ProjectItem) => void
}

export function ProjectShowcase({ onSelectProject }: ProjectShowcaseProps) {
  const [viewMode, setViewMode] = useState<'stack' | 'rail'>('stack')
  const railRef = useRef<HTMLDivElement>(null)
  const { setCursor, resetCursor } = useCursor()

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 480, behavior: 'smooth' })
  }

  return (
    <section id="work" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C084FC]">
              02 / Pinned on GitHub (@Brahmi30)
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F7F3FB] sm:text-5xl">
              Selected{' '}
              <span className="font-serif font-normal italic text-gradient-cyan">
                Projects
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="glass-pill inline-flex items-center rounded-full p-1">
              <button
                type="button"
                onClick={() => setViewMode('stack')}
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={resetCursor}
                className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  viewMode === 'stack' ? 'text-[#0B0712]' : 'text-[#B2A5C4] hover:text-[#F7F3FB]'
                }`}
              >
                {viewMode === 'stack' && (
                  <motion.span
                    layoutId="showcase-mode-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9]"
                  />
                )}
                <Layers className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">3D Stack</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('rail')}
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={resetCursor}
                className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  viewMode === 'rail' ? 'text-[#0B0712]' : 'text-[#B2A5C4] hover:text-[#F7F3FB]'
                }`}
              >
                {viewMode === 'rail' && (
                  <motion.span
                    layoutId="showcase-mode-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9]"
                  />
                )}
                <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Gallery</span>
              </button>
            </div>

            {viewMode === 'rail' && (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  aria-label="Scroll gallery left"
                  onClick={() => scrollRail(-1)}
                  onMouseEnter={() => setCursor('button')}
                  onMouseLeave={resetCursor}
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[#F7F3FB] transition-colors hover:border-[#F472B6]/50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll gallery right"
                  onClick={() => scrollRail(1)}
                  onMouseEnter={() => setCursor('button')}
                  onMouseLeave={resetCursor}
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[#F7F3FB] transition-colors hover:border-[#F472B6]/50"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {viewMode === 'stack' ? (
          <div className="relative pb-6">
            {PORTFOLIO.projects.map((project, index) => (
              <StackingProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div
            ref={railRef}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
          >
            {PORTFOLIO.projects.map((project) => (
              <RailProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
