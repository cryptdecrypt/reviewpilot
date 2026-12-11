import { redirect } from "next/navigation";
import { getCurrentUser, getCurrentTenant } from "@/lib/auth";
import { createTenantAction } from "@/app/actions/onboarding";

const INDUSTRIES = [
  "general", "restaurant", "cafe", "salon", "clinic", "automotive", "retail", "hotel",
];

export default async function OnboardingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const tenant = await getCurrentTenant();
  if (tenant) redirect("/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream-50 px-5 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon-800 text-lg text-white">
            ★
          </span>
          <span className="text-xl font-bold text-maroon-950">
            Review<span className="text-maroon-600">Pilot</span>
          </span>
        </div>
        <div className="card p-8">
          <h1 className="text-2xl font-extrabold text-maroon-950">Set up your business</h1>
          <p className="mt-1.5 text-sm text-neutral-600">
            Two quick questions and you&apos;re in.
          </p>
          <form action={createTenantAction} className="mt-6 space-y-4">
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-neutral-800">
              Business name
              <input
                name="businessName"
                required
                placeholder="Warung Bu Sari"
                className="rounded-xl border border-neutral-300 px-4 py-3 text-[15px] font-normal outline-none transition focus:border-maroon-600 focus:ring-2 focus:ring-maroon-200"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-neutral-800">
              Industry
              <select
                name="industry"
                defaultValue="general"
                className="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-[15px] font-normal outline-none transition focus:border-maroon-600 focus:ring-2 focus:ring-maroon-200"
              >
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>
                    {i.charAt(0).toUpperCase() + i.slice(1)}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-neutral-800">
              Main location name (optional)
              <input
                name="locationName"
                placeholder="Main branch"
                className="rounded-xl border border-neutral-300 px-4 py-3 text-[15px] font-normal outline-none transition focus:border-maroon-600 focus:ring-2 focus:ring-maroon-200"
              />
            </label>
            <button type="submit" className="btn-primary w-full justify-center">
              Create my dashboard →
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
