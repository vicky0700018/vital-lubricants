import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, PackageSearch } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { cn } from "@/lib/utils";
import { DemoNote, PageHero, PartnershipCta, Reveal, SmartImage, btn } from "@/components/site/ui";

const TITLE = "Products | Lubricants and Petroleum Products | VITAL LUBRICANTS";
const DESCRIPTION =
  "Product catalogue of VITAL LUBRICANTS PVT LTD: automotive lubricants, engine oils, industrial oils, hydraulic and gear oils, greases and wholesale fuel products.";

export const Route = createFileRoute("/products/")({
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
  component: ProductsPage,
});

const chip =
  "rounded-full border px-4 py-2 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petrol";
const chipIdle = "border-border bg-card text-navy hover:border-petrol hover:text-petrol";
const chipActive = "border-navy bg-navy text-on-dark";

function ProductsPage() {
  const { data } = useSite();
  const { category } = Route.useSearch();
  const active = data.categories.find((item) => item.id === category);
  const published = data.products.filter((product) => product.published);
  const products = active ? published.filter((product) => product.categoryId === active.id) : published;
  const categoryName = (id: string) => data.categories.find((item) => item.id === id)?.name ?? "Uncategorised";

  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow="Product Catalogue"
        title="Lubricants and Petroleum Products"
        text="Explore the product categories we supply on a wholesale basis. Talk to our team for availability and options that suit your requirement."
        image="asset:gal-pails"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <Link to="/products" search={{}} className={cn(chip, active ? chipIdle : chipActive)}>
                All Products
              </Link>
              {data.categories.map((item) => (
                <Link
                  key={item.id}
                  to="/products"
                  search={{ category: item.id }}
                  className={cn(chip, active?.id === item.id ? chipActive : chipIdle)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <DemoNote>
              Sample products for demonstration. Final product range, grades and pack sizes are confirmed by the
              company on enquiry.
            </DemoNote>
          </div>

          {active ? (
            <div className="mt-10 border-l-2 border-gold pl-5">
              <h2 className="text-2xl font-semibold text-navy">{active.name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{active.description}</p>
            </div>
          ) : null}

          {products.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <PackageSearch className="mx-auto size-10 text-silver" aria-hidden />
              <h2 className="mt-4 text-lg font-semibold text-navy">No products listed here yet</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Send us an enquiry and we will discuss what we can supply in this category.
              </p>
              <Link
                to="/contact"
                {...(active ? { search: { interest: active.name } } : {})}
                className={cn(btn.petrol, "mt-6")}
              >
                Enquire Now
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <Reveal key={product.id} delay={(index % 3) * 70}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                    <Link
                      to="/products/$productId"
                      params={{ productId: product.id }}
                      className="relative block aspect-[4/3] overflow-hidden"
                      aria-label={`View details: ${product.name}`}
                    >
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        className="size-full transition duration-700 group-hover:scale-110"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-sm">
                        {categoryName(product.categoryId)}
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="text-lg font-semibold text-navy">{product.name}</h2>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {product.description}
                      </p>
                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <Link
                          to="/products/$productId"
                          params={{ productId: product.id }}
                          className={cn(btn.outline, "px-3 py-2.5")}
                        >
                          View Details
                        </Link>
                        <Link
                          to="/contact"
                          search={{ interest: categoryName(product.categoryId) }}
                          className={cn(btn.petrol, "px-3 py-2.5")}
                        >
                          Enquire Now
                          <ArrowRight className="size-4" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <PartnershipCta />
    </>
  );
}
