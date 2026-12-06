import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Capivue",
  description:
    "Subscription billing, cancellation, and refund terms for Capivue Enterprise Bid Intelligence. Billed via Dodo Payments.",
};

export default function RefundPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}