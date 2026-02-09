import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How quickly can you onboard our company?",
    answer:
      "Most businesses are fully onboarded within 48 hours. We handle the inventory of your current systems, deploy our monitoring tools, and set up your help desk access. There is zero disruption to your day-to-day operations.",
  },
  {
    question: "Do you offer on-site support, or is everything remote?",
    answer:
      "We offer both. Our remote team resolves the majority of issues within minutes. For hardware repairs, network installations, or complex projects, we dispatch certified engineers to your location, typically within 4 hours.",
  },
  {
    question: "What happens if we experience a critical outage after hours?",
    answer:
      "Our 24/7 help desk is staffed around the clock, including holidays and weekends. Critical issues trigger an immediate response with a 15-minute SLA on our Enterprise plan and a 30-minute SLA on Professional.",
  },
  {
    question: "Can you work alongside our existing internal IT team?",
    answer:
      "Absolutely. Many of our clients use a co-managed model where we augment their internal team with specialized skills like cybersecurity, cloud architecture, and after-hours monitoring.",
  },
  {
    question: "Is there a long-term contract required?",
    answer:
      "We offer both month-to-month and annual agreements. Annual plans come with a discounted rate, but we never lock you into a multi-year commitment. We earn your business every month.",
  },
  {
    question: "How do you ensure the security of our data?",
    answer:
      "We follow industry best practices including SOC 2 Type II compliance, encrypted communications, role-based access controls, and regular third-party security audits. Your data security is our top priority.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            FAQ
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Everything you need to know about our IT support services.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
