
import { useEffect, useState } from 'react'
import './Journey.css'

const journeySteps = [
  {
    number: '01',
    period: 'THE BEGINNING',
    title: 'My Education',
    subtitle: 'Where it all started',
    description:
      'I completed my Plus Two education, building the foundation for the next chapter of my life. Like many others, I had plans and dreams for the future.',
    tag: 'Plus Two',
    symbol: '01',
  },
  {
    number: '02',
    period: 'AN UNEXPECTED TURN',
    title: 'A Pause in My Journey',
    subtitle: 'A chapter I never expected',
    description:
      'Health challenges led me to step away from my studies. It was an unexpected pause in my educational journey, but it did not take away my desire to learn and build a future.',
    tag: 'A New Perspective',
    symbol: '02',
  },
  {
    number: '03',
    period: 'A NEW BEGINNING',
    title: 'Starting Again',
    subtitle: 'Finding a new direction',
    description:
      'I decided to continue learning through online opportunities. Step by step, I started exploring new skills and discovering a direction that excited me.',
    tag: 'Online Learning',
    symbol: '03',
  },
  {
    number: '04',
    period: 'DISCOVERING TECHNOLOGY',
    title: 'Into Web Development',
    subtitle: 'Turning curiosity into skills',
    description:
      'I began learning web development, exploring HTML, CSS, JavaScript, React and other technologies. Gradually, coding became more than just something I was learning.',
    tag: 'Web Development',
    symbol: '04',
  },
  {
    number: '05',
    period: 'LEARNING BY BUILDING',
    title: 'Creating Real Projects',
    subtitle: 'Ideas becoming applications',
    description:
      'I started putting my knowledge into practice through projects like Velora, CRM interfaces and Next.js applications. Each project gives me an opportunity to learn, experiment and improve.',
    tag: 'Projects & Practice',
    symbol: '05',
  },
  {
    number: '06',
    period: 'THE ROAD AHEAD',
    title: 'The Future I’m Building',
    subtitle: 'A destination still waiting',
    description:
      'My goal is to become a skilled Full Stack Developer, strengthen my technical foundation and build meaningful applications. I am continuing to learn, create and grow with every step.',
    tag: 'Full Stack Development',
    symbol: '06',
  },
]

