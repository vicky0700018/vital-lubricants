import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { useSite } from "@/lib/site-store";
import { telHref, whatsappHref } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { InstagramIcon, WhatsAppIcon, instagramHref } from "./Brand";

function FloatButton({
  href,
  label,
  className,
  external,
  children,
}: {
  href: string;
  label: string;
  className: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative flex size-12 items-center justify-center rounded-full text-on-dark shadow-lift ring-2 ring-on-dark/20 transition duration-300 hover:-translate-y-1 hover:scale-105 sm:size-[3.25rem]",
        className,
      )}
    >
      {children}
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-navy-deep px-2.5 py-1.5 text-xs font-medium text-on-dark opacity-0 shadow-card transition-opacity duration-200 group-hover:opacity-100 md:block">
        {label}
      </span>
    </a>
  );
}

export function FloatingButtons() {
  const { data } = useSite();
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <FloatButton
        href={instagramHref(data.contact.instagram)}
        label="Instagram"
        external
        className="bg-instagram"
      >
        <InstagramIcon className="size-5 sm:size-6" />
      </FloatButton>
      <FloatButton href={whatsappHref(data.contact.whatsapp)} label="WhatsApp" external className="bg-whatsapp">
        <WhatsAppIcon className="size-6 sm:size-7" />
      </FloatButton>
      <FloatButton href={telHref(data.contact.phoneDial)} label="Call Now" className="bg-petrol">
        <Phone className="size-5 sm:size-6" aria-hidden />
      </FloatButton>
    </div>
  );
}
