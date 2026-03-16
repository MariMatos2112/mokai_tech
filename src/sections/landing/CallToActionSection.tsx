import { Reveal } from '../../components/ui/Reveal'
import { SectionShell } from '../../components/ui/SectionShell'
import { useLanguage } from '../../components/ui/useLanguage'

export function CallToActionSection() {
  const { copy } = useLanguage()

  return (
    <SectionShell id="contact" className="cta-section">
      <Reveal>
        <div className="cta-card">
          <div>
            <p className="eyebrow">{copy.cta.eyebrow}</p>
            <h2>{copy.cta.title}</h2>
            <p className="section-description">{copy.cta.description}</p>
          </div>

          <form className="contact-card">
            <label>
              {copy.cta.form.name}
              <input type="text" placeholder={copy.cta.form.namePlaceholder} />
            </label>
            <label>
              {copy.cta.form.email}
              <input type="email" placeholder={copy.cta.form.emailPlaceholder} />
            </label>
            <label>
              {copy.cta.form.context}
              <textarea rows={4} placeholder={copy.cta.form.contextPlaceholder} />
            </label>
            <button type="button" className="button button--primary">
              {copy.cta.form.button}
            </button>
          </form>
        </div>
      </Reveal>
    </SectionShell>
  )
}
