import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Emblem } from "@/components/site/Brand";
import { btn } from "@/components/site/ui";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Portal | VITAL LUBRICANTS" },
      { name: "description", content: "Admin portal for the Vital Lubricants website." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLoginPage,
});

// Placeholder: the admin sign-in and dashboard are not built yet.
function AdminLoginPage() {
  return (
    <section className="bg-gradient-navy flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl bg-card p-8 text-center shadow-lift">
        <Emblem className="mx-auto size-14" />
        <h1 className="mt-5 text-xl font-semibold text-navy">VITAL LUBRICANTS – ADMIN PORTAL</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The admin portal is not available yet. It is the next part of this website to be built.
        </p>
        <Link to="/" className={`${btn.petrol} mt-7`}>
          <ArrowLeft className="size-4" aria-hidden />
          Back to Website
        </Link>
      </div>
    </section>
  );
}
