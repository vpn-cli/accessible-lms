import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { StudentProvider } from "@/contexts/StudentContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Accessible LMS",
  description: "An accessible Learning Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <svg
          width="0"
          height="0"
          style={{ position: "absolute" }}
          aria-hidden="true"
        >
          <defs>
            {/* Protanopia filter */}
            <filter id="protanopia" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0.567 0.433 0 0 0
                        0.558 0.442 0 0 0
                        0 0.242 0.758 0 0
                        0 0 0 1 0"
              />
            </filter>
            {/* Deuteranopia filter */}
            <filter id="deuteranopia" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0.625 0.375 0 0 0
                        0.7 0.3 0 0 0
                        0 0.3 0.7 0 0
                        0 0 0 1 0"
              />
            </filter>
            {/* Tritanopia filter */}
            <filter id="tritanopia" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0.95 0.05 0 0 0
                        0 0.433 0.567 0 0
                        0 0.475 0.525 0 0
                        0 0 0 1 0"
              />
            </filter>
          </defs>
        </svg>
        <AccessibilityProvider>
          <StudentProvider>{children}</StudentProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
