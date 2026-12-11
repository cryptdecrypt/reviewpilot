import nodemailer from "nodemailer";

/**
 * Sends the magic-link login email.
 *
 * Dev/staging fallback: when SMTP is not configured, the link is returned
 * so it can be shown directly in the UI (STAGING ONLY — never in production).
 */
export async function sendMagicLink(email: string, link: string): Promise<{ delivered: boolean }> {
  const host = process.env.SMTP_HOST;
  if (!host) {
    console.log(`[auth] SMTP not configured — magic link for ${email}: ${link}`);
    return { delivered: false };
  }
  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });
  await transporter.sendMail({
    from: process.env.MAIL_FROM ?? "ReviewPilot <support@example.com>",
    to: email,
    subject: "Your ReviewPilot sign-in link",
    text: `Click this link to sign in to ReviewPilot:\n\n${link}\n\nThis link expires in 15 minutes.`,
    html: `<p>Click the button below to sign in to ReviewPilot:</p>
           <p><a href="${link}" style="display:inline-block;background:#4f46e5;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none">Sign in</a></p>
           <p>This link expires in 15 minutes.</p>`,
  });
  return { delivered: true };
}
