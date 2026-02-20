import type { Metadata } from "next";
import DeployContent from "./components/DeployContent";

export const metadata: Metadata = {
  title: "Deploy",
  description:
  "Deploy deterministic financial infrastructure with institutional-grade control and compliance. Enterprise deployment for policy-enforced execution.",
  keywords: [
  "deploy",
  "deployment",
  "infrastructure deployment",
  "enterprise deployment",
  "institutional control",
  "compliance deployment",
  "financial infrastructure"],


  openGraph: {
    title: "Deploy — eclyraX",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    url: "https://eclyrax.com/deploy",
    siteName: "eclyraX",
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_100f4324f-1770963535600.png",
      width: 1200,
      height: 630,
      alt: "eclyraX Deploy"
    }],

    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Deploy — eclyraX",
    description:
    "Deterministic financial state infrastructure. Policy-enforced execution, ledger integrity, and institutional-grade control layer.",
    images: ["https://eclyrax.com/og-image.jpg"],
    site: "@eclyraX",
    creator: "@eclyraX"
  },
  alternates: {
    canonical: "https://eclyrax.com/deploy"
  }
};

export default function DeployPage() {
  return <DeployContent />;
}