import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import cityBg from "../assets/bldg-hero.jpg";

export function Hero() {
  return (
    <section
      className="hero-section"
      style={{ ["--hero-bg" as string]: `url(${cityBg})` }}
    >
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">
            <span className="hero-greeting-dot" aria-hidden="true" />
            Hi, I'm Kurt Ken Grava
          </p>

          <h1 className="hero-heading">
            <span className="hero-heading-line hero-heading-white">
              Software Developer.
            </span>
            <span className="hero-heading-line hero-heading-muted">
              Architecture Driven.
            </span>
          </h1>

          <div className="hero-copy">
            <p className="hero-subtitle">
              I'm a software developer from Cebu, Philippines who loves building
              tools that solve real problems. I pursued software development
              because I wanted to turn ideas into products that people actually
              use.
            </p>

            <p className="hero-personal">
              Outside of work, I enjoy playing guitar with my band and attending
              tech events and concerts with friends.
            </p>
          </div>

          <div className="hero-actions">
            <Link to="/projects" className="btn btn--primary">
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <a href="#contact" className="btn btn--ghost">
              <Mail size={16} aria-hidden="true" />
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
