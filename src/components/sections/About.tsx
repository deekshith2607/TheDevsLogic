import { SectionHeading } from "@/components/ui/SectionHeading";

const focus = ["Thoughtful design", "Software engineering", "Problem solving"];

export function About() {
  return (
    <section
      id="about"
      className="border-t border-white/[0.07] bg-[#1c222b] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <SectionHeading
          eyebrow="About TheDevsLogic"
          title="Curiosity drives us. Engineering makes it real."
          description="TheDevsLogic brings thoughtful design, software engineering, and problem-solving together to create useful digital products. We believe good work starts by understanding what people need and making considered choices about how to build it."
        />
        <div className="border-y border-white/10 py-2">
          {focus.map((item, i) => (
            <div
              key={item}
              className="flex items-center justify-between border-b border-white/[0.07] py-5 last:border-0"
            >
              <span className="font-display text-lg tracking-[-0.025em]">
                {item}
              </span>
              <span className="font-mono text-[10px] text-accent">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
