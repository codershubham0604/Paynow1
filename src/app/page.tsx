import type { Metadata } from "next";
import HomepageInteractive from "./components/HomepageInteractive";

export const metadata: Metadata = {
  title: "eclyraX — Deterministic Financial Control Infrastructure",
  description:
  "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
  keywords: [
  "financial infrastructure",
  "deterministic execution",
  "financial control layer",
  "ledger integrity",
  "compliance infrastructure",
  "policy enforcement",
  "institutional financial systems",
  "financial state management",
  "compliance-gated execution",
  "enterprise finance stack"],


  openGraph: {
    title: "eclyraX — Deterministic Financial Control Infrastructure",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    url: "https://eclyrax.com",
    siteName: "eclyraX",
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_12a927542-1768557316314.png",
      width: 1200,
      height: 630,
      alt: "eclyraX - Deterministic Financial State Infrastructure"
    }],

    type: "website",
    locale: "en_US"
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
  alternates: {
    canonical: "https://eclyrax.com"
  }
};

export default function Page() {
  return <HomepageInteractive />;
}