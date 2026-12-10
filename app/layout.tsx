import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codefolio — A collection of things I've created",
  description: "An independent portfolio showcasing projects, experiments and ideas brought to life.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
