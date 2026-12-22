import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Navigation, Phone, Send } from "lucide-react";
import { newId } from "@/lib/site-data";
import { useSite } from "@/lib/site-store";
import { telHref, validateEnquiry, whatsappHref, type EnquiryErrors, type EnquiryInput } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/site/Brand";
import { useToast } from "@/components/site/Toast";
import { PageHero, Reveal, SectionHeading, btn } from "@/components/site/ui";

const TITLE = "Contact Us | VITAL LUBRICANTS PVT LTD, Bhiwandi";
const DESCRIPTION =
  "Contact VITAL LUBRICANTS PVT LTD in Bhiwandi, Thane, Maharashtra for lubricants, wholesale fuel products and petroleum-related products.";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { interest?: string } => {
    const interest = search["interest"];
    return typeof interest === "string" && interest ? { interest } : {};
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
  component: ContactPage,
});

const field =
  "mt-1.5 w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-navy outline-hidden transition focus:border-petrol focus:ring-3 focus:ring-petrol/20";

function ContactPage() {
  const { data, update } = useSite();
  const { interest } = Route.useSearch();
  const toast = useToast();
  const { contact, company } = data;
  const empty: EnquiryInput = {
    name: "",
    company: "",
    phone: "",
    email: "",
    interest: interest ?? "",
    subject: "",
    message: "",
  };
  const [form, setForm] = useState<EnquiryInput>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);

  const options = Array.from(
    new Set([...data.categories.map((item) => item.name), ...(interest ? [interest] : []), "General Enquiry"]),
  );
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;

  const set = (key: keyof EnquiryInput, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setSent(false);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateEnquiry(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    const saved = update((current) => ({
      ...current,
      enquiries: [
        {
          id: newId("e"),
          name: form.name.trim(),
          company: form.company.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          interest: form.interest,
          subject: form.subject.trim(),
          message: form.message.trim(),
          status: "New" as const,
          createdAt: new Date().toISOString(),
        },
        ...current.enquiries,
      ],
    }));
    if (!saved) {
      toast("Your enquiry could not be saved on this device. Please call or WhatsApp us.", "error");
      return;
    }
    setForm({ ...empty, interest: "" });
    setSent(true);
    toast("Thank you. Your enquiry has been recorded.");
  };

  const input = (key: keyof EnquiryInput, label: string, type = "text", required = true) => (
    <label className="block text-sm font-medium text-navy">
      {label}
      {required ? <span className="text-destructive"> *</span> : null}
      <input
        type={type}
        value={form[key]}
        onChange={(event) => set(key, event.target.value)}
        aria-invalid={errors[key] ? true : undefined}
        className={cn(field, errors[key] && "border-destructive")}
      />
      {errors[key] ? <span className="mt-1 block text-xs text-destructive">{errors[key]}</span> : null}
    </label>
  );

  return (
    <>
      <PageHero
        crumb="Contact Us"
        eyebrow="Contact Us"
        title="Talk to Our Team"
        text="Share your wholesale product and supply requirement and we will get in touch."
        image="asset:contact"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <SectionHeading eyebrow="Business Details" title={company.name} />
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-petrol" aria-hidden />
                <span className="min-w-0 font-medium leading-relaxed text-navy">{contact.address}</span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-petrol" aria-hidden />
                <a href={telHref(contact.phoneDial)} className="font-semibold text-navy transition hover:text-petrol">
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 size-5 shrink-0 text-petrol" aria-hidden />
                <a
                  href={`mailto:${contact.email}`}
                  className="min-w-0 break-all font-semibold text-navy transition hover:text-petrol"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={directions} target="_blank" rel="noopener noreferrer" className={btn.petrol}>
                <Navigation className="size-4" aria-hidden />
                Get Directions
              </a>
              <a href={telHref(contact.phoneDial)} className={btn.gold}>
                <Phone className="size-4" aria-hidden />
                Call Now
              </a>
              <a
                href={whatsappHref(contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className={btn.outline}
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp Enquiry
              </a>
              <a href={`mailto:${contact.email}`} className={btn.outline}>
                <Mail className="size-4" aria-hidden />
                Email Us
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={submit} noValidate className="rounded-2xl bg-card p-6 shadow-card sm:p-10">
              <h2 className="text-2xl font-semibold text-navy">Send an Enquiry</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {input("name", "Full Name")}
                {input("company", "Company Name", "text", false)}
                {input("phone", "Phone Number", "tel")}
                {input("email", "Email Address", "email")}
                <label className="block text-sm font-medium text-navy">
                  Product/Service Interested In<span className="text-destructive"> *</span>
                  <select
                    value={form.interest}
                    onChange={(event) => set("interest", event.target.value)}
                    aria-invalid={errors.interest ? true : undefined}
                    className={cn(field, errors.interest && "border-destructive")}
                  >
                    <option value="">Select an option</option>
                    {options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.interest ? (
                    <span className="mt-1 block text-xs text-destructive">{errors.interest}</span>
                  ) : null}
                </label>
                {input("subject", "Subject")}
                <label className="block text-sm font-medium text-navy sm:col-span-2">
                  Message<span className="text-destructive"> *</span>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(event) => set("message", event.target.value)}
                    aria-invalid={errors.message ? true : undefined}
                    className={cn(field, errors.message && "border-destructive")}
                  />
                  {errors.message ? (
                    <span className="mt-1 block text-xs text-destructive">{errors.message}</span>
                  ) : null}
                </label>
              </div>
              <button type="submit" className={cn(btn.petrol, "mt-7 w-full sm:w-auto")}>
                <Send className="size-4" aria-hidden />
                Submit Enquiry
              </button>
              {sent ? (
                <p role="status" className="mt-4 rounded-lg bg-success/10 px-4 py-3 text-sm font-medium text-navy">
                  Your enquiry has been recorded in this demo. No email has been sent.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </section>

      <section aria-label="Business location map" className="bg-background">
        <iframe
          title="Map showing the Vital Lubricants business location"
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full border-0"
        />
      </section>
    </>
  );
}
