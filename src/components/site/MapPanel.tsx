import { MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/data/site";

export function MapPanel() {
  return (
    <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-soft lg:grid-cols-5">
      <div className="p-8 lg:col-span-2 lg:p-10">
        <h3 className="font-display text-2xl font-bold text-deep">Find the practice</h3>
        <address className="mt-4 text-base not-italic text-muted-foreground">
          {business.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
          Metered seafront parking outside; multi-storey two minutes away.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild variant="hero">
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" />
              Click to call
            </a>
          </Button>
          <Button asChild variant="outlineDeep">
            <a href={business.directionsUrl} target="_blank" rel="noreferrer noopener">
              <Navigation aria-hidden="true" />
              Get directions
            </a>
          </Button>
        </div>
      </div>
      <div className="min-h-72 lg:col-span-3">
        <iframe
          title={`Map showing the location of ${business.name} (placeholder map)`}
          src={business.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full min-h-72 border-0"
        />
      </div>
    </div>
  );
}