function Journey() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const elements = document.querySelectorAll(
      '.journey-reveal'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  const scrollToJourney = () => {
    document
      .getElementById('journey-roadmap')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="journey-page">

      {/* HERO LANDSCAPE */}

      <section className="journey-hero">

        <div className="journey-landscape">

          <div className="journey-sky-glow" />

          <div className="journey-sun" />

          <div className="journey-mountain journey-mountain-back" />

          <div className="journey-mountain journey-mountain-middle" />

          <div className="journey-mountain journey-mountain-front" />

          <div className="journey-hill journey-hill-back" />

          <div className="journey-hill journey-hill-front" />

          <div className="journey-road">

            <svg
              viewBox="0 0 1440 650"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="journey-road-shadow"
                d="M -80 570 C 250 580, 220 390, 480 400 S 730 550, 880 390 S 1030 160, 1240 230 S 1390 100, 1520 70"
              />

              <path
                className="journey-road-line"
                d="M -80 570 C 250 580, 220 390, 480 400 S 730 550, 880 390 S 1030 160, 1240 230 S 1390 100, 1520 70"
              />
            </svg>

          </div>

          <div className="journey-floating-particles">
            {Array.from({ length: 18 }).map((_, index) => (
              <span
                key={index}
                style={{
                  '--particle-index': index,
                }}
              />
            ))}
          </div>

          <div className="journey-landscape-overlay" />

        </div>

        <div className="journey-hero-content">

          <p className="journey-eyebrow">
            A STORY OF LEARNING & GROWTH
          </p>

          <h1>
            Every path has
            <br />
            <span> a story to tell.</span>
          </h1>

          <p className="journey-hero-description">
            My journey hasn't been a straight road.
            It has been a story of unexpected turns,
            new beginnings and the determination to
            keep moving forward.
          </p>

          <button
            className="journey-explore-button"
            onClick={scrollToJourney}
          >
            Explore My Journey
            <span>↓</span>
          </button>

        </div>

        <div className="journey-hero-bottom">
          <span>MY STORY</span>
          <span>01 — 06</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="journey-introduction journey-reveal">

        <div className="journey-intro-label">
          <span />
          A LITTLE ABOUT MY PATH
        </div>

        <h2>
          Not every journey follows
          <br />
          <span>a straight line.</span>
        </h2>

        <p>
          There were moments when life took me in a
          different direction. My education had to
          pause because of health challenges, but
          my desire to learn never disappeared.
          I chose to find a new direction through
          technology and continue building my future
          one step at a time.
        </p>

        <div className="journey-intro-signature">
          <span>KEEP MOVING FORWARD</span>
          <span>✳</span>
        </div>

      </section>


      {/* INTERACTIVE ROADMAP */}

      <section
        className="journey-roadmap"
        id="journey-roadmap"
      >

        <div className="journey-roadmap-heading journey-reveal">

          <p className="journey-eyebrow">
            THE ROAD SO FAR
          </p>

          <h2>
            Every step made
            <br />
            <span>me who I am.</span>
          </h2>

          <p>
            Explore the milestones that shaped my
            learning journey and the direction
            I am moving towards.
          </p>

        </div>


        <div className="journey-timeline">

          <div className="journey-timeline-path">
            <svg
              viewBox="0 0 1000 1600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="journey-path-base"
                d="M 500 20 C 500 130 180 130 180 260 S 820 400 820 530 S 180 670 180 800 S 820 940 820 1070 S 180 1210 180 1340 S 500 1450 500 1580"
              />
              <path
                className="journey-path-progress"
                d="M 500 20 C 500 130 180 130 180 260 S 820 400 820 530 S 180 670 180 800 S 820 940 820 1070 S 180 1210 180 1340 S 500 1450 500 1580"
              />
            </svg>
          </div>


          {journeySteps.map((step, index) => (
            <article
              className={`journey-milestone journey-milestone-${index + 1} journey-reveal ${
                activeStep === index ? 'active' : ''
              }`}
              key={step.number}
            >

              <button
                className="journey-milestone-node"
                onClick={() => setActiveStep(index)}
                aria-label={`Explore ${step.title}`}
                aria-expanded={activeStep === index}
              >
                <span>{step.number}</span>
              </button>


              <div className="journey-milestone-card">

                <div className="journey-card-top">
                  <span className="journey-card-period">
                    {step.period}
                  </span>

                  <span className="journey-card-symbol">
                    {step.symbol}
                  </span>
                </div>

                <h3>{step.title}</h3>

                <p className="journey-card-subtitle">
                  {step.subtitle}
                </p>

                <div className="journey-card-divider" />

                <p className="journey-card-description">
                  {step.description}
                </p>

                <span className="journey-card-tag">
                  {step.tag}
                </span>

              </div>

            </article>
          ))}

        </div>

        <p className="journey-timeline-hint">
          SELECT A MILESTONE TO EXPLORE MY STORY
        </p>

      </section>


      {/* PERSONAL VALUES */}

      <section className="journey-mindset">

        <div className="journey-mindset-heading journey-reveal">

          <p className="journey-eyebrow">
            WHAT I CARRY FORWARD
          </p>

          <h2>
            The mindset behind
            <br />
            <span>every step.</span>
          </h2>

        </div>


        <div className="journey-mindset-grid">

          <article className="journey-mindset-card journey-reveal">
            <span className="journey-mindset-number">01</span>
            <div className="journey-mindset-icon">✳</div>
            <h3>Curiosity</h3>
            <p>
              Always exploring new ideas, technologies
              and ways to understand how things work.
            </p>
          </article>

          <article className="journey-mindset-card journey-reveal">
            <span className="journey-mindset-number">02</span>
            <div className="journey-mindset-icon">↗</div>
            <h3>Consistency</h3>
            <p>
              Making progress through practice,
              patience and small steps every day.
            </p>
          </article>

          <article className="journey-mindset-card journey-reveal">
            <span className="journey-mindset-number">03</span>
            <div className="journey-mindset-icon">◇</div>
            <h3>Growth</h3>
            <p>
              Learning from challenges, improving
              my skills and becoming better with
              every experience.
            </p>
          </article>

        </div>

      </section>


      {/* FINAL DESTINATION */}

      <section className="journey-destination">

        <div className="journey-destination-background">
          <div className="journey-destination-glow" />
          <div className="journey-destination-hill" />
          <div className="journey-destination-sun" />
        </div>

        <div className="journey-destination-content journey-reveal">

          <p className="journey-eyebrow">
            THE ROAD AHEAD
          </p>

          <h2>
            The Future
            <br />
            <span>I’m Building.</span>
          </h2>

          <p>
            My journey is still unfolding. I am
            focused on becoming a skilled Full Stack
            Developer, building meaningful applications
            and turning everything I have learned into
            something valuable.
          </p>

          <a
            href="/projects"
            className="journey-destination-button"
          >
            Explore My Projects
            <span>↗</span>
          </a>

          <div className="journey-destination-caption">
            THE JOURNEY CONTINUES
          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="journey-footer">
        <p>EVERY STEP COUNTS.</p>
        <span>BUILT WITH PURPOSE · MOVING FORWARD</span>
      </footer>

    </main>
  )
}

export default Journey
