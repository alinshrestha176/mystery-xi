import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mystery XI — Daily Football Guesser",
  description: "Guess today's mystery footballer. A new player every 24 hours.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
