import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

const previewTheme: Record<
  Project["preview"],
  { background: string; label: string; accent: string }
> = {
  product: {
    background: "from-[#202c25] to-[#111713]",
    label: "PRODUCT / WEB",
    accent: "#c69a6d",
  },
  veda: {
    background: "from-[#302b24] to-[#171613]",
    label: "VEDA / STUDIO",
    accent: "#d3b68b",
  },
  studio: {
    background: "from-[#202c25] to-[#111713]",
    label: "TDL / STUDIO",
    accent: "#c69a6d",
  },
};

export function ProjectCard({ project }: { project: Project }) {
  const theme = previewTheme[project.preview];
  return (
    <article className="group min-w-0 border border-white/9 rounded-xl p-5">
      <div
        className={`relative mx-auto aspect-video w-full max-w-140 overflow-hidden border border-white/9 bg-linear-to-br ${theme.background}`}
      >
        {project.screenshot ? (
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            fill
            quality={95}
            sizes="(max-width: 600px) calc(100vw - 40px), 560px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.015]"
          />
        ) : <>
        <div className="absolute inset-4 border border-white/[0.08] bg-[#101216]/80 p-4 sm:inset-6 sm:p-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <span className="font-display text-xs font-semibold tracking-tight text-foreground/90">
              {project.name}
            </span>
            <span className="font-mono text-[8px] tracking-[0.12em] text-muted">
              {theme.label}
            </span>
          </div>
          <div className="mt-5 flex h-[calc(100%-40px)] items-center gap-5">
            <div className="hidden w-[30%] space-y-2 sm:block">
              <span className="block h-1 w-4/5 bg-white/15" />
              <span className="block h-1 w-3/5 bg-white/10" />
              <span className="block h-1 w-2/3 bg-white/10" />
            </div>
            <div className="relative flex-1">
              <div className="mb-3 h-px w-full bg-white/10" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-12 border border-white/[0.08] bg-white/[0.025] sm:h-16" />
                <div className="h-12 border border-white/[0.08] bg-white/[0.04] sm:h-16" />
                <div className="h-12 border border-white/[0.08] bg-white/[0.025] sm:h-16" />
              </div>
              <div
                className="mt-2 h-1 w-2/5"
                style={{ background: theme.accent, opacity: 0.55 }}
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full border border-white/15 bg-[#101216]/80 text-foreground transition-all group-hover:border-accent/50 group-hover:text-accent">
          <ArrowUpRight size={16} aria-hidden="true" />
        </div>
        </>}
      </div>
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
            {project.category}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-medium tracking-[-0.03em]">
            {project.name}
          </h3>
          {project.description && (
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">
              {project.description}
            </p>
          )}
          {project.technologies?.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="border border-white/10 px-2 py-1 text-[10px] text-muted"
                >
                  {technology}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-[#a2edc1]"
            >
              Visit <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : (
            <span className="text-right text-[10px] leading-4 text-muted">
              Live link
              <br />
              to be added
            </span>
          )}
          <Link
            href={`/work/${project.slug}`}
            className="text-[10px] text-muted underline decoration-white/20 underline-offset-4 hover:text-foreground"
          >
            Project details
          </Link>
        </div>
      </div>
    </article>
  );
}
