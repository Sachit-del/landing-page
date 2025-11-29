import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Subscription Plans - Bean & Brew",
  description:
    "Choose the perfect coffee subscription plan for you. Flexible options with premium beans, free shipping, and cancel anytime.",
}

export default function SubscriptionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
