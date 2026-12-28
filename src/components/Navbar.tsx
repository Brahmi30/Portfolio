import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'
import { MagneticButton } from './MagneticButton'
import { useCursor } from '../context/CursorContext'

const NAV_LINKS = [
  { id: 'hero', label: 'Index' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'contact', label: 'Connect' },
]

export function Navbar() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { setCursor, resetCursor } = useCursor()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
        Boolean
      ) as HTMLElement[]
      const pivot = window.scrollY + window.innerHeight * 0.36
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i]
        if (el.offsetTop <= pivot) {
          setActive(el.id)
          break
        }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5"
      >
        <nav
          aria-label="Primary navigation"
          className={`glass-pill flex w-full max-w-4xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4 ${
            scrolled
              ? 'bg-[#0C0916]/86 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.88)]'
              : 'bg-[#100C1C]/58'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('hero')
            }}
            onMouseEnter={() => setCursor('link')}
            onMouseLeave={resetCursor}
            className="group flex items-center gap-2.5 pl-1 pr-2"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#F472B6]/35 bg-gradient-to-br from-[#F472B6]/25 via-[#C084FC]/20 to-[#67E8F9]/20 font-display text-xs font-semibold tracking-wider text-[#FDE7F3] shadow-[inset_0_1px_0_rgba(255,232,248,0.28)] transition-transform duration-300 group-hover:scale-105">
              {PORTFOLIO.identity.monogram}
              <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#F472B6] shadow-[0_0_8px_#F472B6]" />
            </span>
            <span className="hidden font-display text-sm font-medium tracking-tight text-[#F7F3FB] sm:inline">
              {PORTFOLIO.identity.name}
            </span>
          </a>

          {/* Center Nav Links */}
          <div className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  onMouseEnter={() => setCursor('link')}
                  onMouseLeave={resetCursor}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#FDE7F3]'
                      : 'text-[#A99DBB] hover:text-[#F7F3FB]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#F472B6]/35 bg-gradient-to-r from-[#F472B6]/18 via-[#C084FC]/18 to-[#67E8F9]/14 shadow-[inset_0_1px_0_rgba(255,232,248,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              )
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 lg:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F472B6] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#F472B6]" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C8BCD8]">
                Open • 2027
              </span>
            </div>

            <div className="hidden sm:block">
              <MagneticButton
                strength={0.22}
                cursorVariant="button"
                onClick={() => scrollTo('contact')}
                className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[#F472B6]/40 bg-gradient-to-r from-[#F472B6]/18 to-[#C084FC]/18 px-4 py-1.5 text-xs font-medium text-[#FDE7F3] shadow-[inset_0_1px_0_rgba(255,232,248,0.2)] transition-all duration-300 hover:border-[#F472B6]/75 hover:shadow-[0_0_24px_-4px_rgba(244,114,182,0.5)]"
              >
                <span>Say Hi</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F472B6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F7F3FB] transition-colors hover:border-[#F472B6]/45 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-[76px] z-40 rounded-3xl border border-white/10 bg-[#0F0B19]/94 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.82)] backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left font-display text-lg transition-colors ${
                      isActive
                        ? 'border border-[#F472B6]/35 bg-gradient-to-r from-[#F472B6]/14 to-[#C084FC]/14 text-[#FDE7F3]'
                        : 'text-[#A99DBB] hover:bg-white/[0.04] hover:text-[#F7F3FB]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F472B6] shadow-[0_0_8px_#F472B6]" />
                    )}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 border-t border-white/[0.08] pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-mono text-[#C8BCD8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F472B6]" />
                  Open for 2027
                </span>
                <span className="font-mono text-[#7C7190]">
                  {PORTFOLIO.identity.location}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
