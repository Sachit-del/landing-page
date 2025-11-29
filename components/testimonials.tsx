import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Coffee Enthusiast",
    image: "/professional-woman-portrait.png",
    content:
      "This subscription has transformed my morning routine. The quality is unmatched, and I love discovering new roasts every month. Absolutely worth it!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Remote Worker",
    image: "/professional-man-portrait.png",
    content:
      "As someone who works from home, having premium coffee delivered is a game-changer. The flexible plans fit perfectly with my schedule.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Café Owner",
    image: "/professional-woman-smiling.png",
    content:
      "I've tried many coffee subscriptions, and this is by far the best. The beans are always fresh, and the customer service is exceptional.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 lg:py-36 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="mb-4 font-serif text-4xl font-bold text-balance md:text-5xl">Loved by Coffee Enthusiasts</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Join thousands of happy subscribers who've elevated their coffee experience with us.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mb-6 text-foreground leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
