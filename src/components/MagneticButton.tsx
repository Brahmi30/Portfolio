import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useCursor } from '../context/CursorContext'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
  onClick?: (e: React.MouseEvent<HTMLElement>) => void
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
  cursorLabel?: string
  cursorVariant?: 'button' | 'link' | 'copy'
  ariaLabel?: string
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  cursorLabel = '',
  cursorVariant = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { setCursor, resetCursor } = useCursor()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const innerX = useMotionValue(0)
  const innerY = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.45 })
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.45 })
  const innerSpringX = useSpring(innerX, { stiffness: 360, damping: 24, mass: 0.35 })
  const innerSpringY = useSpring(innerY, { stiffness: 360, damping: 24, mass: 0.35 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(hover: hover)').matches) return

    const rect = el.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)

    x.set(offsetX * strength)
    y.set(offsetY * strength)
    innerX.set(offsetX * strength * 0.48)
    innerY.set(offsetY * strength * 0.48)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    innerX.set(0)
    innerY.set(0)
    resetCursor()
  }

  const handleEnter = () => {
    setCursor(cursorVariant, cursorLabel)
  }

  const content = (
    <motion.span
      style={{ x: innerSpringX, y: innerSpringY }}
      className="relative z-10 inline-flex items-center justify-center gap-2"
    >
      {children}
    </motion.span>
  )

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="inline-flex"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
        >
          {content}
        </button>
      )}
    </motion.div>
  )
}
