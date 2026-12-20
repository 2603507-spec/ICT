import { Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { imageMap } from "@/data/images";
import { business, type Service } from "@/data/site";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-16/10 overflow-hidden">
        <img
          src={imageMap[service.image]}
          alt={`${service.title} at ${business.name}`}
          loading="lazy"
          decoding="async"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-deep">
          From {service.priceFrom}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-xl font-bold text-deep">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
        <ul className="mt-5 space-y-2.5 text-sm text-deep/80">
          {service.benefits.map((benefit) => (
            <li key={benefit} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2 pt-1">
          <Button asChild variant="deep" size="sm">
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" />
              Call about this
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}