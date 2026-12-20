import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { teamPhoto } from "@/data/images";
import { business, stats, team, values } from "@/data/site";
import { breadcrumbSchema } from "@/components/site/JsonLd";

const title = "About Ocean View Dental — Our Story & Team";
const description =
  "Meet the clinicians behind Ocean View Dental: our mission, values and the way we plan treatment for nervous patients.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our story"
        title="A small practice that refused to run like a conveyor belt"
        description="Founded in 2008 above a seafront pharmacy, Ocean View Dental now cares for more than four thousand Brighton patients — with the same unhurried appointments we started with."
      />

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <img
            src={teamPhoto}
            alt={`The clinical team at ${business.name}`}
            loading="lazy"
            decoding="async"
            width={1400}
            height={1000}
            className="aspect-4/3 w-full rounded-3xl object-cover shadow-lift"
          />
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-deep">Our mission</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To make good dentistry ordinary: preventive care that is affordable, explained plainly and delivered
                without pressure, so that complex treatment stays the exception.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-deep">Our vision</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                A city where nobody delays a dental visit out of fear or uncertainty about cost. We measure progress in
                fewer emergency appointments, not more treatment plans.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-secondary/60">
        <SectionHeading eyebrow="Values" title="Three commitments we hold ourselves to" />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h3 className="font-display text-lg font-bold text-deep">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-bold text-teal">{stat.value}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="The team"
          title="Who you'll actually see"
          description="Sample team profiles for this concept site."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <li key={member.name} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
              <span
                aria-hidden="true"
                className="grid size-14 place-items-center rounded-2xl bg-gradient-aqua font-display text-lg font-bold text-deep-foreground"
              >
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-deep">{member.name}</h3>
              <p className="text-sm font-medium text-teal">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}