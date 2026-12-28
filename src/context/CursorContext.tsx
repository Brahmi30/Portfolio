import React, { createContext, useContext, useState, useCallback } from 'react'

export type CursorVariant = 'default' | 'link' | 'project' | 'button' | 'copy'

interface CursorState {
  variant: CursorVariant
  label: string
  setCursor: (variant: CursorVariant, label?: string) => void
  resetCursor: () => void
}

const CursorContext = createContext<CursorState>({
  variant: 'default',
  label: '',
  setCursor: () => {},
  resetCursor: () => {},
})

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>('default')
  const [label, setLabel] = useState('')

  const setCursor = useCallback((nextVariant: CursorVariant, nextLabel = '') => {
    setVariant(nextVariant)
    setLabel(nextLabel)
  }, [])

  const resetCursor = useCallback(() => {
    setVariant('default')
    setLabel('')
  }, [])

  return (
    <CursorContext.Provider value={{ variant, label, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  )
}

export function useCursor() {
  return useContext(CursorContext)
}
