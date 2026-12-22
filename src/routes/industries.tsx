import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { cn } from "@/lib/utils";
import { DemoNote, PageHero, PartnershipCta, Reveal, SmartImage, btn } from "@/components/site/ui";

const TITLE = "Industries | Industrial Lubricant Supply | VITAL LUBRICANTS";
const DESCRIPTION =
  "Industry applications for lubricants and petroleum products: automotive, manufacturing, heavy machinery, engineering, transportation and industrial operations.";

export const Route = createFileRoute("/industries")({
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
  component: IndustriesPage,
});

function IndustriesPage() {
  const { data } = useSite();

  return (
    <>
      <PageHero
        crumb="Industries"
        eyebrow="Industrial Solutions"
        title="Supply Solutions Across Industry Segments"
        text="Lubricants and petroleum products are part of daily operations in many sectors. These are the segments our wholesale supply is intended to support."
        image="asset:ind-manufacturing"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Industry segments" className="flex flex-wrap gap-2">
              {data.industries.map((industry, index) => (
                <a
                  key={industry.id}
                  href={`#${industry.id}`}
                  className="rounded-full border border-border px-4 py-2 text-sm font-medium text-navy transition hover:border-petrol hover:text-petrol"
                >
                  <span className="mr-2 text-silver">{String(index + 1).padStart(2, "0")}</span>
                  {industry.name}
                </a>
              ))}
            </nav>
            <DemoNote>Illustrative industry segments, not a list of confirmed customers.</DemoNote>
          </div>

          <div className="mt-16 space-y-20 sm:space-y-28">
            {data.industries.map((industry, index) => {
              const flip = index % 2 === 1;
              const related = industry.categoryIds
                .map((id) => data.categories.find((category) => category.id === id))
                .filter((category) => category !== undefined);
              return (
                <article
                  key={industry.id}
                  id={industry.id}
                  className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-0"
                >
                  <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
                    <div className="group relative overflow-hidden rounded-3xl shadow-lift">
                      <SmartImage
                        src={industry.image}
                        alt={industry.name}
                        className="aspect-[16/10] w-full transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-5 top-5 font-display text-6xl font-bold leading-none text-on-dark/90 drop-shadow-lg">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Reveal>
                  <Reveal
                    delay={120}
                    className={cn("relative lg:col-span-5", flip ? "lg:order-1 lg:-mr-12" : "lg:-ml-12")}
                  >
                    <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-10">
                      <p className="eyebrow text-gold">Industry Segment</p>
                      <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl">{industry.name}</h2>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{industry.description}</p>
                      {related.length > 0 ? (
                        <>
                          <h3 className="mt-7 text-sm font-semibold text-navy">Related product categories</h3>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {related.map((category) => (
                              <li key={category.id}>
                                <Link
                                  to="/products"
                                  search={{ category: category.id }}
                                  className="inline-flex rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-industrial transition hover:bg-petrol hover:text-on-dark"
                                >
                                  {category.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                      <Link
                        to="/contact"
                        search={{ interest: industry.name }}
                        className={cn(btn.petrol, "mt-8")}
                      >
                        Enquire for {industry.name}
                        <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PartnershipCta />
    </>
  );
}
