import type { Metadata, Viewport } from "next";
import "@/styles/index.css";
import "@/styles/tailwind.css";
import React, { useState } from "react";
import LayoutWrapper from "./components/LayoutWrapper";
import AccessInfrastructureModal from "./components/AccessInfrastructureModal";
import NavBar from '@/app/components/NavBar';

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eclyrax.com"),

  title: {
    default: "eclyraX — Deterministic Financial Control Infrastructure",
    template: "%s | eclyraX"
  },

  description:
  "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",

  keywords: [
  "financial control infrastructure",
  "financial infrastructure",
  "deterministic financial state",
  "deterministic execution",
  "financial control layer",
  "ledger integrity",
  "compliance infrastructure",
  "policy enforcement",
  "enterprise finance stack",
  "institutional finance infrastructure",
  "institutional financial systems",
  "financial state management",
  "compliance-gated execution"],

  authors: [{ name: "eclyraX" }],
  creator: "eclyraX",
  publisher: "eclyraX",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eclyrax.com",
    siteName: "eclyraX",
    title: "eclyraX — Deterministic Financial Control Infrastructure",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_12a927542-1768557316314.png",
      width: 1200,
      height: 630,
      alt: "eclyraX - Deterministic Financial State Infrastructure"
    }]

  },

  twitter: {
    card: "summary_large_image",
    title: "eclyraX — Deterministic Financial Control Infrastructure",
    description:
    "Deterministic financial state infrastructure. Policy-enforced execution, ledger integrity, and institutional-grade control layer.",
    images: ["https://eclyrax.com/og-image.jpg"],
    site: "@eclyraX",
    creator: "@eclyraX"
  },

  icons: {
    icon: [
    { url: "/icon.svg", type: "image/svg+xml" },
    { url: "/favicon.svg", type: "image/svg+xml" }],

    shortcut: "/favicon.svg",
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }]
  },

  alternates: {
    canonical: "https://eclyrax.com"
  }
};

export default function RootLayout({
  children

}: {children: React.ReactNode;}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "eclyraX",
    url: "https://eclyrax.com",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_185f952e2-1771538300386.png",
    description:
    "Deterministic financial state infrastructure for institutional control. Policy-enforced execution, ledger integrity.",
    sameAs: []
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{
          __html: `
            @font-face {
              font-family: 'Inter';
              font-style: normal;
              font-weight: 100 900;
              font-display: swap;
              src: url(https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2) format('woff2');
              unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
            }
          `
        }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }} />
</head>
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
</body>
    </html>);

}

function LayoutContent({ children }: {children: React.ReactNode;}) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <NavBar onOpenModal={() => setIsModalOpen(true)} />
      {children}
      <AccessInfrastructureModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>);

}