import { redirect } from "next/navigation";
import { getCurrentUser, getCurrentTenant } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const tenant = await getCurrentTenant();
  if (!tenant) redirect("/onboarding");

  const reviews = await prisma.review.findMany({
    where: { location: { tenantId: tenant.id } },
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  const [reviewCount, repliedCount, templates] = await Promise.all([
    prisma.review.count({ where: { location: { tenantId: tenant.id } } }),
    prisma.review.count({ where: { location: { tenantId: tenant.id }, status: "REPLIED" } }),
    prisma.replyTemplate.count({ where: { tenantId: tenant.id } }),
  ]);
  const replyRate = reviewCount ? Math.round((repliedCount / reviewCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-cream-100 bg-cream-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-maroon-800 text-lg text-white">
              ★
            </span>
            <span className="text-lg font-bold text-maroon-950">
              Review<span className="text-maroon-600">Pilot</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-neutral-500 sm:block">{user.email}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-maroon-100 text-sm font-bold text-maroon-800">
              {user.email.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-maroon-950">
              Good to see you, {tenant.name} 👋
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Here&apos;s how your reviews are doing today.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard icon="💬" label="Total reviews" value={reviewCount} />
          <StatCard icon="✅" label="Replied" value={repliedCount} />
          <StatCard icon="📈" label="Reply rate" value={`${replyRate}%`} />
          <StatCard icon="⚡" label="Reply templates" value={templates} />
        </div>

        {/* Recent reviews */}
        <section className="card mt-8 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-maroon-950">Recent reviews</h2>
            <span className="rounded-full bg-maroon-50 px-3 py-1 text-xs font-semibold text-maroon-800">
              {reviewCount} total
            </span>
          </div>
          {reviews.length === 0 ? (
            <div className="mt-5 rounded-2xl border-2 border-dashed border-maroon-200 bg-maroon-50/40 p-8 text-center">
              <div className="text-3xl">📭</div>
              <p className="mt-3 font-semibold text-maroon-950">No reviews yet</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-neutral-600">
                Share your review link with customers or scan-ready QR codes —
                the Inbox &amp; QR generator arrive in the next update.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-cream-100">
              {reviews.map((r) => (
                <li key={r.id} className="flex items-start justify-between gap-4 py-3.5">
                  <div>
                    <div className="text-sm text-gold-500">{"★".repeat(r.rating)}<span className="text-cream-100">{"★".repeat(5 - r.rating)}</span></div>
                    <div className="mt-0.5 text-sm font-medium text-neutral-800">
                      {r.author ?? "Anonymous"}
                    </div>
                    <p className="mt-0.5 text-sm text-neutral-600">{r.body}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      r.status === "REPLIED"
                        ? "bg-green-100 text-green-700"
                        : "bg-maroon-100 text-maroon-800"
                    }`}
                  >
                    {r.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: string; label: string; value: string | number }) {
  return (
    <div className="card p-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-maroon-50 text-lg">
        {icon}
      </div>
      <div className="mt-3 text-3xl font-extrabold text-maroon-950">{value}</div>
      <div className="mt-0.5 text-xs font-medium text-neutral-500">{label}</div>
    </div>
  );
}
