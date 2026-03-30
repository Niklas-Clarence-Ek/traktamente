import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Traktamente 2026 – Kalkylator",
  description:
    "Räkna ut skattefritt traktamente för inrikes och utrikes tjänsteresor. Baserat på Skatteverkets schablonbelopp 2026.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
