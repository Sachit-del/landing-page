import { Button } from "@/components/ui/button"
import { Coffee } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 bg-[url('/coffee-beans-texture-pattern.jpg')] opacity-10 bg-cover bg-center" />

      <div className="container relative mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">
            <Coffee className="h-4 w-4" />
            <span>Freshly Roasted Daily</span>
          </div>

          <h1 className="mb-6 font-serif text-5xl font-bold leading-tight tracking-tight text-balance md:text-6xl lg:text-7xl">
            Start your morning right
          </h1>

          <p className="mb-10 text-lg leading-relaxed text-primary-foreground/90 text-pretty md:text-xl">
            Premium coffee beans from around the world, expertly roasted and delivered fresh to your door. Elevate your
            coffee ritual with our flexible subscription plans.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg px-8">
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              View Plans
            </Button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <div className="h-1 w-8 bg-accent rounded-full" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 w-8 bg-accent rounded-full" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 w-8 bg-accent rounded-full" />
              <span>100% Satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
