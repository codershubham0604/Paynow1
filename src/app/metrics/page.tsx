import type { Metadata } from "next";
import MetricsContent from "./components/MetricsContent";

export const metadata: Metadata = {
  title: "Metrics",
  description:
  "Real-time proof and verification metrics for institutional financial control systems. Monitor deterministic execution and policy enforcement.",
  keywords: [
  "metrics",
  "verification metrics",
  "real-time monitoring",
  "proof systems",
  "financial control",
  "institutional metrics",
  "system monitoring"],


  openGraph: {
    title: "Metrics — eclyraX",
    description:
    "Deterministic financial state infrastructure for institutional control. Governance, enforcement, and policy-based execution between application logic and financial rails.",
    url: "https://eclyrax.com/metrics",
    siteName: "eclyraX",
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_1e12632b1-1768170667311.png",
      width: 1200,
      height: 630,
      alt: "eclyraX Metrics"
    }],

    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Metrics — eclyraX",
    description:
    "Deterministic financial state infrastructure. Policy-enforced execution, ledger integrity, and institutional-grade control layer.",
    images: ["https://eclyrax.com/og-image.jpg"],
    site: "@eclyraX",
    creator: "@eclyraX"
  },
  alternates: {
    canonical: "https://eclyrax.com/metrics"
  }
};

export default function MetricsPage() {
  return <MetricsContent />;
}