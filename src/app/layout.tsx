
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://thedevslogic.netlify.app"
  ),

  title: {
    default: "TheDevsLogic — Think. Engineer. Build.",
    template: "%s | TheDevsLogic",
  },

  description:
    "TheDevsLogic is a digital engineering studio building websites, full-stack applications, and thoughtful software solutions for businesses.",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png" },
    ],
  },

  openGraph: {
    title: "TheDevsLogic — Think. Engineer. Build.",
    description:
      "We design and engineer websites, digital products, and software systems for ambitious businesses.",
    type: "website",
    siteName: "TheDevsLogic",
    locale: "en_US",
    url: "/",
  },

  twitter: {
    card: "summary_large_image",
    title: "TheDevsLogic — Think. Engineer. Build.",
    description:
      "Thoughtful digital products, websites, and software systems, engineered around your business challenges.",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "TheDevsLogic",
  alternateName: "The Devs Logic",
  url: "https://thedevslogic.netlify.app/",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </body>
    </html>
  );
}
