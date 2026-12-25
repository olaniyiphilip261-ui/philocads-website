import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";

export default function NotFound() {
  return (
    <Section tone="navy">
      <div className="mx-auto max-w-2xl py-12 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue">404 · Page not found</p>
        <h1 className="mt-5 text-5xl font-bold sm:text-6xl">This page seems to have moved.</h1>
        <p className="mt-6 text-lg leading-8 text-white/75">The link may be outdated, or the page may no longer exist. Let's get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/">Go to homepage</Button><Button href="/contact" variant="outline">Contact PhilocAds</Button></div>
      </div>
    </Section>
  );
}
