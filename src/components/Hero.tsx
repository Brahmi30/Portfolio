import { motion } from 'framer-motion'
import { ArrowDownRight, Github, Linkedin, Sparkles } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'
import { SpatialArtifact } from './SpatialArtifact'
import { MagneticButton } from './MagneticButton'

interface MaskedHeadlineProps {
  text: string
  accentWords: string[]
}

/**
 * Staggered, letter-by-letter masked text reveal with editorial italic serif highlights.
 */
function MaskedHeadline({ text, accentWords }: MaskedHeadlineProps) {
  const words = text.split(' ')
  let globalCharIndex = 0

  return (
    <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.032em] text-[#F7F3FB]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em] gap-y-1">
        {words.map((word, wIdx) => {
          const clean = word.toLowerCase().replace(/[^a-z]/g, '')
          const isAccent = accentWords.includes(clean)

          return (
            <span
              key={`${word}-${wIdx}`}
              className={`inline-flex overflow-hidden py-1 ${
                isAccent ? 'font-serif text-[1.08em] font-normal italic tracking-[-0.01em]' : ''
              }`}
            >
              {Array.from(word).map((char, cIdx) => {
                const idx = globalCharIndex++
                return (
                  <motion.span
                    key={`${char}-${cIdx}`}
                    initial={{ y: '115%', opacity: 0, rotateZ: 3 }}
                    animate={{ y: '0%', opacity: 1, rotateZ: 0 }}
                    transition={{
                      duration: 0.68,
                      delay: 0.2 + idx * 0.017,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block will-change-transform ${
                      isAccent
                        ? 'bg-gradient-to-r from-[#FDE7F3] via-[#F472B6] to-[#67E8F9] bg-clip-text pr-[0.04em] text-transparent'
                        : 'text-[#F7F3FB]'
                    }`}
                  >
                    {char}
                  </motion.span>
                )
              })}
            </span>
          )
        })}
      </span>
    </h1>
  )
}

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-6">
        {/* Left Copy Column */}
        <div className="relative z-20 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#F472B6]/25 bg-[#F472B6]/[0.06] px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F472B6]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#FDE7F3]">
              {PORTFOLIO.identity.eyebrow}
            </span>
          </motion.div>

          <MaskedHeadline
            text={PORTFOLIO.identity.tagline}
            accentWords={PORTFOLIO.identity.accentWords}
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#B2A5C4] sm:text-lg"
          >
            Hey, I&apos;m{' '}
            <span className="font-medium text-[#FDE7F3]">{PORTFOLIO.identity.name}</span>.{' '}
            {PORTFOLIO.identity.subheadline}
          </motion.p>

          {/* Magnetic Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 1.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              strength={0.28}
              cursorVariant="button"
              onClick={() => scrollTo('work')}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9] px-7 py-3.5 text-sm font-semibold text-[#0B0712] shadow-[0_0_38px_-6px_rgba(244,114,182,0.55)] transition-all duration-300 hover:shadow-[0_0_52px_-4px_rgba(192,132,252,0.75)]"
            >
              <span>Explore Pinned Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO.identity.githubUrl}
              target="_blank"
              rel="noreferrer"
              strength={0.24}
              cursorVariant="link"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-[#F7F3FB] transition-colors hover:border-[#F472B6]/45"
            >
              <Github className="h-4 w-4 text-[#F472B6]" />
              <span>GitHub</span>
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO.identity.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              strength={0.24}
              cursorVariant="link"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-[#F7F3FB] transition-colors hover:border-[#67E8F9]/45"
            >
              <Linkedin className="h-4 w-4 text-[#67E8F9]" />
              <span>LinkedIn</span>
            </MagneticButton>
          </motion.div>

          {/* Telemetry stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 1.24 }}
            className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/[0.08] pt-7"
          >
            {PORTFOLIO.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-2xl font-semibold tracking-tight text-[#F7F3FB]">
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7CA0]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Interactive 3D Aurora Neural Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 lg:col-span-5"
        >
          <SpatialArtifact />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.45, duration: 0.8 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#7C7190]">
          Scroll to explore
        </span>
        <div className="relative h-9 w-[1px] overflow-hidden bg-white/10">
          <motion.div
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1/2 w-full bg-gradient-to-b from-transparent via-[#F472B6] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
