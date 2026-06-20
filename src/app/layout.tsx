import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "douxsii_web",
  description: "A Next.js Web App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="w-full h-full">
        {children}
      </body>
    </html>
  );
}
