import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <p className="hero-greeting">Hi, I'm Kurt Ken Grava</p>

        <h1 className="hero-heading">
          <span className="hero-heading-white">Software Engineer</span>
          <br />
          <span className="hero-heading-muted">Architecture Driven.</span>
        </h1>

        <p className="hero-subtitle">
          {/* Placeholder — update with your own story */}
          I'm a software engineer from Cebu, Philippines who loves building tools that
          solve real problems. I pursued software engineering because I wanted to turn
          ideas into products that people actually use.
        </p>

        <p className="hero-personal">
          {/* Placeholder — update with your hobbies/interests */}
          Outside of code, I enjoy playing with my guitar and band, and spending time at
          tech events and or concerts with friends.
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
    </section>
  );
}
