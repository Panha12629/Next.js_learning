import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

const highlights = [
  "15+ years of industry experience",
  "Microsoft Gold Partner & Cisco Certified",
  "Dedicated account managers for every client",
  "Transparent pricing with no hidden fees",
  "Rapid onboarding in under 48 hours",
  "Local teams across 12 metropolitan areas",
]

export function AboutSection() {
  return (
    <section id="about" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/about-team.jpg"
              alt="NexaTech IT support team collaborating in a modern office"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              About us
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
              Where deep tech meets a human-first approach
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              We are a team of passionate technologists dedicated to simplifying IT for businesses. Our human-centric mindset and passion for using technology to drive real business outcomes set us apart.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              From start-ups to enterprise organizations, we deliver tailored IT solutions with the personal touch of a boutique firm and the capabilities of a national provider.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
