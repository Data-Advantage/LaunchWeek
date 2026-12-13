import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Lexend } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { SECTIONS } from "@/lib/markdown";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://www.launchweek.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "LaunchWeek.ai: Launch your product and keep it running",
  description:
    "A free 5-day go-to-market playbook for founders with a product ready to ship, plus agent templates that keep marketing going after launch day.",
  openGraph: {
    title: "LaunchWeek.ai: Launch your product and keep it running",
    description:
      "Free 5-day go-to-market playbook and agent templates for founders who built a product and now need customers.",
    url: SITE_URL,
    siteName: "LaunchWeek.ai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LaunchWeek.ai: Launch your product and keep it running",
    description:
      "Free 5-day go-to-market playbook and agent templates for founders who built a product and now need customers.",
  },
};

// Organization and WebSite structured data (playbook SEO-05).
const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.buildadataadvantage.com/#organization",
      name: "Data Advantage",
      legalName: "Data Advantage LLC",
      url: "https://www.buildadataadvantage.com",
      sameAs: ["https://github.com/Data-Advantage"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "LaunchWeek.ai",
      url: SITE_URL,
      description: "A free 5-day go-to-market playbook and agent templates to launch your product and keep it running.",
      publisher: { "@id": "https://www.buildadataadvantage.com/#organization" },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${lexend.variable} min-h-screen bg-slate-50 text-slate-900 antialiased font-sans`}
      >
        <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <Link
                href="/"
                className="font-heading text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-brand-600"
              >
                LaunchWeek
                <span className="text-brand-500">.ai</span>
              </Link>

              <nav className="flex items-center gap-1 overflow-x-auto">
                <Link
                  href="/pipeline"
                  className="rounded-md px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
                >
                  Pipeline
                </Link>
                <Link
                  href="/gallery"
                  className="rounded-md px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
                >
                  Gallery
                </Link>
                <Link
                  href="/framework"
                  className="rounded-md px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
                >
                  Framework
                </Link>
                <span className="mx-1 h-4 w-px bg-slate-200" />
                <Link
                  href="/templates"
                  className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
                >
                  Templates
                </Link>
                <Link
                  href="/u/dataadvantage"
                  className="rounded-md bg-brand-500/10 px-3 py-1.5 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-500/20 whitespace-nowrap"
                >
                  @dataadvantage
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
        <main>{children}</main>

        <footer className="mt-24 border-t border-slate-200/60 bg-white">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 py-12">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
              <div>
                <Link
                  href="/"
                  className="font-heading text-base font-bold text-slate-900"
                >
                  LaunchWeek<span className="text-brand-500">.ai</span>
                </Link>
                <p className="mt-1 text-sm text-slate-400">Launch it and keep it running.</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
                <a
                  href="https://www.vibeweek.ai"
                  className="hover:text-slate-700 transition-colors"
                  title="Build your product in 5 days"
                >
                  VibeWeek
                </a>
                <a
                  href="https://www.vibereference.com"
                  className="hover:text-slate-700 transition-colors"
                  title="Choose the workflow and tools"
                >
                  VibeReference
                </a>
                <a
                  href="https://www.buildadataadvantage.com"
                  className="hover:text-slate-700 transition-colors"
                >
                  Data Advantage
                </a>
                <Link href="/policy" className="hover:text-slate-700 transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="hover:text-slate-700 transition-colors">
                  Terms
                </Link>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
              VibeReference helps you choose the workflow and tools. VibeWeek helps you build your product in 5
              days. LaunchWeek helps you launch it and keep it running. Made by Data Advantage LLC.
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
