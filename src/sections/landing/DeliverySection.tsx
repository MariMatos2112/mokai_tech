import { useState } from 'react'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { SectionShell } from '../../components/ui/SectionShell'
import { useLanguage } from '../../components/ui/useLanguage'

export function DeliverySection() {
  const { copy } = useLanguage()
  const hasCompanies = copy.projects.companies && copy.projects.companies.length > 0
  const defaultFilter = copy.projects.filters[0]
  const [activeFilter, setActiveFilter] = useState(defaultFilter)

  const currentFilter = copy.projects.filters.includes(activeFilter) ? activeFilter : defaultFilter

  const filteredCases =
    currentFilter === defaultFilter
      ? copy.projects.cases
      : copy.projects.cases.filter((item) => item.category === currentFilter)

  return (
    <>
      <SectionShell id="team" className="team-section">
        <SectionHeading
          eyebrow={copy.team.eyebrow}
          title={copy.team.title}
          description={copy.team.description}
        />

        <div className="team-grid">
          {copy.team.members.map((member, index) => (
            <Reveal key={member.name} delay={index * 80}>
              <article className="surface-card team-card team-card--premium">
                <div className="team-card__glass" aria-hidden="true" />
                <div className="team-card__hero">
                  {member.photoUrl ? (
                    <img
                      className="team-photo"
                      src={member.photoUrl}
                      alt={`${member.name} portrait`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="avatar-badge" aria-hidden="true">
                      {member.avatar}
                    </div>
                  )}
                  <div className="team-card__identity">
                    <h3>{member.name}</h3>
                    <p className="team-role">{member.role}</p>
                    <p className="team-meta">{member.experience}</p>
                    {member.githubUrl ? (
                      <div className="team-link-row">
                        <a
                          className="team-link"
                          href={member.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub profile
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>

                <p className="team-bio">{member.bio}</p>

                {/* <div className="detail-block">
                  <strong>{copy.team.specialtiesLabel}</strong>
                  <div className="tag-list">
                    {member.specialties.map((specialty) => (
                      <span key={specialty} className="tag">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div> */}

                {/* <div className="detail-block">
                  <strong>{copy.team.primaryStackLabel}</strong>
                  <div className="tag-list">
                    {member.primaryStack.map((item) => (
                      <span key={item} className="tag tag--strong">
                        {item}
                      </span>
                    ))}
                  </div>
                </div> */}
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="cases" className="projects-section">
        <div className="split-layout">
          <SectionHeading
            eyebrow={copy.projects.eyebrow}
            title={copy.projects.title}
            description={copy.projects.description}
          />

          {!hasCompanies ? (
            <div className="filter-row" role="tablist" aria-label={copy.projects.eyebrow}>
              {copy.projects.filters.map((option) => {
                const isActive = option === currentFilter

                return (
                  <button
                    key={option}
                    type="button"
                    className={`filter-chip ${isActive ? 'filter-chip--active' : ''}`}
                    onClick={() => setActiveFilter(option)}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>

        <div className="projects-grid">
          {hasCompanies
            ? copy.projects.companies.map((company, index) => (
                <Reveal key={company.name} delay={index * 80}>
                  <article className="surface-card project-card project-card--company">
                    <div className="project-card__header">
                      <img className="company-logo" src={company.logo} alt={`${company.name} logo`} loading="lazy" />
                    </div>
                  </article>
                </Reveal>
              ))
            : filteredCases.map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <article className="surface-card project-card">
                    <div className="project-card__header">
                      <span className="project-badge">{item.category}</span>
                      <h3>{item.title}</h3>
                    </div>
                    {item.context || item.problem || item.solution || item.impact ? (
                      <div className="project-card__body">
                        {item.context ? (
                          <div>
                            <strong>{copy.projects.labels.context}</strong>
                            <p>{item.context}</p>
                          </div>
                        ) : null}
                        {item.problem ? (
                          <div>
                            <strong>{copy.projects.labels.problem}</strong>
                            <p>{item.problem}</p>
                          </div>
                        ) : null}
                        {item.solution ? (
                          <div>
                            <strong>{copy.projects.labels.solution}</strong>
                            <p>{item.solution}</p>
                          </div>
                        ) : null}
                        {item.impact ? (
                          <div>
                            <strong>{copy.projects.labels.impact}</strong>
                            <p className="impact-copy">{item.impact}</p>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                    {item.stack.length > 0 ? (
                      <div className="tag-list">
                        {item.stack.map((stackItem) => (
                          <span key={stackItem} className="tag">
                            {stackItem}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              ))}
        </div>
      </SectionShell>

      {/* <SectionShell className="process-section">
        <SectionHeading
          eyebrow={copy.process.eyebrow}
          title={copy.process.title}
          description={copy.process.description}
        />

        <div className="process-timeline">
          {copy.process.steps.map((step, index) => (
            <Reveal key={step.phase} delay={index * 70}>
              <article className="surface-card process-card">
                <span className="timeline-index">{step.phase}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell> */}

      {copy.testimonials.items.length > 0 ? (
        <SectionShell className="testimonials-section">
          <SectionHeading
            eyebrow={copy.testimonials.eyebrow}
            title={copy.testimonials.title}
            description={copy.testimonials.description}
          />

          <div className="card-grid card-grid--two">
            {copy.testimonials.items.map((testimonial, index) => (
              <Reveal key={`${testimonial.author}-${index}`} delay={index * 90}>
                <article className="surface-card testimonial-card">
                  {testimonial.placeholder ? (
                    <span className="project-badge">{copy.testimonials.placeholderBadge}</span>
                  ) : null}
                  <p className="testimonial-quote">“{testimonial.quote}”</p>
                  <div className="testimonial-meta">
                    <strong>{testimonial.author}</strong>
                    <span>
                      {testimonial.role} • {testimonial.company}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </SectionShell>
      ) : null}
    </>
  )
}
