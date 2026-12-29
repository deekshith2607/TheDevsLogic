import { ArrowRight, BriefcaseBusiness, Boxes, Lightbulb } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categories = [
  { icon: BriefcaseBusiness, number: "01", title: "Business Problem", line: "Find a better way." },
  { icon: Lightbulb, number: "02", title: "Product Idea", line: "Turn it into reality." },
  { icon: Boxes, number: "03", title: "Existing System", line: "Make it better." },
];

export function ProblemSection() {
  return <section className="relative overflow-hidden border-y border-white/[0.07] bg-[#1c222b] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
    <div className="pointer-events-none absolute -right-28 top-1/2 size-[500px] -translate-y-1/2 rounded-full border border-accent/[0.06]" />
    <div className="relative mx-auto max-w-[1280px]"><div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-end">
      <SectionHeading eyebrow="Start with the problem" title="Got a problem? An idea? Something worth building?" description="You don’t need to know the technology. You don’t need a complete plan. Bring us the problem, the idea, or even just a rough sketch. We’ll help you figure out what’s possible and engineer a solution together." />
      <div className="grid gap-3 sm:grid-cols-3 lg:pb-1">{categories.map(({ icon: Icon, number, title, line }) => <div key={number} className="min-h-[154px] border border-white/[0.08] bg-[#101216]/65 p-4 sm:p-5"><div className="flex items-center justify-between"><Icon size={18} className="text-accent" aria-hidden="true" /><span className="font-mono text-[10px] text-muted">{number}</span></div><h3 className="mt-7 text-sm font-medium">{title}</h3><p className="mt-1 text-xs text-muted">{line}</p></div>)}</div>
    </div><a href="#contact" className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-md bg-accent px-5 text-sm font-semibold text-[#101216] transition-colors hover:bg-[#edbe8e]">Tell Us What You&apos;re Thinking <ArrowRight size={16} aria-hidden="true" /></a></div>
  </section>;
}
