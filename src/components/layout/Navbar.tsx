"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#101216]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="TheDevsLogic, home"
          onClick={closeMenu}
        >
          <span className="size-9 shrink-0 overflow-hidden rounded-md transition-transform group-hover:scale-[1.03]">
            <Image src="/projects/icon.png" alt="" width={36} height={36} className="size-9 object-cover" />
          </span>
          <span className="font-display text-[17px] font-semibold tracking-[-0.04em]">
            TheDevsLogic
          </span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="/#contact"
          className="hidden items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-[13px] font-semibold text-[#101216] transition-colors hover:bg-[#edbe8e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-flex"
        >
          Let&apos;s Build Together{" "}
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-md border border-white/10 text-foreground lg:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/[0.07] bg-[#101216] px-5 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-white/[0.06] py-3.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={closeMenu}
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-semibold text-[#101216]"
            >
              Let&apos;s Build Together{" "}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
