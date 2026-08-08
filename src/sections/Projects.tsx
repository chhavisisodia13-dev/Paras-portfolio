import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";

export default function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section
      id="work"
      className="relative px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          eyebrow="Selected Work"
          title="Projects that actually exist."
          description="A collection of deployed applications I've built. Every featured project below opens a real working deployment."
        />

        <div className="grid gap-8">

          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}