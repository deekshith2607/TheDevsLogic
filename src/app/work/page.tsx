import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Selected digital work from TheDevsLogic.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected Work | TheDevsLogic",
    description: "Explore selected digital projects by TheDevsLogic.",
    type: "website",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main
        id="top"
        className="min-h-[70vh] px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading
            eyebrow="Selected work"
            title="A few things we’ve put into the world."
          />
          <div className="mt-12 grid gap-9 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
