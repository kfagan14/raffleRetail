import Link from "next/link";
import {
  ClipboardList,
  Camera,
  PenTool,
  Link2,
  FileText,
  Smartphone,
  Hammer,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: ClipboardList,
    title: "Create Punch Lists",
    description:
      "Track items by priority, category, location, and responsible party. Never lose track of open items again.",
  },
  {
    icon: Camera,
    title: "Before & After Photos",
    description:
      "Document issues and completions visually. Side-by-side photo comparisons make progress undeniable.",
  },
  {
    icon: PenTool,
    title: "Client Sign-Off",
    description:
      "Get digital signatures on completed work. No more chasing paper sign-offs or email confirmations.",
  },
  {
    icon: Link2,
    title: "Share with Subs",
    description:
      "Subcontractors update items via shared link. They upload completion photos and mark items done — no login needed.",
  },
  {
    icon: FileText,
    title: "PDF Reports",
    description:
      "Export professional reports with photos, status, and signatures. Ready for inspections and client handoffs.",
  },
  {
    icon: Smartphone,
    title: "Mobile Ready",
    description:
      "Works on any device, in the field. Built for phones and tablets so your crew can update on-site.",
  },
];

const steps = [
  {
    number: "1",
    title: "Create a project",
    description: "Add your job details — name, address, and description.",
  },
  {
    number: "2",
    title: "Build your punch list",
    description:
      "Add items with photos, priorities, locations, and assign to subs.",
  },
  {
    number: "3",
    title: "Share & track",
    description:
      "Send links to subs and clients. Watch items get completed in real time.",
  },
  {
    number: "4",
    title: "Get sign-off",
    description:
      "Client reviews the report and signs off digitally. Job closed.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy">
              <Hammer className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-navy">
              PunchList Pro
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-md px-4 py-2 text-sm font-medium text-navy hover:bg-gray-50 transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="rounded-md bg-orange px-4 py-2 text-sm font-medium text-white hover:bg-orange-hover transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-20 pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-orange-light px-4 py-1.5 text-sm font-medium text-orange">
            <CheckCircle2 className="h-4 w-4" />
            Built for General Contractors
          </div>
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-navy sm:text-6xl">
            Close Out Jobs{" "}
            <span className="text-orange">Faster.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-text">
            The punch list tool that keeps your jobs on track. Create punch
            lists with before &amp; after photos, share with subs and clients,
            and get digital sign-off — all in one place.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-orange-hover transition-colors"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-6 py-3 text-base font-semibold text-navy hover:bg-gray-50 transition-colors"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="border-y border-gray-100 bg-gray-50/50 py-6">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-6 text-sm text-slate-text">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            Free to start
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            Subs &amp; clients need no account
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            Works on any device
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-navy">
              Everything you need to close out jobs
            </h2>
            <p className="mt-3 text-slate-text">
              No more spreadsheets. No more chasing subs. One tool for the
              entire punch list process.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy/5">
                  <feature.icon className="h-5 w-5 text-navy" />
                </div>
                <h3 className="text-lg font-semibold text-navy">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-text">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-navy px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-white">How it works</h2>
            <p className="mt-3 text-blue-200">
              From first punch item to client sign-off in four simple steps.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-lg font-bold text-white">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-blue-200">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-navy">
            Ready to streamline your punch lists?
          </h2>
          <p className="mt-4 text-slate-text">
            Join general contractors who are closing out jobs faster with
            PunchList Pro. Free to get started — no credit card needed.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-orange px-8 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-orange-hover transition-colors"
          >
            Get Started Free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-navy">
              <Hammer className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-navy">
              PunchList Pro
            </span>
          </div>
          <p className="text-sm text-slate-text">
            &copy; {new Date().getFullYear()} PunchList Pro. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
