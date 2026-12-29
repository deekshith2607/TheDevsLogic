import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return <section id="services" className="border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
    <div className="mx-auto max-w-[1280px]"><SectionHeading eyebrow="What we engineer" title="Thoughtful solutions for real work." description="Bring us the challenge in front of you. We can help find the right digital shape for it." />
      <div className="mt-12 grid gap-x-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {services.map((service) => <article key={service.number} className="group border-t border-white/10 py-6 transition-colors hover:border-accent/50 sm:py-7">
          <div className="mb-6 flex items-center justify-between"><span className="font-mono text-[11px] text-accent">{service.number}</span><ArrowUpRight size={16} className="text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" /></div>
          <h3 className="font-display text-lg font-medium tracking-[-0.03em]">{service.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-muted">{service.text}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
