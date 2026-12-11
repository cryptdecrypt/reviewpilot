"use client";

import { useActionState } from "react";
import { requestLoginAction } from "../actions/auth";

type State = { error?: string; devLink?: string; sent?: boolean };

export default function LoginForm() {
  const [state, action, pending] = useActionState<State, FormData>(requestLoginAction, {});

  return (
    <div style={card}>
      <h1 style={{ fontSize: 28, margin: "0 0 8px" }}>Sign in to ReviewPilot</h1>
      <p style={{ color: "#666", margin: "0 0 24px" }}>
        We&apos;ll email you a secure sign-in link. No password needed.
      </p>
      {state.sent ? (
        <div style={box}>
          <p style={{ margin: "0 0 8px" }}>
            ✅ Check your inbox — the link expires in 15 minutes.
          </p>
          {state.devLink && (
            <p style={{ margin: 0 }}>
              🛠️ <strong>Staging mode</strong> (SMTP not configured) — use this
              link:
              <br />
              <a href={state.devLink} style={{ wordBreak: "break-all" }}>
                {state.devLink}
              </a>
            </p>
          )}
        </div>
      ) : (
        <form action={action} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            name="email"
            type="email"
            required
            placeholder="you@yourbusiness.com"
            style={input}
          />
          {state.error && <p style={{ color: "#c0392b", margin: 0 }}>{state.error}</p>}
          <button type="submit" disabled={pending} style={btn}>
            {pending ? "Sending…" : "Email me a sign-in link"}
          </button>
        </form>
      )}
    </div>
  );
}

const card: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  padding: 32,
  maxWidth: 420,
  margin: "80px auto",
  boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
};
const input: React.CSSProperties = {
  padding: "12px 14px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  fontSize: 15,
};
const btn: React.CSSProperties = {
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "12px 16px",
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
};
const box: React.CSSProperties = {
  background: "#f0fdf4",
  border: "1px solid #bbf7d0",
  borderRadius: 8,
  padding: 16,
  fontSize: 14,
};
