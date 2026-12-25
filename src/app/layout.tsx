import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "PhilocAds | Digital Marketing Agency", template: "%s | PhilocAds" },
  description: "PhilocAds helps businesses attract customers, generate enquiries and build lasting relationships through Meta Ads, Klaviyo email marketing, SEO, content and automation.",
  applicationName: "PhilocAds",
  openGraph: {
    type: "website",
    siteName: "PhilocAds",
    title: "PhilocAds | Digital Marketing Agency",
    description: "Practical digital marketing. Clear business goals.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PhilocAds | Digital Marketing Agency",
    description: "Practical digital marketing. Clear business goals.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-3">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="fixed bottom-4 right-4 z-30 rounded-full bg-[#0b7a43] px-5 py-3 font-semibold text-white shadow-lg">WhatsApp us</a>
      </body>
    </html>
  );
}
