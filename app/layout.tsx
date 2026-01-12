import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import siteMetadata from "@/data/siteMetadata";
import {
  genPageMetadata,
  genJSONLDOrganization,
} from "@/lib/seo";
import JSONLD from "@/components/JSONLD";
import { ToastProvider } from "@/hooks/use-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...genPageMetadata({
    title: siteMetadata.title,
    description: siteMetadata.description,
    image: siteMetadata.socialBanner,
    canonical: siteMetadata.siteUrl,
    authors: [{ name: siteMetadata.author }],
    type: "website",
  }),
  verification: {
    google: siteMetadata.googleSiteVerification,
  },
  icons: siteMetadata.icons || {
    icon: siteMetadata.siteLogo,
    apple: siteMetadata.siteLogo,
  },
  manifest: siteMetadata.manifest || "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const htmlLang = (siteMetadata.locale || "en_US").replace("_", "-").toLowerCase();

  return (
    <html lang={htmlLang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Site-level JSON-LD (Organization) rendered on every page */}
        <JSONLD data={genJSONLDOrganization()} />

        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
