import React, { useRef } from 'react'
import { motion } from 'framer-motion'

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  accent?: 'rose' | 'orchid' | 'cyan'
  delay?: number
}

export function SpotlightCard({
  children,
  className = '',
  accent = 'rose',
  delay = 0,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mouse-x', `${x}px`)
    el.style.setProperty('--mouse-y', `${y}px`)
    el.style.setProperty('--spotlight-opacity', '1')
    el.style.setProperty(
      '--spotlight-color',
      accent === 'orchid'
        ? 'rgba(192, 132, 252, 0.17)'
        : accent === 'cyan'
          ? 'rgba(103, 232, 249, 0.14)'
          : 'rgba(244, 114, 182, 0.17)'
    )
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--spotlight-opacity', '0')
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card glass-panel rounded-[26px] ${className}`}
    >
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  )
}
