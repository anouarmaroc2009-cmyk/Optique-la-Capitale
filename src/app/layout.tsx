import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Optique La Capitale | Lunetterie & Audioprothèse | Rabat",
  description:
    "Optique La Capitale — lunetterie de luxe et centre d'audioprothèse à Rabat. Distributeur agréé Dior, Tom Ford, Ray-Ban. Pionnier Yuniku 3D au Maroc et en Afrique. ReSound.",
  keywords: [
    "optique la capitale",
    "lunettes rabat",
    "yuniku maroc",
    "dior lunettes",
    "tom ford lunettes",
    "audioprothèse rabat",
    "resound maroc",
    "lentilles contact rabat",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
