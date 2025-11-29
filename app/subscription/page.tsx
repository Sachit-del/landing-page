import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Coffee, ArrowRight } from "lucide-react"
import { Footer } from "@/components/footer"

const plans = [
  {
    name: "Starter",
    price: "$15",
    period: "per month",
    description: "Perfect for casual coffee drinkers",
    features: [
      "250g of premium beans monthly",
      "Choice of 3 roast profiles",
      "Free shipping",
      "Cancel anytime",
      "Brewing tips included",
    ],
    popular: false,
  },
  {
    name: "Enthusiast",
    price: "$28",
    period: "per month",
    description: "Our most popular plan for coffee lovers",
    features: [
      "500g of premium beans monthly",
      "Choice of 8 roast profiles",
      "Free shipping",
      "Cancel anytime",
      "Exclusive single-origin options",
      "Expert brewing guides",
      "10% off equipment purchases",
    ],
    popular: true,
  },
  {
    name: "Connoisseur",
    price: "$45",
    period: "per month",
    description: "Ultimate experience for true enthusiasts",
    features: [
      "1kg of premium beans monthly",
      "Full catalog access (15+ profiles)",
      "Priority free shipping",
      "Cancel anytime",
      "Rare micro-lot selections",
      "Personalized roast recommendations",
      "15% off all equipment",
      "Early access to new roasts",
    ],
    popular: false,
  },
]

export default function SubscriptionPage() {
  return (
    <>
      <main className="min-h-screen">
    
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="absolute inset-0 bg-[url('/coffee-beans-texture-pattern.jpg')] opacity-10 bg-cover bg-center" />

          <div className="container relative mx-auto px-4 py-20 md:py-28 lg:py-32">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">
                <Coffee className="h-4 w-4" />
                <span>Flexible Subscription Plans</span>
              </div>

              <h1 className="mb-6 font-serif text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl">
                Choose Your Perfect Coffee Plan
              </h1>

              <p className="text-lg leading-relaxed text-primary-foreground/90 text-pretty md:text-xl">
                All plans include premium beans, free shipping, and the flexibility to pause or cancel anytime. Find the
                perfect match for your coffee ritual.
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>

       
        <section className="py-20 md:py-28 lg:py-36">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
              {plans.map((plan, index) => (
                <Card
                  key={index}
                  className={`relative border-border transition-all hover:shadow-xl ${
                    plan.popular ? "border-accent border-2 shadow-lg" : ""
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1">
                      Most Popular
                    </Badge>
                  )}

                  <CardHeader className="pb-8 pt-6">
                    <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="font-serif text-5xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground ml-2">{plan.period}</span>
                    </div>
                  </CardHeader>

                  <CardContent className="pb-8">
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10">
                            <Check className="h-3.5 w-3.5 text-accent" />
                          </div>
                          <span className="text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter>
                    <Button
                      size="lg"
                      className={`w-full ${plan.popular ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-16 mx-auto max-w-3xl text-center">
              <p className="text-muted-foreground leading-relaxed">
                All plans come with a 100% satisfaction guarantee. Try your first delivery risk-free, and if you're not
                completely satisfied, we'll refund your purchase.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 md:py-28 lg:py-36 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-12 text-center font-serif text-3xl font-bold text-balance md:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Can I change my plan later?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      You can upgrade, downgrade, or modify your subscription at any time through your account
                      dashboard. Changes take effect on your next billing cycle.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">How does shipping work?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      We offer free shipping on all subscription orders. Your coffee is roasted to order and shipped
                      within 48 hours, ensuring maximum freshness. Delivery typically takes 2-3 business days.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Can I pause my subscription?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      Yes! You can pause your subscription for up to 3 months or skip individual deliveries. Just log
                      into your account and adjust your delivery schedule as needed.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">What if I don't like the coffee?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      We stand behind our quality. If you're not satisfied with any delivery, contact us within 7 days
                      and we'll send a replacement or issue a full refund—no questions asked.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

    
        <section className="py-20 md:py-28 lg:py-36">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <div className="rounded-2xl bg-primary p-12 md:p-16 text-primary-foreground relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/coffee-beans-texture-pattern.jpg')] opacity-5 bg-cover bg-center" />

                <div className="relative z-10">
                  <h2 className="mb-4 font-serif text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
                    Start Your Coffee Journey Today
                  </h2>
                  <p className="mb-8 text-lg text-primary-foreground/90 text-pretty leading-relaxed">
                    Join thousands of satisfied subscribers. Get 20% off your first month with code WELCOME20.
                  </p>
                  <Button size="lg" variant="secondary" className="text-lg px-8">
                    Choose Your Plan
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
