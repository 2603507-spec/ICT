import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { imageMap } from "@/data/images";
import { gallery } from "@/data/site";
import { breadcrumbSchema } from "@/components/site/JsonLd";

const title = "Practice Gallery — Ocean View Dental";
const description =
  "A look inside Ocean View Dental: the seafront treatment rooms, reception lounge, clinical technology and the team.";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/gallery" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
        ),
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="Inside the practice"
        title="See the room before you sit in the chair"
        description="Familiarity lowers anxiety, so here is the practice as it actually looks on a normal working morning."
      />

      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <li
              key={item.id}
              className={
                index % 5 === 0
                  ? "group overflow-hidden rounded-3xl shadow-soft sm:col-span-2"
                  : "group overflow-hidden rounded-3xl shadow-soft"
              }
            >
              <figure className="relative">
                <img
                  src={imageMap[item.image]}
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={900}
                  className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs font-semibold text-deep">
                  {item.category} · {item.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}