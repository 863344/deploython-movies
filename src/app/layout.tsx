import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cinematic | Discovery",
  description: "Next-generation movie discovery platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth bg-zinc-950">
      <body className={`${inter.className} bg-zinc-950 text-zinc-50 antialiased selection:bg-red-600 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}