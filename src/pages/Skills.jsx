
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { Float, Html, OrbitControls, Sparkles } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaPython,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaTools,
  FaCloud,
  FaServer,
} from 'react-icons/fa'

import './Skills.css'

gsap.registerPlugin(ScrollTrigger)

const skillGroups = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building clean, responsive and interactive user experiences.',
    icon: <FaCode />,
    skills: [
      { name: 'HTML', icon: <FaHtml5 />, color: '#e44d26' },
      { name: 'CSS', icon: <FaCss3Alt />, color: '#1572b6' },
      { name: 'JavaScript', icon: <FaJs />, color: '#d6b600' },
      { name: 'React', icon: <FaReact />, color: '#61dafb' },
      { name: 'Bootstrap', icon: <FaBootstrap />, color: '#7952b3' },
    ],
  },
  {
    number: '02',
    title: 'Backend Development',
    description: 'Working with server-side logic and application functionality.',
    icon: <FaServer />,
    skills: [
      { name: 'Python', icon: <FaPython />, color: '#3776ab' },
      { name: 'Django', icon: <FaDatabase />, color: '#0c8060' },
    ],
  },
  {
    number: '03',
    title: 'Database',
    description: 'Understanding how application data is stored and managed.',
    icon: <FaDatabase />,
    skills: [
      { name: 'PostgreSQL', icon: <FaDatabase />, color: '#336791' },
      { name: 'SQL', icon: <FaDatabase />, color: '#e58b36' },
    ],
  },
  {
    number: '04',
    title: 'Tools & Workflow',
    description: 'Using modern tools to build, manage and deploy projects.',
    icon: <FaTools />,
    skills: [
      { name: 'Git', icon: <FaGitAlt />, color: '#f05032' },
      { name: 'GitHub', icon: <FaGithub />, color: '#202020' },
      { name: 'Vercel', icon: <FaCloud />, color: '#202020' },
    ],
  },
]

const approachItems = [
  {
    number: '01',
    title: 'Practice',
    description: 'Strengthening fundamentals through consistent coding practice.',
  },
  {
    number: '02',
    title: 'Problem Solving',
    description: 'Breaking complex tasks into smaller, manageable steps.',
  },
  {
    number: '03',
    title: 'Project Building',
    description: 'Turning concepts into practical and useful applications.',
  },
  {
    number: '04',
    title: 'Continuous Learning',
    description: 'Exploring new tools and improving with every experience.',
  },
]

function SkillOrbit() {
  const orbitItems = [
    { label: 'React', icon: <FaReact />, color: '#61dafb', position: [1.5, 0.8, 0] },
    { label: 'JavaScript', icon: <FaJs />, color: '#e5c900', position: [-1.5, 0.6, 0.2] },
    { label: 'Python', icon: <FaPython />, color: '#3776ab', position: [0.9, -1, 0.5] },
    { label: 'HTML', icon: <FaHtml5 />, color: '#e44d26', position: [-1, -1, 0] },
    { label: 'GitHub', icon: <FaGithub />, color: '#263b30', position: [0, 1.5, -0.3] },
  ]

  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[0.85, 2]} />
          <meshStandardMaterial
            color="#8eae91"
            roughness={0.25}
            metalness={0.15}
            wireframe
          />
        </mesh>
      </Float>

      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#dce8d9"
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {orbitItems.map((item) => (
        <Float
          key={item.label}
          speed={1.5}
          rotationIntensity={0.2}
          floatIntensity={0.45}
        >
          <group position={item.position}>
            <Html center distanceFactor={8} transform>
              <div
                className="skills-orbit-icon"
                style={{ '--orbit-color': item.color }}
                title={item.label}
              >
                {item.icon}
                <span>{item.label}</span>
              </div>
            </Html>
          </group>
        </Float>
      ))}
    </group>
  )
}

function Skills() {
  const pageRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills-hero-copy > *', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      })

      gsap.from('.skills-hero-visual', {
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out',
      })

      gsap.from('.skill-card', {
        y: 55,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 82%',
        },
      })

      gsap.from('.approach-item', {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-approach-grid',
          start: 'top 85%',
        },
      })

      gsap.from('.skills-closing', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        scrollTrigger: {
          trigger: '.skills-closing',
          start: 'top 85%',
        },
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main className="skills-page" ref={pageRef}>
      <section className="skills-hero">
        <div className="skills-hero-copy">
          <span className="skills-eyebrow">
            <span className="skills-eyebrow-dot" />
            MY TECHNOLOGY UNIVERSE
          </span>

          <h1>
            Beyond
            <br />
            <span>the Code.</span>
          </h1>

          <p>
            Every technology is another tool to turn ideas into meaningful
            digital experiences. Here is what I work with and continue to
            explore.
          </p>

          <a href="#technology" className="skills-explore-link">
            Explore my skills <span>↘</span>
          </a>

          <div className="skills-hero-meta">
            <span>13 TECHNOLOGIES</span>
            <span>04 CATEGORIES</span>
          </div>
        </div>

        <div className="skills-hero-visual">
          <div className="skills-orbit-label">
            <span>01 / 04</span>
            <span>THE DEVELOPER SPACE</span>
          </div>

          <div className="skills-canvas">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
              <ambientLight intensity={1.8} />
              <directionalLight position={[3, 4, 5]} intensity={2} />
              <pointLight position={[-3, -2, 2]} intensity={1.5} color="#a5cba9" />

              <SkillOrbit />

              <Sparkles
                count={55}
                scale={5}
                size={2}
                speed={0.25}
                opacity={0.5}
                color="#78977b"
              />

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>
          </div>

          <div className="skills-visual-caption">
            <span>DESIGNED TO LEARN</span>
            <span>BUILT TO CREATE</span>
          </div>
        </div>
      </section>

      <section className="skills-technology" id="technology">
        <div className="skills-section-heading">
          <div>
            <span className="skills-section-label">02 / THE TOOLKIT</span>
            <h2>
              My technology
              <br />
              <span>stack.</span>
            </h2>
          </div>

          <p>
            A growing collection of technologies that help me design,
            develop and bring web applications to life.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span className="skill-card-number">{group.number}</span>
                <span className="skill-card-icon">{group.icon}</span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-card-description">{group.description}</p>

              <div className="skill-card-divider" />

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <div className="skill-tag" key={skill.name}>
                    <span style={{ color: skill.color }}>{skill.icon}</span>
                    {skill.name}
                  </div>
                ))}
              </div>

              <div className="skill-card-bottom">
                <span>TECHNOLOGY</span>
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-approach">
        <div className="skills-approach-heading">
          <span className="skills-section-label">03 / HOW I GROW</span>
          <h2>
            Skills grow through
            <br />
            <span>practice and patience.</span>
          </h2>
          <p>
            Learning is not just about knowing a technology. It is about
            understanding it, applying it and improving through experience.
          </p>
        </div>

        <div className="skills-approach-grid">
          {approachItems.map((item) => (
            <article className="approach-item" key={item.number}>
              <span className="approach-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className="approach-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-closing">
        <div className="skills-closing-decoration">✳</div>
        <span className="skills-section-label">04 / WHAT'S NEXT</span>
        <h2>
          Learning never stops.
          <br />
          <span>Neither does building.</span>
        </h2>
        <p>
          Every project is an opportunity to learn something new and become
          a better developer.
        </p>
        <Link to="/projects" className="skills-project-link">
          Explore my projects <span>↗</span>
        </Link>
      </section>
    </main>
  )
}

export default Skills
