import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import type { ResolvedTheme } from './ThemeContextObject'
import { ThemeContext } from './ThemeContextObject'

function getSystemTheme(): ResolvedTheme {
  return 'dark'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(getSystemTheme)

  useEffect(() => {
    const nextTheme = getSystemTheme()
    setResolvedTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    document.documentElement.style.colorScheme = nextTheme
  }, [])

  return <ThemeContext.Provider value={{ resolvedTheme }}>{children}</ThemeContext.Provider>
}
