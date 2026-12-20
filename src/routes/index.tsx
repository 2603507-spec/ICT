import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Phone, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/Section";
import { ServiceCard } from "@/components/site/ServiceCard";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { FaqList } from "@/components/site/FaqList";
import { MapPanel } from "@/components/site/MapPanel";
import { heroClinic } from "@/data/images";
import smileBefore from "@/assets/smile-before.jpg";
import smileAfter from "@/assets/smile-after.jpg";
import { business, faqs, processSteps, reasons, services, stats, testimonials, trustBadges } from "@/data/site";
import { faqSchema } from "@/lib/seo";

const title = "Ocean View Dental — Brighton Seafront Dental Practice";
const description =
  "Calm, modern dentistry on Brighton seafront. Hygiene, clear aligners, implants and same-day emergency appointments, with prices agreed up front.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-deep text-deep-foreground">
        <img
          src={heroClinic}
          alt="Treatment room at Ocean View Dental overlooking the sea"
          width={1920}
          height={1200}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/25" />
        <div className="relative container-page grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:py-40">
          <div className="reveal lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-semibold tracking-widest uppercase">
              <ShieldCheck className="size-4 text-aqua" aria-hidden="true" />
              Accepting new patients this week
            </p>
            <h1 className="mt-7 max-w-3xl font-display text-4xl leading-[1.05] font-bold text-balance sm:text-6xl lg:text-7xl">
              Dentistry that feels calm, looks precise and never surprises you on price.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-deep-foreground/80">
              {business.name} is a seafront practice in Brighton combining digital diagnostics with unhurried,
              anxiety-aware care — from routine hygiene to implants and clear aligners.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <Link to="/booking">
                  <CalendarCheck aria-hidden="true" />
                  Book an appointment
                </Link>
              </Button>
              <Button asChild variant="glassDark" size="xl">
                <a href={business.phoneHref}>
                  <Phone aria-hidden="true" />
                  {business.phone}
                </a>
              </Button>
            </div>
            <ul className="mt-12 grid gap-x-8 gap-y-3 text-sm text-deep-foreground/75 sm:grid-cols-2">
              {trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-aqua" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <dl className="container-page grid grid-cols-2 gap-8 py-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-bold text-aqua">{stat.value}</span>
                  <span className="mt-2 block text-sm text-deep-foreground/70">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why patients choose us"
              title="A practice built around the parts of dentistry people dread"
              description="No sales pressure, no vague estimates, no rushed chair time. Just clear options and clinicians who explain them."
            />
            <Button asChild variant="outlineDeep" size="lg" className="mt-8">
              <Link to="/about">
                Meet the team
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((reason) => (
              <li
                key={reason.title}
                className="rounded-3xl border border-border bg-card p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1"
              >
                <h3 className="font-display text-lg font-bold text-deep">{reason.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-secondary/60">
        <SectionHeading
          eyebrow="Treatments"
          title="Featured services"
          description="Every treatment is quoted in writing before it starts, with finance available on plans over £500."
        />
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <Button asChild variant="deep" size="lg" className="mt-12">
          <Link to="/services">
            View all services
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Before & after"
              title="Results that look like your own teeth, only better"
              description="Sample case imagery shown for illustration. Every treatment plan starts with a digital simulation so you see the outcome before committing."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { src: smileBefore, label: "Before" },
              { src: smileAfter, label: "After" },
            ].map((item) => (
              <figure key={item.label} className="relative overflow-hidden rounded-3xl shadow-lift">
                <img
                  src={item.src}
                  alt={`Illustrative ${item.label.toLowerCase()} cosmetic dentistry example`}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={900}
                  className="aspect-4/5 size-full object-cover"
                />
                <figcaption className="glass absolute bottom-4 left-4 rounded-full px-3.5 py-1.5 text-xs font-semibold text-deep">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-gradient-deep text-deep-foreground">
        <SectionHeading eyebrow="How it works" title="Four steps, no guesswork" />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.step} className="glass-dark rounded-3xl p-7">
              <span className="font-display text-3xl font-bold text-aqua">{step.step}</span>
              <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-deep-foreground/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Patient reviews" title="What people say" />
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="size-4 fill-teal text-teal" aria-hidden="true" />
            Placeholder reviews — sample content, not real patients
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/60">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="Answers before you call" />
            <Button asChild variant="outlineDeep" className="mt-8">
              <Link to="/faq">See all FAQs</Link>
            </Button>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs.slice(0, 4)} />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Visit us" title="On the seafront, easy to reach" />
        <div className="mt-12">
          <MapPanel />
        </div>
        <div className="mt-12 flex flex-col items-start gap-4 rounded-3xl bg-gradient-deep p-8 text-deep-foreground shadow-lift sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-bold">Ready when you are</h2>
            <p className="mt-2 text-deep-foreground/75">Book online in under a minute, or call and speak to a human.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/booking">Book appointment</Link>
            </Button>
            <Button asChild variant="glassDark" size="lg">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
