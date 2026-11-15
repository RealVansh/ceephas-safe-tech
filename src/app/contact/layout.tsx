import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Request a Quote | Cephas Safe Tech",
  description:
    "Connect with Cephas Safe Tech for factory-direct glove quotes, OEM & private label inquiries, technical data sheets, and custom product configurations.",
  keywords: [
    "contact Cephas Safe Tech",
    "request glove quote",
    "OEM gloves manufacturer India",
    "private label safety gloves",
    "bulk nitrile gloves India",
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
