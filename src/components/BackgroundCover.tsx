import type { ReactNode } from 'react'
import indexCover from '../assets/indexCover.jpg'

type BackgroundCoverProps = {
  /** Sidans bakgrundsfärg, används för att matcha fade i nederkant */
  backgroundClassName?: string
  children?: ReactNode
}

export function BackgroundCover({
  backgroundClassName = 'from-white via-white/80',
  children,
}: BackgroundCoverProps) {
  return (
    <section className="relative h-dvh w-full overflow-hidden bg-slate-900">
      <img
        src={indexCover}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
        decoding="async"
      />

      {children ? <div className="absolute inset-0 z-10">{children}</div> : null}

      {/* Subtil fade längst ner mot sidans bakgrund */}
      <div
        className={[
          'pointer-events-none absolute inset-x-0 bottom-0 h-24',
          'bg-gradient-to-t to-transparent',
          backgroundClassName,
        ].join(' ')}
      />
    </section>
  )
}

