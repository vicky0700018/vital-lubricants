import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { Logo } from "./Brand";
import { btn } from "./ui";

export function Header() {
  const { data } = useSite();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = data.nav.filter((item) => item.visible);
  const linkItems = items.filter((item) => item.path !== "/contact");

  return (
    <>
      <div className="hidden bg-navy-deep text-xs text-silver lg:block">
        <div className="container-page flex h-9 items-center justify-between">
          <p className="truncate">{data.company.tagline}</p>
          <div className="flex shrink-0 items-center gap-6">
            <a href={telHref(data.contact.phoneDial)} className="flex items-center gap-2 transition hover:text-gold">
              <Phone className="size-3.5" aria-hidden />
              {data.contact.phone}
            </a>
            <a href={`mailto:${data.contact.email}`} className="flex items-center gap-2 transition hover:text-gold">
              <Mail className="size-3.5" aria-hidden />
              {data.contact.email}
            </a>
          </div>
        </div>
      </div>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-on-dark/10 bg-navy/95 backdrop-blur-md transition-shadow duration-300",
          scrolled && "shadow-lift",
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <Link to="/" aria-label={`${data.company.shortName} home`} className="min-w-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {linkItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                activeOptions={{ exact: item.path === "/" }}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-on-dark/80 transition hover:text-on-dark"
                activeProps={{ className: "text-gold hover:text-gold" }}
              >
                {item.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gold transition-transform duration-300 group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link to="/contact" className={cn(btn.gold, "hidden px-5 py-2.5 sm:inline-flex")}>
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-on-dark/20 text-on-dark transition hover:border-gold hover:text-gold lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "grid overflow-hidden border-on-dark/10 bg-navy-deep transition-[grid-template-rows,opacity] duration-300 lg:hidden",
            open ? "grid-rows-[1fr] border-t opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0" {...(open ? {} : { inert: true })}>
            <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-4">
              {items.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  activeOptions={{ exact: item.path === "/" }}
                  className="rounded-lg px-4 py-3 text-base font-medium text-on-dark/85 transition hover:bg-on-dark/5"
                  activeProps={{ className: "bg-on-dark/5 text-gold" }}
                >
                  {item.label}
                </Link>
              ))}
              <a href={telHref(data.contact.phoneDial)} className={cn(btn.gold, "mt-3")}>
                <Phone className="size-4" aria-hidden />
                Call {data.contact.phone}
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
