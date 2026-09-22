import { useContext } from 'react'
import { UniverseContext } from './UniverseContextInstance'

export function useUniverse() {
  const context = useContext(UniverseContext)
  if (!context) {
    throw new Error('useUniverse must be used within UniverseProvider')
  }
  return context
}
