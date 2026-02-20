import type { Metadata } from "next";
import SecurityContent from "./components/SecurityContent";

export const metadata: Metadata = {
  title: "Security Architecture",
  description:
  "Structured system integrity across infrastructure, execution layers, and operational access controls. Institutional-grade security architecture for deterministic financial state management.",
  keywords: [
  "security",
  "infrastructure security",
  "data protection",
  "execution integrity",
  "security monitoring",
  "responsible disclosure",
  "access controls",
  "system integrity",
  "security architecture",
  "institutional security"],


  openGraph: {
    title: "Security Architecture — eclyraX",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    url: "https://eclyrax.com/security",
    siteName: "eclyraX",
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_192eca872-1768648176954.png",
      width: 1200,
      height: 630,
      alt: "eclyraX Security"
    }],

    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Architecture — eclyraX",
    description:
    "Deterministic financial state infrastructure. Policy-enforced execution, ledger integrity, and institutional-grade control layer.",
    images: ["https://eclyrax.com/og-image.jpg"],
    site: "@eclyraX",
    creator: "@eclyraX"
  },
  alternates: {
    canonical: "https://eclyrax.com/security"
  }
};

export default function SecurityPage() {
  return <SecurityContent />;
}