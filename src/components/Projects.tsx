import { projects } from "@/data/site";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { container } from "./ui/styles";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-16 py-20 sm:py-28">
      <div className={container}>
        <Reveal>
          <SectionHeader
            id="projects"
            eyebrow="Projects"
            title="Featured projects"
            lead="Full-stack and backend work focused on real-world workflows, security, and maintainable architecture. Select a project to see the details."
          />
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={i * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
