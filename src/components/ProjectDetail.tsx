import { ArrowLeft } from 'lucide-react'
import hermindExplore from '../assets/hermind-explore.png'
import hermindHealthOverview from '../assets/hermind-health-overview.png'
import hermindHome from '../assets/hermind-home.png'
import hermindMoodTracker from '../assets/hermind-mood-tracker.png'
import tuaTravelsAustraliaBottom from '../assets/tua-travels-australia-bottom.png'
import tuaTravelsAustraliaTop from '../assets/tua-travels-australia-top.png'
import tuaTravelsHome from '../assets/tua-travels-home.png'
import tuaTravelsItaly from '../assets/tua-travels-italy.png'
import hermindPrototypeFlow from '../assets/hermind-prototype-flow.png'
import boverketDashboard from '../assets/boverket-dashboard.png'
import boverketClockSensor from '../assets/boverket-clock-sensor.png'
import boverketArduinoSensor from '../assets/boverket-arduino-sensor.png'
import boverketPhysicalPrototype from '../assets/boverket-physical-prototype.png'
import boverketWeatherLive from '../assets/boverket-weather-live.png'
import hackatonMeeting from '../assets/hackaton-meeting.jpg'
import hackatonTranscription from '../assets/hackaton-transcription.jpg'
import hackatonExport from '../assets/hackaton-export.jpg'
import hackatonSummary from '../assets/hackaton-summary.jpg'
import hackatonPrototypeVideo from '../assets/hackaton-prototype.mp4'
import hackatonStoryboard from '../assets/hackaton-storyboard.pdf'
import { DeviceMockup } from './DeviceMockup'

type ProjectDetailData = {
  id: string
  title: string
  category: string
  description: string
}

type ProjectDetailProps = {
  project: ProjectDetailData
  onBack: () => void
}

function ProjectBackButton({ onBack }: { onBack: () => void }) {
  return (
    <button className="folder-project-back" type="button" onClick={onBack}>
      <ArrowLeft size={15} aria-hidden="true" />
      <span>BACK TO PREVIOUS WORK</span>
    </button>
  )
}

function CaseStudyImage({ src, alt, device }: { src: string; alt: string; device: 'phone' | 'laptop' }) {
  return (
    <figure className="hermind-case-study-image">
      <DeviceMockup src={src} alt={alt} device={device} />
    </figure>
  )
}

