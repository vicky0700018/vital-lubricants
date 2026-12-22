import { describe, expect, it } from "vitest";
import { checkLogin, telHref, validateEnquiry, whatsappHref } from "@/lib/validation";

describe("demo admin login", () => {
  it("accepts the demo credentials", () => {
    expect(checkLogin("admin@vitallubricants.com", "Vital@123")).toEqual({});
  });
  it("rejects a wrong password", () => {
    expect(checkLogin("admin@vitallubricants.com", "vital@123").form).toBeTruthy();
  });
  it("rejects another email", () => {
    expect(checkLogin("someone@vitallubricants.com", "Vital@123").form).toBeTruthy();
  });
  it("asks for missing fields", () => {
    const errors = checkLogin("", "");
    expect(errors.email).toBeTruthy();
    expect(errors.password).toBeTruthy();
  });
});

describe("enquiry form", () => {
  const valid = {
    name: "Asha Patil",
    company: "Patil Motors",
    phone: "98765 43210",
    email: "asha@example.com",
    interest: "Engine Oils",
    subject: "Bulk order",
    message: "We need engine oil in drums every month.",
  };
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });
  it("allows an empty company name", () => {
    expect(validateEnquiry({ ...valid, company: "" })).toEqual({});
  });
  it("rejects a bad email and phone", () => {
    const errors = validateEnquiry({ ...valid, email: "asha@", phone: "12ab" });
    expect(errors.email).toBeTruthy();
    expect(errors.phone).toBeTruthy();
  });
  it("requires name, interest, subject and message", () => {
    const errors = validateEnquiry({ ...valid, name: "", interest: "", subject: "", message: "hi" });
    expect(Object.keys(errors).sort()).toEqual(["interest", "message", "name", "subject"]);
  });
});

describe("contact links", () => {
  it("builds the WhatsApp and call links the client specified", () => {
    expect(whatsappHref("919175955009")).toBe("https://wa.me/919175955009");
    expect(telHref("+919175955009")).toBe("tel:+919175955009");
  });
});
