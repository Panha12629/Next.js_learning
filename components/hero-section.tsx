import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck, Clock, Headphones } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-it.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:py-36 lg:py-44">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm">
            Trusted by 500+ businesses nationwide
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl text-balance">
            IT support that keeps your business running
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80 max-w-xl">
            From 24/7 help desk and proactive monitoring to cybersecurity and cloud migrations, we handle your technology so you can focus on growth.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="#contact">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Clock, label: "99.9% Uptime", sub: "Guaranteed SLA" },
              { icon: Headphones, label: "24/7 Support", sub: "Always available" },
              { icon: ShieldCheck, label: "SOC 2 Certified", sub: "Enterprise security" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-lg bg-primary-foreground/10 backdrop-blur-sm px-4 py-3"
              >
                <item.icon className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-primary-foreground">{item.label}</p>
                  <p className="text-xs text-primary-foreground/60">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
