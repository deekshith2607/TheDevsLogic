import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Selected Web Design & Digital Product Projects",
  description:
    "Browse websites and digital product projects designed and engineered by TheDevsLogic, with project details and live links.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected Projects | TheDevsLogic",
    description:
      "Explore selected website and digital product projects from TheDevsLogic.",
    type: "website",
    url: "/work",
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Projects | TheDevsLogic",
    description:
      "A collection of websites and digital products designed and engineered by TheDevsLogic.",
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
