import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { ServiceCard } from "@/components/site/ServiceCard";
import { business, processSteps, services } from "@/data/site";
import { breadcrumbSchema } from "@/components/site/JsonLd";

const title = "Dental Services in Brighton — Ocean View Dental";
const description =
  "Hygiene, clear aligners, implants, whitening, children's dentistry and same-day emergency care, each quoted in writing before treatment.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Treatments"
        title="Care for every stage, priced before it starts"
        description="Six core treatment areas, delivered by the same small team so nothing gets lost between appointments."
      />

      <Section>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/60">
        <SectionHeading eyebrow="What to expect" title="The same process for every treatment" />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.step} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
              <span className="font-display text-3xl font-bold text-teal">{step.step}</span>
              <h3 className="mt-4 font-display text-lg font-bold text-deep">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild variant="hero" size="lg">
            <Link to="/booking">Book an appointment</Link>
          </Button>
          <Button asChild variant="outlineDeep" size="lg">
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" />
              {business.phone}
            </a>
          </Button>
        </div>
      </Section>
    </>
  );
}