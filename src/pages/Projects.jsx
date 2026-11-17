import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Sparkles, OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "02",
    name: "CRM Application",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A CRM interface focused on managing leads, organizing information and providing a structured user experience.",
    technologies: ["React", "JavaScript", "Material UI"],
    live: "",
    github: "",
  },
  {
    number: "03",
    name: "Next.js E-commerce",
    category: "WEB DEVELOPMENT",
    description:
      "An e-commerce project exploring Next.js routing, product pages and reusable user interface components.",
    technologies: ["Next.js", "React", "JavaScript"],
    live: "https://nextjs-ecommerce-app-router-3bcw.vercel.app/",
    github: "https://github.com/muhammedsahal3839/nextjs-ecommerce-app-router",
  },
];

function ProjectUniverse() {
  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh>
          <torusKnotGeometry args={[0.9, 0.24, 160, 24]} />
          <meshStandardMaterial
            color="#78977b"
            roughness={0.24}
            metalness={0.35}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh position={[0, 0, -0.5]}>
          <sphereGeometry args={[0.55, 48, 48]} />
          <meshStandardMaterial
            color="#dce8d9"
            roughness={0.25}
            metalness={0.15}
          />
        </mesh>
      </Float>

      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.4}>
        <mesh position={[1.55, 0.8, 0.2]}>
          <icosahedronGeometry args={[0.2, 1]} />
          <meshStandardMaterial color="#b7c9ac" roughness={0.3} />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[-1.5, -0.8, 0.3]}>
          <octahedronGeometry args={[0.24]} />
          <meshStandardMaterial color="#c6ad83" roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

function ProjectLinks({ live, github }) {
  if (!live && !github) return null;

  return (
    <div className="project-card-links">
      {live && (
        <a href={live} target="_blank" rel="noreferrer">
          Live Demo <span>↗</span>
        </a>
      )}

      {github && (
        <a href={github} target="_blank" rel="noreferrer">
          GitHub <span>↗</span>
        </a>
      )}
    </div>
  );
}

