import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FarmPro | Rooted in Trust",
  description: "Connecting global opportunities. Growing India’s agricultural future.",
  icons: { icon: "/farmpro-logo.webp" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
