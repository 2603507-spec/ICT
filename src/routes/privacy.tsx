import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { business } from "@/data/site";

const title = "Privacy Policy — Ocean View Dental";
const description =
  "How Ocean View Dental would handle patient enquiries and personal information. Sample policy text for a concept website.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/privacy" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHero
        crumb="Privacy Policy"
        eyebrow="Legal"
        title="Privacy Policy"
        description="Sample policy wording for a concept website. Replace with wording reviewed by your own advisers before going live."
      />
      <Section>
        <div className="max-w-3xl space-y-8 text-muted-foreground">
          <section>
            <h2 className="font-display text-xl font-bold text-deep">What this site collects</h2>
            <p className="mt-3 leading-relaxed">
              This concept website has no backend connected. Details typed into the appointment or contact forms stay in
              your browser and are never transmitted or stored.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-deep">How enquiries would be handled</h2>
            <p className="mt-3 leading-relaxed">
              Once connected to a live system, enquiry details would be used only to contact you about your appointment,
              retained in line with dental record-keeping requirements, and never sold or shared for marketing.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-deep">Your rights</h2>
            <p className="mt-3 leading-relaxed">
              You may request a copy of the information held about you, ask for corrections, or request deletion where
              there is no legal obligation to retain it. Requests go to{" "}
              <a className="text-teal underline" href={`mailto:${business.email}`}>
                {business.email}
              </a>
              .
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}