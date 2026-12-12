const journeyItems = [
  {
    period: "September 2026",
    role: "Software Application Developer",
    company: "Ray Business Technologies",
    description: "",
    isCurrent: true,
  },
  {
    period: "Jan 2026 - July 2026",
    role: "IT Intern",
    company: "Ray Business Technologies",
    description:
      "Spearheading modern application development using .NET and React stacks, focusing on enterprise-scale solutions.",
    isCurrent: false,
  },
  {
    period: "2024 - 2025",
    role: "Full Stack Projects & Development",
    company: "",
    description:
      "Designed and delivered high-impact systems like Ciudad App and other side projects, focusing on efficiency and user satisfaction.",
    isCurrent: false,
  },
  {
    period: "2022 - 2026",
    role: "Bachelor of Science in Information Technology",
    company: "Cebu Technological University (CTU)",
    description:
      "Deep specialization in system analysis, database management, and advanced programming logic.",
    isCurrent: false,
  },
  {
    period: "2018-2020",
    role: "ICT Strand",
    company: "Asian College of Technology (ACT)",
    description: "Senior High School",
    isCurrent: false,
  },
];

export default function Experience() {
  return (
    <section className="section section--page journey-section" aria-labelledby="journey-title">
      <div className="container">
        <div className="section-head">
          <h1 id="journey-title" className="section-title section-title--page">
            Professional Journey
          </h1>
        </div>

        <ol className="journey-timeline">
          {journeyItems.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className={`journey-item ${item.isCurrent ? "journey-item--current" : ""}`}
            >
              <span className="journey-period">{item.period}</span>
              <span className="journey-dot" aria-hidden="true" />
              <div className="journey-body">
                <h2 className="journey-role">
                  {item.role}
                  {item.isCurrent && <span className="journey-badge">Current</span>}
                </h2>
                {item.company && <p className="journey-company">{item.company}</p>}
                {item.description && (
                  <p className="journey-description">{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
