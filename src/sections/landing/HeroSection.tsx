import { Reveal } from '../../components/ui/Reveal'
import { useLanguage } from '../../components/ui/useLanguage'

export function HeroSection() {
  const { copy } = useLanguage()

  return (
    <section id="top" className="hero-section">
      <div className="section-inner hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow">{copy.hero.eyebrow}</p>
          <h1 className="hero-title">
            <span className="hero-title-line">{copy.hero.titleLine1}</span>
            <span className="hero-title-line hero-title-line--nowrap">{copy.hero.titleLine2}</span>
          </h1>
          <p className="hero-description">{copy.hero.description}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#contact">
              {copy.hero.primaryCta}
            </a>
            <a className="button button--secondary" href="#cases">
              {copy.hero.secondaryCta}
            </a>
          </div>
          {/* <div className="hero-trustbar" aria-label={copy.hero.eyebrow}>
            {copy.hero.trustbar.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div> */}
        </Reveal>

        <Reveal className="hero-visual" delay={140}>
          <div className="hero-stage">
            <div className="hero-stage__grid" />
            <div className="hero-glow hero-glow--green" />
            <div className="hero-glow hero-glow--violet" />

            <div className="hero-stage__layout">
              <article className="hero-console surface-card surface-card--elevated">
                <div className="hero-console__header">
                  <span className="status-dot" />
                  <span>{copy.hero.cockpitTitle}</span>
                </div>
                <div className="hero-console__body">
                  <div className="hero-console__copy">
                    {/* <p className="hero-console__label">{copy.hero.cockpitLabel}</p> */}
                    <strong>{copy.hero.cockpitValue}</strong>
                  </div>
                </div>

                <div className="hero-pipeline" aria-label="Delivery capabilities">
                  <div className="hero-pipeline__track" aria-hidden="true">
                    <span className="hero-pipeline__beam" />
                  </div>
                  <div className="hero-pipeline__steps">
                    {copy.hero.orbitTags.map((tag, index) => (
                      <article key={tag} className="hero-pipeline-step">
                        <span className="hero-pipeline-step__index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{tag}</span>
                      </article>
                    ))}
                  </div>
                </div>
              </article>

              
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
