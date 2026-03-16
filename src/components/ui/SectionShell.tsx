import type { ReactNode } from 'react'

type SectionShellProps = {
  id?: string
  className?: string
  children: ReactNode
}

export function SectionShell({ id, className = '', children }: SectionShellProps) {
  return (
    <section id={id} className={`section-shell ${className}`.trim()}>
      <div className="section-inner">{children}</div>
    </section>
  )
}
