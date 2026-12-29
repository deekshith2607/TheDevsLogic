"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return <section id="faq" className="border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.8fr_1.2fr]"><SectionHeading eyebrow="FAQ" title="A few things you might be wondering."/><div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">{faqs.map((faq, index) => { const open = openIndex === index; const panelId = `faq-panel-${index}`; return <div key={faq.question}><h3><button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenIndex(open ? null : index)} className="flex w-full items-center justify-between gap-5 py-5 text-left"><span className="text-sm font-medium leading-6 sm:text-base">{faq.question}</span><Plus size={18} aria-hidden="true" className={`shrink-0 text-accent transition-transform duration-200 ${open ? "rotate-45" : ""}`} /></button></h3><div id={panelId} hidden={!open} className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted">{faq.answer}</div></div>; })}</div></div></section>;
}
