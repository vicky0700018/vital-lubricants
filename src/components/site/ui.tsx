import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { FALLBACK_IMAGE, resolveImage } from "@/lib/images";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/validation";
import { cn } from "@/lib/utils";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-60";
export const btn = {
  gold: cn(btnBase, "bg-gradient-gold text-navy-deep shadow-gold hover:-translate-y-0.5 hover:brightness-105"),
  petrol: cn(btnBase, "bg-petrol text-on-dark shadow-card hover:-translate-y-0.5 hover:bg-industrial"),
  ghostDark: cn(btnBase, "border border-on-dark/30 text-on-dark hover:border-gold hover:bg-on-dark/10"),
  outline: cn(btnBase, "border border-navy/15 bg-card text-navy hover:border-petrol hover:text-petrol"),
};

/** Fades content in the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/** Image that understands stored references and swaps to a stock photo if it fails to load. */
export function SmartImage({
  src,
  alt,
  className,
  eager,
  ...rest
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string; eager?: boolean }) {
  const resolved = resolveImage(src);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [resolved]);
  return (
    <img
      {...rest}
      src={failed ? FALLBACK_IMAGE : resolved}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "light",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className={cn("eyebrow mb-4 flex items-center gap-3 text-gold", align === "center" && "justify-center")}>
          <span className="h-px w-8 bg-gold" aria-hidden />
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={cn(
          "text-3xl font-semibold leading-tight sm:text-4xl",
          tone === "dark" ? "text-on-dark" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {text ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            tone === "dark" ? "text-silver" : "text-muted-foreground",
          )}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}

/** Banner at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  crumb,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  crumb: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <SmartImage src={image} alt="" eager className="absolute inset-0 -z-20 size-full" />
      <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden />
      <div className="grid-lines absolute inset-0 -z-10 opacity-60" aria-hidden />
      <div className="container-page py-20 sm:py-28">
        <nav aria-label="Breadcrumb" className="animate-rise mb-6 flex items-center gap-2 text-xs font-medium text-silver">
          <Link to="/" className="transition hover:text-gold">
            Home
          </Link>
          <span aria-hidden>/</span>
          <span className="text-gold">{crumb}</span>
        </nav>
        <p className="eyebrow animate-rise text-gold" style={{ animationDelay: "80ms" }}>
          {eyebrow}
        </p>
        <h1
          className="animate-rise mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-on-dark sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "160ms" }}
        >
          {title}
        </h1>
        <p
          className="animate-rise mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg"
          style={{ animationDelay: "240ms" }}
        >
          {text}
        </p>
      </div>
      <div className="h-1 bg-gradient-gold" aria-hidden />
    </section>
  );
}

/** Small note that marks demo content as such. */
export function DemoNote({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "inline-flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed",
        tone === "dark"
          ? "border-on-dark/15 bg-on-dark/5 text-silver"
          : "border-gold/40 bg-gold/10 text-navy",
      )}
    >
      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

export const PROCESS_STEPS = [
  {
    title: "Understand Requirements",
    text: "We start by listening to what your business needs: products, quantities and timelines.",
  },
  {
    title: "Product & Supply Discussion",
    text: "We discuss suitable product options and how supply can be arranged for you.",
  },
  {
    title: "Order Coordination",
    text: "Once agreed, we coordinate the order and keep you informed along the way.",
  },
  {
    title: "Customer Support",
    text: "We stay in touch after supply for follow-up requirements and repeat orders.",
  },
];

export function ProcessSteps({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <span
        className={cn("absolute left-0 right-0 top-7 hidden h-px lg:block", dark ? "bg-on-dark/15" : "bg-border")}
        aria-hidden
      />
      {PROCESS_STEPS.map((step, index) => (
        <li key={step.title} className="relative">
          <Reveal delay={index * 90}>
            <span className="relative z-10 flex size-14 items-center justify-center rounded-full bg-gradient-gold font-display text-lg font-semibold text-navy-deep shadow-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className={cn("mt-6 text-lg font-semibold", dark ? "text-on-dark" : "text-navy")}>{step.title}</h3>
            <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-silver" : "text-muted-foreground")}>
              {step.text}
            </p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function PartnershipCta() {
  const { data } = useSite();
  return (
    <section className="relative isolate overflow-hidden bg-gradient-petrol">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-gold/20 blur-3xl"
        aria-hidden
      />
      <div className="container-page flex flex-col items-start gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold">Business Partnership</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-on-dark sm:text-4xl">
            Let's Build a Stronger Business Partnership
          </h2>
          <p className="mt-4 text-base leading-relaxed text-on-dark/80">
            Connect with {data.company.name} to discuss your wholesale product and supply requirements.
          </p>
        </Reveal>
        <Reveal delay={120} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={telHref(data.contact.phoneDial)} className={btn.gold}>
            <Phone className="size-4" aria-hidden />
            Call Now
          </a>
          <Link to="/contact" className={btn.ghostDark}>
            Send an Enquiry
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
