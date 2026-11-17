import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

function FloatingObjects() {
  const group = useRef()

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12
      group.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.08
    }
  })

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-1.5, 1, 0]}>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color="#c5d5c8"
            roughness={0.25}
            metalness={0.35}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.7} floatIntensity={1.3}>
        <mesh position={[1.5, -0.6, 0.4]}>
          <torusGeometry args={[0.55, 0.12, 24, 80]} />
          <meshStandardMaterial
            color="#8ca895"
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.5}>
        <mesh position={[1.4, 1.4, -0.8]}>
          <octahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial
            color="#d9dfd8"
            roughness={0.2}
            metalness={0.65}
          />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-1.7, -1.1, 0.5]}>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial
            color="#8da994"
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
      </Float>

      <Sparkles
        count={45}
        scale={5}
        size={2}
        speed={0.25}
        opacity={0.55}
        color="#829b88"
      />
    </group>
  )
}

function AboutScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <pointLight position={[-3, -2, 2]} intensity={1} color="#b8d2be" />
      <FloatingObjects />
    </Canvas>
  )
}

const skills = [
  { name: 'HTML5', level: 'Structure' },
  { name: 'CSS3', level: 'Styling' },
  { name: 'JavaScript', level: 'Logic' },
  { name: 'React.js', level: 'Frontend' },
  { name: 'Next.js', level: 'Framework' },
  { name: 'Python', level: 'Backend' },
  { name: 'Django', level: 'Backend' },
  { name: 'PostgreSQL', level: 'Database' },
]

const values = [
  {
    number: '01',
    title: 'Curiosity',
    description: 'Always exploring new ideas, tools and technologies.',
    symbol: '✳',
  },
  {
    number: '02',
    title: 'Consistency',
    description: 'Learning step by step and practising regularly.',
    symbol: '↗',
  },
  {
    number: '03',
    title: 'Growth',
    description: 'Improving through projects, practice and feedback.',
    symbol: '◎',
  },
]

function About() {
  const pageRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-hero-copy > *', {
        y: 45,
        opacity: 0,
        duration: 0.9,
        stagger: 0.13,
        ease: 'power3.out',
      })

      gsap.from('.about-portrait', {
        y: 55,
        opacity: 0,
        scale: 0.96,
        duration: 1.2,
        delay: 0.25,
        ease: 'power3.out',
      })

      gsap.utils.toArray('.about-reveal').forEach((element) => {
        gsap.from(element, {
          y: 55,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            once: true,
          },
        })
      })

      gsap.utils.toArray('.about-value-item').forEach((element, index) => {
        gsap.from(element, {
          y: 35,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-values-grid',
            start: 'top 82%',
            once: true,
          },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main className="about-page-new" ref={pageRef}>
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-glow"></div>

        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <p className="about-kicker">
              <span></span>
              GET TO KNOW ME
            </p>

            <h1>
              A little about
              <span>who I am.</span>
            </h1>

            <p className="about-hero-intro">
              Hello! I'm <strong>Muhammed Sahal</strong>, an aspiring
              Full Stack Developer from Kerala, India.
            </p>

            <p className="about-hero-description">
              I enjoy turning ideas into digital experiences, exploring
              how technology works, and building applications that are
              useful, thoughtful and easy to use.
            </p>

            <div className="about-hero-meta">
              <span>DEVELOPER IN PROGRESS</span>
              <span className="about-meta-line"></span>
              <span>KERALA, INDIA</span>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-3d-scene">
              <AboutScene />
            </div>

            <div className="about-portrait">
              <img
                src="/sahal.png"
                alt="Muhammed Sahal"
                className="about-profile-image"
              />
            </div>

            <div className="about-orbit-label about-orbit-top">
              <span></span>
              ALWAYS LEARNING
            </div>

            <div className="about-orbit-label about-orbit-bottom">
              CREATIVE MINDSET
              <span>✳</span>
            </div>

            <div className="about-visual-number">01 / ABOUT</div>
          </div>
        </div>

        <div className="about-scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <div></div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-introduction about-section">
        <div className="about-section-index about-reveal">
          <span>01</span>
          <div></div>
          THE INTRODUCTION
        </div>

        <div className="about-introduction-content about-reveal">
          <p className="about-small-heading">A DEVELOPER'S JOURNEY</p>

          <h2>
            Technology caught
            <span>my curiosity.</span>
          </h2>

          <div className="about-introduction-text">
            <p>
              I'm on a journey to turn my interest in technology into
              practical skills. I enjoy learning how websites work,
              building user interfaces, and understanding how the
              frontend and backend come together to create useful
              digital experiences.
            </p>

            <p>
              For me, development is a continuous process of learning,
              experimenting, solving problems, and improving one step
              at a time. Every project gives me a chance to learn
              something new and become a better developer.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="about-skills-section about-section">
        <div className="about-skills-heading about-reveal">
          <div>
            <p className="about-small-heading">MY TOOLKIT</p>
            <h2>
              Things I work
              <span>with.</span>
            </h2>
          </div>

          <p>
            Technologies I'm learning and using to turn ideas into
            working digital experiences.
          </p>
        </div>

        <div className="about-skills-layout">
          <div className="about-skills-orbit">
            <div className="about-orbit-ring orbit-ring-one"></div>
            <div className="about-orbit-ring orbit-ring-two"></div>
            <div className="about-orbit-core">
              <span>DEV</span>
              <small>TOOLKIT</small>
            </div>

            <span className="orbit-tech orbit-tech-one">HTML</span>
            <span className="orbit-tech orbit-tech-two">CSS</span>
            <span className="orbit-tech orbit-tech-three">JS</span>
            <span className="orbit-tech orbit-tech-four">REACT</span>
            <span className="orbit-tech orbit-tech-five">NEXT</span>
            <span className="orbit-tech orbit-tech-six">PY</span>
          </div>

          <div className="about-skills-list">
            {skills.map((skill, index) => (
              <div className="about-skill-row" key={skill.name}>
                <span className="about-skill-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{skill.name}</h3>
                <span className="about-skill-category">{skill.level}</span>
                <span className="about-skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values-section about-section">
        <div className="about-values-heading about-reveal">
          <p className="about-small-heading">WHAT KEEPS ME MOVING</p>
          <h2>
            My way of
            <span>thinking.</span>
          </h2>
        </div>

        <div className="about-values-grid">
          {values.map((value) => (
            <article className="about-value-item" key={value.number}>
              <div className="about-value-top">
                <span>{value.number}</span>
                <span className="about-value-symbol">{value.symbol}</span>
              </div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>

              <div className="about-value-bottom">
                <span>MY MINDSET</span>
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GOAL */}
      <section className="about-goal-section">
        <div className="about-goal-decoration">
          <AboutScene />
        </div>

        <div className="about-goal-content about-reveal">
          <p className="about-small-heading">LOOKING AHEAD</p>

          <h2>
            Still learning.
            <span>Still building.</span>
            Still becoming.
          </h2>

          <p>
            My goal is to become a skilled Full Stack Developer and
            build meaningful, reliable web applications that solve
            real-world problems.
          </p>

          <a href="/projects" className="about-project-link">
            DISCOVER MY PROJECTS
            <span>↗</span>
          </a>
        </div>

        <div className="about-goal-footer">
          <span>MUHAMMED SAHAL</span>
          <span>BUILT THROUGH CURIOSITY & CONSISTENCY</span>
        </div>
      </section>
    </main>
  )
}

export default About