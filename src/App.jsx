
import { useEffect, useRef } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from 'react-router-dom'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import './App.css'

import ParticleBackground from './components/ParticleBackground'

import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Journey from './pages/Journey'
import Contact from './pages/Contact'

gsap.registerPlugin(ScrollTrigger)

const sections = [
  {
    id: 'home',
    number: '01',
    title: 'Home',
    description: 'Welcome to my portfolio',
    image: '/home.jpg',
    path: '/home',
  },
  {
    id: 'about',
    number: '02',
    title: 'About Me',
    description: 'A little about myself',
    image: '/about.jpg',
    path: '/about',
  },
  {
    id: 'skills',
    number: '03',
    title: 'Skills',
    description: 'Technologies I work with',
    image: '/skills.jpg',
    path: '/skills',
  },
  {
    id: 'projects',
    number: '04',
    title: 'Projects',
    description: 'Things I have built',
    image: '/projects.jpg',
    path: '/projects',
  },
  {
    id: 'journey',
    number: '05',
    title: 'Learning Journey',
    description: 'My path as a developer',
    image: '/journey.jpg',
    path: '/journey',
  },
  {
    id: 'contact',
    number: '06',
    title: 'Contact',
    description: "Let's connect",
    image: '/contact.jpg',
    path: '/contact',
  },
]

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

