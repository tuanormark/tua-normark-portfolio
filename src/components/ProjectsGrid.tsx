import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { siteConfig } from '../siteConfig'
import { ProjectBox } from './ProjectBox'

type ProjectsGridProps = {
  onOpenProject: (projectId: string) => void
}

export function ProjectsGrid({ onOpenProject }: ProjectsGridProps) {
  const projectsRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  useEffect(() => {
    const track = projectsRef.current
    if (!track) return

    const updateScrollButtons = () => {
      setCanScrollLeft(track.scrollLeft > 1)
      setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 1)
    }

    updateScrollButtons()
    track.addEventListener('scroll', updateScrollButtons, { passive: true })
    window.addEventListener('resize', updateScrollButtons)

    return () => {
      track.removeEventListener('scroll', updateScrollButtons)
      window.removeEventListener('resize', updateScrollButtons)
    }
  }, [])

  const scrollProjects = (direction: -1 | 1) => {
    const track = projectsRef.current
    if (!track) return

    const firstCard = track.querySelector<HTMLElement>('.project-card')
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
    const distance = (firstCard?.getBoundingClientRect().width ?? track.clientWidth) + gap
    track.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  return (
    <>
      <div className="project-carousel-controls">
        <span>SCROLL TO EXPLORE</span>
        <div>
          <button
            type="button"
            aria-label="Scroll project cards left"
            aria-controls="project-preview-track"
            disabled={!canScrollLeft}
            onClick={() => scrollProjects(-1)}
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll project cards right"
            aria-controls="project-preview-track"
            disabled={!canScrollRight}
            onClick={() => scrollProjects(1)}
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        className="projects-grid"
        id="project-preview-track"
        ref={projectsRef}
        role="region"
        aria-label="Project preview carousel"
        tabIndex={0}
      >
        {siteConfig.projects.map((project, index) => (
          <ProjectBox
            key={project.id}
            id={project.id}
            number={`0${index + 1}`}
            title={project.title}
            description={project.description}
            category={project.category}
            theme={project.theme}
            kind={project.kind}
            onOpen={() => onOpenProject(project.id)}
          />
        ))}
        <article className="project-card project-card-more">
          <div className="project-art project-art-more" aria-hidden="true">
            <div className="stay-tuned-art">
              <span>STAY TUNED</span>
              <span>STAY TUNED</span>
              <span>STAY TUNED</span>
              <span>STAY TUNED</span>
              <span>STAY TUNED</span>
              <span>STAY TUNED</span>
            </div>
          </div>
          <div className="project-details">
            <div className="project-meta"><span>MORE PROJECTS SOON</span><span>05</span></div>
            <div className="project-title-row">
              <h3>Stay tuned</h3>
            </div>
            <p>More projects are on their way.</p>
          </div>
        </article>
      </div>
    </>
  )
}
