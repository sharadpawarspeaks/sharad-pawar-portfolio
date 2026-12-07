import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

// Basic in-memory sliding-window rate limiter (5 requests per 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (rateLimitStore.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(ip, timestamps);
    return { limited: true, retryAfterSec };
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return { limited: false, retryAfterSec: 0 };
}

function sanitizeSingleLine(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n\0\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMultiline(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\0/g, "")
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a few minutes and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSec) },
        }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: bots often fill hidden fields
    const honeypot = typeof body.website === "string" ? body.website.trim() : "";
    if (honeypot.length > 0) {
      return NextResponse.json(
        { error: "Submission rejected." },
        { status: 400 }
      );
    }

    const name = sanitizeSingleLine(body.name);
    const email = sanitizeSingleLine(body.email).toLowerCase();
    const subject = sanitizeSingleLine(body.subject);
    const message = sanitizeMultiline(body.message);

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter your full name (2 to 120 characters)." },
        { status: 400 }
      );
    }

    if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length > 160) {
      return NextResponse.json(
        { error: "Subject must be 160 characters or fewer." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { error: "Please enter a message between 10 and 5000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const recipientEmail =
      process.env.CONTACT_EMAIL?.trim() || "pawarsharad1205@gmail.com";
    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "Sharad Portfolio <onboarding@resend.dev>";

    if (!apiKey || apiKey === "your_resend_api_key") {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please set a valid RESEND_API_KEY in .env.local.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const emailSubject = subject
      ? `New Portfolio Contact Message - ${name} (${subject})`
      : `New Portfolio Contact Message - ${name}`;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject || "Portfolio Contact Inquiry");
    const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [recipientEmail],
      replyTo: email,
      subject: emailSubject,
      text: [
        "New Portfolio Contact Message",
        "=============================",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject || "Portfolio Contact Inquiry"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0b0c14; color: #f4f1ea; border: 1px solid #26293d; border-radius: 16px;">
          <h2 style="margin: 0 0 16px; font-size: 20px; color: #c4b5fd;">New Portfolio Contact Message</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #9c99ad; width: 90px;">Name</td>
              <td style="padding: 8px 0; color: #f4f1ea; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #9c99ad;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #38bdf8; text-decoration: none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #9c99ad;">Subject</td>
              <td style="padding: 8px 0; color: #f4f1ea;">${safeSubject}</td>
            </tr>
          </table>
          <div style="padding: 16px; background: #111320; border: 1px solid #26293d; border-radius: 12px; font-size: 14px; line-height: 1.6; color: #e5e1d8;">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #9c99ad; margin-bottom: 8px;">Message</div>
            <div>${safeMessageHtml}</div>
          </div>
          <p style="margin: 16px 0 0; font-size: 12px; color: #7b788e;">Reply directly to this email to respond to ${safeName}.</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "Something went wrong. Please try again or contact me directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: data?.id,
        message:
          "Message sent successfully! Thank you for reaching out. I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
