import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harbour | Lending enquiry",
  description: "Start a personal or home loan enquiry with Harbour Lending.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
