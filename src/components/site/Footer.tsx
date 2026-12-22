import { Link } from "@tanstack/react-router";
import { Lock, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_CREDIT } from "@/lib/site-data";
import { useSite } from "@/lib/site-store";
import { telHref, whatsappHref } from "@/lib/validation";
import { InstagramIcon, Logo, WhatsAppIcon, instagramHref } from "./Brand";

export function Footer() {
  const { data } = useSite();
  const { contact, settings } = data;
  const socials = [
    { label: "Instagram", href: instagramHref(contact.instagram), icon: <InstagramIcon className="size-4" /> },
    { label: "WhatsApp", href: whatsappHref(contact.whatsapp), icon: <WhatsAppIcon className="size-4" /> },
  ];
  const extra = [
    { label: "Facebook", href: settings.facebook },
    { label: "LinkedIn", href: settings.linkedin },
  ].filter((item) => item.href.trim());

  return (
    <footer className="bg-navy-deep text-silver">
      <div className="h-1 bg-gradient-gold" aria-hidden />
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.3fr]">
        <div>
          <Link to="/" aria-label="Home" className="inline-flex">
            <Logo />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{settings.footerText}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-on-dark/15 text-on-dark transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                {item.icon}
              </a>
            ))}
            {extra.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-on-dark transition hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className="eyebrow text-gold">Quick Links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {data.nav
              .filter((item) => item.visible)
              .map((item) => (
                <li key={item.id}>
                  <Link to={item.path} className="transition hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h2 className="eyebrow text-gold">Product Categories</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {data.categories.slice(0, 8).map((category) => (
              <li key={category.id}>
                <Link to="/products" search={{ category: category.id }} className="transition hover:text-gold">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-gold">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <span className="min-w-0 leading-relaxed">{contact.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <a href={telHref(contact.phoneDial)} className="transition hover:text-gold">
                {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-gold" />
              <a
                href={whatsappHref(contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-gold"
              >
                WhatsApp Enquiry
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <a href={`mailto:${contact.email}`} className="min-w-0 break-all transition hover:text-gold">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-on-dark/10">
        <div className="container-page flex flex-col gap-3 py-6 pr-20 text-xs sm:pr-8 lg:flex-row lg:items-center lg:justify-between">
          <p>{settings.copyright}</p>
          <p className="text-on-dark/80">{FOOTER_CREDIT}</p>
          <Link to="/admin/login" className="inline-flex items-center gap-1.5 transition hover:text-gold">
            <Lock className="size-3.5" aria-hidden />
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
