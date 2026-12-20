import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Waves } from "lucide-react";
import { business, services } from "@/data/site";

const quickLinks = [
  { label: "Services", to: "/services" },
  { label: "About us", to: "/about" },
  { label: "Patient reviews", to: "/testimonials" },
  { label: "Gallery", to: "/gallery" },
  { label: "FAQ", to: "/faq" },
  { label: "Book appointment", to: "/booking" },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 bg-gradient-deep text-deep-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-white/10">
              <Waves className="size-5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold">{business.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-deep-foreground/70">
            {business.tagline}. Preventive, cosmetic and emergency dentistry for Brighton families.
          </p>
          <p className="mt-4 text-xs text-deep-foreground/50">
            Concept website — all business details, reviews and imagery are sample placeholders.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-display text-sm font-semibold tracking-widest uppercase">Quick links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-deep-foreground/70 transition-colors hover:text-deep-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-widest uppercase">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm text-deep-foreground/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{business.addressLines.join(", ")}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a className="hover:text-deep-foreground" href={business.phoneHref}>
                {business.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a className="break-all hover:text-deep-foreground" href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </li>
          </ul>
          <p className="mt-6 text-xs text-deep-foreground/50">
            Popular: {services.slice(0, 3).map((s) => s.title).join(" · ")}
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-widest uppercase">Opening hours</h2>
          <dl className="mt-5 space-y-3 text-sm">
            {business.hours.map((h) => (
              <div key={h.day} className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <dt className="text-deep-foreground/70">{h.day}</dt>
                <dd className="font-medium">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-deep-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-deep-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-deep-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}