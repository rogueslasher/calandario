import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calendario — Interactive Wall Calendar",
  description: "A beautifully designed interactive wall calendar component with date range selection, integrated notes, and responsive design. Built with Next.js and React.",
  keywords: ["calendar", "interactive", "wall calendar", "date picker", "notes", "react", "next.js"],
  authors: [{ name: "Calendario" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
