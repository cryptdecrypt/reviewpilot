"use client";
import { useActionState } from "react";
import { requestLoginAction } from "../actions/auth";

type State = { error?: string; devLink?: string; sent?: boolean };

export default function LoginForm() {
  const [state, action, pending] = useActionState<State, FormData>(requestLoginAction, {});

  return (
    <div className="w-full max-w-md">
      <div className="card p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-800 text-2xl text-white shadow-md">
          ★
        </div>
        <h1 className="mt-5 text-2xl font-extrabold text-maroon-950">
          Sign in to ReviewPilot
        </h1>
        <p className="mt-1.5 text-sm text-neutral-600">
          We&apos;ll email you a secure sign-in link. No password needed.
        </p>

        {state.sent ? (
          <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            <p>✅ Check your inbox — the link expires in 15 minutes.</p>
            {state.devLink && (
              <div className="mt-3 rounded-lg border border-maroon-200 bg-maroon-50 p-3 text-xs text-maroon-900">
                <strong>Staging mode</strong> (SMTP not configured) — use this link:
                <br />
                <a href={state.devLink} className="mt-1 block break-all font-semibold text-maroon-800 underline">
                  {state.devLink}
                </a>
              </div>
            )}
          </div>
        ) : (
          <form action={action} className="mt-6 space-y-3.5">
            <input
              name="email"
              type="email"
              required
              placeholder="you@yourbusiness.com"
              className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-[15px] outline-none transition focus:border-maroon-600 focus:ring-2 focus:ring-maroon-200"
            />
            {state.error && (
              <p className="text-sm font-medium text-red-700">{state.error}</p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="btn-primary w-full justify-center disabled:opacity-60"
            >
              {pending ? "Sending…" : "Email me a sign-in link"}
            </button>
          </form>
        )}
        <p className="mt-5 text-center text-xs text-neutral-500">
          New here? Signing in creates your free account.
        </p>
      </div>
    </div>
  );
}
