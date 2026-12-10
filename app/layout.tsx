import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codefolio — A home for everything you've built",
  description: "A considered collection of projects, experiments and things made with curiosity.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
