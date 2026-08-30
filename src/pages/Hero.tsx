import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import avatar from "../assets/file.png";
import cityBg from "../assets/bldg.jpg";

export function Hero() {
  return (
    <section
      className="hero-section"
      style={{ ["--hero-bg" as string]: `url(${cityBg})` }}
    >
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-bottom-overlay"></div>
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hi, I'm Kurt Ken Grava</p>

          <h1 className="hero-heading">
            <span className="hero-heading-white">Software Engineer</span>
            <br />
            <span className="hero-heading-muted">Architecture Driven.</span>
          </h1>

          <p className="hero-subtitle">
            I'm a software engineer from Cebu, Philippines who loves building
            tools that solve real problems. I pursued software engineering
            because I wanted to turn ideas into products that people actually
            use.
          </p>

          <p className="hero-personal">
            Outside of work, I enjoy playing guitar with my band and attending
            tech events and concerts with friends.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="hero-btn hero-btn--primary">
              View Projects
              <ArrowRight size={16} />
            </Link>

            <a href="#contact" className="hero-btn hero-btn--outline">
              <Mail size={16} />
              Get in Touch
            </a>
          </div>
        </div>

        {/* <div className="hero-image-wrapper">
          <img src={avatar} alt="Kurt Ken Grava" className="hero-image" />
        </div> */}
      </div>
    </section>
  );
}
