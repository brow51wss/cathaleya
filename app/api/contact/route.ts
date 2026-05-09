import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const BUSINESS_EMAIL = "hello@cathaleyasouvenir.com";
const FROM_ADDRESS   = "Cathaleya Souvenir <hello@cathaleyasouvenir.com>";

// Whitelist — must exactly match the <select> options in Contact.tsx
const VALID_EVENT_TYPES = new Set([
  "Wedding",
  "Birthday",
  "Baptism",
  "Corporate Event",
  "Other",
]);

// ── Rate limiting ─────────────────────────────────────────────────────────────
// In-memory per serverless instance. Not bullet-proof across instances but
// provides a meaningful barrier against single-source spam bursts.
const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT      = 5;
const RATE_WINDOW_MS  = 15 * 60 * 1000; // 15 minutes

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const now   = Date.now();
  const entry = rateMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count++;
  return false;
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function escapeHtml(str: string): string {
  return str
    .replace(/&/g,  "&amp;")
    .replace(/</g,  "&lt;")
    .replace(/>/g,  "&gt;")
    .replace(/"/g,  "&quot;")
    .replace(/'/g,  "&#x27;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function str(val: unknown, max: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, max);
}

// ── Handler ───────────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  // Enforce JSON content type
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 415 });
  }

  // Rate limit by IP
  if (isRateLimited(getClientIp(req))) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();

    // Honeypot: bots fill the hidden _hp field, humans never see it
    if (body._hp) {
      return NextResponse.json({ ok: true }); // silent success so bots get no signal
    }

    // Extract and enforce length limits before any further processing
    const name       = str(body.name,       100);
    const email      = str(body.email,      254);
    const event_type = str(body.event_type, 50);
    const quantity   = str(body.quantity,   100);
    const message    = str(body.message,    2000);

    // Required field validation
    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }
    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }

    // Event type must come from the known whitelist
    if (event_type && !VALID_EVENT_TYPES.has(event_type)) {
      return NextResponse.json({ error: "Invalid event type." }, { status: 400 });
    }

    // Sanitize all user-supplied strings before embedding in HTML
    const safeName      = escapeHtml(name);
    const safeEmail     = escapeHtml(email);
    const safeEventType = escapeHtml(event_type || "General");
    const safeQuantity  = escapeHtml(quantity)  || "—";
    const safeMessage   = escapeHtml(message)   || "—";

    // ── Notification email to the business ──────────────────────────────────
    const { error: notifyError } = await resend.emails.send({
      from:    FROM_ADDRESS,
      to:      BUSINESS_EMAIL,
      replyTo: email,          // raw email is safe here — it's a header value, not HTML
      subject: `New Inquiry — ${safeName} (${safeEventType})`,
      html: `
        <table style="font-family:sans-serif;font-size:15px;color:#1F1F1F;border-collapse:collapse;width:100%;max-width:600px">
          <tr><td style="padding:32px 32px 16px"><h2 style="margin:0;font-size:22px">New Inquiry from ${safeName}</h2></td></tr>
          <tr><td style="padding:0 32px"><table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;width:160px;color:#888;font-size:13px">Name</td><td style="padding:8px 0;border-bottom:1px solid #eee">${safeName}</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Email</td><td style="padding:8px 0;border-bottom:1px solid #eee"><a href="mailto:${safeEmail}" style="color:#C62839">${safeEmail}</a></td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Event Type</td><td style="padding:8px 0;border-bottom:1px solid #eee">${safeEventType}</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Quantity</td><td style="padding:8px 0;border-bottom:1px solid #eee">${safeQuantity}</td></tr>
            <tr><td style="padding:8px 0;color:#888;font-size:13px;vertical-align:top">Message</td><td style="padding:8px 0;white-space:pre-wrap">${safeMessage}</td></tr>
          </table></td></tr>
          <tr><td style="padding:24px 32px;color:#888;font-size:12px">Reply directly to this email to reach ${safeName}.</td></tr>
        </table>
      `,
    });

    if (notifyError) {
      console.error("[contact/route] notify send failed:", notifyError);
      return NextResponse.json(
        { error: "Failed to send inquiry. Please try again." }, // never expose internal errors
        { status: 500 }
      );
    }

    // ── Confirmation email to the submitter ─────────────────────────────────
    const { error: confirmError } = await resend.emails.send({
      from:    FROM_ADDRESS,
      to:      email,
      subject: "We got your inquiry — Cathaleya Souvenir",
      html: `
        <table style="font-family:sans-serif;font-size:15px;color:#1F1F1F;border-collapse:collapse;width:100%;max-width:600px">
          <tr><td style="background:#1F1F1F;padding:32px;text-align:center">
            <span style="font-family:Georgia,serif;font-size:26px;color:#D8B26E;letter-spacing:0.04em">Cathaleya Souvenir</span>
          </td></tr>
          <tr><td style="padding:40px 32px 24px">
            <p style="margin:0 0 16px">Hi ${safeName},</p>
            <p style="margin:0 0 16px">Thank you for reaching out! We've received your inquiry and will get back to you with ideas, mockups, and a quote within <strong>one business day</strong>.</p>
            <p style="margin:0 0 16px">Here's a summary of what you sent us:</p>
            <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
              <tr><td style="padding:8px 0;border-bottom:1px solid #eee;width:160px;color:#888;font-size:13px">Event Type</td><td style="padding:8px 0;border-bottom:1px solid #eee">${safeEventType}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Quantity</td><td style="padding:8px 0;border-bottom:1px solid #eee">${safeQuantity}</td></tr>
              <tr><td style="padding:8px 0;color:#888;font-size:13px;vertical-align:top">Message</td><td style="padding:8px 0;white-space:pre-wrap">${safeMessage}</td></tr>
            </table>
            <p style="margin:0 0 8px">In the meantime, feel free to chat with us on <a href="https://www.messenger.com/t/regielyn.ugay" style="color:#C62839">Messenger</a> for faster replies.</p>
            <p style="margin:24px 0 0;color:#888;font-size:13px">With love,<br>The Cathaleya Team</p>
          </td></tr>
          <tr><td style="background:#F5EDE0;padding:20px 32px;text-align:center;color:#888;font-size:12px">
            &copy; ${new Date().getFullYear()} Cathaleya Souvenir. All rights reserved.
          </td></tr>
        </table>
      `,
    });

    if (confirmError) {
      console.error("[contact/route] confirmation send failed:", confirmError);
      // Notification already succeeded — don't fail the whole request
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact/route] unexpected error:", err);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please try again." },
      { status: 500 }
    );
  }
}
