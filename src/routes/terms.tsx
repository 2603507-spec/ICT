import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";

const title = "Terms of Use — Ocean View Dental";
const description =
  "Terms covering appointments, cancellations, pricing and use of the Ocean View Dental concept website.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/terms" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHero
        crumb="Terms"
        eyebrow="Legal"
        title="Terms of Use"
        description="Sample terms for a concept website. Business details, prices and reviews shown across this site are placeholders."
      />
      <Section>
        <div className="max-w-3xl space-y-8 text-muted-foreground">
          <section>
            <h2 className="font-display text-xl font-bold text-deep">Appointments and cancellations</h2>
            <p className="mt-3 leading-relaxed">
              An online request is not a confirmed booking until the practice confirms it by phone. We ask for 24 hours'
              notice to change or cancel an appointment.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-deep">Prices and estimates</h2>
            <p className="mt-3 leading-relaxed">
              Prices shown are illustrative starting points for this concept site. A written estimate is always provided
              after examination and before treatment begins.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-deep">Clinical advice</h2>
            <p className="mt-3 leading-relaxed">
              Nothing on this website is clinical advice for an individual case. If you are in pain or have swelling,
              contact the practice or your local urgent dental service.
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}