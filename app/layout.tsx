import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codefolio — A collection of things I've created",
  description: "An independent portfolio showcasing projects, experiments and ideas brought to life.",
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], shortcut: "/icon.svg", apple: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
