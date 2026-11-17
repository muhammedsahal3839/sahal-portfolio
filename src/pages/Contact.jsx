
import {
  FaGithub,
  FaLinkedin,
  FaArrowUpRightFromSquare,
  FaEnvelope,
} from "react-icons/fa6";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-hero-content > *", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.utils.toArray(".contact-reveal").forEach((element) => {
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
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:muhammedsahal.dev@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <main className="contact-page" ref={pageRef}>
      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <p className="contact-eyebrow">
            <span className="contact-eyebrow-dot" />
            HAVE A PROJECT IN MIND?
          </p>

          <h1>
            Let's create
            <span> something meaningful.</span>
          </h1>

          <p className="contact-intro">
            Every great idea starts with a conversation. Let's connect,
            exchange ideas and explore what we can build together.
          </p>

          <a href="#contact-form" className="contact-explore-link">
            START A CONVERSATION <span>↓</span>
          </a>
        </div>

        <div className="contact-hero-decoration">
          <div className="contact-orbit contact-orbit-one" />
          <div className="contact-orbit contact-orbit-two" />
          <div className="contact-orbit contact-orbit-three" />

          <div className="contact-orbit-center">
            <FaEnvelope />
          </div>

          <span className="contact-decoration-label">
            OPEN TO NEW CONNECTIONS
          </span>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-information contact-reveal">
        <div className="contact-section-heading">
          <p className="contact-eyebrow">FIND ME ONLINE</p>
          <h2>Let's stay <span>connected.</span></h2>
        </div>

        <div className="contact-social-grid">
          <a
            href="mailto:muhammedsahal.dev@gmail.com"
            className="contact-social-card"
          >
            <span className="contact-social-icon">
              <FaEnvelope />
            </span>
            <span className="contact-social-label">EMAIL</span>
            <strong>Let's talk</strong>
            <span className="contact-social-arrow">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/muhammed-sahal-c-746a99447/"
            target="_blank"
            rel="noreferrer"
            className="contact-social-card"
          >
            <span className="contact-social-icon">
              <FaLinkedin />
            </span>
            <span className="contact-social-label">LINKEDIN</span>
            <strong>Connect professionally</strong>
            <span className="contact-social-arrow">↗</span>
          </a>

          <a
            href="https://github.com/muhammedsahal3839"
            target="_blank"
            rel="noreferrer"
            className="contact-social-card"
          >
            <span className="contact-social-icon">
              <FaGithub />
            </span>
            <span className="contact-social-label">GITHUB</span>
            <strong>Explore my code</strong>
            <span className="contact-social-arrow">↗</span>
          </a>
        </div>
      </section>

      {/* MAIN CONTACT FORM */}
      <section className="contact-main contact-reveal" id="contact-form">
        <div className="contact-message">
          <p className="contact-eyebrow">SEND A MESSAGE</p>

          <h2>
            Good things begin with a <span>conversation.</span>
          </h2>

          <p>
            Have an opportunity, an idea or simply want to connect?
            I'd be happy to hear from you.
          </p>

          <div className="contact-email-display">
            <span className="contact-email-icon">
              <FaEnvelope />
            </span>

            <div>
              <small>DROP ME AN EMAIL</small>
              <strong>muhammedsahal.dev@gmail.com</strong>
            </div>
          </div>

          <div className="contact-availability">
            <span className="contact-availability-dot" />
            OPEN TO LEARNING AND DEVELOPMENT OPPORTUNITIES
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <span>01 / YOUR MESSAGE</span>
            <span>LET'S CONNECT ↗</span>
          </div>

          <div className="contact-input-group">
            <label htmlFor="contact-name">YOUR NAME</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="contact-input-group">
            <label htmlFor="contact-email">YOUR EMAIL</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="contact-input-group">
            <label htmlFor="contact-subject">SUBJECT</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="What would you like to discuss?"
              required
            />
          </div>

          <div className="contact-input-group">
            <label htmlFor="contact-message">YOUR MESSAGE</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
            />
          </div>

          <button type="submit" className="contact-submit-button">
            SEND MESSAGE <span>↗</span>
          </button>

          <p className="contact-form-note">
            Your email application will open with your message ready to send.
          </p>
        </form>
      </section>

      {/* CLOSING SECTION */}
      <section className="contact-bottom contact-reveal">
        <p className="contact-eyebrow">THE JOURNEY CONTINUES</p>

        <h2>
          Have an idea?
          <span> Let's make it happen.</span>
        </h2>

        <p>
          Thanks for taking the time to explore my portfolio.
          Every connection is a chance to grow.
        </p>

        <a href="/projects" className="contact-project-link">
          EXPLORE MY PROJECTS <span>↗</span>
        </a>
      </section>

      {/* FOOTER */}
      <footer className="contact-footer">
        <span>DESIGNED WITH CARE · BUILT STEP BY STEP</span>
        <span>© {new Date().getFullYear()} · SAHAL</span>
      </footer>
    </main>
  );
}

export default Contact;
