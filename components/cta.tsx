import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 md:py-28 lg:py-36">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="rounded-2xl bg-primary p-12 md:p-16 text-primary-foreground relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/coffee-cup-steam-minimal.jpg')] opacity-5 bg-cover bg-center" />

            <div className="relative z-10">
              <h2 className="mb-4 font-serif text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
                Ready to Transform Your Morning?
              </h2>
              <p className="mb-8 text-lg text-primary-foreground/90 text-pretty leading-relaxed">
                Get 20% off your first month when you subscribe today. Cancel anytime, no strings attached.
              </p>
              <Button size="lg" variant="secondary" className="text-lg px-8" >
                Start Your Subscription
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
