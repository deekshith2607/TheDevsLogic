import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#101216] px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="font-display text-base font-semibold tracking-tight"
        >
          TheDevsLogic
          <span className="ml-2 text-[10px] font-normal uppercase tracking-[0.15em] text-accent">
            Think. Engineer. Build.
          </span>
        </Link>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/deekshith2607"
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-accent"
          >
            GitHub <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/deekshith-rao-103a03364/"
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-accent"
          >
            LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </nav>
        <p className="text-[11px] text-muted">
          © {new Date().getFullYear()} TheDevsLogic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
