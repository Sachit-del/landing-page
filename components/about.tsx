import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function About() {
  return (
    <section className="py-20 md:py-28 lg:py-36">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="rounded-2xlborder-primary-foreground/20  p-12 md:p-16 text-black relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/coffee-cup-steam-minimal.jpg')] opacity-5 bg-cover bg-center" />

            <div className="relative z-10">
              <h2 className="mb-4 font-serif text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
                Sachit Mohite   
              </h2>
             

              <Button size="lg" variant="secondary" className="text-lg px-8" >
                 <a href="mailto:sachitmohite6@.com">Send Mail</a>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
