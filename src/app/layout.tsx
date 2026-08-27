import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VALIANT // KINETIC ATELIER 94 — The Sacred Thread of Belief",
  description: "An animated, interactive 3D brand experience built around the emotional weight of a jersey: belief, hope, passion, and the feeling of putting one on.",
  keywords: ["jersey", "athletic brand", "3D configurator", "sports couture", "custom kit", "football jersey", "streetwear"],
  authors: [{ name: "Valiant Atelier" }],
  openGraph: {
    title: "VALIANT // The Sacred Thread of Belief",
    description: "Experience the interactive 3D jersey customizer and explore the emotional weight of matchday armor.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-background text-foreground antialiased min-h-screen selection:bg-amber-400 selection:text-black">
        {children}
      </body>
    </html>
  );
}
