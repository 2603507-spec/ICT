import { createFileRoute, Link } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { testimonials } from "@/data/site";
import { breadcrumbSchema } from "@/components/site/JsonLd";

const title = "Patient Reviews — Ocean View Dental";
const description =
  "Sample patient feedback for Ocean View Dental, shown as clearly labelled placeholder reviews on this concept website.";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/testimonials" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/testimonials" },
          ]),
        ),
      },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <>
      <PageHero
        crumb="Reviews"
        eyebrow="Patient feedback"
        title="What treatment here actually feels like"
        description="Reviews below are placeholders written for this concept site. Real verified reviews would be pulled in from Google or a review platform once connected."
      />

      <Section>
        <p className="flex items-start gap-3 rounded-2xl border border-teal/25 bg-accent/40 p-5 text-sm text-deep">
          <Info className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
          Placeholder reviews — no real patient names or quotes are used anywhere on this site.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
        <Button asChild variant="hero" size="lg" className="mt-12">
          <Link to="/booking">Book your appointment</Link>
        </Button>
      </Section>
    </>
  );
}