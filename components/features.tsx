import { Card, CardContent } from "@/components/ui/card"
import { Package, Calendar, Leaf, Truck, Award, Heart } from "lucide-react"

const features = [
  {
    icon: Package,
    title: "Fresh Beans",
    description:
      "Sourced from the finest coffee farms and roasted within 48 hours of delivery for maximum freshness and flavor.",
  },
  {
    icon: Calendar,
    title: "Flexible Plans",
    description:
      "Choose weekly, bi-weekly, or monthly deliveries. Pause, skip, or cancel your subscription anytime with no fees.",
  },
  {
    icon: Leaf,
    title: "Sustainable Sourcing",
    description: "We partner with ethical farms that prioritize environmental sustainability and fair trade practices.",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description:
      "Complimentary shipping on all subscription orders. Your coffee arrives fresh at your doorstep, hassle-free.",
  },
  {
    icon: Award,
    title: "Expert Selection",
    description: "Our master roasters curate exceptional single-origin and blend coffees from around the world.",
  },
  {
    icon: Heart,
    title: "Satisfaction Guaranteed",
    description: "Not happy with your coffee? We'll send you a replacement or issue a full refund, no questions asked.",
  },
]

export function Features() {
  return (
    <section className="py-20 md:py-28 lg:py-36">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="mb-4 font-serif text-4xl font-bold text-balance md:text-5xl">Why Coffee Lovers Choose Us</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Experience the perfect cup every morning with our carefully crafted subscription service designed for true
            coffee enthusiasts.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="border-border bg-card transition-all hover:shadow-lg hover:border-accent">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
