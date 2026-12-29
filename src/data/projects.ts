export type Project = {
  slug: string;
  name: string;
  url?: string;
  category: string;
  description?: string;
  technologies?: readonly string[];
  preview: "product" | "veda" | "studio";
  screenshot?: { src: string; alt: string };
  caseStudy?: {
    summary: string;
    sections: readonly { heading: string; body: string }[];
  };
};

export const projects: readonly Project[] = [
  {
    slug: "FORM-SPACE",
    name: "FORM & SPACE",
    url: "https://product-ten-kohl.vercel.app/",
    category: "Website",
    preview: "product",
    screenshot: {
      src: "/projects/form-space.png",
      alt: "FORM & SPACE architecture and interiors website homepage",
    },
    caseStudy: {
      summary: "A public website for FORM & SPACE, an independent architecture and interior design studio focused on thoughtful spaces for living[ Demo ].",
      sections: [
        { heading: "Project overview", body: "The  live site identifies the studio as FORM & SPACE and describes its work as architecture and interior design for living. The project is listed here as Product Website, matching the name supplied for the portfolio." },
        { heading: "Design direction", body: "The page’s own metadata names Manrope, Playfair Display, and DM Mono. Together, those choices give the site a clear typographic contrast between studio identity, editorial presentation, and compact technical labels." },
        { heading: "What the site communicates", body: "Its page title, “Architecture for living,” and its description introduce the practice and its focus directly. No project outcomes or business metrics were provided, so this overview stays with what the public site says." },
      ],
    },
  },
  {
    slug: "veda-studio",
    name: "Veda Studio",
    url: "https://veda-studio-demo-dkquhmbf0-deekshith2607s-projects.vercel.app/",
    category: "Website",
    preview: "veda",
    screenshot: {
      src: "/projects/veda-studio.png",
      alt: "Veda Studio physiotherapy and wellness booking website homepage",
    },
    caseStudy: {
      summary: "The supplied Veda Studio preview is currently behind a Vercel login page, so its project content cannot be verified from the public link.",
      sections: [
        { heading: "Project overview", body: "Veda Studio is listed as a selected project. The supplied preview currently shows a protected Vercel deployment screen rather than the project itself." },
        { heading: "Details pending", body: "A useful case study needs the accessible preview or project notes. Until those are available, this page does not guess at the project’s audience, features, design decisions, or results." },
      ],
    },
  },
  {
    slug: "thedevslogic-studio",
    name: "TheDevsLogic",
    url: "https://thedevslogic.netlify.app/",
    category: "Studio website",
    preview: "studio",
    screenshot: {
      src: "/projects/portfolio.png",
      alt: "TheDevsLogic digital engineering studio homepage",
    },
    caseStudy: {
      summary: "A responsive studio website for TheDevsLogic, built to explain its problem-solving approach and give visitors a clear way to start a conversation.",
      sections: [
        { heading: "The challenge", body: "Present TheDevsLogic as a digital engineering studio people can approach with a business problem, product idea, or existing system, rather than as a generic developer portfolio." },
        { heading: "The approach", body: "The site pairs a custom connected-systems hero visual with a clear path through services, problem types, selected work, principles, process, FAQs, and a contact form. Its reusable project data supports future case studies." },
        { heading: "The implementation", body: "Built with Next.js, React, TypeScript, and Tailwind CSS. The contact endpoint validates submissions server-side and only reports successful delivery when an email provider is configured and confirms the request." },
      ],
    },
  },
];
