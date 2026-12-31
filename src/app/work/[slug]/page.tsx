import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const description =
    project.caseStudy?.summary ??
    project.description ??
    `${project.name} — selected work from TheDevsLogic.`;
  const image = project.screenshot?.src;

  return {
    title: project.name,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} | TheDevsLogic`,
      description,
      type: "article",
      url: `/work/${project.slug}`,
      ...(image
        ? { images: [{ url: image, alt: project.screenshot?.alt }] }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: `${project.name} | TheDevsLogic`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <Navbar />
      <main
        id="top"
        className="min-h-[70vh] px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-[900px]">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs text-muted hover:text-accent"
          >
            <ArrowLeft size={14} /> All work
          </Link>
          <div className="mt-9">
            <ProjectCard project={project} />
          </div>
          <header className="mt-14 border-t border-white/10 pt-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Case study / {project.category}
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-[-0.06em]">
              {project.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              {project.caseStudy?.summary ??
                project.description ??
                "Project information will be added here."}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-accent"
              >
                Visit live project <ExternalLink size={14} />
              </a>
            )}
          </header>
          {project.caseStudy && (
            <div className="mt-12 grid gap-9 border-t border-white/[0.08] pt-10 sm:grid-cols-2">
              {project.caseStudy.sections.map((section) => (
                <section key={section.heading} className="max-w-prose">
                  <h2 className="font-display text-xl tracking-[-0.03em]">
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
