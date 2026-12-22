import { resolveImage } from "@/lib/images";
import { useSite } from "@/lib/site-store";
import { cn } from "@/lib/utils";

/** Hexagonal emblem with an oil drop. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        d="M24 2.5 42.6 13.25v21.5L24 45.5 5.4 34.75v-21.5L24 2.5Z"
        fill="var(--navy)"
        stroke="var(--gold)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M24 10.5c5 6.4 8 10.6 8 14.9a8 8 0 0 1-16 0c0-4.3 3-8.5 8-14.9Z" fill="var(--gold)" />
      <path
        d="M20 25.6a4.2 4.2 0 0 0 3.6 4.2"
        fill="none"
        stroke="var(--navy)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M13 36.5h22" stroke="var(--silver)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  const { data } = useSite();
  const [first, ...rest] = data.company.shortName.split(" ");
  return (
    <span className="flex min-w-0 items-center gap-3">
      {data.company.logo ? (
        <img
          src={resolveImage(data.company.logo)}
          alt=""
          className="size-10 shrink-0 rounded-lg bg-on-dark object-contain p-0.5"
        />
      ) : (
        <Emblem className="size-10 shrink-0" />
      )}
      <span className="min-w-0 leading-none">
        <span className="block truncate font-display text-lg font-bold tracking-[0.14em] text-on-dark">
          {first}
        </span>
        <span
          className={cn(
            "mt-1 block truncate text-[0.62rem] font-semibold tracking-[0.34em] text-gold",
            compact && "hidden sm:block",
          )}
        >
          {rest.join(" ") || "LUBRICANTS"}
        </span>
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.12 8.12 0 0 1 6.88 12.45 8.13 8.13 0 0 1-11.1 2.6l-.3-.18-3.02.88.9-2.94-.2-.31A8.12 8.12 0 0 1 12.04 3.8Zm-3.3 3.9c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.42 1.03 2.59.12.17 1.76 2.8 4.33 3.82 2.14.84 2.58.68 3.04.63.46-.04 1.5-.61 1.7-1.2.22-.6.22-1.1.15-1.21-.06-.1-.23-.17-.48-.3-.25-.12-1.5-.74-1.72-.82-.23-.09-.4-.13-.57.12-.17.25-.65.82-.8.99-.14.17-.3.19-.54.06-.25-.12-1.06-.39-2.02-1.24a7.5 7.5 0 0 1-1.4-1.74c-.14-.25-.01-.38.11-.5.12-.12.25-.3.38-.44.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.07-.12-.56-1.36-.78-1.86-.2-.47-.4-.44-.57-.45h-.54Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** The Instagram address to open; the plain Instagram site until the admin adds a profile. */
export function instagramHref(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "https://www.instagram.com/";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
