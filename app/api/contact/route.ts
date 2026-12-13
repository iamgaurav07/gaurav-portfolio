import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Remove line breaks so nobody can inject email headers
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

// Simple in-memory rate limit (fine on Railway's long-running server)
const hits = new Map<string, number[]>();
function isRateLimited(ip: string, max = 3, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);

  // Occasional cleanup so the map doesn't grow forever
  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(key);
    }
  }
  return recent.length > max;
}

// Words that often appear in scam "job offers".
// "investment" is left out on purpose: real fintech recruiters use it.
const SPAM_WORDS = [
  "crypto",
  "telegram",
  "whatsapp me",
  "forex",
  "guaranteed income",
  "work from home",
  "per day",
  "earn $",
  "earn €",
  "click here",
  "seo services",
  "backlinks",
  "web design services",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------- route ---------- */

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limit per IP
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    // 2. Parse body
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Bad request" }, { status: 400 });
    }
    const { name, email, message, hp, token, elapsed } = body;

    // 3. Honeypot filled or submitted too fast = bot. Pretend success.
    if (hp) return NextResponse.json({ ok: true });
    if (typeof elapsed !== "number" || elapsed < 3000) {
      return NextResponse.json({ ok: true });
    }

    // 4. Validate input
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    if (
      name.length > 100 ||
      email.length > 200 ||
      message.trim().length < 10 ||
      message.length > 2000 ||
      !EMAIL_RE.test(email.trim())
    ) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // 5. Verify Turnstile token with Cloudflare
    if (!token || typeof token !== "string") {
      return NextResponse.json({ error: "Captcha required" }, { status: 400 });
    }
    const verify = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY ?? "",
          response: token,
          ...(ip !== "unknown" && { remoteip: ip }),
        }),
      }
    ).then((r) => r.json());

    if (!verify.success) {
      return NextResponse.json({ error: "Captcha failed" }, { status: 400 });
    }

    // 6. Content check: flag, don't delete (so a real message is never lost)
    const lower = message.toLowerCase();
    const links = (message.match(/https?:\/\/|www\./gi) || []).length;
    const flagged = links > 2 || SPAM_WORDS.some((w) => lower.includes(w));

    // 7. Clean values for the email
    const cleanName = oneLine(name);
    const cleanEmail = oneLine(email);
    const safeName = esc(cleanName);
    const safeEmail = esc(cleanEmail);
    const safeMessage = esc(message.trim());

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SERVER_HOST,
      port: Number(process.env.EMAIL_SERVER_PORT ?? 587),
      secure: false,
      auth: {
        user: process.env.EMAIL_SERVER_USER,
        pass: process.env.EMAIL_SERVER_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `Portfolio <${process.env.EMAIL_SERVER_USER}>`,
      to: "iamgaurav1993@gmail.com",
      replyTo: cleanEmail,
      subject: `${flagged ? "[Possible spam] " : ""}New message from ${cleanName} — gauravcode.com`,
      html: `
        <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px; background: #0D0D0B; color: #F0EFE8;">
          <div style="margin-bottom: 32px;">
            <span style="font-size: 24px; font-weight: 800; letter-spacing: -0.04em;">gaurav<span style="color: #E8FF5A;">.</span></span>
          </div>
          <h2 style="font-size: 20px; font-weight: 700; margin: 0 0 24px; color: #F0EFE8;">New contact form submission</h2>
          ${
            flagged
              ? `<div style="background: #3B1D1D; border: 1px solid #7F1D1D; color: #FCA5A5; border-radius: 8px; padding: 10px 14px; margin-bottom: 16px; font-size: 13px;">⚠ This message was flagged as possible spam. Do not click links or install anything.</div>`
              : ""
          }
          <div style="background: #141412; border: 1px solid #2A2A26; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
            <div style="margin-bottom: 16px;">
              <div style="font-size: 11px; color: #5A5A54; text-transform: uppercase; letter-spacing: 0.08em; font-family: monospace; margin-bottom: 6px;">From</div>
              <div style="font-size: 15px; color: #F0EFE8; font-weight: 600;">${safeName}</div>
              <div style="font-size: 13px; color: #9B9A92; font-family: monospace;">${safeEmail}</div>
            </div>
            <div>
              <div style="font-size: 11px; color: #5A5A54; text-transform: uppercase; letter-spacing: 0.08em; font-family: monospace; margin-bottom: 6px;">Message</div>
              <div style="font-size: 14px; color: #9B9A92; line-height: 1.7; white-space: pre-wrap;">${safeMessage}</div>
            </div>
          </div>
          <a href="mailto:${safeEmail}" style="display: inline-block; background: #E8FF5A; color: #0D0D0B; padding: 12px 24px; border-radius: 100px; font-weight: 700; font-size: 14px; text-decoration: none;">
            Reply to ${safeName} →
          </a>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[CONTACT]", e);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}