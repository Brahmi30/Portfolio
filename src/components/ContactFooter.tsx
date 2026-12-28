import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'
import { MagneticButton } from './MagneticButton'
import { SpotlightCard } from './SpotlightCard'
import { useCursor } from '../context/CursorContext'

export function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const { setCursor, resetCursor } = useCursor()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.identity.email)
    } catch {
      // Clipboard may be restricted in headless contexts
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Hi Brahmi,\n\n${message.trim()}\n\n— ${name.trim()}\nReply to: ${email.trim()}`
    )
    window.location.href = `mailto:${PORTFOLIO.identity.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
    setTimeout(() => setSubmitted(false), 4500)
  }

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-white/[0.08] px-5 pb-12 pt-24 sm:px-8 lg:px-12 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left CTA */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F472B6]">
                03 / Let&apos;s Connect
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#F7F3FB] sm:text-5xl lg:text-6xl">
                Let&apos;s create the{' '}
                <span className="font-serif font-normal italic text-gradient-bio">
                  future
                </span>{' '}
                together.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B2A5C4] sm:text-base">
                I&apos;m excited to connect with mentors, founders, and AI engineering teams for internships, research collaborations, and full-time 2027 opportunities.
              </p>

              {/* Magnetic Copy Email */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  strength={0.24}
                  cursorVariant="copy"
                  cursorLabel={copied ? 'DONE' : 'COPY'}
                  onClick={handleCopyEmail}
                  className="glass-pill group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium text-[#F7F3FB] transition-all hover:border-[#F472B6]/55 hover:shadow-[0_0_28px_-6px_rgba(244,114,182,0.45)]"
                >
                  <Mail className="h-4 w-4 text-[#F472B6]" />
                  <span className="font-mono text-xs sm:text-sm">
                    {PORTFOLIO.identity.email}
                  </span>
                  <span className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06] text-[#B2A5C4] transition-colors group-hover:text-[#F472B6]">
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#F472B6]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </span>
                </MagneticButton>

                <AnimatePresence>
                  {copied && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F472B6]"
                    >
                      Copied!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Real GitHub & LinkedIn Cards */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:max-w-md sm:grid-cols-2">
              <a
                href={PORTFOLIO.identity.githubUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={resetCursor}
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.028] px-4 py-3.5 transition-all duration-300 hover:border-[#F472B6]/45 hover:bg-white/[0.055]"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#F472B6]" />
                  <div>
                    <p className="font-display text-sm font-medium text-[#F7F3FB]">GitHub</p>
                    <p className="font-mono text-[10px] text-[#8A7CA0]">@Brahmi30</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8A7CA0] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F472B6]" />
              </a>

              <a
                href={PORTFOLIO.identity.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={resetCursor}
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.028] px-4 py-3.5 transition-all duration-300 hover:border-[#67E8F9]/45 hover:bg-white/[0.055]"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#67E8F9]" />
                  <div>
                    <p className="font-display text-sm font-medium text-[#F7F3FB]">LinkedIn</p>
                    <p className="font-mono text-[10px] text-[#8A7CA0]">konada-brahmi</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8A7CA0] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#67E8F9]" />
              </a>
            </div>
          </div>

          {/* Right Quick Note Glass Form */}
          <div className="lg:col-span-6">
            <SpotlightCard accent="orchid" className="p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-[#F7F3FB]">
                  Send a Note
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F472B6]">
                  ✦ Say hello
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7CA0]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0B0813]/78 px-4 py-3 text-sm text-[#F7F3FB] placeholder-[#6B5F7E] outline-none transition-colors focus:border-[#F472B6]/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7CA0]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#0B0813]/78 px-4 py-3 text-sm text-[#F7F3FB] placeholder-[#6B5F7E] outline-none transition-colors focus:border-[#F472B6]/60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7CA0]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share an opportunity, project idea, or cool AI tool to check out..."
                    className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0B0813]/78 px-4 py-3 text-sm text-[#F7F3FB] placeholder-[#6B5F7E] outline-none transition-colors focus:border-[#F472B6]/60"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <MagneticButton
                    type="submit"
                    strength={0.22}
                    cursorVariant="button"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F472B6] via-[#C084FC] to-[#67E8F9] px-6 py-3 text-xs font-semibold text-[#0B0712] shadow-[0_0_30px_-6px_rgba(244,114,182,0.55)] transition-all hover:shadow-[0_0_40px_-4px_rgba(192,132,252,0.75)]"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </MagneticButton>

                  <AnimatePresence>
                    {submitted && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F472B6]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Opening email draft to {PORTFOLIO.identity.email}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </SpotlightCard>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#8A7CA0]">
            <span>© {new Date().getFullYear()} {PORTFOLIO.identity.name}</span>
            <span className="hidden text-white/15 sm:inline">•</span>
            <span>Crafted with curiosity &amp; AI</span>
          </div>

          <MagneticButton
            strength={0.25}
            cursorVariant="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            ariaLabel="Scroll back to top"
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#EADCF5] transition-colors hover:border-[#F472B6]/55 hover:text-[#F472B6]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  )
}
