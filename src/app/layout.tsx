import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HADI.agency — We Sell Certainty, Not Code",
  description:
    "Validate your IT idea in 14 days. We test your product-market fit using real ads and community feedback. Get your CAC and unit economics before you write a single line of code.",
  keywords: [
    "startup validation",
    "product-market fit",
    "idea validation",
    "CAC",
    "unit economics",
    "marketing agency",
  ],
  openGraph: {
    title: "HADI.agency — We Sell Certainty, Not Code",
    description:
      "Validate your IT idea in 14 days with real data, not surveys.",
    type: "website",
    url: "https://hadi.agency",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
