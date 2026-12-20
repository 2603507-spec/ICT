import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  crumb,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-deep text-deep-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-aqua/25 blur-3xl"
      />
      <div className="container-page relative py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-deep-foreground/60">
            <li>
              <Link to="/" className="hover:text-deep-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4" />
            </li>
            <li aria-current="page" className="text-deep-foreground">
              {crumb}
            </li>
          </ol>
        </nav>
        <p className="text-xs font-semibold tracking-[0.2em] text-aqua uppercase">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-deep-foreground/75">{description}</p>
      </div>
    </section>
  );
}