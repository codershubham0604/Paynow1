import type { Metadata } from "next";
import ArchitectureContent from "./components/ArchitectureContent";

export const metadata: Metadata = {
  title: "Architecture",
  description:
  "Policy-enforced execution layer with deterministic state management for institutional financial infrastructure. Explore eclyraX's architectural design.",
  keywords: [
  "architecture",
  "system architecture",
  "deterministic state",
  "policy enforcement",
  "execution layer",
  "financial infrastructure",
  "institutional systems"],


  openGraph: {
    title: "Architecture — eclyraX",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    url: "https://eclyrax.com/architecture",
    siteName: "eclyraX",
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_1f59483ef-1767117201834.png",
      width: 1200,
      height: 630,
      alt: "eclyraX Architecture"
    }],

    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecture — eclyraX",
    description:
    "Deterministic financial state infrastructure. Policy-enforced execution, ledger integrity, and institutional-grade control layer.",
    images: ["https://eclyrax.com/og-image.jpg"],
    site: "@eclyraX",
    creator: "@eclyraX"
  },
  alternates: {
    canonical: "https://eclyrax.com/architecture"
  }
};

export default function ArchitecturePage() {
  return <ArchitectureContent />;
}