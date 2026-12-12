import { ArrowUpRight, Mail } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/keken2021" },
  { label: "Facebook", href: "https://facebook.com/kurt.grava.35" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kurtken/" },
];

const EMAIL = "kengrava@gmail.com";

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-container">
        <div className="footer-cta">
          <h2 className="footer-heading">Let's build something great</h2>
          <p className="footer-subheading">
            Get to know more about me through my socials, or reach out directly.
          </p>

          <div className="footer-actions">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--lg"
            >
              <Mail size={18} aria-hidden="true" />
              Send an email
            </a>
            <a href={`mailto:${EMAIL}`} className="footer-email">
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Ken Grava. All rights reserved.
          </p>

          <ul className="footer-socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                >
                  {s.label}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
