import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Safety Gloves Catalog | Chemical, Cut Level A–F, Impact & Heat",
  description:
    "Explore Cephas Safe Tech's full range of 27 industrial safety gloves: chemical resistant nitrile, cut-resistant Level A to F, TPR impact protection, food-safe, and high-heat mittens.",
  keywords: [
    "industrial safety gloves catalog",
    "chemical resistant nitrile gloves",
    "cut resistant gloves level A to F",
    "impact resistant work gloves",
    "food contact gloves manufacturer",
    "high heat safety gloves",
    "PPE manufacturer India",
  ],
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
