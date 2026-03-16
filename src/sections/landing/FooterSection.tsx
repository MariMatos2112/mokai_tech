import { useLanguage } from '../../components/ui/useLanguage'

export function FooterSection() {
  const { copy } = useLanguage()

  return (
    <footer className="footer-section">
      <div className="section-inner footer-grid">
        <div className="footer-brand">
          <a className="brand-mark" href="#top">
            <span className="brand-mark__glyph">MT</span>
            <span className="brand-mark__text">
              {copy.brandName}
              <small>{copy.brandSubline}</small>
            </span>
          </a>
        </div>

        <p className="footer-legal">© 2026 MokaiTech™ Inc.</p>
      </div>
    </footer>
  )
}
