import { Star } from "lucide-react";
import type { Testimonial } from "@/data/site";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
      <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            aria-hidden="true"
            className={i < testimonial.rating ? "size-4 fill-teal text-teal" : "size-4 text-border"}
          />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-base leading-relaxed text-deep/85">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-deep">
          {testimonial.initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-deep">{testimonial.displayName}</span>
          <span className="block text-xs text-muted-foreground">
            {testimonial.treatment} · Placeholder review
          </span>
        </span>
      </figcaption>
    </figure>
  );
}