function PortfolioHome() {
  const navigate = useNavigate()
  const rootRef = useRef(null)

  // Original GSAP hero animations
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const context = gsap.context(() => {
      const media = gsap.matchMedia()

      media.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          const q = gsap.utils.selector(root)

          const navbar = q('.navbar')
          const heroLabel = q('.hero-label')
          const heroTitle = q('.hero-title')
          const heroRole = q('.hero-role')
          const heroDescription = q('.hero-description')
          const heroActions = q('.hero-actions')
          const heroVisual = q('.hero-visual')
          const heroNote = q('.hero-side-note')
          const image = q('.hero-image')
          const rings = q('.visual-orbit')

          const intro = gsap.timeline({
            defaults: { ease: 'power3.out' },
          })

          if (navbar.length) {
            intro.from(navbar, {
              opacity: 0,
              y: -25,
              duration: 0.8,
            })
          }

          if (heroLabel.length) {
            intro.from(
              heroLabel,
              {
                opacity: 0,
                x: -25,
                duration: 0.7,
              },
              '-=0.35'
            )
          }

          if (heroTitle.length) {
            intro.from(
              heroTitle,
              {
                opacity: 0,
                y: 55,
                duration: 1,
              },
              '-=0.3'
            )
          }

          if (heroRole.length) {
            intro.from(
              heroRole,
              {
                opacity: 0,
                y: 20,
                duration: 0.65,
              },
              '-=0.5'
            )
          }

          if (heroDescription.length) {
            intro.from(
              heroDescription,
              {
                opacity: 0,
                y: 20,
                duration: 0.65,
              },
              '-=0.4'
            )
          }

          if (heroActions.length) {
            intro.from(
              heroActions,
              {
                opacity: 0,
                y: 20,
                duration: 0.65,
              },
              '-=0.35'
            )
          }

          if (heroVisual.length) {
            intro.from(
              heroVisual,
              {
                opacity: 0,
                x: 35,
                duration: 1,
              },
              '-=0.8'
            )
          }

          if (heroNote.length) {
            intro.from(
              heroNote,
              {
                opacity: 0,
                x: 15,
                duration: 0.6,
              },
              '-=0.5'
            )
          }

          // Gentle movement for the original profile photo
          if (image.length) {
            gsap.to(image, {
              y: -9,
              duration: 4,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            })
          }

          // Decorative glass rings
          if (rings.length) {
            gsap.to(rings, {
              rotation: 360,
              duration: 28,
              repeat: -1,
              ease: 'none',
              transformOrigin: 'center center',
            })
          }

          return () => {
            intro.kill()
            gsap.killTweensOf([...image, ...rings])
          }
        }
      )

      return () => media.revert()
    }, root)

    return () => context.revert()
  }, [])

  // Infinite card movement - 65 seconds
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const track = root.querySelector('.sections-track')
    const wrap = root.querySelector('.sections-track-wrap')

    if (!track || !wrap) return

    let animation
    let resizeObserver

    const pauseAnimation = () => animation?.pause()
    const resumeAnimation = () => animation?.resume()

    const createAnimation = () => {
      if (animation) animation.kill()

      const originalCards = Array.from(track.children).slice(
        0,
        sections.length
      )

      if (originalCards.length !== sections.length) return

      const firstCard = originalCards[0]
      const cardStyle = getComputedStyle(firstCard)
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0
      const cardWidth = firstCard.getBoundingClientRect().width
      const distance = originalCards.reduce(
        (total, card) => total + card.getBoundingClientRect().width,
        0
      ) + gap * originalCards.length

      if (!distance || !cardWidth) return

      gsap.set(track, { x: 0 })

      animation = gsap.to(track, {
        x: -distance,
        duration: 65,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: (value) => {
            const current = parseFloat(value)
            return `${-((Math.abs(current) % distance))}px`
          },
        },
      })

      if (wrap.matches(':hover')) {
        animation.pause()
      }
    }

    createAnimation()

    wrap.addEventListener('mouseenter', pauseAnimation)
    wrap.addEventListener('mouseleave', resumeAnimation)

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        createAnimation()
      })

      resizeObserver.observe(wrap)
    }

    return () => {
      animation?.kill()
      resizeObserver?.disconnect()
      wrap.removeEventListener('mouseenter', pauseAnimation)
      wrap.removeEventListener('mouseleave', resumeAnimation)
    }
  }, [])

  return (
    <main className="portfolio" ref={rootRef}>
      <ParticleBackground />

      {/* Navigation */}
      <header className="navbar">
        <Link className="brand" to="/">
          MS<span>.</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <Link to="/" className="active" aria-current="page">
            Home
          </Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/journey">Journey</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <a
          className="contact-btn"
          href="mailto:muhammedsahal.dev@gmail.com"
        >
          Let's talk <span>↗</span>
        </a>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">
            <span className="label-line"></span>
            WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="hero-title">
            Hello, I'm
            <span>Muhammed</span>
            <span>Sahal</span>
          </h1>

          <h2 className="hero-role">
            Full Stack Developer
          </h2>

          <p className="hero-description">
            I am learning to build modern, creative and
            user-friendly web experiences. Explore my skills,
            projects and journey.
          </p>

          <div className="hero-actions">
            <a className="hero-button" href="#sections">
              Explore My World <span>↓</span>
            </a>
          </div>

          <div className="hero-bottom-note">
            <span className="note-line"></span>
            DESIGNED WITH CURIOSITY · BUILT WITH PASSION
          </div>
        </div>

        {/* Original profile photo - no frame */}
        <div className="hero-visual">
          <div className="visual-green-panel"></div>
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="visual-orbit orbit-three"></div>

          <img
            className="hero-image"
            src="/profile.png"
            alt="Muhammed Sahal"
          />

          <div className="hero-side-note">
            CREATIVE DEVELOPER <span>•</span> KERALA <span>•</span> 2026
          </div>

          <div className="image-caption">
            <span className="status-dot"></span>
            Learning · Building · Growing
          </div>
        </div>
      </section>

      {/* Portfolio cards */}
      <section className="sections-page" id="sections">
        <div className="sections-track-wrap">
          <div className="sections-track">
            {[...sections, ...sections].map((section, index) => (
              <button
                key={`${section.id}-${index}`}
                type="button"
                className="section-card"
                style={{
                  backgroundImage: `url("${section.image}")`,
                }}
                onClick={() => navigate(section.path)}
                aria-label={`Open ${section.title}`}
              >
                <span className="card-number">
                  {section.number} / 06
                </span>

                <div className="section-card-info">
                  <div>
                    <h3>{section.title}</h3>
                    <p>{section.description}</p>
                  </div>
                  <span className="card-arrow">↗</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div>
            <Link className="footer-brand" to="/">
              MS<span>.</span>
            </Link>
            <p>Learning. Building. Growing.</p>
          </div>

          <div className="footer-links">
            <a href="mailto:muhammedsahal.dev@gmail.com">
              Email ↗
            </a>
            <a
              href="https://github.com/muhammedsahal3839"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/muhammed-sahal-c-746a99447/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>DESIGNED WITH CURIOSITY · BUILT BY SAHAL</p>
          <p>© 2026 MUHAMMED SAHAL. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
