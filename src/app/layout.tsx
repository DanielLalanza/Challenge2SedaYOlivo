import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Seda & Olivo — Cocina Fusión",
  description:
    "Donde el Mediterráneo se encuentra con Japón. Cocina fusión de autor, cócteles de firma y ambiente inmersivo neón-Santorini. Reserva tu mesa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} font-[family-name:var(--font-body)] antialiased bg-brand-deep text-brand-white`}
      >
        {children}
      </body>
    </html>
  );
}
