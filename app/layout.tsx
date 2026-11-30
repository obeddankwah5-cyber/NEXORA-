import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXORA — Create. Transform. Achieve.",
  description: "A smarter workspace for academic and business documents, presentations and invoices.",
  applicationName: "NEXORA"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}