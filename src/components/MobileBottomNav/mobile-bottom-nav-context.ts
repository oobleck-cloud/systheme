import { createContext, useContext } from 'react'

export type MobileNavDensity = 'default' | 'loose'

export const MobileBottomNavContext = createContext<{ density: MobileNavDensity } | null>(null)

export function useMobileBottomNavContext() {
  return useContext(MobileBottomNavContext)
}
