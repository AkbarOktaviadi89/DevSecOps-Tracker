import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DevSecOps Tracker — Akbar",
  description: "Roadmap & progress tracker jalur DevSecOps, sesuai kebutuhan industri Indonesia 2026."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
