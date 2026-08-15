import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Space_Grotesk, Electrolize } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const electrolize = Electrolize({ subsets: ["latin"], weight: "400", variable: "--font-electrolize", display: "swap" });

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://autheo.dev").replace(/\/$/, "");
const DESCRIPTION =
  "autheo.dev DevHub — Open BSL local-first serverless platform. Automate dev workflows with privacy-first architecture. Lightning-fast developer experience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "autheo.dev DevHub — Automate Developer Workflows",
    template: "%s · autheo.dev DevHub",
  },
  description: DESCRIPTION,
  applicationName: "autheo.dev DevHub",
  openGraph: {
    type: "website",
    siteName: "autheo.dev DevHub",
    url: SITE_URL,
    title: "autheo.dev DevHub — Automate Developer Workflows",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: "autheo.dev DevHub", description: DESCRIPTION },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f3d0f" },
    { media: "(prefers-color-scheme: light)", color: "#f7fef4" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${display.variable} ${electrolize.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-bg font-sans text-fg antialiased">
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-8 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
