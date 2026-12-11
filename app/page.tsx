import Link from "next/link";

const FEATURES = [
  {
    emoji: "🔗",
    title: "Shareable Review Link",
    body: "One short link that takes customers straight to your Google review page. Drop it in WhatsApp, SMS or your receipts.",
  },
  {
    emoji: "📱",
    title: "QR Code Generator",
    body: "Print a scannable QR on tables, counters and packaging. Customers land on your review page in one scan.",
  },
  {
    emoji: "📥",
    title: "Unified Review Inbox",
    body: "Every review in one place — triage by sentiment, reply from pre-built templates, track what's answered.",
  },
  {
    emoji: "⚡",
    title: "Smart Reply Templates",
    body: "Warm replies for 5-star fans, graceful ones for unhappy customers. Personalize in seconds, never freeze.",
  },
  {
    emoji: "📈",
    title: "Reply-Rate Analytics",
    body: "See response rate, review velocity and sentiment trends. Businesses that reply get chosen more often.",
  },
  {
    emoji: "🏪",
    title: "Multi-Location Ready",
    body: "Run a cafe and a salon? Manage each location's reviews, links and QR codes from a single account.",
  },
];

const STEPS = [
  { n: "1", t: "Create your link", d: "Pick your business type — we set up templates that fit your industry." },
  { n: "2", t: "Share it everywhere", d: "Link or QR on tables, invoices, WhatsApp status, social bios." },
  { n: "3", t: "Customers review", d: "They tap, land on Google, leave stars. Takes under 60 seconds." },
  { n: "4", t: "You reply fast", d: "Open the inbox, pick a template, send. Reply rate goes up, so does ranking." },
];

const TESTIMONIALS = [
  {
    quote: "We put the QR code on every table. Weekend reviews doubled in the first month.",
    name: "Rina — Cafe Owner",
  },
  {
    quote: "The reply templates saved me. I used to freeze at a 2-star review; now I answer in a minute.",
    name: "Marco — Barbershop",
  },
  {
    quote: "Simple, honest pricing. The big review platforms quoted me 10x more for features I never use.",
    name: "Priya — Boutique Hotel",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "$9",
    tag: "One location, just getting started",
    perks: ["1 location", "Review link + QR", "Review inbox", "10 reply templates"],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$19",
    tag: "Growing businesses that reply fast",
    perks: ["3 locations", "Everything in Starter", "Unlimited templates", "Reply-rate analytics"],
    cta: "Start Free",
    highlight: true,
  },
  {
    name: "Pro",
    price: "$29",
    tag: "Teams and multi-outlet brands",
    perks: ["10 locations", "Everything in Growth", "Team members", "Priority support"],
    cta: "Start Free",
    highlight: false,
  },
];

