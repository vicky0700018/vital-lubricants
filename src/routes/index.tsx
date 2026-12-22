import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Droplets,
  Handshake,
  Mail,
  MapPin,
  MessageSquareText,
  Navigation,
  Phone,
  Quote,
  ShieldCheck,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/validation";
import { cn } from "@/lib/utils";
import {
  DemoNote,
  PartnershipCta,
  ProcessSteps,
  Reveal,
  SectionHeading,
  SmartImage,
  btn,
} from "@/components/site/ui";

const TITLE = "VITAL LUBRICANTS PVT LTD | Lubricants Supplier in Bhiwandi, Maharashtra";
const DESCRIPTION =
  "Wholesale lubricants and petroleum products supplier in Bhiwandi, Thane. Industrial lubricant supply, wholesale fuel products and petroleum-related products in Maharashtra.";

export const Route = createFileRoute("/")({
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
  component: HomePage,
});

const HIGHLIGHTS = [
  {
    icon: Droplets,
    title: "Lubricant & Petroleum Products",
    text: "A focused range covering lubricants, fuel and related petroleum products.",
  },
  {
    icon: Warehouse,
    title: "Wholesale Distribution",
    text: "Structured wholesale supply for trade buyers and business customers.",
  },
  {
    icon: Briefcase,
    title: "Business Supply Solutions",
    text: "Supply discussions shaped around each business's actual requirement.",
  },
  {
    icon: Users,
    title: "Customer-Focused Approach",
    text: "Clear communication and attention from first enquiry to follow-up.",
  },
];

const REASONS = [
  { icon: Briefcase, title: "Professional Business Approach", text: "Organised, business-like handling of every enquiry and order." },
  { icon: Truck, title: "Wholesale Supply Focus", text: "Our operations are built around wholesale distribution." },
  { icon: ShieldCheck, title: "Quality-Conscious Operations", text: "Care in how products are sourced, handled and supplied." },
  { icon: Users, title: "Customer Relationships", text: "We value the people and businesses we work with." },
  { icon: MessageSquareText, title: "Responsive Communication", text: "Prompt, clear replies on phone, WhatsApp and email." },
  { icon: Handshake, title: "Long-Term Business Partnerships", text: "We aim for ongoing supply relationships, not one-off sales." },
];

const TARGET_INDUSTRIES = [
  { name: "Automotive", image: "asset:ind-automotive" },
  { name: "Manufacturing", image: "asset:ind-manufacturing" },
  { name: "Industrial Engineering", image: "asset:ind-engineering" },
  { name: "Transportation & Logistics", image: "asset:ind-transport" },
  { name: "Commercial Operations", image: "asset:ind-operations" },
  { name: "Infrastructure & Machinery", image: "asset:ind-heavy" },
];

