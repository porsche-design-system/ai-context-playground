import type { Metadata } from "next";
import "./globals.css";
import { PorscheDesignSystemProvider } from "@porsche-design-system/components-react/ssr";

export const metadata: Metadata = {
  title: "Porsche Design System - AI Context Playground",
  description: "This is a totally clean starting template with zero layout/styling dependencies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scheme-light-dark">
      <body>
        <PorscheDesignSystemProvider>
          {children}
        </PorscheDesignSystemProvider>
      </body>
    </html>
  );
}
