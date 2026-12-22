import { createFileRoute } from "@tanstack/react-router";
import { Compass, Flag, Gem, HeartHandshake, Scale, ShieldCheck, Sparkles, Target, Users } from "lucide-react";
import { useSite } from "@/lib/site-store";
import {
  DemoNote,
  PageHero,
  PartnershipCta,
  ProcessSteps,
  Reveal,
  SectionHeading,
  SmartImage,
} from "@/components/site/ui";

const TITLE = "About Us | VITAL LUBRICANTS PVT LTD, Bhiwandi";
const DESCRIPTION =
  "About VITAL LUBRICANTS PVT LTD: a private limited company in Bhiwandi, Maharashtra focused on wholesale distribution of lubricants and petroleum products.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const VALUE_ICONS = [Gem, ShieldCheck, Sparkles, Users, Scale, HeartHandshake];

function AboutPage() {
  const { data } = useSite();
  const { about, company, contact } = data;
  const facts = [
    { label: "Company Name", value: company.name },
    { label: "Company Type", value: "Private Limited Company" },
    { label: "Incorporation Date", value: company.incorporated },
    { label: "Company Status", value: `${company.status} (as supplied)` },
    { label: "Business Activity", value: company.activity },
    { label: "Registered Location", value: "Bhiwandi, Thane, Maharashtra, India" },
  ];

  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About Us"
        title={about.heading}
        text="A wholesale distribution company for lubricants, fuel and related petroleum products, based in Bhiwandi, Maharashtra."
        image="asset:gal-forklift"
      />

      {/* About */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionHeading eyebrow="Who We Are" title="Professional Wholesale Supply, Built on Relationships" />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">{about.intro}</p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{company.description}</p>
          </Reveal>
          <Reveal delay={120} className="relative">
            <SmartImage
              src={about.image}
              alt="Inside a lubricant distribution warehouse"
              className="aspect-[5/4] w-full rounded-2xl shadow-lift"
            />
            <span className="absolute -bottom-5 -left-5 hidden size-28 rounded-2xl bg-gradient-gold sm:block" aria-hidden />
            <span className="absolute -right-4 -top-4 hidden size-20 rounded-full border-2 border-petrol sm:block" aria-hidden />
          </Reveal>
        </div>
      </section>

      {/* Company overview */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <SectionHeading eyebrow="Company Overview" title="Company at a Glance" text={about.overview} />
          </Reveal>
          <Reveal delay={120}>
            <dl className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-1 border-b border-border px-6 py-4 last:border-b-0 sm:grid-cols-[13rem_1fr] sm:gap-6"
                >
                  <dt className="text-sm font-medium text-muted-foreground">{fact.label}</dt>
                  <dd className="text-sm font-semibold text-navy">{fact.value}</dd>
                </div>
              ))}
              <div className="grid gap-1 px-6 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-sm font-medium text-muted-foreground">Address</dt>
                <dd className="text-sm font-semibold leading-relaxed text-navy">{contact.address}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="relative isolate overflow-hidden bg-gradient-navy py-20 sm:py-28">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
        <div className="container-page">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Direction" title="Our Vision and Mission" tone="dark" />
            <DemoNote tone="dark">Proposed statements, editable by the company at any time.</DemoNote>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-2xl border border-on-dark/10 bg-on-dark/5 p-8 sm:p-10">
                <span className="flex size-14 items-center justify-center rounded-full bg-gradient-gold text-navy-deep">
                  <Compass className="size-7" aria-hidden />
                </span>
                <h2 className="mt-6 text-2xl font-semibold text-on-dark">Business Vision</h2>
                <p className="mt-4 text-lg leading-relaxed text-silver">{about.vision}</p>
              </article>
            </Reveal>
            <Reveal delay={120}>
              <article className="h-full rounded-2xl border border-gold/40 bg-petrol/30 p-8 sm:p-10">
                <span className="flex size-14 items-center justify-center rounded-full bg-gradient-gold text-navy-deep">
                  <Target className="size-7" aria-hidden />
                </span>
                <h2 className="mt-6 text-2xl font-semibold text-on-dark">Business Mission</h2>
                <p className="mt-4 text-lg leading-relaxed text-silver">{about.mission}</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our Core Values"
              title="The Standards We Hold Ourselves To"
              align="center"
            />
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((value, index) => {
              const Icon = VALUE_ICONS[index % VALUE_ICONS.length] ?? Gem;
              return (
                <Reveal key={value.id} delay={(index % 3) * 80}>
                  <article className="group border-t-2 border-border pt-6 transition duration-300 hover:border-gold">
                    <Icon className="size-7 text-petrol transition duration-300 group-hover:text-gold" aria-hidden />
                    <h3 className="mt-4 text-lg font-semibold text-navy">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our Business Approach"
              title="How We Work With Customers"
              text="A simple, consistent process for every wholesale enquiry."
            />
          </Reveal>
          <div className="mt-14">
            <ProcessSteps tone="light" />
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="bg-background py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-16">
              <Flag className="mx-auto size-8 text-gold" aria-hidden />
              <p className="eyebrow mt-5 text-gold">Our Commitment</p>
              <p className="mx-auto mt-6 max-w-3xl font-display text-xl font-medium leading-relaxed text-on-dark sm:text-2xl">
                {about.commitment}
              </p>
              <span className="absolute -bottom-16 -right-16 size-56 rounded-full border border-gold/30" aria-hidden />
              <span className="absolute -left-10 -top-10 size-40 rounded-full bg-petrol/30 blur-2xl" aria-hidden />
            </div>
          </Reveal>
        </div>
      </section>

      <PartnershipCta />
    </>
  );
}
