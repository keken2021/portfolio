import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const certs = [
  {
    name: "Google UX Design",
    subtitle: "Professional Certificate",
    link: "https://www.coursera.org/account/accomplishments/verify/A345YPKJSPVD",
  },
  {
    name: "Google Build with AI Cebu 2026",
    subtitle: "Google Developers Cebu",
    link: "https://www.linkedin.com/in/kurtken/details/certifications/",
  },
  {
    name: "Asp.Net Core 10 | True Ultimate Guide",
    subtitle: "Advanced Patterns",
    link: "https://www.udemy.com/certificate/UC-4549beb8-d69f-484f-a17f-48965ec57470/?utm_campaign=email&utm_medium=email&utm_source=sendgrid.com",
  },
  {
    name: "The Ultimate React Course 2025: React, Next.js, Redux & More",
    subtitle: "Modern Web Development",
    link: "https://www.udemy.com/certificate/UC-2ae88e68-2042-4434-833a-a5a48428c163/?utm_campaign=email&utm_medium=email&utm_source=sendgrid.com",
  },
  {
    name: "Azure DevOps",
    subtitle: "Fundamentals",
    link: "https://www.udemy.com/certificate/UC-ed2a9217-d1f7-4220-bec0-8c7df567f8f3/?utm_campaign=email&utm_medium=email&utm_source=sendgrid.com",
  },
  {
    name: "Querying Fundamentals with MySQL Essentials",
    subtitle: "Data Analytics Philippines",
    link: "https://drive.google.com/file/d/1TRd5RUwVDYieBwkESaz0kuzxDF0gAd49/view?usp=sharing",
  },
  {
    name: "Career Paths in AI Space",
    subtitle: "AI Pilipinas",
    link: "https://drive.google.com/file/d/1Dat5gV8nqVT0bHNSxNi5gPRH0LplSLJY/view?usp=sharing",
  },
];

const PREVIEW_COUNT = 4;

export function Certifications() {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleCerts = isExpanded ? certs : certs.slice(0, PREVIEW_COUNT);
  const hiddenCount = certs.length - PREVIEW_COUNT;

  return (
    <section className="section certs-section" aria-labelledby="certs-title">
      <div className="container">
        <div className="section-head">
          <h2 id="certs-title" className="section-title">Certificates and Activities</h2>
          <p className="section-sub">Validated expertise in design and development.</p>
        </div>

        <ul className="certs-list" id="certs-list">
          {visibleCerts.map((cert) => (
            <li key={cert.name}>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-row"
              >
                <span className="cert-row-name">{cert.name}</span>
                <span className="cert-row-issuer">{cert.subtitle}</span>
                <ArrowUpRight className="cert-row-icon" size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {hiddenCount > 0 && (
          <div className="certs-toggle-wrapper">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls="certs-list"
              className="pill-btn"
            >
              {isExpanded ? "See less" : `See ${hiddenCount} more`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
