import { TechStack } from "./TechStack";
import { SoftSkills } from "./SoftSkills";
import { Certifications } from "./Certifications";
import { Hero } from "./Hero";
import { Footer } from "./Footer";
import { ProjectsPreview } from "./ProjectsPreview";
import { Gallery } from "./Gallery";

export function Index() {
  return (
    <div className="bg-background text-foreground relative noise-overlay">
      <Hero />
      <SoftSkills />
      <ProjectsPreview />
      <Certifications />
      <TechStack />
      <Gallery />
      <Footer />
    </div>
  );
}
