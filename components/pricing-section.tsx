import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Essential",
    description: "For small teams getting started with managed IT.",
    price: "$49",
    period: "/user/mo",
    features: [
      "24/7 help desk support",
      "Remote troubleshooting",
      "Antivirus & endpoint protection",
      "Monthly health reports",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    description: "For growing businesses that need proactive IT management.",
    price: "$89",
    period: "/user/mo",
    features: [
      "Everything in Essential",
      "Proactive monitoring & patching",
      "Cloud backup & disaster recovery",
      "Network management",
      "Dedicated account manager",
      "Quarterly business reviews",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "Full-service IT partnership for complex environments.",
    price: "Custom",
    period: "",
    features: [
      "Everything in Professional",
      "vCIO & strategic planning",
      "Advanced cybersecurity suite",
      "Compliance & audit support",
      "On-site engineering hours",
      "Priority 15-min SLA",
    ],
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Pricing
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Simple, transparent pricing for every business
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            No hidden fees, no surprise charges. Choose the plan that fits your needs and scale as you grow.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col ${
                plan.highlighted
                  ? "border-primary bg-primary/[0.03] shadow-lg ring-1 ring-primary/20"
                  : "border-border bg-card"
              }`}
            >
              <CardHeader>
                {plan.highlighted && (
                  <span className="mb-2 inline-block self-start rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <CardTitle className="font-heading text-xl">{plan.name}</CardTitle>
                <CardDescription className="leading-relaxed">{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="font-heading text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  asChild
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  <Link href="#contact">
                    {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
