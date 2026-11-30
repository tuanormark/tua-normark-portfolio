import hermindHome from '../assets/hermind-home.png'
import tuaTravelsHome from '../assets/tua-travels-home.png'
import boverketDashboard from '../assets/boverket-dashboard.png'
import hackatonTranscription from '../assets/hackaton-transcription.jpg'
import { DeviceMockup } from './DeviceMockup'

type ProjectBoxProps = {
  id: string
  number: string
  title: string
  description: string
  category: string
  theme: string
  kind: string
  onOpen: () => void
}

export function ProjectBox({
  id,
  number,
  title,
  description,
  category,
  theme,
  kind,
  onOpen,
}: ProjectBoxProps) {
  const isHERmind = id === 'gentler-commute'
  const isHackaton = id === 'hackaton'
  const isTuaTravels = id === 'small-rituals'
  const isBoverket = id === 'boverket'
  const coverImage = isHERmind
    ? hermindHome
    : isTuaTravels
      ? tuaTravelsHome
      : isBoverket
        ? boverketDashboard
        : isHackaton
          ? hackatonTranscription
          : null

  return (
    <article className="project-card" id={`project-${id}`}>
      <div
        className={`project-art project-art-${theme}${isHERmind ? ' project-art-hermind' : ''}${isHackaton ? ' project-art-hackaton' : ''}${isTuaTravels ? ' project-art-tua-travels' : ''}${isBoverket ? ' project-art-boverket' : ''}`}
        aria-hidden={!coverImage}
      >
        <span className="art-index" aria-hidden="true">{number} / EXPLORATION</span>
        {coverImage ? (
          <button
            className="project-art-cover-button"
            type="button"
            aria-label={`Open ${title} case study`}
            onClick={onOpen}
          >
            <DeviceMockup
              src={coverImage}
              alt=""
              device={isHERmind ? 'phone' : 'laptop'}
            />
          </button>
        ) : kind === 'service' ? (
          <div className="art-commute">
            <div className="commute-sun" />
            <div className="commute-hill commute-hill-back" />
            <div className="commute-hill commute-hill-front" />
            <div className="commute-route"><span /><span /><span /><span /></div>
            <div className="commute-card">a little<br />more room<br />to breathe</div>
            <span className="commute-star">✳</span>
          </div>
        ) : kind === 'digital' ? (
          <div className="art-ritual">
            <div className="ritual-orbit orbit-one" />
            <div className="ritual-orbit orbit-two" />
            <div className="ritual-sun">take<br />your<br />time<span>✳</span></div>
            <div className="ritual-note">TODAY, JUST<br />ONE SMALL THING</div>
          </div>
        ) : (
          <div className="art-table">
            <div className="table-sun" />
            <div className="table-card">
              <span>GOOD THINGS</span>
              <strong>grow when<br />we share</strong>
              <span className="table-card-star">✳</span>
            </div>
            <div className="table-leaf leaf-one" />
            <div className="table-leaf leaf-two" />
            <div className="table-dish" />
          </div>
        )}
        {!coverImage && !isHackaton && <span className="art-sticker">TUA’S<br />NOTEBOOK</span>}
      </div>
      <div className="project-details">
        <div className="project-meta"><span>{category}</span><span>{number}</span></div>
        <div className="project-title-row">
          <h3>{title}</h3>
          <button className="project-arrow" type="button" aria-label={`Open ${title} project`} onClick={onOpen}>
            ↗
          </button>
        </div>
        <p>{description}</p>
      </div>
    </article>
  )
}
