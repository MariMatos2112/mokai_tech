import { createContext } from 'react'

export type ResolvedTheme = 'light' | 'dark'

export type ThemeContextValue = {
  resolvedTheme: ResolvedTheme
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
