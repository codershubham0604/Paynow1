import type { Metadata } from "next";
import GovernanceContent from "./components/GovernanceContent";

export const metadata: Metadata = {
  title: "Governance",
  description:
  "Defined control structure governing policy enforcement, operational integrity, and accountability across financial state transitions. Institutional governance framework for deterministic financial infrastructure.",
  keywords: [
  "governance",
  "control ownership",
  "risk supervision",
  "policy governance",
  "accountability",
  "oversight",
  "financial state transitions",
  "operational integrity",
  "policy enforcement",
  "institutional governance"],


  openGraph: {
    title: "Governance — eclyraX",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    url: "https://eclyrax.com/governance",
    siteName: "eclyraX",
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_1754ce1d7-1768239798757.png",
      width: 1200,
      height: 630,
      alt: "eclyraX Governance"
    }],

    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Governance — eclyraX",
    description:
    "Deterministic financial state infrastructure. Policy-enforced execution, ledger integrity, and institutional-grade control layer.",
    images: ["https://eclyrax.com/og-image.jpg"],
    site: "@eclyraX",
    creator: "@eclyraX"
  },
  alternates: {
    canonical: "https://eclyrax.com/governance"
  }
};

export default function GovernancePage() {
  return <GovernanceContent />;
}