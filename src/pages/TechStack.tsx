import type { LucideIcon } from "lucide-react";
import { Monitor, Database, Wrench, Smartphone, GitBranch } from "lucide-react";

function SkillPill({ label }: { label: string }) {
  return <li className="tech-pill">{label}</li>;
}

function CardHeader({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="tech-card-header">
      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      <h3 className="tech-card-title">{title}</h3>
    </div>
  );
}

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="tech-pills-group">
      {items.map((s) => (
        <SkillPill key={s} label={s} />
      ))}
    </ul>
  );
}

export function TechStack() {
  return (
    <section className="section tech-arsenal-section" aria-labelledby="tech-title">
      <div className="container">
        <div className="section-head">
          <h2 id="tech-title" className="section-title">Technical Arsenal</h2>
          <p className="section-sub">Architecting solutions with modern foundations.</p>
        </div>

        <div className="tech-bento-grid">
          <div className="tech-card tech-card--frontend">
            <CardHeader icon={Monitor} title="Frontend" />
            <Pills items={["React", "TypeScript", "Next.js", "Tailwind CSS", "Vite", "JavaScript"]} />
          </div>

          <div className="tech-card tech-card--backend">
            <CardHeader icon={Database} title="Backend & Data" />
            <div className="tech-category-group">
              <span className="tech-category-label">Server Side</span>
              <Pills items={[".NET MVC Core", "Node.js", "Django", "REST APIs", "JWT Auth"]} />
            </div>
            <div className="tech-category-group">
              <span className="tech-category-label">Persistence</span>
              <Pills items={["PostgreSQL", "MongoDB", "Supabase"]} />
            </div>
          </div>

          <div className="tech-card tech-card--devops">
            <CardHeader icon={Wrench} title="DevOps & Tools" />
            <Pills items={["Azure DevOps", "GitHub", "Git", "Figma", "Adobe Photoshop"]} />
          </div>

          <div className="tech-card tech-card--mobile">
            <CardHeader icon={Smartphone} title="Mobile" />
            <Pills items={["React Native", "Expo"]} />
          </div>

          <div className="tech-card tech-card--workflow">
            <CardHeader icon={GitBranch} title="Workflow" />
            <p className="tech-workflow-description">
              Focusing on high-performance architectures, test-driven development, and CI/CD automation to ensure production stability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