function HERmindCaseStudy({ project, onBack }: ProjectDetailProps) {
  return (
    <article className="folder-project-detail hermind-case-study">
      <ProjectBackButton onBack={onBack} />
      <header className="hermind-case-study-brand" aria-label="HERmind project">
        <span aria-hidden="true">✧</span>
        <span>HERmind</span>
        <span aria-hidden="true">✧</span>
      </header>

      <section className="hermind-editorial-row hermind-editorial-intro" aria-labelledby="folder-content-title">
        <div className="hermind-editorial-copy">
          <span className="hermind-project-category">{project.category}</span>
          <h2 id="folder-content-title">What is HERmind?</h2>
          <p>
            HERmind is a concept for a menstrual cycle app designed to help women better understand their cycle, moods and wellbeing. Combining cycle tracking, mood logging, a personal diary and a chat feature for advice, the app aims to create a more personal and supportive experience.
          </p>
          <p>
            This project was part of a participatory design course, where we explored how user insights could shape a digital product. Through interviews, prototyping and usability testing, we developed our ideas around the needs and experiences of our target group.
          </p>
          <strong className="hermind-project-tags">
            PARTICIPATORY DESIGN · UX RESEARCH · UI DESIGN · PROTOTYPING · FIGMA
          </strong>
        </div>
        <CaseStudyImage src={hermindHome} alt="HERmind home screen with affirmation and shortcuts to mood tracking and Explore" device="phone" />
      </section>

      <section className="hermind-editorial-row hermind-editorial-row-reverse" aria-labelledby="hermind-idea-title">
        <CaseStudyImage src={hermindHealthOverview} alt="HERmind wellbeing overview with mood distribution and monthly insights" device="phone" />
        <div className="hermind-editorial-copy">
          <h3 id="hermind-idea-title">The Idea</h3>
          <p>
            We wanted to explore how a digital tool could offer more than just period tracking, but also help users reflect on their emotions and wellbeing throughout their cycle.
          </p>
          <p>
            Initially, we explored two different app concepts. After gathering feedback, we realised that users were drawn to different elements of each idea. Rather than choosing one direction, we combined the aspects they liked most to create a more complete concept. This became the foundation of HERmind.
          </p>
        </div>
      </section>

      <section className="hermind-editorial-row" aria-labelledby="hermind-users-title">
        <div className="hermind-editorial-copy">
          <h3 id="hermind-users-title">Understanding Our Users</h3>
          <p>
            To better understand our target group, we conducted interviews to explore their experiences, needs and thoughts around menstrual health, mood and cycle tracking.
          </p>
          <p>
            The insights helped us identify what users wanted from an app like HERmind, which features felt valuable and how we could make the experience more personal and relevant. We used these findings to guide our design decisions and prioritise the features we wanted to develop further.
          </p>
        </div>
        <CaseStudyImage src={hermindMoodTracker} alt="HERmind mood tracker calendar and weekly mood chart" device="phone" />
      </section>

      <section className="hermind-editorial-row hermind-editorial-row-reverse" aria-labelledby="hermind-prototype-title">
        <CaseStudyImage src={hermindExplore} alt="HERmind Explore feed with wellbeing articles, forum posts and sleep resources" device="phone" />
        <div className="hermind-editorial-copy">
          <h3 id="hermind-prototype-title">From Ideas to Prototype</h3>
          <p>
            Based on our research, we began developing the app&apos;s structure, features and visual direction. We explored how cycle tracking, mood logging, a diary and a chat feature could work together to create a cohesive experience.
          </p>
          <p>
            My main responsibility was the mood-tracking feature. I explored how users could easily log their moods and reflect on how they felt, while making the feature feel intuitive and inviting. Throughout the process, I continuously refined my design based on feedback from interviews and user testing.
          </p>
        </div>
      </section>

      <section className="hermind-testing-section" aria-labelledby="hermind-testing-title">
        <div className="hermind-editorial-copy">
          <h3 id="hermind-testing-title">Testing &amp; Refining</h3>
          <p>
            We tested our prototype with users to understand how they interacted with the app, what felt intuitive and what needed improvement. Their feedback gave us a better understanding of how our design worked in practice and highlighted areas where we needed to rethink certain features.
          </p>
          <p>
            Rather than sticking to our initial ideas, we used feedback to challenge our decisions and make changes to the design. This iterative process allowed us to create an experience that was more aligned with the needs and preferences of our users.
          </p>
        </div>
      </section>

      <section className="hermind-editorial-row hermind-editorial-row-reverse" aria-labelledby="hermind-interactivity-title">
        <CaseStudyImage src={hermindPrototypeFlow} alt="Figma flow map connecting HERmind app screens and interactions" device="laptop" />
        <div className="hermind-editorial-copy">
          <h3 id="hermind-interactivity-title">Interactivity</h3>
          <p>
            An interactive prototype was created in Figma to explore how HERmind would work beyond its visual design. The goal was to make the app feel intuitive and give users a sense of how the different features connect and work together.
          </p>
          <p>
            The prototype focused on the core features, including cycle tracking, mood logging, the personal diary and the chat feature. Particular attention was given to the mood-tracking experience, where users could log their moods and navigate the feature in a simple and engaging way.
          </p>
          <p>
            By connecting the different screens and interactions, the prototype allowed us to demonstrate how users could navigate the app, explore its features and experience the concept as a more complete digital product.
          </p>
        </div>
      </section>

      <section className="hermind-final-section" aria-labelledby="hermind-final-title">
        <div className="hermind-editorial-copy">
          <h3 id="hermind-final-title">The Final Prototype</h3>
          <p>
            HERmind evolved into an app that brings together menstrual cycle tracking, mood logging, journaling and personalised support in one place.
          </p>
          <p>
            The final prototype reflects both our team&apos;s design work and the insights gathered throughout the project. By combining the features users found most valuable and refining them through testing, we aimed to create a supportive and personal tool that encourages users to understand their cycle, recognise patterns in their moods and feel more connected to their own wellbeing.
          </p>
        </div>
        <aside className="hermind-focus-card">
          <strong>My focus: Mood tracking · User research · Prototyping in Figma</strong>
        </aside>
      </section>
    </article>
  )
}

