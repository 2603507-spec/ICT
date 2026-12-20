import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { FaqList } from "@/components/site/FaqList";
import { business, faqs } from "@/data/site";
import { faqSchema } from "@/lib/seo";
import { breadcrumbSchema } from "@/components/site/JsonLd";

const title = "Dental FAQs — Costs, Plans & Appointments | Ocean View Dental";
const description =
  "Answers on new patient costs, payment plans, nervous patient care, parking and same-day dental emergencies in Brighton.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/faq" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        crumb="FAQ"
        eyebrow="Good to know"
        title="The questions we are asked every week"
        description="If your question is not here, the practice team answers the phone during opening hours."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FaqList items={faqs} />
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-3xl bg-gradient-deep p-8 text-deep-foreground shadow-lift">
              <h2 className="font-display text-xl font-bold">Still deciding?</h2>
              <p className="mt-3 text-sm text-deep-foreground/75">
                Book a no-obligation consultation, or call and we will talk it through first.
              </p>
              <div className="mt-7 grid gap-3">
                <Button asChild variant="hero">
                  <Link to="/booking">Book appointment</Link>
                </Button>
                <Button asChild variant="glassDark">
                  <a href={business.phoneHref}>{business.phone}</a>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}