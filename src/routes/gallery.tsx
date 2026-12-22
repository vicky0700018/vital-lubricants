import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { cn } from "@/lib/utils";
import { PageHero, PartnershipCta, Reveal, SmartImage } from "@/components/site/ui";

const TITLE = "Gallery | Lubricants, Storage and Distribution | VITAL LUBRICANTS";
const DESCRIPTION =
  "Image gallery: lubricant products, oil drums and containers, petroleum storage, machinery, industrial facilities and warehouse distribution.";

export const Route = createFileRoute("/gallery")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" && category ? { category } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

const chip =
  "rounded-full border px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol";

function GalleryPage() {
  const { data } = useSite();
  const { category } = Route.useSearch();
  const categories = Array.from(new Set(data.gallery.map((item) => item.category)));
  const active = category && categories.includes(category) ? category : undefined;
  const items = active ? data.gallery.filter((item) => item.category === active) : data.gallery;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? undefined : items[openIndex];

  const step = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((index) => (index === null ? index : (index + direction + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => setOpenIndex(null), [active]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [openIndex, step]);

  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="Gallery"
        title="Products, Storage and Distribution"
        text="A look at lubricant products, oil drums and containers, petroleum storage, machinery and warehouse operations."
        image="asset:gal-pipeline"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter images by category">
            <Link
              to="/gallery"
              search={{}}
              className={cn(
                chip,
                active ? "border-border bg-card text-navy hover:border-petrol hover:text-petrol" : "border-navy bg-navy text-on-dark",
              )}
            >
              All
            </Link>
            {categories.map((name) => (
              <Link
                key={name}
                to="/gallery"
                search={{ category: name }}
                className={cn(
                  chip,
                  active === name
                    ? "border-navy bg-navy text-on-dark"
                    : "border-border bg-card text-navy hover:border-petrol hover:text-petrol",
                )}
              >
                {name}
              </Link>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Representative industry images used for this demo website.
          </p>

          {items.length === 0 ? (
            <p className="mt-12 rounded-2xl border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
              No images in the gallery yet.
            </p>
          ) : (
            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <li key={item.id}>
                  <Reveal delay={(index % 3) * 60}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      aria-label={`Open image: ${item.title}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol"
                    >
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        className="size-full transition duration-700 group-hover:scale-110"
                      />
                      <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-navy-deep/90 via-navy-deep/20 to-transparent p-5 text-left opacity-100 transition duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                        <span className="eyebrow text-gold">{item.category}</span>
                        <span className="mt-1 font-display text-base font-semibold text-on-dark">{item.title}</span>
                      </span>
                      <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-on-dark/90 text-navy opacity-0 transition duration-300 group-hover:opacity-100">
                        <Expand className="size-4" aria-hidden />
                      </span>
                    </button>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <PartnershipCta />

      {current && openIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="animate-fade fixed inset-0 z-[90] flex flex-col bg-navy-deep/95 backdrop-blur-sm"
          onClick={() => setOpenIndex(null)}
        >
          <div className="flex items-center justify-between gap-4 p-4 text-on-dark sm:p-6">
            <p className="text-sm font-medium text-silver">
              {openIndex + 1} / {items.length}
            </p>
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Close image preview"
              className="flex size-11 items-center justify-center rounded-full border border-on-dark/20 transition hover:border-gold hover:text-gold"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <SmartImage
              key={`img-${current.id}`}
              src={current.image}
              alt={current.title}
              eager
              onClick={(event) => event.stopPropagation()}
              className="animate-pop max-h-full max-w-full rounded-xl object-contain shadow-lift"
            />
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-on-dark/10 text-on-dark backdrop-blur-sm transition hover:bg-gold hover:text-navy-deep sm:left-6"
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-on-dark/10 text-on-dark backdrop-blur-sm transition hover:bg-gold hover:text-navy-deep sm:right-6"
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </div>
          <div className="p-5 text-center">
            <p className="eyebrow text-gold">{current.category}</p>
            <p className="mt-1 font-display text-lg font-semibold text-on-dark">{current.title}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