function TuaTravelsCaseStudy({ project, onBack }: ProjectDetailProps) {
  return (
    <article className="folder-project-detail hermind-case-study tua-travels-case-study">
      <ProjectBackButton onBack={onBack} />
      <header className="hermind-case-study-brand" aria-label="Tua Travels project">
        <span aria-hidden="true">✧</span>
        <span>Tua Travels</span>
        <span aria-hidden="true">✧</span>
      </header>

      <section className="hermind-editorial-row hermind-editorial-intro" aria-labelledby="folder-content-title">
        <div className="hermind-editorial-copy">
          <span className="hermind-project-category">{project.category}</span>
          <h2 id="folder-content-title">A travel guide with a personal touch</h2>
          <p>
            Tua Travels is a digital travel guide designed to inspire people to discover destinations through personal recommendations rather than the typical tourist attractions. The idea was to create a platform that feels less like a traditional travel website and more like browsing through someone&apos;s personal travel journal.
          </p>
          <p>
            The project gave me the opportunity to explore my own visual identity as a designer, experimenting with how editorial design, playful elements and structured information could come together in a digital experience.
          </p>
          <strong className="hermind-project-tags">
            PERSONAL DESIGN PROJECT · VISUAL DESIGN · CONCEPT DEVELOPMENT · DIGITAL DESIGN
          </strong>
        </div>
        <CaseStudyImage src={tuaTravelsHome} alt="Tua Travels home page with destination tabs and travel-journal illustrations" device="laptop" />
      </section>

      <section className="hermind-editorial-row hermind-editorial-row-reverse" aria-labelledby="tua-travels-idea-title">
        <CaseStudyImage src={tuaTravelsItaly} alt="Italy tips page with Milan recommendations, food photos and handwritten notes" device="laptop" />
        <div className="hermind-editorial-copy">
          <h3 id="tua-travels-idea-title">The Idea</h3>
          <p>
            I wanted to create a travel platform for people who are looking for more personal and authentic experiences when travelling. Instead of overwhelming users with endless lists of tourist attractions, Tua Travels focuses on carefully selected recommendations that feel personal, inspiring and worth discovering.
          </p>
          <p>
            The main challenge was finding a balance between making the information easy to navigate and creating a design that felt spontaneous, playful and full of personality.
          </p>
          <p className="tua-travels-question">
            <em>How can a digital travel guide feel both easy to navigate and personal, inspiring and full of character?</em>
          </p>
        </div>
      </section>

      <section className="hermind-editorial-row" aria-labelledby="tua-travels-directions-title">
        <div className="hermind-editorial-copy">
          <h3 id="tua-travels-directions-title">Exploring Two Directions</h3>
          <p>
            I began by researching existing travel platforms and travel guides to understand how they organise and present information. Most followed similar layouts, prioritising structure and clarity but often lacking a distinctive personal feel.
          </p>
          <p>
            From there, I explored two different visual directions. One was more traditional, with a structured layout, large imagery and a familiar travel-guide aesthetic. The other was inspired by travel blogs and scrapbooking, using asymmetrical layouts, playful details and a more personal visual expression.
          </p>
          <p>
            Exploring both directions helped me understand how different design choices could influence the overall feeling of the experience.
          </p>
        </div>
        <CaseStudyImage src={tuaTravelsAustraliaTop} alt="Australia tips page with Sydney recommendations, photos and a handwritten travel note" device="laptop" />
      </section>

      <section className="hermind-editorial-row hermind-editorial-row-reverse" aria-labelledby="tua-travels-balance-title">
        <CaseStudyImage src={tuaTravelsAustraliaBottom} alt="Lower section of the Australia page with more Sydney recommendations and scrapbook details" device="laptop" />
        <div className="hermind-editorial-copy">
          <h3 id="tua-travels-balance-title">Finding the Balance</h3>
          <p>
            Feedback played an important role in shaping the final concept. The more traditional design was sometimes perceived as resembling a restaurant menu rather than a travel guide, while the more playful direction felt more personal and engaging.
          </p>
          <p>
            I decided to combine the strengths of both concepts, keeping the clarity and structure of the traditional layout while introducing the personality and visual freedom of the scrapbook-inspired direction.
          </p>
          <p>
            Elements such as stamps, note-like boxes, layered imagery and destination-specific colours became part of the visual identity, helping the guide feel like a collection of personal travel memories rather than a conventional website.
          </p>
        </div>
      </section>

      <section className="hermind-final-section" aria-labelledby="tua-travels-final-title">
        <div className="hermind-editorial-copy">
          <h3 id="tua-travels-final-title">The Final Design</h3>
          <p>
            The final concept combines a clear information hierarchy with a playful, editorial layout. Each destination has its own colour theme to create a sense of identity and make it easier to navigate between locations.
          </p>
          <p>
            Typography, photographs, illustrations and decorative elements work together to create a travel-journal-inspired experience. Asymmetrical layouts add visual interest, while carefully placed content and contrast help maintain readability.
          </p>
          <p>
            The result is a digital travel guide that feels personal and expressive while still allowing users to easily find the recommendations they are looking for.
          </p>
        </div>
        <aside className="hermind-focus-card">
          <span>DESIGN FOCUS</span>
          <strong>Visual identity · Editorial layout · Typography · Colour · Information hierarchy · Digital design</strong>
        </aside>
      </section>
    </article>
  )
}

