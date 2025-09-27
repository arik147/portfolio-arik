import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-plex",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Arik Rizki Akbar | Data & AI Portfolio",
  description:
    "Portfolio of Arik Rizki Akbar, a data analyst and AI practitioner crafting analytics products, predictive models, and decision intelligence assets.",
  openGraph: {
    title: "Arik Rizki Akbar | Data & AI Portfolio",
    description:
      "Portfolio of Arik Rizki Akbar, a data analyst and AI practitioner crafting analytics products, predictive models, and decision intelligence assets.",
    url: "https://arik147.github.io",
    siteName: "Arik Rizki Akbar",
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${plexMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
