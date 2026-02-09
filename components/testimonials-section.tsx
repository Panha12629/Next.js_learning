import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "COO, Apex Financial Group",
    initials: "SM",
    quote:
      "NexaTech transformed our IT infrastructure. Response times dropped from hours to minutes, and we haven't had a single major outage in over a year.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Director of Operations, Meridian Health",
    initials: "DC",
    quote:
      "Their cybersecurity team identified vulnerabilities we didn't even know existed. The proactive approach gives us real peace of mind with our patient data.",
    rating: 5,
  },
  {
    name: "Jessica Alvarez",
    role: "CEO, Brightpath Education",
    initials: "JA",
    quote:
      "The cloud migration was seamless. Our 200+ staff transitioned to Microsoft 365 with zero downtime. The ongoing support has been exceptional.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Trusted by businesses that demand reliability
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <blockquote className="leading-relaxed text-foreground">
                  {`"${t.quote}"`}
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar className="h-10 w-10 bg-primary text-primary-foreground">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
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