function BoverketCaseStudy({ project, onBack }: ProjectDetailProps) {
  return (
    <article className="folder-project-detail hermind-case-study boverket-case-study">
      <ProjectBackButton onBack={onBack} />
      <header className="hermind-case-study-brand" aria-label="Boverket project">
        Boverket
      </header>

      <section className="hermind-editorial-row hermind-editorial-intro" aria-labelledby="folder-content-title">
        <div className="hermind-editorial-copy">
          <span className="hermind-project-category">{project.category}</span>
          <h2 id="folder-content-title">What is Boverket?</h2>
          <p>
            The assignment was to develop a digital and physical prototype inspired by Boverket, exploring how indoor temperature and humidity could be monitored through a connected sensor system.
          </p>
          <p>
            The concept consists of a physical sensor placed in different rooms, together with a digital dashboard where users can view information about their indoor environment. The purpose was to make environmental data easy to access and understand, while creating a simple way for users to keep track of conditions in their homes.
          </p>
          <p>
            I developed a website prototype alongside a physical prototype using Arduino, allowing me to explore how the two could work together.
          </p>
          <strong className="hermind-project-tags">
            PHYSICAL PROTOTYPE · ARDUINO · UI DESIGN · WEB DEVELOPMENT
          </strong>
        </div>
        <CaseStudyImage
          src={boverketDashboard}
          alt="HumidSense dashboard showing Stockholm weather and indoor temperature and humidity by room"
          device="laptop"
        />
      </section>

      <section className="boverket-editorial-section" aria-labelledby="boverket-physical-title">
        <div className="hermind-editorial-copy">
          <h3 id="boverket-physical-title">The Physical Prototype</h3>
          <p>
            Creating a physical product to accompany a digital interface was an exciting part of this assignment. I wanted to design a sensor that would feel natural to have in someone&apos;s home, without taking up too much space or standing out too much.
          </p>
          <p>
            I experimented with different shapes, sizes and materials to find a suitable design for both the sensor and its charging station. I created three different variations and compared their proportions and usability.
          </p>
          <p>
            The final design was inspired by the shape and size of an alarm clock, with a compact sensor that could easily be placed in different rooms. I chose a simple white and gold colour scheme to make the product feel discreet and easy to integrate into different home environments.
          </p>
        </div>
        <div className="boverket-photo-gallery" role="group" aria-label="Photos of the Boverket physical prototype">
          <figure>
            <img src={boverketClockSensor} alt="Compact gold sensor prototype beside a laptop, designed like an alarm clock" />
          </figure>
          <figure>
            <img src={boverketArduinoSensor} alt="Arduino-based sensor prototype with a green LED on a gold charging station" />
          </figure>
          <figure>
            <img src={boverketPhysicalPrototype} alt="Flower-shaped physical prototype displaying an air quality chart" />
          </figure>
        </div>
      </section>

      <section className="boverket-editorial-section" aria-labelledby="boverket-interface-title">
        <div className="hermind-editorial-copy">
          <h3 id="boverket-interface-title">Designing the Digital Interface</h3>
          <p>
            Alongside the physical prototype, I developed a website where users could access information collected by the sensors.
          </p>
          <p>
            The interface was designed to be simple and easy to navigate, with a clear overview of the different rooms and their corresponding sensor data. Each sensor is presented in its own section, allowing users to quickly understand the conditions in different parts of their home.
          </p>
          <p>
            I wanted to keep the visual design minimal, using a white background with black text and elements. I also explored Boverket&apos;s own colour palette, but found that the simpler colour scheme created a clearer and more consistent experience.
          </p>
        </div>
      </section>

      <section className="boverket-editorial-section" aria-labelledby="boverket-interactivity-title">
        <div className="hermind-editorial-copy">
          <h3 id="boverket-interactivity-title">Interactivity</h3>
          <p>
            An important part of the project was exploring how users could interact with both the physical and digital prototypes.
          </p>
          <p>
            On the website, users can rename individual sensors to match the rooms where they are placed. By clicking on the humidity chart, they can also access more information about the humidity levels. The interface additionally includes links to Boverket&apos;s website for further information.
          </p>
          <p>
            For the physical prototype, I used an Arduino-based setup with a photoresistor and an LED indicator. The LED lights up when the sensor is placed in its charging station, providing simple visual feedback to the user.
          </p>
          <p>
            These interactions were designed to make the system more intuitive and demonstrate how the physical product and digital interface could complement each other.
          </p>
        </div>
      </section>

      <section className="boverket-editorial-section" aria-labelledby="boverket-data-title">
        <div className="hermind-editorial-copy">
          <h3 id="boverket-data-title">Real-Time Data &amp; Information</h3>
          <p>
            To make the website feel more connected to its surroundings, I integrated live weather data from the OpenWeatherMap API. This allows the interface to display current weather conditions and temperature in Stockholm.
          </p>
          <p>
            The prototype also includes temperature and humidity information from the indoor sensors. While the sensor network was simulated for the purpose of the prototype, it demonstrates how information from different rooms could be presented in one central place.
          </p>
          <p>
            I also included links to Boverket&apos;s own information about indoor humidity, giving users the opportunity to learn more about the data they are viewing.
          </p>
          <img
            className="boverket-weather-live"
            src={boverketWeatherLive}
            alt="Live Stockholm weather showing 20.5°C and clear sky"
          />
        </div>
      </section>

      <section className="hermind-final-section" aria-labelledby="boverket-final-title">
        <div className="hermind-editorial-copy">
          <h3 id="boverket-final-title">The Final Prototype</h3>
          <p>
            The final concept brings together a physical sensor system and a digital dashboard to make indoor climate information more accessible.
          </p>
          <p>
            By combining the Arduino-based physical prototype with the website, I explored how everyday technology could help people become more aware of the conditions in their homes. The project allowed me to work across both physical and digital design, considering everything from the size and appearance of a product to navigation, interaction and information presentation.
          </p>
        </div>
        <aside className="hermind-focus-card">
          <span>DESIGN FOCUS</span>
          <strong>PHYSICAL PROTOTYPING · UI DESIGN · INTERACTION DESIGN · ARDUINO · API INTEGRATION</strong>
        </aside>
      </section>
    </article>
  )
}

