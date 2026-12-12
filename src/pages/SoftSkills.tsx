import type { JSX } from "react";
import { Building2, Zap, Crosshair, Code } from "lucide-react";

const skills = [
  {
    icon: Building2,
    title: "Enterprise Ready",
    description:
      "Experienced in building tools that survive the scrutiny of C-level executives and enterprise scaling.",
  },
  {
    icon: Zap,
    title: "Fast Learner",
    description:
      "Rapid adoption of emerging tech stacks to stay at the cutting edge.",
  },
  {
    icon: Crosshair,
    title: "Problem Solver",
    description:
      "Proven ability to reduce operational friction—achieving up to 40% efficiency gains in production environments.",
  },
  {
    icon: Code,
    title: "Modern Dev",
    description:
      "Committed to clean architecture, TDD, and modular frontend components for long-term maintainability.",
  },
];

export function SoftSkills(): JSX.Element {
  return (
    <section className="strengths-section" aria-label="Strengths">
      <div className="container">
        <ul className="strengths">
          {skills.map(({ icon: Icon, title, description }) => (
            <li key={title} className="strength">
              <Icon
                className="strength-icon"
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="strength-title">{title}</h3>
              <p className="strength-desc">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
