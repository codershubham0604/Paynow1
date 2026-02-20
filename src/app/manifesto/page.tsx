import type { Metadata } from "next";
import ManifestoContent from "./components/ManifestoContent";

export const metadata: Metadata = {
  title: "Manifesto",
  description:
  "Financial correctness must be enforced at the system layer — not observed after failure. The principles of deterministic financial infrastructure and institutional-grade control.",
  keywords: [
  "manifesto",
  "financial infrastructure",
  "integrity",
  "sovereignty",
  "accountability",
  "governance",
  "control",
  "deterministic execution",
  "financial correctness",
  "system-layer enforcement"],


  openGraph: {
    title: "Manifesto — eclyraX",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    url: "https://eclyrax.com/manifesto",
    siteName: "eclyraX",
    images: [
    {
      url: "https://images.unsplash.com/photo-1633450217408-d833606419c5",
      width: 1200,
      height: 630,
      alt: "eclyraX Manifesto"
    }],

    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Manifesto — eclyraX",
    description:
    "Deterministic financial state infrastructure. Policy-enforced execution, ledger integrity, and institutional-grade control layer.",
    images: ["https://eclyrax.com/og-image.jpg"],
    site: "@eclyraX",
    creator: "@eclyraX"
  },
  alternates: {
    canonical: "https://eclyrax.com/manifesto"
  }
};

export default function ManifestoPage() {
  return <ManifestoContent />;
}