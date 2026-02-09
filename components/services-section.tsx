import {
  Monitor,
  Shield,
  Cloud,
  Server,
  Headphones,
  Settings,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const services = [
  {
    icon: Headphones,
    title: "24/7 Help Desk",
    description:
      "Round-the-clock technical support via phone, email, and chat. Our certified engineers resolve issues fast so your team stays productive.",
  },
  {
    icon: Monitor,
    title: "Managed IT Services",
    description:
      "Proactive monitoring, patching, and maintenance of your entire IT infrastructure. Prevent problems before they impact your business.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Multi-layered threat protection including endpoint security, firewalls, email filtering, and security awareness training for your team.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Seamless migration and management of cloud environments. Microsoft 365, Azure, AWS, and hybrid cloud architectures tailored to your needs.",
  },
  {
    icon: Server,
    title: "Network Infrastructure",
    description:
      "Design, deployment, and management of robust network infrastructure including Wi-Fi, VPN, and structured cabling solutions.",
  },
  {
    icon: Settings,
    title: "IT Consulting",
    description:
      "Strategic technology planning aligned with your business goals. Budgeting, vendor management, and digital transformation roadmaps.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            What we do
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Comprehensive IT services for modern businesses
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Our collection of IT services spans every aspect of your technology needs. Explore how we help businesses thrive.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-heading text-lg">{service.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
