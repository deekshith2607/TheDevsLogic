import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function SelectedWork() {
  return (
    <section
      id="work"
      className="border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            eyebrow="Selected work"
            title="A few things we’ve put into the world."
          />
          <span className="pb-1 font-mono text-[10px] text-muted">
            {String(projects.length).padStart(2, "0")} / PROJECTS
          </span>
        </div>
        <div className="mt-12 grid gap-9 md:grid-cols-2 lg:mt-16 ">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
