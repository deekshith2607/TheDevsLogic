
import type { Metadata } from "next";

import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/layout/Navbar";
import { Services } from "@/components/sections/Services";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Approach } from "@/components/sections/Approach";
import { About } from "@/components/sections/About";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Digital Engineering Studio for Products & Businesses",

  description:
    "TheDevsLogic turns business challenges and product ideas into thoughtful digital products, websites, and software systems.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "TheDevsLogic — Digital Engineering Studio",
    description:
      "Explore how TheDevsLogic designs and builds digital products, websites, and software systems for ambitious businesses.",
    type: "website",
    url: "/",
  },

  twitter: {
    card: "summary_large_image",
    title: "TheDevsLogic — Digital Engineering Studio",
    description:
      "Thoughtful digital products, websites, and software systems, engineered around your business challenges.",
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="top">
        <Hero />
        <Services />
        <ProblemSection />
        <SelectedWork />
        <Approach />
        <About />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
