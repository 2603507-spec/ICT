import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/data/site";

const nav = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Reviews", to: "/testimonials" },
  { label: "Gallery", to: "/gallery" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-b border-white/50">
        <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3"
            aria-label={`${business.name} home`}
            onClick={() => setOpen(false)}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-deep text-deep-foreground">
              <Waves className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-base leading-tight font-bold text-deep">
                {business.name}
              </span>
              <span className="hidden text-xs text-muted-foreground sm:block">Brighton seafront</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-deep/75 transition-colors hover:bg-white/70 hover:text-deep"
                activeProps={{ className: "bg-white/80 text-deep" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="outlineDeep" size="sm" className="hidden sm:inline-flex">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" />
                {business.phone}
              </a>
            </Button>
            <Button asChild variant="hero" size="sm" className="hidden sm:inline-flex">
              <Link to="/booking">Book appointment</Link>
            </Button>
            <Button asChild variant="hero" size="icon" className="sm:hidden">
              <a href={business.phoneHref} aria-label={`Call ${business.name}`}>
                <Phone aria-hidden="true" />
              </a>
            </Button>
            <Button
              variant="glass"
              size="icon"
              className="lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="glass border-b border-white/50 lg:hidden">
          <nav aria-label="Mobile" className="container-page grid gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-deep/80 transition-colors hover:bg-white/70"
                activeProps={{ className: "bg-white/80 text-deep" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="hero" size="lg" className="mt-2">
              <Link to="/booking" onClick={() => setOpen(false)}>
                Book appointment
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}