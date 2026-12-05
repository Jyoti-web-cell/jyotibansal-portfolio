import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jyoti Bansal | Integration, Data & AI",
  description:
    "Portfolio of Jyoti Bansal — exploring enterprise integration, data modernisation, AI agents and automation.",
  metadataBase: new URL("https://jyotibansal.tech"),
  openGraph: {
    title: "Jyoti Bansal | Integration, Data & AI",
    description:
      "Building connected, intelligent enterprises through integration, data and AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}