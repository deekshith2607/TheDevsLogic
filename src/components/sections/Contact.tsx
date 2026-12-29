import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/[0.07] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Start a conversation"
              title="Let’s turn your idea into something real."
              description="Tell us a little about what you’re thinking. A rough outline is a perfectly good place to begin."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                aria-label="GitHub"
                title="GitHub"
                href="https://github.com/deekshith2607"
                className="font-mono text-sm md:xl text-muted hover:text-accent"
              >
                GH
              </a>
              <a
                aria-label="LinkedIn"
                title="LinkedIn"
                href="https://www.linkedin.com/in/deekshith-rao-103a03364/"
                className="font-mono text-sm md:xl text-muted hover:text-accent"
              >
                in
              </a>
            </div>
            {/* <p className="mt-2 text-[11px] text-muted">
              Email and social links will be added when you provide them.
            </p> */}
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
