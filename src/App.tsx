import './App.css'
import { useRef, useState } from 'react'
import { ArrowUpRight, FolderOpen, Linkedin, Mail, Phone } from 'lucide-react'
import portraitImage from './assets/tua-normark-portrait.jpg'
import australianFlag from './assets/australian-flag.svg'
import contactIllustration from './assets/contact-illustration.jpg'
import workIllustration from './assets/work-illustration.jpg'
import { ProjectsGrid } from './components/ProjectsGrid'
import { ProjectDetail } from './components/ProjectDetail'
import { siteConfig } from './siteConfig'

const linkedinUrl = 'https://se.linkedin.com/in/tua-normark-23331427a'

function App() {
  const [isFolderOpen, setIsFolderOpen] = useState(false)
  const [activeFolder, setActiveFolder] = useState<'about' | 'work' | 'contact'>('about')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const folderDetailRef = useRef<HTMLElement | null>(null)

  const openFolder = (folder: 'about' | 'work' | 'contact') => {
    folderDetailRef.current?.scrollTo({ top: 0 })
    setSelectedProjectId(null)
    setActiveFolder(folder)
    setIsFolderOpen(true)
    requestAnimationFrame(() => folderDetailRef.current?.focus())
  }

  const goHome = () => {
    folderDetailRef.current?.scrollTo({ top: 0 })
    setSelectedProjectId(null)
    setActiveFolder('about')
    setIsFolderOpen(false)
  }

  const selectedProject = siteConfig.projects.find((project) => project.id === selectedProjectId)

  const openProject = (projectId: string) => {
    folderDetailRef.current?.scrollTo({ top: 0 })
    setSelectedProjectId(projectId)
  }

  const returnToProjects = () => {
    folderDetailRef.current?.scrollTo({ top: 0 })
    setSelectedProjectId(null)
  }

  const folderLabels = {
    about: 'About me',
    work: 'Previous work',
    contact: 'Contact',
  }

  return (
    <div className={`portfolio theme-${activeFolder}${isFolderOpen ? '' : ' folder-closed'}`} id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Tua Normark, home">
          <span className="wordmark-mark">TN</span>
          <span className="wordmark-name">{siteConfig.name}</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <button type="button" aria-current={!isFolderOpen ? 'page' : undefined} onClick={goHome}>
            Home
          </button>
          <button
            type="button"
            aria-current={isFolderOpen && activeFolder === 'work' ? 'page' : undefined}
            onClick={() => openFolder('work')}
          >
            Previous work
          </button>
          <button
            type="button"
            aria-current={isFolderOpen && activeFolder === 'about' ? 'page' : undefined}
            onClick={() => openFolder('about')}
          >
            About me
          </button>
          <button
            type="button"
            aria-current={isFolderOpen && activeFolder === 'contact' ? 'page' : undefined}
            onClick={() => openFolder('contact')}
          >
            Contact
          </button>
        </nav>
        <p className="intro-description">
          Interaction design student, collecting ideas, observations and little what-ifs.
        </p>
      </header>

      <main>
        <section
          className="intro-section"
          aria-labelledby="folder-content-title"
        >
          <div className={`folder-scene${isFolderOpen ? ' is-open' : ''}`}>
            <div className="folder-note note-top">A COLLECTION OF THINGS I’VE MADE <span>✳</span></div>
            <div className="closed-stack" aria-hidden={isFolderOpen}>
              <div className="stack-header">
                <span>TUA NORMARK · INTERACTION DESIGN</span>
              </div>

              <div className="stack-photo-badge">
                <svg
                  className="stack-photo-clip"
                  viewBox="0 0 44 124"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M31 120V17C31 4 9 4 9 17v78c0 21 29 21 29 0V31c0-11-15-11-15 0v66c0 7-9 7-9 0V20c0-6 9-6 9 0v74" />
                </svg>
                <button
                  className="badge-photo-open"
                  type="button"
                  aria-label="Open about me folder"
                  tabIndex={isFolderOpen ? -1 : undefined}
                  onClick={() => openFolder('about')}
                >
                  <div className="badge-photo-paper">
                    <div className="badge-photo">
                      <img src={portraitImage} alt="" />
                      <span className="portrait-caption">TUA · DESIGN</span>
                    </div>
                  </div>
                </button>
                <div className="badge-details">
                  <strong>Tua Normark</strong>
                  <span>INTERACTION DESIGN</span>
                  <a
                    className="badge-linkedin"
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Tua Normark's LinkedIn profile in a new tab"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
              <span className="stack-paper-sheet stack-paper-sheet-yellow">
                <span
                  className="stack-paper-sheet-label"
                  data-hover-text="THOUGHTS TURN INTO THINGS"
                >
                  AN OPEN FOLDER OF IDEAS
                </span>
              </span>
              <button
                className="stack-folder stack-yellow"
                type="button"
                aria-label="Open previous work folder"
                tabIndex={isFolderOpen ? -1 : undefined}
                onClick={() => openFolder('work')}
              >
                <span className="stack-tab">PREVIOUS WORK</span>
                <span className="stack-paper-label">IDEAS, QUESTIONS & FIRST SKETCHES</span>
              </button>
              <button
                className="stack-folder stack-pink"
                type="button"
                aria-label="Open about me folder"
                tabIndex={isFolderOpen ? -1 : undefined}
                onClick={() => openFolder('about')}
              >
                <span className="stack-tab">ABOUT ME</span>
                <span className="stack-paper-label">A FEW THINGS ABOUT ME</span>
              </button>
              <button
                className="stack-folder stack-blue"
                type="button"
                aria-label="Open contact folder"
                tabIndex={isFolderOpen ? -1 : undefined}
                onClick={() => openFolder('contact')}
              >
                <span className="stack-tab">CONTACT</span>
                <span className="stack-name-marker">
                  <span className="stack-name-first">TUA</span>
                  <span className="stack-name-last">NORMARK</span>
                </span>
                <span className="stack-about">
                  <span>SAY HELLO</span>
                  <span className="stack-about-copy">Have a project, question or little what-if? I’d love to hear from you.</span>
                </span>
              </button>
              <span
                className="stack-mini-note stack-mini-note-yellow"
                data-hover-text="IDEAS LIVE IN THE DETAILS"
                aria-hidden="true"
              >
                MAKE A LITTLE CREATIVE MAGIC
              </span>
              <span
                className="stack-mini-note stack-mini-note-pink"
                data-hover-text="MAKE. TEST. LEARN."
                aria-hidden="true"
              >
                FOLLOW YOUR CURIOSITY
              </span>
            </div>
            <div className={`folder folder-${activeFolder}`} aria-label={`Tua's ${folderLabels[activeFolder]} folder`}>
              <nav className="folder-tabs" aria-label="Portfolio folders">
                {(['work', 'about', 'contact'] as const).map((folder) => (
                  <button
                    className={`folder-tab folder-tab-${folder}`}
                    type="button"
                    key={folder}
                    aria-pressed={activeFolder === folder}
                    onClick={() => {
                      folderDetailRef.current?.scrollTo({ top: 0 })
                      setSelectedProjectId(null)
                      setActiveFolder(folder)
                    }}
                  >
                    {folderLabels[folder].toUpperCase()}
                  </button>
                ))}
              </nav>
              <div className="folder-back" />
              <section
                ref={folderDetailRef}
                tabIndex={-1}
                className={`folder-detail folder-detail-${activeFolder}`}
                id="folder-content"
              >
                <div className="folder-detail-header">
                  <span className="folder-detail-kicker">
                    {activeFolder === 'about' ? '01 / ABOUT TUA' : activeFolder === 'work' ? '02 / SELECTED WORK' : '03 / SAY HELLO'}
                  </span>
                </div>

                {activeFolder === 'about' ? (
                  <div className="folder-about-content" id="about-story">
                    <div className="folder-about-aside">
                      <div className="id-card about-id-card">
                        <svg className="about-photo-star" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                          <path d="M20 3C22 13 27 18 37 20C27 22 22 27 20 37C18 27 13 22 3 20C13 18 18 13 20 3Z" />
                        </svg>
                        <div className="badge-strap" aria-hidden="true"><span /></div>
                        <div className="badge-photo-paper">
                          <div className="badge-photo">
                            <img src={portraitImage} alt="Portrait of Tua Normark" />
                            <span className="portrait-caption">TUA · DESIGN</span>
                          </div>
                        </div>
                        <div className="badge-details">
                          <strong>Tua Normark</strong>
                          <span>INTERACTION DESIGN</span>
                          <a
                            className="badge-linkedin"
                            href={linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open Tua Normark's LinkedIn profile in a new tab"
                          >
                            LinkedIn ↗
                          </a>
                        </div>
                      </div>
                      <div className="about-sticker-field" aria-hidden="true">
                        <svg className="about-page-star about-page-star-one" viewBox="0 0 40 40" fill="none">
                          <path d="M20 3C22 13 27 18 37 20C27 22 22 27 20 37C18 27 13 22 3 20C13 18 18 13 20 3Z" />
                        </svg>
                        <svg className="about-page-star about-page-star-three" viewBox="0 0 40 40" fill="none">
                          <path d="M20 3C22 13 27 18 37 20C27 22 22 27 20 37C18 27 13 22 3 20C13 18 18 13 20 3Z" />
                        </svg>
                        <div className="about-sticker about-sticker-australia">
                          <span className="contact-tape" />
                          <span>Australia days</span>
                          <img src={australianFlag} alt="" />
                        </div>
                        <span className="about-sticker about-sticker-ski">
                          <span className="contact-tape" />
                          <span className="about-sticker-label">Alpine spirit</span>
                          <span className="about-sticker-icon">⛷️</span>
                        </span>
                        <span className="about-sticker about-sticker-bologna">
                          <span className="contact-tape" />
                          <span className="about-sticker-label">Bologna notes</span>
                          <span className="about-sticker-icon">🇮🇹</span>
                        </span>
                        <span className="about-sticker about-sticker-baking">
                          <span className="contact-tape" />
                          <span className="about-sticker-label">Bake & make</span>
                          <span className="about-sticker-icon">🧁</span>
                        </span>
                      </div>
                    </div>
                    <div className="folder-about-copy">
                      <h2 id="folder-content-title" className="folder-page-title about-page-heading">
                        <span className="about-heading-title">ABOUT</span>
                        <span className="about-heading-script-line">
                          <em className="heading-script">me</em>.
                        </span>
                        <svg className="about-page-star about-heading-star" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                          <path d="M20 3C22 13 27 18 37 20C27 22 22 27 20 37C18 27 13 22 3 20C13 18 18 13 20 3Z" />
                        </svg>
                      </h2>
                      <div className="about-reflection-notes" aria-hidden="true">
                        <div className="about-reflection-note about-reflection-note-quote">
                          <span className="contact-tape" />
                          Drawn to the little details & the big questions.
                        </div>
                        <div className="about-reflection-note-row">
                          <div className="about-reflection-note about-reflection-note-why">
                            <span className="contact-tape" />
                            Start with why?
                          </div>
                          <div className="about-reflection-note about-reflection-note-process">
                            <span className="contact-tape" />
                            Make · test · learn
                          </div>
                        </div>
                      </div>
                      <p>
                        I'm Tua, an Interaction Design student at Stockholm University with a passion for creativity, design and finding ways to make everyday things a little better.
                      </p>
                      <p>
                        I've always enjoyed being creative, whether it's putting together ideas, experimenting with visuals or finding new ways to bring something to life. What I find especially interesting about interaction design is the combination of creativity and problem-solving. I love understanding how people think, what they need and how small design decisions can make a big difference in someone's experience.
                      </p>
                      <p>
                        During my studies, I've discovered how much I enjoy the process of turning an idea into something tangible. From exploring concepts and talking to users to creating prototypes and testing different solutions, I find something exciting in every part of the process. I'm particularly drawn to visual design, user experience and the challenge of making digital experiences feel both intuitive and enjoyable.
                      </p>
                      <p>
                        Outside of university, I'm someone who loves trying new things and collecting experiences. I've spent time living and working in Australia, studied abroad in Bologna and have a background in competitive alpine skiing. These experiences have taught me to be independent, adaptable and comfortable stepping outside my comfort zone.
                      </p>
                      <p>
                        I'm also a bit of a creative soul outside the screen. I enjoy baking, little DIY projects and anything that lets me experiment and make something of my own. I love the feeling of starting with an idea and seeing where it takes me.
                      </p>
                      <p>
                        If there's one thing that describes me, it's probably that I'm curious about almost everything. I like asking questions, figuring things out and finding inspiration in unexpected places. I'm always looking for something new to learn, create or improve.
                      </p>
                      <p>
                        I'm excited to see where this journey takes me, and hopefully there are plenty of interesting projects, new ideas and Figma files along the way.
                      </p>
                      <p className="about-signoff">
                        <strong>Thanks for stopping by – I'd love to connect!</strong>
                        <svg className="about-page-star about-signoff-star" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                          <path d="M20 3C22 13 27 18 37 20C27 22 22 27 20 37C18 27 13 22 3 20C13 18 18 13 20 3Z" />
                        </svg>
                      </p>
                    </div>
                  </div>
                ) : null}

                {activeFolder === 'work' ? (
                  <div className="folder-work-content">
                    {selectedProject ? (
                      <ProjectDetail project={selectedProject} onBack={returnToProjects} />
                    ) : (
                      <>
                        <img className="folder-illustration" src={workIllustration} alt="" aria-hidden="true" />
                        <h2 id="folder-content-title" className="folder-page-title">
                          PREVIOUS <em className="heading-script">work</em><span>.</span>
                        </h2>
                        <p>A few projects and explorations from my design folder.</p>
                        <div className="folder-project-list">
                          {siteConfig.projects.map((project, index) => (
                            <button
                              type="button"
                              key={project.id}
                              aria-label={`Open ${project.title} project`}
                              onClick={() => openProject(project.id)}
                            >
                              <span className="folder-project-number">0{index + 1}</span>
                              <span className="folder-project-name">{project.title}</span>
                              <span className="folder-project-category">{project.category}</span>
                              <ArrowUpRight size={17} aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                        <div className="folder-work-projects">
                          <h3 className="folder-page-title">
                            SNEAK <em className="heading-script">peek</em><span>.</span>
                          </h3>
                          <ProjectsGrid onOpenProject={openProject} />
                        </div>
                      </>
                    )}
                  </div>
                ) : null}

                {activeFolder === 'contact' ? (
                  <div className="folder-contact-content">
                    <img className="folder-illustration" src={contactIllustration} alt="" aria-hidden="true" />
                    <span className="folder-detail-kicker">OPEN TO A GOOD CONVERSATION</span>
                    <h2 id="folder-content-title" className="folder-page-title">
                      HAVE AN IDEA?<br />
                      <em className="heading-script">let’s talk</em><span>.</span>
                    </h2>
                    <p>
                      Have a project, a question, or just want to say hello? I’d love to hear from you.
                    </p>
                    <div className="contact-links-layout">
                      <div className="contact-paper-details">
                        <a className="contact-paper-link" href="mailto:tua.normark17@gmail.com">
                          <Mail size={18} aria-hidden="true" />
                          <span className="contact-paper-copy">
                            <span className="contact-paper-label">EMAIL</span>
                            <span className="contact-paper-value">tua.normark17@gmail.com</span>
                          </span>
                        </a>
                        <a className="contact-paper-link" href="tel:+46767675308">
                          <Phone size={18} aria-hidden="true" />
                          <span className="contact-paper-copy">
                            <span className="contact-paper-label">PHONE</span>
                            <span className="contact-paper-value">+46 76 767 53 08</span>
                          </span>
                        </a>
                      </div>
                      <a
                        className="contact-linkedin-note"
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open Tua Normark's LinkedIn profile in a new tab"
                      >
                        <span className="contact-tape" aria-hidden="true" />
                        <span className="contact-note-label"><Linkedin size={15} aria-hidden="true" /> LINKEDIN</span>
                        <span className="contact-note-value">LinkedIn profile <ArrowUpRight size={15} aria-hidden="true" /></span>
                      </a>
                    </div>
                  </div>
                ) : null}
              </section>

              <div className="folder-front">
                <div className="folder-front-copy">
                  <span>TUA NORMARK · INTERACTION DESIGN</span>
                  <span className="folder-front-star">✳</span>
                </div>
              </div>
              <div className="folder-shadow" />
            </div>

            <div className="folder-note note-bottom">
              <span>MADE WITH CURIOSITY</span>
            </div>
            <button
              className="folder-toggle"
              type="button"
              aria-pressed={isFolderOpen}
              onClick={() => {
                if (isFolderOpen) {
                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
                  folderDetailRef.current?.scrollTo({ top: 0 })
                }
                setIsFolderOpen((open) => !open)
              }}
            >
              <FolderOpen size={17} strokeWidth={1.8} />
              {isFolderOpen ? 'Close the folder' : 'Open the folder'}
            </button>
          </div>

        </section>
      </main>
    </div>
  )
}

export default App
