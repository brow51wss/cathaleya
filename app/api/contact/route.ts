import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const BUSINESS_EMAIL = "hello@cathaleyasouvenir.com";
const FROM_ADDRESS = "Cathaleya Souvenir <hello@cathaleyasouvenir.com>";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, event_type, quantity, message } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    // Notification email to the business
    const { error: notifyError } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: BUSINESS_EMAIL,
      replyTo: email,
      subject: `New Inquiry — ${name} (${event_type ?? "General"})`,
      html: `
        <table style="font-family:sans-serif;font-size:15px;color:#1F1F1F;border-collapse:collapse;width:100%;max-width:600px">
          <tr><td style="padding:32px 32px 16px"><h2 style="margin:0;font-size:22px">New Inquiry from ${name}</h2></td></tr>
          <tr><td style="padding:0 32px"><table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;width:160px;color:#888;font-size:13px">Name</td><td style="padding:8px 0;border-bottom:1px solid #eee">${name}</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Email</td><td style="padding:8px 0;border-bottom:1px solid #eee"><a href="mailto:${email}" style="color:#C62839">${email}</a></td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Event Type</td><td style="padding:8px 0;border-bottom:1px solid #eee">${event_type ?? "—"}</td></tr>
            <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Quantity</td><td style="padding:8px 0;border-bottom:1px solid #eee">${quantity || "—"}</td></tr>
            <tr><td style="padding:8px 0;color:#888;font-size:13px;vertical-align:top">Message</td><td style="padding:8px 0;white-space:pre-wrap">${message || "—"}</td></tr>
          </table></td></tr>
          <tr><td style="padding:24px 32px;color:#888;font-size:12px">Reply directly to this email to reach ${name}.</td></tr>
        </table>
      `,
    });

    if (notifyError) {
      console.error("[contact/route] notify send failed:", notifyError);
      return NextResponse.json({ error: notifyError.message }, { status: 500 });
    }

    // Confirmation email to the submitter
    const { error: confirmError } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: email,
      subject: "We got your inquiry — Cathaleya Souvenir",
      html: `
        <table style="font-family:sans-serif;font-size:15px;color:#1F1F1F;border-collapse:collapse;width:100%;max-width:600px">
          <tr><td style="background:#1F1F1F;padding:32px;text-align:center">
            <span style="font-family:Georgia,serif;font-size:26px;color:#D8B26E;letter-spacing:0.04em">Cathaleya Souvenir</span>
          </td></tr>
          <tr><td style="padding:40px 32px 24px">
            <p style="margin:0 0 16px">Hi ${name},</p>
            <p style="margin:0 0 16px">Thank you for reaching out! We've received your inquiry and will get back to you with ideas, mockups, and a quote within <strong>one business day</strong>.</p>
            <p style="margin:0 0 16px">Here's a summary of what you sent us:</p>
            <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
              <tr><td style="padding:8px 0;border-bottom:1px solid #eee;width:160px;color:#888;font-size:13px">Event Type</td><td style="padding:8px 0;border-bottom:1px solid #eee">${event_type ?? "—"}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Quantity</td><td style="padding:8px 0;border-bottom:1px solid #eee">${quantity || "—"}</td></tr>
              <tr><td style="padding:8px 0;color:#888;font-size:13px;vertical-align:top">Message</td><td style="padding:8px 0;white-space:pre-wrap">${message || "—"}</td></tr>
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
      // Notification already succeeded — don't surface this as a full failure
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact/route] unexpected error:", err);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}
