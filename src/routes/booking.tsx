import { createFileRoute } from "@tanstack/react-router";
import { Clock, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { BookingForm } from "@/components/site/BookingForm";
import { business, trustBadges } from "@/data/site";
import { breadcrumbSchema } from "@/components/site/JsonLd";

const title = "Book a Dental Appointment — Ocean View Dental Brighton";
const description =
  "Request an appointment at Ocean View Dental. Choose a preferred date and time and the team confirms by phone within one working hour.";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/booking" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/booking" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Book appointment", path: "/booking" },
          ]),
        ),
      },
    ],
  }),
  component: BookingPage,
});

function BookingPage() {
  return (
    <>
      <PageHero
        crumb="Book appointment"
        eyebrow="Appointments"
        title="Pick a time that works around your day"
        description="Send a request in under a minute. Nothing is charged, and you can change or cancel with 24 hours' notice."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BookingForm />
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-deep">
                <Clock className="size-5 text-teal" aria-hidden="true" />
                Opening hours
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                {business.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4 border-b border-border pb-2 last:border-0">
                    <dt className="text-muted-foreground">{h.day}</dt>
                    <dd className="font-medium text-deep">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl bg-gradient-deep p-8 text-deep-foreground shadow-lift">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <ShieldCheck className="size-5 text-aqua" aria-hidden="true" />
                In pain today?
              </h2>
              <p className="mt-3 text-sm text-deep-foreground/75">
                Emergency slots are held back every morning. Call before 10am and we will do our best to see you today.
              </p>
              <Button asChild variant="hero" className="mt-6">
                <a href={business.phoneHref}>
                  <Phone aria-hidden="true" />
                  {business.phone}
                </a>
              </Button>
              <ul className="mt-7 space-y-2 text-sm text-deep-foreground/70">
                {trustBadges.map((badge) => (
                  <li key={badge} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-aqua" />
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}