// Rules for the demo admin login and the contact enquiry form.

export const DEMO_ADMIN = { email: "admin@vitallubricants.com", password: "Vital@123" } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export type LoginErrors = { email?: string; password?: string; form?: string };

/** Returns no keys when the demo credentials match. */
export function checkLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {};
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Enter your password.";
  if (errors.email || errors.password) return errors;
  if (email.trim().toLowerCase() !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) {
    errors.form = "Incorrect email or password. Use the demo credentials shown below.";
  }
  return errors;
}

export type EnquiryInput = {
  name: string;
  company: string;
  phone: string;
  email: string;
  interest: string;
  subject: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.name.trim();
  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > 100) errors.name = "Name is too long.";
  if (input.company.trim().length > 120) errors.company = "Company name is too long.";
  const digits = input.phone.replace(/[\s\-()+]/g, "");
  if (!digits) errors.phone = "Please enter your phone number.";
  else if (!/^\d{7,15}$/.test(digits)) errors.phone = "Enter a valid phone number (7 to 15 digits).";
  if (!input.email.trim()) errors.email = "Please enter your email address.";
  else if (!isValidEmail(input.email)) errors.email = "Enter a valid email address.";
  if (!input.interest.trim()) errors.interest = "Please choose a product or service.";
  const subject = input.subject.trim();
  if (subject.length < 3) errors.subject = "Please add a short subject.";
  else if (subject.length > 150) errors.subject = "Subject is too long.";
  const message = input.message.trim();
  if (message.length < 10) errors.message = "Please write at least 10 characters.";
  else if (message.length > 2000) errors.message = "Message is too long (2000 characters maximum).";
  return errors;
}

/** Builds a tel: link from a phone number as typed. */
export function telHref(dial: string): string {
  const cleaned = dial.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

/** Builds a WhatsApp link from a number in any format. */
export function whatsappHref(number: string, text?: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
