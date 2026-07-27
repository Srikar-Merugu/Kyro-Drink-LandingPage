import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "KYRO | Natural Energy. Real Fruit Spark.",
  description: "KYRO — The ultimate refreshing sparkling beverage infused with Scandinavian spring hydration, green tea energy, and bold real fruit taste.",
  keywords: ["KYRO", "Natural Energy", "Sparkling Water", "Real Fruit", "Energy Drink"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      <body className="bg-[#0B0F17] text-[#FAF8F5] antialiased selection:bg-[#FF6B00] selection:text-black font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
