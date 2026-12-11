import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ReviewPilot — Review management for small businesses",
  description:
    "Collect, monitor, and reply to your Google reviews from one dashboard. Open source, from $9/month, no contracts.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
