import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Altitude — Climate Risk Assessment",
  description: "Evaluate and monitor physical climate risks for real assets",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
