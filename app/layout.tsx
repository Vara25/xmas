import type { Metadata } from "next";
import { Abril_Fatface, Nunito, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const abril = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--font-abril" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const sourceCode = Source_Code_Pro({ subsets: ["latin"], variable: "--font-source-code" });

export const metadata: Metadata = {
  title: "Christmas Wishes — Winter Theater",
  description:
    "A cinematic, personalized Christmas wishes theater. Enter your name and unwrap five animated acts of snowglobes, gifts, postcards and lanterns crafted around you.",
  openGraph: {
    title: "Christmas Wishes — Winter Theater",
    description: "Step inside your personalized Christmas wish theater — five animated acts starring you.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${abril.variable} ${nunito.variable} ${sourceCode.variable}`}>
      <body className="font-body bg-porcelain text-cobalt-deep antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
