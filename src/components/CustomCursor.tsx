import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { useCursor } from '../context/CursorContext'

export function CustomCursor() {
  const { variant, label } = useCursor()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)

  const dotX = useSpring(pointerX, { stiffness: 900, damping: 46, mass: 0.25 })
  const dotY = useSpring(pointerY, { stiffness: 900, damping: 46, mass: 0.25 })

  const ringX = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.55 })
  const ringY = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.55 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const check = () => {
      const ok = mq.matches
      setEnabled(ok)
      document.body.classList.toggle('has-custom-cursor', ok)
    }
    check()
    mq.addEventListener('change', check)
    return () => {
      mq.removeEventListener('change', check)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      pointerX.set(e.clientX)
      pointerY.set(e.clientY)
      setVisible(true)
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled, pointerX, pointerY])

  if (!enabled) return null

  const ringSize =
    variant === 'project'
      ? 88
      : variant === 'button'
        ? 54
        : variant === 'link' || variant === 'copy'
          ? 44
          : 34

  const isExpanded = variant === 'project' || variant === 'copy'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.86 : 1,
          backgroundColor:
            variant === 'project'
              ? 'rgba(244, 114, 182, 0.16)'
              : variant === 'copy'
                ? 'rgba(192, 132, 252, 0.18)'
                : variant === 'button'
                  ? 'rgba(255, 232, 248, 0.06)'
                  : 'rgba(244, 114, 182, 0.0)',
          borderColor:
            variant === 'project'
              ? 'rgba(244, 114, 182, 0.78)'
              : variant === 'copy'
                ? 'rgba(192, 132, 252, 0.82)'
                : variant === 'link' || variant === 'button'
                  ? 'rgba(103, 232, 249, 0.52)'
                  : 'rgba(255, 224, 244, 0.3)',
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 30,
          mass: 0.5,
        }}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[6px]"
      >
        <AnimatePresence mode="wait">
          {isExpanded && label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
              className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#FDE7F3]"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isExpanded ? 1 : 0,
          scale: variant === 'button' || variant === 'link' ? 0.55 : pressed ? 1.35 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[#F472B6] shadow-[0_0_12px_rgba(244,114,182,0.95)]"
      />
    </div>
  )
}
