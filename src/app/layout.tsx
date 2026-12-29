import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TheDevsLogic — Think. Engineer. Build.",
  description:
    "A digital engineering studio turning business challenges and product ideas into thoughtful digital solutions.",
  openGraph: {
    title: "TheDevsLogic — Think. Engineer. Build.",
    description: "We don't just build. We engineer solutions.",
    type: "website",
    siteName: "TheDevsLogic",
  },
  twitter: {
    card: "summary_large_image",
    title: "TheDevsLogic — Think. Engineer. Build.",
    description: "We don't just build. We engineer solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
