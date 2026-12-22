import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/validation";
import { DemoNote, Reveal, SmartImage, btn } from "@/components/site/ui";

const TITLE = "Product Details | VITAL LUBRICANTS PVT LTD";
const DESCRIPTION =
  "Product overview, applications and enquiry details from VITAL LUBRICANTS PVT LTD, wholesale lubricants and petroleum products supplier in Bhiwandi.";

export const Route = createFileRoute("/products/$productId")({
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
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { productId } = Route.useParams();
  const { data, ready } = useSite();
  const product = data.products.find((item) => item.id === productId && item.published);
  const category = data.categories.find((item) => item.id === product?.categoryId);

  useEffect(() => {
    if (product) document.title = `${product.name} | ${data.company.name}`;
  }, [product, data.company.name]);

  if (!product) {
    return (
      <section className="bg-surface py-28">
        <div className="container-page text-center">
          {ready ? (
            <>
              <h1 className="text-3xl font-semibold text-navy">Product not found</h1>
              <p className="mt-3 text-muted-foreground">
                This product is not available. It may have been removed or unpublished.
              </p>
              <Link to="/products" className={`${btn.petrol} mt-8`}>
                <ArrowLeft className="size-4" aria-hidden />
                Back to Products
              </Link>
            </>
          ) : (
            <div className="mx-auto h-64 max-w-3xl animate-pulse rounded-2xl bg-border" aria-label="Loading product" />
          )}
        </div>
      </section>
    );
  }

  const related = data.products
    .filter((item) => item.published && item.id !== product.id && item.categoryId === product.categoryId)
    .slice(0, 3);

  return (
    <>
      <section className="bg-navy">
        <div className="container-page py-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-silver">
            <Link to="/" className="transition hover:text-gold">
              Home
            </Link>
            <span aria-hidden>/</span>
            <Link to="/products" className="transition hover:text-gold">
              Products
            </Link>
            <span aria-hidden>/</span>
            <span className="text-gold">{product.name}</span>
          </nav>
        </div>
        <div className="h-1 bg-gradient-gold" aria-hidden />
      </section>

      <section className="bg-background py-14 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-3xl shadow-lift lg:sticky lg:top-28">
              <SmartImage src={product.image} alt={product.name} eager className="aspect-[4/3] w-full" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow text-petrol">Product Category</p>
            {category ? (
              <Link
                to="/products"
                search={{ category: category.id }}
                className="mt-2 inline-flex rounded-full bg-gold/15 px-3 py-1 text-sm font-semibold text-navy transition hover:bg-gold/30"
              >
                {category.name}
              </Link>
            ) : (
              <span className="mt-2 inline-flex rounded-full bg-surface px-3 py-1 text-sm font-semibold text-navy">
                Uncategorised
              </span>
            )}
            <h1 className="mt-5 text-3xl font-semibold leading-tight text-navy sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

            <h2 className="mt-10 text-xl font-semibold text-navy">Product Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{product.overview}</p>

            {product.applications.length > 0 ? (
              <>
                <h2 className="mt-10 text-xl font-semibold text-navy">Applications</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {product.applications.map((item) => (
                    <li key={item} className="flex items-start gap-3 rounded-xl bg-surface px-4 py-3 text-sm font-medium text-navy">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-petrol" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="mt-8">
              <DemoNote>
                Sample product for demonstration. Technical details, grades and pack sizes are shared by our team on
                enquiry.
              </DemoNote>
            </div>

            <div className="mt-8 rounded-2xl bg-navy p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-on-dark">Interested in this product?</h2>
              <p className="mt-2 text-sm leading-relaxed text-silver">
                Tell us your requirement and our team will get back to you.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  search={{ interest: category?.name ?? "General Enquiry" }}
                  className={btn.gold}
                >
                  Enquire Now
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <a href={telHref(data.contact.phoneDial)} className={btn.ghostDark}>
                  <Phone className="size-4" aria-hidden />
                  {data.contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-surface py-16 sm:py-20">
          <div className="container-page">
            <h2 className="text-2xl font-semibold text-navy">More in {category?.name ?? "this category"}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to="/products/$productId"
                  params={{ productId: item.id }}
                  className="group overflow-hidden rounded-2xl bg-card shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      className="size-full transition duration-700 group-hover:scale-110"
                    />
                  </div>
                  <p className="p-5 font-display text-base font-semibold text-navy">{item.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
