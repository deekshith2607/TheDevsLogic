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

export default function HomePage() {
  return <><Navbar /><main id="top"><Hero /><Services /><ProblemSection /><SelectedWork /><Approach /><About /><FAQ /><Contact /></main><Footer /></>;
}
