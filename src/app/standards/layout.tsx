import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Standards & International Certifications | EN ISO 374, EN 388, EN 407",
  description:
    "Compliance benchmarks and test certificates for Cephas gloves: EN ISO 374-1 (Chemical Type A), EN 388:2016 (Mechanical & Impact 'P'), EN 407:2004 (Thermal Risks), CE, and UKCA.",
  keywords: [
    "EN 388:2016 standard",
    "EN ISO 374-1 chemical resistance",
    "EN 407 thermal risk standard",
    "CE certified gloves India",
    "UKCA certified gloves",
    "TDM-100 cut test levels A to F",
  ],
};

export default function StandardsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
