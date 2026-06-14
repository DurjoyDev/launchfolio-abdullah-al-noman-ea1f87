import type { Metadata } from "next";
import { Black_Ops_One } from "next/font/google";
import "./globals.css";

const font = Black_Ops_One({ subsets: ["latin"], weight: ["400"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Abdullah AL Noman | fUll stack developer",
  description: "nothing",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.className}>
      <body>{children}</body>
    </html>
  );
}
