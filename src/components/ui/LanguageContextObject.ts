import { createContext } from 'react'
import type { LandingCopy, Locale } from '../../data/landingContent'

export type LanguageContextValue = {
  currentLocale: Locale
  copy: LandingCopy
  setLocale: (locale: Locale) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
