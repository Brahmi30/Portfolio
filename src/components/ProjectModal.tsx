import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Github, CheckCircle2, Layers, Cpu, Sparkles } from 'lucide-react'
import { ProjectItem } from '../data/portfolio'
import { MagneticButton } from './MagneticButton'
import { useCursor } from '../context/CursorContext'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

type ModalTab = 'overview' | 'architecture' | 'outcomes'

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [tab, setTab] = useState<ModalTab>('overview')
  const [imgError, setImgError] = useState(false)
  const { setCursor, resetCursor } = useCursor()

  useEffect(() => {
    setTab('overview')
    setImgError(false)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      resetCursor()
    }
  }, [project, onClose, resetCursor])

  const accentHex =
    project?.accent === 'cyan'
      ? '#67E8F9'
      : project?.accent === 'orchid'
        ? '#C084FC'
        : '#F472B6'

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050309]/82 p-3 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[30px] border border-white/15 bg-[#0E0A18]/96 shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
          >
            <div
              className="sticky top-0 z-20 h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${accentHex}, transparent)`,
              }}
            />

            <button
              type="button"
              onClick={onClose}
              onMouseEnter={() => setCursor('button')}
              onMouseLeave={resetCursor}
              aria-label="Close project details"
              className="fixed right-6 top-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#09070F]/82 text-[#F7F3FB] backdrop-blur-md transition-all hover:rotate-90 hover:border-[#F472B6]/65 hover:text-[#F472B6] sm:absolute sm:right-5 sm:top-5"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/8.2] w-full overflow-hidden bg-[#08060E]">
              {!imgError ? (
                <img
                  src={project.image}
                  alt={project.title}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full" style={{ background: project.fallbackGradient }} />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0A18] via-[#0E0A18]/35 to-transparent" />

              <div className="absolute bottom-5 left-6 right-6 sm:bottom-6 sm:left-8">
                <div className="mb-3 flex flex-wrap gap-2">
                  {project.liveTags.map((tag, idx) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#09070F]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F7F3FB] backdrop-blur-md"
                    >
                      {idx === 0 && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: accentHex, boxShadow: `0 0 8px ${accentHex}` }}
                        />
                      )}
                      {tag}
                    </span>
                  ))}
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-3xl font-semibold tracking-tight text-[#F7F3FB] sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C8BCD8]">
                  {project.category} • {project.year} • {project.role}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.028] p-4 sm:p-5">
                {project.metrics.map((m) => (
                  <div key={m.label} className="text-center sm:text-left">
                    <p
                      className="font-display text-lg font-semibold sm:text-2xl"
                      style={{ color: accentHex }}
                    >
                      {m.value}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#8A7CA0] sm:text-[10px]">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
                {(
                  [
                    { id: 'overview', label: 'Overview', icon: Sparkles },
                    { id: 'architecture', label: 'Architecture', icon: Cpu },
                    { id: 'outcomes', label: 'Highlights', icon: Layers },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = tab === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      onMouseEnter={() => setCursor('link')}
                      onMouseLeave={resetCursor}
                      className={`relative flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        active ? 'text-[#FDE7F3]' : 'text-[#8A7CA0] hover:text-[#EADCF5]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="modal-tab-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          className="absolute inset-0 rounded-full border border-[#F472B6]/40 bg-[#F472B6]/14"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 min-h-[120px]">
                <AnimatePresence mode="wait">
                  {tab === 'overview' && (
                    <motion.div
                      key="tab-overview"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-4"
                    >
                      <p className="text-base font-medium leading-relaxed text-[#F3ECF8]">
                        {project.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-[#B2A5C4] sm:text-[15px]">
                        {project.overview}
                      </p>
                    </motion.div>
                  )}

                  {tab === 'architecture' && (
                    <motion.ul
                      key="tab-arch"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3"
                    >
                      {project.architecture.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-sm text-[#EADCF5]"
                        >
                          <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#67E8F9]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}

                  {tab === 'outcomes' && (
                    <motion.ul
                      key="tab-outcomes"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3"
                    >
                      {project.outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-sm text-[#EADCF5]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F472B6]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6">
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A7CA0]">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.1] bg-white/[0.035] px-3 py-1 font-mono text-[10px] text-[#F3ECF8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A7CA0]">
                  {project.status}
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    strength={0.22}
                    cursorVariant="link"
                    className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#F7F3FB] transition-colors hover:border-[#C084FC]/45"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Repo</span>
                  </MagneticButton>

                  <MagneticButton
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    strength={0.22}
                    cursorVariant="button"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9] px-6 py-2.5 text-xs font-semibold text-[#0B0712] shadow-[0_0_28px_-6px_rgba(244,114,182,0.55)] transition-shadow hover:shadow-[0_0_38px_-4px_rgba(192,132,252,0.75)]"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
