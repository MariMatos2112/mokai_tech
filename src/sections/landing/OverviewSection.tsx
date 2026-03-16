import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { SectionShell } from '../../components/ui/SectionShell'
import { useLanguage } from '../../components/ui/useLanguage'
import { techLogos } from '../../data/techLogos'

export function OverviewSection() {
  const { copy } = useLanguage()
  const stackGroups =
    copy.stack.groups?.length > 0
      ? copy.stack.groups
      : [
          {
            label: copy.stack.badge,
            technologies: Array.from(
              new Set(
                copy.stack.categories
                  .filter((category) => category.name.toLowerCase() !== 'marketing')
                  .flatMap((category) => category.technologies),
              ),
            ),
          },
        ]

  return (
    <>
      {/* <SectionShell id="about" className="about-section">
        <div className="split-layout split-layout--wide">
          <Reveal>
            <SectionHeading
              eyebrow={copy.about.eyebrow}
              title={copy.about.title}
              description={copy.about.description}
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="card-grid card-grid--two">
              {copy.about.pillars.map((pillar, index) => (
                <article key={pillar.title} className="surface-card feature-card" data-index={index}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </SectionShell> */}

      <SectionShell id="culture" className="differentials-section">
        <SectionHeading
          eyebrow={copy.culture.eyebrow}
          title={copy.culture.title}
          description={copy.culture.description}
        />

        <div className="card-grid card-grid--three">
          {copy.culture.values.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="surface-card feature-card feature-card--accent">
                <div className="feature-icon">{`0${index + 1}`}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="stack" className="stack-section">
        <SectionHeading
          eyebrow={copy.stack.eyebrow}
          title={copy.stack.title}
          description={copy.stack.description}
        />

        <Reveal>
          <div className="stack-board">
            <div className="stack-board__frame">
              <div className="stack-board__groups">
                {stackGroups.map((group) => (
                  <div key={group.label} className="stack-board__group">
                    <p className="stack-board__label">{group.label}</p>
                    <div className="stack-board__grid">
                      {group.technologies.map((technology) => {
                        const techKey = technology.toLowerCase().replace(/[^a-z0-9]/g, '')
                        const logo = techLogos[technology]
                        return (
                          <div key={technology} className="stack-logo" data-tech={techKey}>
                            <span className="stack-logo__mark">
                              {logo ? (
                                <img
                                  className="stack-logo__icon"
                                  src={logo}
                                  alt=""
                                  aria-hidden="true"
                                  loading="lazy"
                                />
                              ) : null}
                              <span>{technology}</span>
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </SectionShell>
    </>
  )
}