function HomePage() {
  const { data } = useSite();
  const { hero, company, contact } = data;
  const testimonials = data.testimonials.filter((item) => item.published);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-navy-deep lg:min-h-[calc(100svh-6.75rem)]">
        <SmartImage
          src={hero.image}
          alt="Petroleum storage terminal with oil drums at dusk"
          eager
          className="absolute inset-0 -z-20 size-full"
        />
        <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy-deep to-transparent" aria-hidden />
        {hero.showFloatingShapes ? (
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
            <span className="animate-drift absolute right-[8%] top-[16%] size-40 rounded-full border border-gold/40 sm:size-64" />
            <span
              className="animate-drift absolute right-[18%] top-[30%] size-24 rounded-full bg-gold/15 blur-2xl sm:size-40"
              style={{ animationDelay: "-3s" }}
            />
            <span
              className="animate-drift absolute bottom-[18%] right-[30%] hidden size-3 rounded-full bg-gold sm:block"
              style={{ animationDelay: "-5s" }}
            />
            <span
              className="animate-drift absolute left-[6%] top-[12%] hidden h-24 w-px bg-linear-to-b from-gold to-transparent lg:block"
              style={{ animationDelay: "-2s" }}
            />
          </div>
        ) : null}

        <div className="container-page py-20 sm:py-24">
          <div className="max-w-3xl">
            {hero.showLabel ? (
              <p className="eyebrow animate-rise flex items-center gap-3 text-gold">
                <span className="h-px w-10 bg-gold" aria-hidden />
                {hero.label}
              </p>
            ) : null}
            <h1
              className="animate-rise mt-6 text-4xl font-semibold leading-[1.08] text-on-dark sm:text-5xl lg:text-[4rem]"
              style={{ animationDelay: "120ms" }}
            >
              {hero.title}
            </h1>
            {hero.showDescription ? (
              <p
                className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-on-dark/80 sm:text-lg"
                style={{ animationDelay: "240ms" }}
              >
                {hero.description}
              </p>
            ) : null}
            {hero.showButtons ? (
              <div
                className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "360ms" }}
              >
                <Link to="/products" className={btn.gold}>
                  {hero.primaryCta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link to="/contact" className={btn.ghostDark}>
                  {hero.secondaryCta}
                </Link>
              </div>
            ) : null}
          </div>
        </div>

        {hero.showScrollHint ? (
          <a
            href="#introduction"
            aria-label="Scroll to company introduction"
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-on-dark/70 transition hover:text-gold sm:flex"
          >
            <span className="flex h-9 w-5 justify-center rounded-full border border-on-dark/40 pt-1.5">
              <span className="animate-scroll-dot size-1 rounded-full bg-gold" />
            </span>
            Scroll
          </a>
        ) : null}
      </section>

      {/* Company facts strip */}
      <section aria-label="Company facts" className="border-b border-border bg-card">
        <dl className="container-page grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { label: "Business", value: "Wholesale Distribution" },
            { label: "Location", value: "Bhiwandi, Thane, Maharashtra" },
            { label: "Incorporated", value: company.incorporated },
          ].map((fact) => (
            <div key={fact.label} className="py-5 sm:px-6 sm:first:pl-0">
              <dt className="eyebrow text-petrol">{fact.label}</dt>
              <dd className="mt-1.5 font-display text-base font-semibold text-navy">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 1. Company introduction */}
      <section id="introduction" className="scroll-mt-24 bg-background py-20 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-gold/50" aria-hidden />
            <SmartImage
              src={data.about.image}
              alt="Lubricant drums on warehouse racking"
              className="relative aspect-[4/3] w-full rounded-2xl shadow-lift"
            />
            <div className="absolute -bottom-6 right-4 max-w-[15rem] rounded-xl bg-navy p-5 shadow-lift sm:right-8">
              <BadgeCheck className="size-6 text-gold" aria-hidden />
              <p className="mt-2 text-sm font-medium leading-snug text-on-dark">
                Private limited company registered in India
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Company Introduction"
              title="Your Trusted Partner in Lubricant & Energy Product Distribution"
              text={company.overview}
            />
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{company.description}</p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                { title: "Business Focus", text: "Lubricants, fuel and related petroleum products." },
                { title: "Distribution Approach", text: "Wholesale supply coordinated around your requirement." },
                { title: "Customer Commitment", text: "Responsive service and lasting relationships." },
              ].map((item) => (
                <li key={item.title} className="border-l-2 border-gold pl-4">
                  <h3 className="text-sm font-semibold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ul>
            <Link to="/about" className={cn(btn.petrol, "mt-9")}>
              More About Us
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 2. Business highlights */}
      <section className="relative isolate overflow-hidden bg-gradient-navy py-20 sm:py-24">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Business Highlights"
              title="What Vital Lubricants Focuses On"
              tone="dark"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="group h-full rounded-2xl border border-on-dark/10 bg-on-dark/5 p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:bg-on-dark/10">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-gold/15 text-gold transition duration-300 group-hover:bg-gold group-hover:text-navy-deep">
                    <item.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-on-dark">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product categories */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Product Categories"
              title="Lubricants and Petroleum Products for Business Supply"
              text="Browse the categories we are set up to discuss with wholesale buyers."
            />
            <DemoNote>Proposed demo categories, subject to confirmation by the company.</DemoNote>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.categories.map((category, index) => (
              <Reveal key={category.id} delay={(index % 4) * 70}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={category.image}
                      alt={category.name}
                      className="size-full transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-navy-deep/70 to-transparent" aria-hidden />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-navy">{category.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                    <Link
                      to="/products"
                      search={{ category: category.id }}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-petrol transition hover:gap-3 hover:text-industrial"
                    >
                      Explore More
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why choose us */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.4fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A Supply Partner That Takes Your Business Seriously"
              text="Six principles guide the way we work with every wholesale customer."
            />
            <Link to="/contact" className={cn(btn.gold, "mt-8")}>
              Discuss Your Requirement
            </Link>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {REASONS.map((item, index) => (
              <li key={item.title} className="group bg-card p-7 transition duration-300 hover:bg-surface">
                <Reveal delay={(index % 2) * 80}>
                  <div className="flex items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-petrol/10 text-petrol transition duration-300 group-hover:bg-petrol group-hover:text-on-dark">
                      <item.icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-silver">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Where Lubricants and Fuel Keep Work Moving"
            />
            <DemoNote>Representative industry applications, not a list of existing customers.</DemoNote>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TARGET_INDUSTRIES.map((industry, index) => (
              <Reveal key={industry.name} delay={(index % 3) * 80}>
                <Link
                  to="/industries"
                  className="group relative block aspect-[16/11] overflow-hidden rounded-2xl shadow-card"
                >
                  <SmartImage
                    src={industry.image}
                    alt={industry.name}
                    className="size-full transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/30 to-transparent" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-6">
                    <span className="font-display text-xl font-semibold text-on-dark">{industry.name}</span>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep transition duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Business approach */}
      <section className="relative isolate overflow-hidden bg-navy py-20 sm:py-28">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our Business Approach"
              title="A Clear Four-Step Way of Working"
              text="From first conversation to continued support, every stage is straightforward."
              tone="dark"
            />
          </Reveal>
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* 7. Gallery preview */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Gallery" title="Products, Storage and Distribution in Pictures" />
            <Link to="/gallery" className={cn(btn.outline, "shrink-0")}>
              View Full Gallery
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
            {data.gallery.slice(0, 6).map((item, index) => (
              <Reveal
                key={item.id}
                delay={(index % 3) * 70}
                className={cn(index === 0 && "col-span-2 lg:row-span-2", index === 5 && "col-span-2 lg:col-span-1")}
              >
                <Link
                  to="/gallery"
                  className={cn(
                    "group relative block h-full overflow-hidden rounded-2xl",
                    index === 0 ? "aspect-[4/3] lg:aspect-auto" : "aspect-[4/3]",
                    index === 5 && "aspect-[16/9] lg:aspect-[4/3]",
                  )}
                >
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="size-full transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 flex items-end bg-linear-to-t from-navy-deep/85 via-transparent to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                    <span className="text-sm font-semibold text-on-dark">{item.title}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sample testimonials */}
      {data.settings.showTestimonials && testimonials.length > 0 ? (
        <section className="bg-surface py-20 sm:py-24">
          <div className="container-page">
            <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow="Testimonials" title="What Customers Say" />
              <DemoNote>Sample testimonials for layout only. These are not real customer reviews.</DemoNote>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item, index) => (
                <Reveal key={item.id} delay={index * 80}>
                  <figure className="flex h-full flex-col rounded-2xl bg-card p-7 shadow-card">
                    <Quote className="size-7 text-gold" aria-hidden />
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-6 border-t border-border pt-4">
                      <p className="text-sm font-semibold text-navy">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 8. Partnership CTA */}
      <PartnershipCta />

      {/* 9. Contact preview */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title="Visit or Reach Our Bhiwandi Office"
              text="Speak with our team about lubricants, wholesale fuel products and related supply."
            />
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-petrol/10 text-petrol">
                  <Phone className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow text-muted-foreground">Phone</p>
                  <a href={telHref(contact.phoneDial)} className="mt-1 block font-semibold text-navy transition hover:text-petrol">
                    {contact.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-petrol/10 text-petrol">
                  <Mail className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block break-all font-semibold text-navy transition hover:text-petrol"
                  >
                    {contact.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-petrol/10 text-petrol">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow text-muted-foreground">Address</p>
                  <p className="mt-1 font-medium leading-relaxed text-navy">{contact.address}</p>
                </div>
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={directions} target="_blank" rel="noopener noreferrer" className={btn.petrol}>
                <Navigation className="size-4" aria-hidden />
                Get Directions
              </a>
              <Link to="/contact" className={btn.outline}>
                Contact Page
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-2xl border border-border shadow-card">
            <iframe
              title="Map showing the Vital Lubricants business location"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 lg:h-full lg:min-h-[26rem]"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
