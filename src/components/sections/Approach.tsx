import { principles, process } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Approach() {
  return (
    <>
      <section
        id="approach"
        className="border-t border-white/[0.07] bg-[#131a15] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading
            eyebrow="Engineering philosophy"
            title="Good solutions start with good thinking."
          />
          <div className="mt-12 grid gap-x-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {principles.map((item) => (
              <article
                key={item.number}
                className="border-t border-white/10 py-5"
              >
                <span className="font-mono text-[10px] text-accent">
                  {item.number}
                </span>
                <h3 className="mt-6 font-display text-lg font-medium">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Our process"
              title="A clear path from question to solution."
              description="Every project is different, but thoughtful work needs a shared direction."
            />
            <div className="relative grid gap-0 sm:grid-cols-2">
              {process.map((step, index) => (
                <article
                  key={step.number}
                  className="relative border-l border-white/10 py-1 pl-5 pb-8 sm:pr-5"
                >
                  <span className="absolute -left-[5px] top-1 size-[9px] rounded-full border border-accent bg-[#101216]" />
                  <span className="font-mono text-[10px] text-accent">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-medium">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
                    {step.text}
                  </p>
                  {index < process.length - 1 && (
                    <span className="sr-only">Then</span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
