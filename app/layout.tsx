import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shaad Salon Assistant",
  description: "Friendly AI assistant for Shaad Salon",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