function Projects() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-hero-copy > *", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
      });

      gsap.from(".projects-hero-visual", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.utils.toArray(".project-reveal").forEach((element) => {
        gsap.from(element, {
          y: 55,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            once: true,
          },
        });
      });

      gsap.from(".project-card", {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".projects-bottom > *", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-bottom",
          start: "top 85%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="projects-page" ref={pageRef}>
      {/* HERO */}

      <section className="projects-hero">
        <div className="projects-hero-copy">
          <p className="projects-eyebrow">
            <span className="projects-eyebrow-dot" />A COLLECTION OF MY WORK
          </p>

          <h1>
            Ideas into
            <br />
            <span>reality.</span>
          </h1>

          <p className="projects-intro">
            A collection of projects where I explore ideas, experiment with
            technologies and turn what I learn into practical digital
            experiences.
          </p>

          <a href="#selected-work" className="projects-explore-link">
            Explore selected work <span>↘</span>
          </a>

          <div className="projects-hero-meta">
            <span>04 PROJECTS</span>
            <span>ALWAYS LEARNING</span>
          </div>
        </div>

        <div className="projects-hero-visual">
          <div className="projects-visual-label">
            <span>CREATIVE DEVELOPMENT</span>
            <span>01 / 04</span>
          </div>

          <div className="projects-canvas">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={1.6} />
              <directionalLight position={[3, 4, 5]} intensity={2} />
              <pointLight
                position={[-3, -2, 2]}
                intensity={2}
                color="#b9d3b8"
              />

              <ProjectUniverse />

              <Sparkles
                count={65}
                scale={5}
                size={2}
                speed={0.25}
                opacity={0.55}
                color="#78977b"
              />

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.45}
              />
            </Canvas>
          </div>

          <div className="projects-visual-caption">
            <span>THOUGHT</span>
            <span>DESIGN</span>
            <span>DEVELOPMENT</span>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT — VELORA */}

      <section className="featured-project project-reveal" id="selected-work">
        <div className="featured-image-wrap">
          <div className="featured-image">
            <img src="/velora-02.png" alt="Velora e-commerce homepage" />
          </div>

          <span className="featured-image-label">FEATURED PROJECT · 01</span>
          <span className="featured-image-index">01 / 04</span>
        </div>

        <div className="featured-content">
          <p className="projects-eyebrow">FULL STACK E-COMMERCE</p>

          <h2>
            Velora<span>.</span>
          </h2>

          <p className="featured-description">
            A fashion e-commerce experience built around timeless style, elegant
            visuals and a clean shopping interface. This project combines
            frontend development with backend integration.
          </p>

          <div className="backend-status-note">
            <span className="backend-status-dot" />
            <div>
              <strong>Backend Integration Notice</strong>
              <p>
                Velora fetches product data dynamically from a Django backend
                connected to a database. The backend service is currently
                inactive, so product cards may not load in the live demo. The
                screenshots showcase the frontend design and shopping interface.
              </p>
            </div>
          </div>

          <div className="project-technologies">
            {["React", "Django", "Python", "PostgreSQL"].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="project-actions">
            <a
              href="https://velora-nu-wine.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="project-button primary"
            >
              Live Demo <span>↗</span>
            </a>

            <a
              href="https://github.com/muhammedsahal3839/velora"
              target="_blank"
              rel="noreferrer"
              className="project-button secondary"
            >
              GitHub <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* VELORA GALLERY */}

      <section className="velora-gallery project-reveal">
        <div className="gallery-heading">
          <div>
            <p className="projects-eyebrow">A CLOSER LOOK · 01</p>
            <h2>
              Designed with <span>detail.</span>
            </h2>
          </div>

          <p>
            A glimpse into the visual direction and interface of the Velora
            shopping experience.
          </p>
        </div>

        <div className="velora-gallery-image">
          <img src="/velora-01.png" alt="Velora product categories page" />
        </div>
      </section>

      {/* OTHER PROJECTS */}

      <section className="other-projects">
        <div className="other-projects-heading project-reveal">
          <div>
            <p className="projects-eyebrow">MORE FROM MY WORKSPACE</p>
            <h2>
              Other projects<span>.</span>
            </h2>
          </div>

          <p>
            Different ideas, different challenges and something new to learn
            with every build.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span>{project.number}</span>
                <span className="project-card-arrow">↗</span>
              </div>

              <p className="projects-eyebrow">{project.category}</p>

              <h3>{project.name}</h3>

              <p className="project-card-description">{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <ProjectLinks live={project.live} github={project.github} />
            </article>
          ))}

          {/* HOME.IN — ONGOING PROJECT */}

          <article className="project-card home-project-card">
            <div className="project-card-top">
              <span>04</span>
              <span className="ongoing-status">
                <span />
                ONGOING
              </span>
            </div>

            <p className="projects-eyebrow">INTERACTIVE HOUSE SHOWCASE</p>

            <h3>home.in</h3>

            <p className="project-card-description">
              A modern house showcase website featuring four unique house
              designs, interactive 2D floor plans and exterior-only 360° 3D
              views. Currently in development.
            </p>

            <div className="project-technologies">
              {["React", "Three.js", "React Three Fiber"].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="home-project-image">
              <img src="/home.in.jpeg" alt="home.in house showcase project" />
            </div>
          </article>
        </div>
      </section>

      {/* CLOSING */}

      <section className="projects-bottom">
        <div className="projects-bottom-symbol">✳</div>

        <p className="projects-eyebrow">ALWAYS IN PROGRESS</p>

        <h2>
          More ideas.
          <br />
          More building.
          <br />
          <span>More growth.</span>
        </h2>

        <p>Every project is another step forward in my development journey.</p>
      </section>

      <footer className="projects-footer-note">
        DESIGNED WITH CARE · BUILT STEP BY STEP
      </footer>
    </main>
  );
}

export default Projects;
