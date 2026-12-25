import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { GoalPicker } from "@/components/ui/GoalPicker";
import { site, serviceNav } from "@/lib/site";

const steps = [
  { number: "01", title: "Attract the right people", text: "Reach people who are most likely to need what you offer through thoughtful campaigns and useful content." },
  { number: "02", title: "Turn attention into enquiries", text: "Give interested prospects a clear next step, with landing pages, lead forms and follow-up that make it easy to act." },
  { number: "03", title: "Build lasting customer relationships", text: "Stay connected through email marketing, CRM and automation that encourage customers to return." },
];

const summaries = [
  "Facebook and Instagram campaigns built around one clear objective.",
  "Campaigns and automated flows that keep customers coming back.",
  "A clearer website that people and search engines understand.",
  "Useful content that answers questions and builds trust.",
  "Organised customer details and follow-ups that happen.",
];

const faqs = [
  ["Can I start with just one service?", "Yes. Choose the support you need now, and combine services later if it makes sense."],
  ["What should I bring to the first conversation?", "Your website or social page, your main business goal and any questions you have."],
  ["Do you guarantee results?", "No campaign can guarantee an outcome. We agree clear goals and report honestly against them."],
  ["What happens to what I type in the contact form?", "It prepares a WhatsApp message for you to review. This website does not store it."],
];

export default function Home() {
  return (
    <>
      <section className="bg-navy text-white">
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.02] sm:text-7xl">Get found. Win customers. Keep them coming back.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/80">PhilocAds helps businesses attract the right audience, turn interest into enquiries and build lasting customer relationships.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={site.bookingUrl}>Book a strategy call</Button>
              <Button href="/services" variant="outline">See our services</Button>
            </div>
          </div>
          <GoalPicker />
        </Container>
      </section>

      <Section>
        <h2 className="max-w-2xl text-4xl font-bold sm:text-5xl">Services that work on their own or together</h2>
        <ul className="mt-10 border-t border-navy/15">
          {serviceNav.map((service, i) => (
            <li key={service.href} className="border-b border-navy/15">
              <Link href={service.href} className="grid gap-2 py-6 hover:bg-mist sm:px-4 md:grid-cols-2 md:items-center">
                <h3 className="text-2xl font-bold">{service.label}</h3>
                <p className="leading-7 text-navy/70">{summaries[i]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <h2 className="max-w-2xl text-4xl font-bold sm:text-5xl">From first click to repeat customer</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="border-t-4 border-blue pt-5">
              <h3 className="text-2xl font-bold">{step.number}. {step.title}</h3>
              <p className="mt-3 leading-7 text-navy/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-4xl font-bold">Common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="border-b border-navy/15 py-5">
              <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
              <p className="mt-3 leading-7 text-navy/70">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <h2 className="max-w-xl text-4xl font-bold">Tell us what you’re working towards.</h2>
          <Button href={site.bookingUrl}>Start a conversation</Button>
        </div>
      </Section>
    </>
  );
}
