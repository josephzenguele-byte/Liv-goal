import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LIV’GOAL, scores de football en direct",
  description: "Scores des cinq grands championnats européens.",
  icons: { icon: "/logo_seul.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
