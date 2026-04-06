import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PunchList Pro — Close Out Jobs Faster",
  description:
    "The punch list tool built for general contractors. Manage punch lists, share with subs & clients, and get digital sign-off — all in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
