import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1280px] items-center gap-12 overflow-hidden px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 lg:py-24">
      <div className="relative z-10 max-w-[660px]">
        <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-surface/70 px-3.5 py-2">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted sm:text-[11px]">
            Digital Engineering Studio{" "}
            <span className="px-1 text-white/20">·</span> Think. Engineer.
            Build.
          </span>
        </div>
        <h1 className="font-display text-[clamp(2.8rem,7.2vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.075em] text-foreground">
          We don&apos;t just build.
          <br />
          <span className="text-accent">We engineer</span> solutions.
        </h1>
        <p className="mt-6 font-display text-lg font-medium tracking-[-0.025em] text-accent sm:text-xl">
          Have a problem? Let&apos;s solve it.
        </p>
        <p className="mt-4 max-w-[540px] text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
          From business challenges to ambitious product ideas, we turn complex
          problems into thoughtful digital solutions.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="group inline-flex min-h-12 items-center gap-3 rounded-md bg-accent px-5 text-sm font-semibold text-[#101216] transition-all hover:bg-[#edbe8e] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
          >
            Let&apos;s Build Together{" "}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href="#work"
            className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/10 bg-white/[0.025] px-5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
          >
            Explore Our Work
          </a>
        </div>
        <a
          href="#services"
          className="mt-16 hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent md:inline-flex"
        >
          Scroll to explore <ArrowDown size={13} aria-hidden="true" />
        </a>
      </div>
      <EngineeringVisual />
    </section>
  );
}

function EngineeringVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[560px]"
      aria-label="Abstract connected systems diagram"
      role="img"
    >
      <div className="absolute inset-[8%] rounded-full border border-white/[0.055]" />
      <div className="absolute inset-[18%] rounded-full border border-dashed border-white/[0.07]" />
      <div className="absolute inset-[30%] rounded-full border border-white/[0.06]" />
      <svg
        viewBox="0 0 560 560"
        className="absolute inset-0 size-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M280 280 130 150M280 280 425 135M280 280 449 344M280 280 150 430M130 150 255 82M425 135 482 245M449 344 373 464M150 430 80 310M130 150 80 310M425 135 449 344M150 430 373 464M255 82 425 135"
          stroke="rgba(198,154,109,.22)"
          strokeWidth="1"
        />
        <path
          d="M280 280 255 82M280 280 482 245M280 280 373 464M280 280 80 310"
          stroke="rgba(241,242,237,.10)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle cx="130" cy="150" r="4" fill="#C69A6D" />
        <circle cx="425" cy="135" r="3" fill="#C69A6D" />
        <circle cx="449" cy="344" r="4" fill="#C69A6D" />
        <circle cx="150" cy="430" r="3" fill="#C69A6D" />
        <circle cx="255" cy="82" r="2.5" fill="#A6A39D" />
        <circle cx="482" cy="245" r="2.5" fill="#A6A39D" />
        <circle cx="373" cy="464" r="2.5" fill="#A6A39D" />
        <circle cx="80" cy="310" r="2.5" fill="#A6A39D" />
      </svg>
      <div className="absolute left-1/2 top-1/2 grid size-[118px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-accent/30 bg-[#252c37] shadow-[0_0_80px_rgba(198,154,109,.1)] sm:size-[136px]">
        <div className="text-center">
          <Image
            src="/projects/icon.png"
            alt=""
            width={44}
            height={44}
            className="mx-auto mb-2 size-11 rounded-lg object-cover"
          />
          <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-foreground/90">
            TheDevsLogic
          </span>
          <span className="mt-1 block text-[9px] text-muted">
            Solution architecture
          </span>
        </div>
      </div>
      <div className="absolute left-[8%] top-[46%] rounded border border-white/[0.08] bg-[#101216] px-3 py-2 font-mono text-[9px] tracking-wide text-muted">
        PROBLEM
      </div>
      <div className="absolute right-[7%] top-[28%] rounded border border-white/[0.08] bg-[#101216] px-3 py-2 font-mono text-[9px] tracking-wide text-muted">
        SYSTEMS
      </div>
      <div className="absolute bottom-[13%] right-[16%] rounded border border-accent/20 bg-[#101216] px-3 py-2 font-mono text-[9px] tracking-wide text-accent">
        SOLUTION
      </div>
    </div>
  );
}
