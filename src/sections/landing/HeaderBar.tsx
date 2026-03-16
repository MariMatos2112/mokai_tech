import { useLanguage } from '../../components/ui/useLanguage'

export function HeaderBar() {
  const { copy, currentLocale, setLocale } = useLanguage()
  const locales = Object.entries(copy.languageOptions) as Array<[typeof currentLocale, string]>

  return (
    <header className="header-bar">
      <div className="section-inner header-bar__inner">
        <a className="brand-mark" href="#top" aria-label={copy.brandName}>
          <span className="brand-mark__glyph">MT</span>
          <span className="brand-mark__text">
            {copy.brandName}
            <small>{copy.brandSubline}</small>
          </span>
        </a>

        <nav className="header-nav" aria-label={copy.headerAria}>
          {copy.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-toggle" role="group" aria-label={copy.languagesLabel}>
            {locales.map(([locale, label]) => {
              const shortLabel = locale === 'pt-BR' ? 'PT' : locale.toUpperCase()

              return (
                <button
                  key={locale}
                  type="button"
                  className={`language-toggle__option ${currentLocale === locale ? 'language-toggle__option--active' : ''}`}
                  aria-pressed={currentLocale === locale}
                  aria-label={label}
                  onClick={() => setLocale(locale)}
                >
                  {shortLabel}
                </button>
              )
            })}
          </div>

          {/* <a className="button button--ghost" href="#contact">
            {copy.headerCta}
          </a> */}
        </div>
      </div>
    </header>
  )
}
