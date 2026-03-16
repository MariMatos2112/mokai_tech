import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import i18n, { STORAGE_KEY } from '../../i18n'
import { defaultLocale, localizedLandingContent, supportedLocales, type Locale } from '../../data/landingContent'
import { LanguageContext } from './LanguageContextObject'

function isLocale(value: string): value is Locale {
  return supportedLocales.includes(value as Locale)
}

function getInitialLocale(): Locale {
  const resolvedLanguage = i18n.resolvedLanguage

  if (resolvedLanguage && isLocale(resolvedLanguage)) {
    return resolvedLanguage
  }

  return defaultLocale
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLocale, setCurrentLocale] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    const syncLanguage = (language: string) => {
      if (!isLocale(language)) {
        return
      }

      setCurrentLocale(language)
    }

    i18n.on('languageChanged', syncLanguage)
    return () => i18n.off('languageChanged', syncLanguage)
  }, [])

  const setLocale = (locale: Locale) => {
    void i18n.changeLanguage(locale)
    window.localStorage.setItem(STORAGE_KEY, locale)
    setCurrentLocale(locale)
  }

  return (
    <LanguageContext.Provider
      value={{
        currentLocale,
        copy: localizedLandingContent[currentLocale],
        setLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
