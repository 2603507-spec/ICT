import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { ContactForm } from "@/components/site/ContactForm";
import { MapPanel } from "@/components/site/MapPanel";
import { business } from "@/data/site";
import { breadcrumbSchema } from "@/components/site/JsonLd";

const title = "Contact Ocean View Dental — Brighton Seafront";
const description =
  "Call, email or message Ocean View Dental in Brighton. Address, opening hours, directions and a same-day emergency line.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in touch"
        title="Talk to the practice, not a call centre"
        description="The phone is answered by the team who run the diary. For dental pain, call before 10am for a same-day assessment."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h2 className="font-display text-2xl font-bold text-deep">Practice details</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
                  <address className="not-italic text-muted-foreground">
                    {business.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
                  <a className="font-medium text-deep hover:underline" href={business.phoneHref}>
                    {business.phone}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
                  <a className="font-medium break-all text-deep hover:underline" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
                  <dl className="w-full space-y-2 text-muted-foreground">
                    {business.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-4">
                        <dt>{h.day}</dt>
                        <dd className="font-medium text-deep">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="hero">
                  <a href={business.phoneHref}>
                    <Phone aria-hidden="true" />
                    Click to call
                  </a>
                </Button>
                <Button asChild variant="outlineDeep">
                  <a href={business.directionsUrl} target="_blank" rel="noreferrer noopener">
                    <Navigation aria-hidden="true" />
                    Directions
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        <div className="mt-14">
          <MapPanel />
        </div>
      </Section>
    </>
  );
}