function HackatonCaseStudy({ project, onBack }: ProjectDetailProps) {
  return (
    <article className="folder-project-detail hermind-case-study hackaton-case-study">
      <ProjectBackButton onBack={onBack} />
      <header className="hermind-case-study-brand" aria-label="Hackaton project">
        <span aria-hidden="true">✳</span>
        <span>Hackaton</span>
        <span aria-hidden="true">✳</span>
      </header>

      <section className="hermind-editorial-row hermind-editorial-intro" aria-labelledby="folder-content-title">
        <div className="hermind-editorial-copy">
          <span className="hermind-project-category">{project.category}</span>
          <h2 id="folder-content-title">The Concept</h2>
          <p>
            As part of a hackathon, our team developed a prototype called <strong>Summarize Meeting</strong>, designed to make meetings more accessible and help users stay focused on the conversation rather than taking notes.
          </p>
          <p>
            The idea was to create a tool that automatically detects speech, transcribes the audio and generates a summary of the meeting. This allows users to concentrate on interacting with others without worrying about missing important information or having to write everything down.
          </p>
          <p>
            Our team won the hackathon with this concept, which focused on using AI to simplify everyday tasks and improve the meeting experience.
          </p>
          <strong className="hermind-project-tags">
            HACKATHON WINNER · AI · SWIFTUI · PROTOTYPING · ACCESSIBILITY
          </strong>
        </div>
        <CaseStudyImage
          src={hackatonMeeting}
          alt="Summarize Meeting prototype showing a live meeting, participant tiles and transcription controls"
          device="laptop"
        />
      </section>

      <section className="hermind-editorial-row hermind-editorial-row-reverse" aria-labelledby="hackaton-idea-title">
        <CaseStudyImage
          src={hackatonTranscription}
          alt="Summarize Meeting prototype with a live transcription and meeting chat"
          device="laptop"
        />
        <div className="hermind-editorial-copy">
          <h3 id="hackaton-idea-title">The Idea</h3>
          <p>
            Taking notes during meetings can make it difficult to stay fully engaged in the conversation. Important details can also be missed due to distractions, technical issues or poor internet connection.
          </p>
          <p>
            We wanted to address this by creating a solution that automatically captures and summarises the discussion. By letting the system handle the note-taking, users can focus on participating in the meeting while still having access to the important information afterwards.
          </p>
        </div>
      </section>

      <section className="hermind-editorial-row" aria-labelledby="hackaton-ai-title">
        <div className="hermind-editorial-copy">
          <h3 id="hackaton-ai-title">AI Capabilities</h3>
          <p>
            The prototype uses several AI capabilities to process meeting audio and turn it into useful information.
          </p>
          <ul className="hackaton-capability-list">
            <li><strong>Detect:</strong> Identifies human speech in the audio.</li>
            <li><strong>Discover:</strong> Analyses the audio and identifies patterns and relevant information.</li>
            <li><strong>Generate:</strong> Converts the audio into written text and creates a meeting summary.</li>
            <li><strong>Act:</strong> Generates a PDF containing the transcription and summary, which the user can download.</li>
          </ul>
        </div>
        <CaseStudyImage
          src={hackatonExport}
          alt="Summarize Meeting transcription with the option to download it as a PDF"
          device="laptop"
        />
      </section>

      <section className="hermind-editorial-row hermind-editorial-row-reverse" aria-labelledby="hackaton-swiftui-title">
        <CaseStudyImage
          src={hackatonSummary}
          alt="Summarize Meeting PDF export dialog for saving the transcription"
          device="laptop"
        />
        <div className="hermind-editorial-copy">
          <h3 id="hackaton-swiftui-title">Prototyping in SwiftUI</h3>
          <p>
            We used SwiftUI to develop our prototype and bring the concept to life. The main focus was to demonstrate how audio could be processed and transformed into a structured meeting summary.
          </p>
          <p>
            The prototype was designed around a simple user flow, taking the user from audio input to a generated text summary and finally a downloadable PDF.
          </p>
          <p>
            Working with SwiftUI allowed us to explore how AI functionality could be integrated into a digital product and how the different steps could work together to create a useful experience.
          </p>
        </div>
      </section>

      <section className="hermind-final-section hackaton-final-section" aria-labelledby="hackaton-audio-title">
        <div className="hermind-editorial-copy">
          <h3 id="hackaton-audio-title">From Audio to Summary</h3>
          <p>
            The system relies on audio input from a meeting to generate its output. Once the audio is detected, the system processes the speech, creates a transcription and generates a summary of the discussion.
          </p>
          <p>
            The final result is made available as a PDF, allowing users to download and revisit the meeting notes whenever they need them.
          </p>
          <p>
            Our goal was to create a solution that makes meetings easier to follow, reduces the need for manual note-taking and helps users focus on what matters most: the conversation.
          </p>
        </div>
        <aside className="hermind-focus-card">
          <span>PROJECT OUTCOME</span>
          <strong>Hackathon-winning concept · SwiftUI prototype · AI-supported meeting summaries</strong>
        </aside>
      </section>

      <section className="hackaton-supporting-media" aria-label="Prototype video and storyboard">
        <div>
          <h3>Video prototype</h3>
          <video controls preload="metadata" aria-label="Video walkthrough of the Summarize Meeting prototype">
            <source src={hackatonPrototypeVideo} type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <a
            className="hackaton-storyboard-link"
            href={hackatonStoryboard}
            download="summarize-meeting-storyboard.pdf"
          >
            View the project storyboard <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </article>
  )
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  if (project.id === 'gentler-commute') {
    return <HERmindCaseStudy project={project} onBack={onBack} />
  }

  if (project.id === 'small-rituals') {
    return <TuaTravelsCaseStudy project={project} onBack={onBack} />
  }

  if (project.id === 'boverket') {
    return <BoverketCaseStudy project={project} onBack={onBack} />
  }

  if (project.id === 'hackaton') {
    return <HackatonCaseStudy project={project} onBack={onBack} />
  }

  return (
    <article className="folder-project-detail">
      <ProjectBackButton onBack={onBack} />
      <div className="folder-project-detail-heading">
        <span className="folder-detail-kicker">{project.category}</span>
        <h2 id="folder-content-title" className="folder-page-title">
          {project.title}<span>.</span>
        </h2>
        <p className="folder-project-detail-summary">{project.description}</p>
      </div>
      <div className="folder-project-image-grid" role="group" aria-label={`${project.title} project image placeholders`}>
        {[1, 2, 3].map((imageNumber) => (
          <div className="folder-project-image" key={imageNumber}>
            <span>ADD IMAGE 0{imageNumber}</span>
          </div>
        ))}
      </div>
    </article>
  )
}
