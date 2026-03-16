import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { defaultLocale, supportedLocales, type Locale } from './data/landingContent'

const STORAGE_KEY = 'landing-locale'

function isLocale(value: string): value is Locale {
  return supportedLocales.includes(value as Locale)
}

function resolveNavigatorLocale(): Locale {
  const browserLocale = navigator.language

  if (isLocale(browserLocale)) {
    return browserLocale
  }

  if (browserLocale.startsWith('pt')) {
    return 'pt-BR'
  }

  if (browserLocale.startsWith('es')) {
    return 'es'
  }

  return defaultLocale
}

function resolveInitialLocale(): Locale {
  const savedLocale = window.localStorage.getItem(STORAGE_KEY)

  if (savedLocale && isLocale(savedLocale)) {
    return savedLocale
  }

  return resolveNavigatorLocale()
}

void i18n.use(initReactI18next).init({
  lng: resolveInitialLocale(),
  fallbackLng: defaultLocale,
  interpolation: {
    escapeValue: false,
  },
})

void i18n.changeLanguage(resolveInitialLocale())

i18n.on('languageChanged', (language) => {
  if (!isLocale(language)) {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, language)
  document.documentElement.lang = language
})

document.documentElement.lang = i18n.resolvedLanguage ?? defaultLocale

export { STORAGE_KEY }
export default i18n
