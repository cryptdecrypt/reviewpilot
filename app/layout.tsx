import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewPilot — Review Management for Local Businesses",
  description:
    "Collect, manage and reply to customer reviews from one simple dashboard. Get more 5-star reviews with shareable review links and QR codes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