export default function Landing() {
  return (
    <main className="min-h-screen bg-cream-50">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-cream-100 bg-cream-50/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-maroon-800 text-lg text-white shadow-sm">
              ★
            </span>
            <span className="text-lg font-bold text-maroon-950">
              Review<span className="text-maroon-600">Pilot</span>
            </span>
          </Link>
          <div className="hidden items-center gap-7 text-sm font-medium text-neutral-600 md:flex">
            <a href="#features" className="hover:text-maroon-800">Features</a>
            <a href="#how" className="hover:text-maroon-800">How it works</a>
            <a href="#pricing" className="hover:text-maroon-800">Pricing</a>
          </div>
          <Link href="/login" className="btn-primary !px-4 !py-2 text-sm">
            Sign in
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-16 text-center md:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-maroon-200 bg-maroon-50 px-4 py-1.5 text-xs font-semibold text-maroon-800">
          🚀 Built for local businesses — cafes, salons, clinics, hotels
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-maroon-950 md:text-6xl">
          Be the business customers choose.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-neutral-600 md:text-xl">
          Your competitors aren&apos;t better — they just have more{" "}
          <span className="font-semibold text-maroon-800">5-star reviews</span>.
          ReviewPilot helps you collect, manage and reply to reviews in one
          simple dashboard.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/login" className="btn-primary text-base">
            Start free — no credit card →
          </Link>
          <a href="#how" className="btn-secondary text-base">
            See how it works
          </a>
        </div>
        <p className="mt-3 text-xs text-neutral-500">14-day free trial · Cancel anytime</p>

        {/* Hero preview card */}
        <div className="card mx-auto mt-14 max-w-4xl overflow-hidden text-left">
          <div className="flex items-center gap-2 border-b border-cream-100 bg-cream-100/60 px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-maroon-300" />
            <span className="h-3 w-3 rounded-full bg-gold-400" />
            <span className="h-3 w-3 rounded-full bg-cream-300" />
            <span className="ml-3 text-xs text-neutral-500">ReviewPilot — Dashboard</span>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-4">
            {[
              ["4.9★", "Google rating"],
              ["486", "Total reviews"],
              ["96%", "Reply rate"],
              ["+38", "This month"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl border border-cream-100 bg-cream-50 p-4">
                <div className="text-2xl font-extrabold text-maroon-800">{v}</div>
                <div className="mt-1 text-xs text-neutral-500">{l}</div>
              </div>
            ))}
          </div>
          <div className="space-y-3 px-6 pb-6">
            {[
              ["★★★★★", "“Best latte in town, and the staff remembered my order!”", "replied", true],
              ["★★★☆☆", "“Great food but wait was long on Saturday.”", "replied", true],
              ["★★★★★", "“Cozy spot, will bring my parents next time.”", "awaiting", false],
            ].map(([stars, text, , replied], i) => (
              <div key={i} className="flex items-start justify-between rounded-xl border border-cream-100 bg-white p-3.5">
                <div>
                  <div className="text-sm text-gold-500">{stars}</div>
                  <div className="mt-0.5 text-sm text-neutral-700">{text}</div>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${replied ? "bg-green-100 text-green-700" : "bg-maroon-100 text-maroon-800"}`}>
                  {replied ? "Replied ✓" : "Awaiting reply"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-cream-100 bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold text-maroon-950 md:text-4xl">
            More reviews in four simple steps
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-neutral-600">
            Under five minutes to set up. No Google Business Profile API needed.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.n} className="card p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon-800 font-bold text-white">
                  {s.n}
                </div>
                <h3 className="mt-4 font-bold text-maroon-950">{s.t}</h3>
                <p className="mt-1.5 text-sm text-neutral-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold text-maroon-950 md:text-4xl">
            Everything you need to win the review game
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-6 transition hover:-translate-y-0.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon-50 text-2xl">
                  {f.emoji}
                </div>
                <h3 className="mt-4 font-bold text-maroon-950">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-cream-100 bg-maroon-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">
            Don&apos;t just take our word. Take theirs.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="text-gold-400">★★★★★</div>
                <blockquote className="mt-3 text-sm leading-relaxed text-white/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-xs font-semibold text-white/60">
                  — {t.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold text-maroon-950 md:text-4xl">
            Honest, transparent pricing
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-neutral-600">
            No sales calls. No quote forms. Pick a plan and start today.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRICING.map((p) => (
              <div
                key={p.name}
                className={`card relative p-7 ${p.highlight ? "border-2 border-maroon-700 shadow-lg" : ""}`}
              >
                {p.highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-maroon-800 px-3 py-1 text-xs font-bold text-white">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="font-bold text-maroon-950">{p.name}</h3>
                <p className="mt-1 text-xs text-neutral-500">{p.tag}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-maroon-800">{p.price}</span>
                  <span className="text-sm text-neutral-500">/month</span>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex gap-2">
                      <span className="text-maroon-700">✓</span> {perk}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={`mt-6 flex justify-center ${p.highlight ? "btn-primary" : "btn-secondary"} w-full`}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-5">
          <div className="rounded-3xl bg-gradient-to-br from-maroon-800 to-maroon-950 px-8 py-14 text-center text-white shadow-xl">
            <h2 className="text-3xl font-extrabold md:text-4xl">
              No credit card to get started
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/80">
              Start collecting valuable reviews in just a few minutes and see
              the difference it makes for your business.
            </p>
            <Link
              href="/login"
              className="mt-7 inline-flex rounded-xl bg-white px-7 py-3 font-bold text-maroon-900 shadow-lg transition hover:-translate-y-0.5"
            >
              Start for free →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cream-100 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-neutral-500 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-maroon-800 text-xs text-white">★</span>
            <span className="font-bold text-maroon-950">ReviewPilot</span>
          </div>
          <p>© 2026 ReviewPilot. Open source · AGPLv3.</p>
          <div className="flex gap-5">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <Link href="/login">Sign in</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
