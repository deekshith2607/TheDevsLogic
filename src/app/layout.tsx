import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://thedevslogic.netlify.app/",
  ),
  title: {
    default: "TheDevsLogic — Think. Engineer. Build.",
    template: "%s | TheDevsLogic",
  },
  description:
    "A digital engineering studio turning business challenges and product ideas into thoughtful digital solutions.",
  alternates: { canonical: "/" },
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
  openGraph: {
    title: "TheDevsLogic — Think. Engineer. Build.",
    description: "We don't just build. We engineer solutions.",
    type: "website",
    siteName: "TheDevsLogic",
    locale: "en_US",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "TheDevsLogic — Think. Engineer. Build.",
    description: "We don't just build. We engineer solutions.",
  },
  icons: {
  icon: [
    { url: "/favicon.ico" },
    { url: "/favicon.png", type: "image/png" },
  ],
},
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
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "TheDevsLogic",
              alternateName: "The Devs Logic",
              url: "https://thedevslogic.netlify.app/",
            }),
          }}
        />
      </body>
    </html>
  );
}
